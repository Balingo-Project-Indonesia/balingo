"use client";

import { useRive } from "@rive-app/react-canvas";
import { cn } from "cn";
import { type ReactNode, useEffect, useState, useSyncExternalStore } from "react";

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribe(onChange: () => void) {
  const mql = window.matchMedia(REDUCED_MOTION_QUERY);
  mql.addEventListener("change", onChange);
  return () => mql.removeEventListener("change", onChange);
}

function getSnapshot() {
  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

// The server cannot read the OS setting; the client value is in place before the file loads.
function getServerSnapshot() {
  return false;
}

type Size = { width: number; height: number };
type Rect = Size & { x: number; y: number };

// Shows only `view` of the artboard, in artboard units, the way an SVG viewBox does.
// It lets an artboard with extra margins fill a box of a different shape without editing the file.
export type RiveCrop = { artboard: Size; view: Rect };

type RiveAnimationProps = {
  src: string;
  stateMachine: string;
  // Leave out for decorative animations; they are then hidden from assistive technology.
  label?: string;
  className?: string;
  crop?: RiveCrop;
  // Shown if the file or the Rive runtime fails to load, so the spot is never left empty.
  fallback?: ReactNode;
};

function percent(value: number, total: number) {
  return `${(value / total) * 100}%`;
}

export function RiveAnimation({ src, stateMachine, label, className, crop, fallback }: RiveAnimationProps) {
  const prefersReducedMotion = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const [failed, setFailed] = useState(false);
  const { rive, RiveComponent } = useRive({
    src,
    stateMachine,
    // With autoplay off, Rive still draws the first frame, so reduced motion shows a still frame.
    autoplay: !prefersReducedMotion,
    onLoadError: () => setFailed(true),
  });

  // useRive reads autoplay only when it creates the instance; later OS changes are applied here.
  useEffect(() => {
    if (!rive) return;
    if (prefersReducedMotion) {
      rive.pause();
    } else {
      rive.play();
    }
  }, [rive, prefersReducedMotion]);

  if (failed && fallback) return fallback;

  const a11yProps = label ? { role: "img", "aria-label": label } : { "aria-hidden": true };

  if (!crop) return <RiveComponent {...a11yProps} className={className} />;

  const { artboard, view } = crop;
  return (
    <div
      className={cn("relative overflow-hidden", className)}
      style={{ aspectRatio: `${view.width} / ${view.height}` }}
    >
      <RiveComponent
        {...a11yProps}
        style={{
          position: "absolute",
          left: percent(-view.x, view.width),
          top: percent(-view.y, view.height),
          width: percent(artboard.width, view.width),
          height: percent(artboard.height, view.height),
        }}
      />
    </div>
  );
}

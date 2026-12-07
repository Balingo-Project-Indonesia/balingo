"use client";

import { useRive } from "@rive-app/react-canvas";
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

type RiveAnimationProps = {
  src: string;
  stateMachine: string;
  label: string;
  className?: string;
  // Shown if the file or the Rive runtime fails to load, so the spot is never left empty.
  fallback?: ReactNode;
};

export function RiveAnimation({ src, stateMachine, label, className, fallback }: RiveAnimationProps) {
  const prefersReducedMotion = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const [failed, setFailed] = useState(false);
  const { rive, RiveComponent } = useRive({
    src,
    stateMachine,
    // With autoplay off, Rive still draws the first frame, so reduced motion shows a still Nala.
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

  return <RiveComponent role="img" aria-label={label} className={className} />;
}

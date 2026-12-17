"use client";

import { cn } from "cn";
import Link from "next/link";
import { type ComponentProps, createContext, type ReactNode, use, useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/button";

const LOGIN_HREF = "/login";

// Zero plus a ratio just above it: with threshold 0 alone, a zero-area touch at the edge already
// counts as crossed, so the first real sliver of the button would never be reported.
const VISIBILITY_THRESHOLDS = [0, 1e-6];

type LoginPlacement = "hero" | "cta" | "navbar";
type ContentPlacement = Exclude<LoginPlacement, "navbar">;

type Handoff = {
  active: LoginPlacement;
  // False when the state comes from the first measurement, so a page reloaded mid-scroll
  // shows the navbar button in place instead of animating it in.
  animateEntrance: boolean;
};

type LoginHandoffValue = Handoff & {
  registerSlot: (placement: LoginPlacement, element: HTMLElement | null) => (() => void) | undefined;
};

const LoginHandoffContext = createContext<LoginHandoffValue | null>(null);

function useLoginHandoff() {
  const value = use(LoginHandoffContext);
  if (!value) throw new Error("Login buttons must be rendered inside <LoginHandoff>.");
  return value;
}

function isVisible(entry: IntersectionObserverEntry) {
  const { width, height } = entry.intersectionRect;
  return entry.isIntersecting && width * height > 0;
}

// Keeps exactly one login button on screen: the hero's, else the final CTA's, else the navbar's.
export function LoginHandoff({ children }: { children: ReactNode }) {
  // Matches a page opened at the top, so the server HTML never shows the navbar button.
  const [handoff, setHandoff] = useState<Handoff>({ active: "hero", animateEntrance: false });
  const slots = useRef<Partial<Record<LoginPlacement, HTMLElement>>>({});
  const activeRef = useRef<LoginPlacement>("hero");
  const focusPending = useRef(false);

  // Used as a ref callback; React 19 calls the returned cleanup instead of passing null.
  function registerSlot(placement: LoginPlacement, element: HTMLElement | null) {
    if (!element) return undefined;
    slots.current[placement] = element;
    return () => {
      delete slots.current[placement];
    };
  }

  useEffect(() => {
    const { hero, cta, navbar } = slots.current;
    // Without every slot there is nothing to hand off; the hero button stays the visible one.
    if (!hero || !cta || !navbar) return;

    // The header is what covers content, so its height is cut from the top of the viewport.
    const header = navbar.closest("header");
    const root = document.documentElement;
    const initialScrollPadding = root.style.scrollPaddingTop;
    const visible = new Map<Element, boolean>();
    let observer: IntersectionObserver | null = null;
    let navbarInset: number | null = null;
    let settled = false;

    const decide = (entries: IntersectionObserverEntry[]) => {
      for (const entry of entries) visible.set(entry.target, isVisible(entry));
      const heroVisible = visible.get(hero);
      const ctaVisible = visible.get(cta);
      if (heroVisible === undefined || ctaVisible === undefined) return;

      const next: LoginPlacement = heroVisible ? "hero" : ctaVisible ? "cta" : "navbar";
      const animateEntrance = settled;
      settled = true;
      if (next === activeRef.current) return;

      // A focused button that disappears would drop focus to the top of the document.
      const current = slots.current[activeRef.current];
      focusPending.current = current?.contains(document.activeElement) ?? false;
      activeRef.current = next;
      setHandoff({ active: next, animateEntrance });
    };

    const observe = (inset: number) => {
      if (inset === navbarInset) return;
      navbarInset = inset;
      // Keeps elements scrolled into view by focus or anchors out from under the sticky navbar.
      root.style.scrollPaddingTop = `${inset}px`;
      observer?.disconnect();
      visible.clear();
      observer = new IntersectionObserver(decide, {
        rootMargin: `-${inset}px 0px 0px 0px`,
        threshold: VISIBILITY_THRESHOLDS,
      });
      observer.observe(hero);
      observer.observe(cta);
    };

    const measureNavbar = () => (header ? Math.ceil(header.getBoundingClientRect().height) : 0);

    observe(measureNavbar());
    const resizeObserver = new ResizeObserver(() => observe(measureNavbar()));
    if (header) resizeObserver.observe(header, { box: "border-box" });

    return () => {
      resizeObserver.disconnect();
      observer?.disconnect();
      root.style.scrollPaddingTop = initialScrollPadding;
    };
  }, []);

  useEffect(() => {
    if (!focusPending.current) return;
    focusPending.current = false;
    slots.current[handoff.active]?.querySelector("a")?.focus({ preventScroll: true });
  }, [handoff.active]);

  return <LoginHandoffContext value={{ ...handoff, registerSlot }}>{children}</LoginHandoffContext>;
}

// The same button and destination everywhere, so the three placements read as one action.
function LoginLink(props: Omit<ComponentProps<typeof Button>, "asChild" | "variant" | "children">) {
  return (
    <Button asChild variant="brand" {...props}>
      <Link href={LOGIN_HREF}>Belajar</Link>
    </Button>
  );
}

type ContentLoginButtonProps = {
  placement: ContentPlacement;
  // Layout of the slot; the button fills it.
  className?: string;
  buttonClassName?: string;
};

export function ContentLoginButton({ placement, className, buttonClassName }: ContentLoginButtonProps) {
  const { active, registerSlot } = useLoginHandoff();

  return (
    // The slot keeps its size while the button is hidden, so the observer measures the same box.
    <div ref={(element) => registerSlot(placement, element)} className={className}>
      {/* visibility: hidden keeps the space but removes the button from clicks, Tab and screen readers.
          The transition list leaves visibility out: under transition-all it would lag by the whole
          duration, showing two login buttons at once and refusing focus on the first frame. */}
      <LoginLink
        size="xl"
        className={cn(
          "w-full transition-[background-color,border-color,color,box-shadow,translate]",
          active !== placement && "invisible",
          buttonClassName,
        )}
      />
    </div>
  );
}

export function NavbarLoginButton() {
  const { active, animateEntrance, registerSlot } = useLoginHandoff();

  return (
    <div ref={(element) => registerSlot("navbar", element)}>
      {active === "navbar" && (
        <LoginLink
          className={cn(
            "h-10 px-4 lg:h-11 lg:px-6 lg:text-base",
            animateEntrance &&
              "animate-in duration-200 ease-out fade-in slide-in-from-top-[6px] motion-reduce:animate-none",
          )}
        />
      )}
    </div>
  );
}

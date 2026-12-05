"use client";

import { useEffect, useRef, type ReactNode } from "react";

type ParallaxMode = "scroll" | "viewport";

interface ParallaxProps {
  children: ReactNode;
  /** Maximum vertical displacement in pixels. Positive values lag behind scroll. */
  offset?: number;
  /** "scroll" starts at 0px when scrollY=0 (ideal for Hero). "viewport" centers around 0px mid-viewport. */
  mode?: ParallaxMode;
  className?: string;
}

interface ParallaxTarget {
  element: HTMLElement;
  offset: number;
  mode: ParallaxMode;
}

const targets = new Set<ParallaxTarget>();
let rafId: number | null = null;
let listenersAttached = false;
let motionQuery: MediaQueryList | null = null;

function updateAllTargets() {
  rafId = null;
  if (typeof window === "undefined") return;

  const reduced = motionQuery?.matches ?? false;
  if (reduced) {
    for (const target of targets) {
      target.element.style.transform = "";
    }
    return;
  }

  const vh = window.innerHeight || 1;
  const scrollY = window.scrollY;

  // Read phase first, then write phase to avoid layout thrashing
  const measurements: Array<{ target: ParallaxTarget; y: number }> = [];

  for (const target of targets) {
    if (target.mode === "scroll") {
      const progress = Math.min(1, Math.max(0, scrollY / vh));
      measurements.push({ target, y: progress * target.offset });
    } else {
      const rect = target.element.getBoundingClientRect();
      const centerDelta = (rect.top + rect.height / 2 - vh / 2) / vh;
      const clamped = Math.min(1, Math.max(-1, centerDelta));
      measurements.push({ target, y: clamped * target.offset });
    }
  }

  for (const { target, y } of measurements) {
    target.element.style.transform = `translate3d(0, ${y.toFixed(2)}px, 0)`;
  }
}

function scheduleUpdate() {
  if (rafId !== null) return;
  rafId = window.requestAnimationFrame(updateAllTargets);
}

function attachListeners() {
  if (listenersAttached || typeof window === "undefined") return;
  listenersAttached = true;

  motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  window.addEventListener("scroll", scheduleUpdate, { passive: true });
  window.addEventListener("resize", scheduleUpdate, { passive: true });
  motionQuery.addEventListener("change", scheduleUpdate);
}

function detachListenersIfIdle() {
  if (!listenersAttached || targets.size > 0 || typeof window === "undefined") {
    return;
  }

  window.removeEventListener("scroll", scheduleUpdate);
  window.removeEventListener("resize", scheduleUpdate);
  motionQuery?.removeEventListener("change", scheduleUpdate);
  motionQuery = null;

  if (rafId !== null) {
    window.cancelAnimationFrame(rafId);
    rafId = null;
  }

  listenersAttached = false;
}

export function Parallax({
  children,
  offset = 20,
  mode = "viewport",
  className = "",
}: ParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const target: ParallaxTarget = { element, offset, mode };
    targets.add(target);
    attachListeners();
    scheduleUpdate();

    return () => {
      targets.delete(target);
      element.style.transform = "";
      detachListenersIfIdle();
    };
  }, [offset, mode]);

  return (
    <div
      ref={ref}
      data-parallax=""
      className={`will-change-transform motion-reduce:transform-none ${className}`}
    >
      {children}
    </div>
  );
}

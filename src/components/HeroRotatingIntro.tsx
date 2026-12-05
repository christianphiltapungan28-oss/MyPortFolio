"use client";

import { useEffect, useState, useSyncExternalStore } from "react";

const INTRO_PARAGRAPHS = [
  "I’m a BSIT student and full-stack developer building responsive websites and practical applications.",
  "I take projects from the first layout to the database, with care for how they feel to use.",
  "Have an idea worth building? Let’s turn it into something people can use.",
] as const;

const VISIBLE_DURATION_MS = 6000;
const TRANSITION_DURATION_MS = 250;

type Phase = "visible" | "preparing" | "transitioning";

function subscribeReducedMotion(callback: () => void) {
  const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  mediaQuery.addEventListener("change", callback);
  return () => mediaQuery.removeEventListener("change", callback);
}

function getReducedMotionSnapshot() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getReducedMotionServerSnapshot() {
  return false;
}

export function HeroRotatingIntro() {
  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );
  const [activeIndex, setActiveIndex] = useState(0);
  const [incomingIndex, setIncomingIndex] = useState<number | null>(null);
  const [phase, setPhase] = useState<Phase>("visible");

  useEffect(() => {
    if (prefersReducedMotion) return;

    let transitionFrameId: number | undefined;
    let finishTimeoutId: number | undefined;

    const holdTimeoutId = window.setTimeout(() => {
      const nextIndex = activeIndex + 1;
      setIncomingIndex(nextIndex);
      setPhase("preparing");

      transitionFrameId = window.requestAnimationFrame(() => {
        setPhase("transitioning");
        finishTimeoutId = window.setTimeout(() => {
          setActiveIndex(nextIndex === INTRO_PARAGRAPHS.length ? 0 : nextIndex);
          setIncomingIndex(null);
          setPhase("visible");
        }, TRANSITION_DURATION_MS);
      });
    }, VISIBLE_DURATION_MS);

    return () => {
      window.clearTimeout(holdTimeoutId);
      if (transitionFrameId !== undefined) {
        window.cancelAnimationFrame(transitionFrameId);
      }
      if (finishTimeoutId !== undefined) {
        window.clearTimeout(finishTimeoutId);
      }
    };
  }, [activeIndex, prefersReducedMotion]);

  const transitionClasses =
    "transition-transform duration-[250ms] ease-[cubic-bezier(0.16,1,0.3,1)]";
  const currentClasses =
    phase === "transitioning"
      ? `-translate-y-full ${transitionClasses}`
      : "translate-y-0 transition-none";
  const incomingClasses =
    phase === "transitioning"
      ? `translate-y-0 ${transitionClasses}`
      : "translate-y-full transition-none";

  return (
    <div className="hero-stagger hero-delay-3 mt-7 flex w-full justify-center sm:mt-8">
      <div className="relative grid w-full max-w-xl overflow-hidden">
        {INTRO_PARAGRAPHS.map((paragraph) => (
          <p
            key={paragraph}
            aria-hidden="true"
            className="invisible col-start-1 row-start-1 w-full text-center text-base leading-relaxed select-none sm:text-lg"
          >
            {paragraph}
          </p>
        ))}

        {prefersReducedMotion ? (
          <p className="col-start-1 row-start-1 w-full text-center text-base leading-relaxed text-body sm:text-lg">
            {INTRO_PARAGRAPHS[0]}
          </p>
        ) : (
          <>
            <p
              className={`absolute inset-0 w-full text-center text-base leading-relaxed text-body ${currentClasses} sm:text-lg`}
            >
              {INTRO_PARAGRAPHS[activeIndex % INTRO_PARAGRAPHS.length]}
            </p>
            {incomingIndex !== null && (
              <p
                aria-hidden="true"
                className={`absolute inset-0 w-full text-center text-base leading-relaxed text-body ${incomingClasses} sm:text-lg`}
              >
                {INTRO_PARAGRAPHS[incomingIndex % INTRO_PARAGRAPHS.length]}
              </p>
            )}
          </>
        )}
      </div>
    </div>
  );
}

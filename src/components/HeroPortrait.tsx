"use client";

import Image from "next/image";
import { useRef, useState, type CSSProperties, type PointerEvent } from "react";

interface HeroPortraitProps {
  src: string;
  alt: string;
  initialExists: boolean;
}

export function HeroPortrait({
  src,
  alt,
  initialExists,
}: HeroPortraitProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hasError, setHasError] = useState(false);
  const [isSpotlightVisible, setIsSpotlightVisible] = useState(false);

  const showImage = initialExists && !hasError;

  const canRevealColor = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse") return false;
    if (typeof window === "undefined") return false;
    return !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  };

  const updateSpotlightPosition = (event: PointerEvent<HTMLDivElement>) => {
    const element = containerRef.current;
    if (!element) return;

    const rect = element.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    element.style.setProperty("--spot-x", `${x}px`);
    element.style.setProperty("--spot-y", `${y}px`);
  };

  const handlePointerEnter = (event: PointerEvent<HTMLDivElement>) => {
    if (!showImage || !canRevealColor(event)) return;
    updateSpotlightPosition(event);
    setIsSpotlightVisible(true);
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!showImage || !canRevealColor(event)) return;
    updateSpotlightPosition(event);
    if (!isSpotlightVisible) {
      setIsSpotlightVisible(true);
    }
  };

  const handlePointerLeave = () => {
    setIsSpotlightVisible(false);
  };

  return (
    <div
      ref={containerRef}
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onPointerCancel={handlePointerLeave}
      style={
        {
          "--spot-x": "50%",
          "--spot-y": "50%",
        } as CSSProperties
      }
      className="relative h-[188px] w-[188px] sm:h-[216px] sm:w-[216px] md:h-[248px] md:w-[248px] lg:h-[308px] lg:w-[308px]"
    >
      {showImage ? (
        <>
          {/* Bottom layer: grayscale portrait */}
          <Image
            src={src}
            alt={alt}
            fill
            preload
            sizes="(max-width: 639px) 188px, (max-width: 767px) 216px, (max-width: 1023px) 248px, 308px"
            style={{ filter: "grayscale(100%)" }}
            className="pointer-events-none object-contain object-bottom select-none"
            onError={() => setHasError(true)}
          />

          {/* Top layer: full-color portrait revealed inside cursor spotlight */}
          <Image
            src={src}
            alt=""
            aria-hidden="true"
            fill
            preload
            sizes="(max-width: 639px) 188px, (max-width: 767px) 216px, (max-width: 1023px) 248px, 308px"
            className={`portrait-color-layer pointer-events-none object-contain object-bottom select-none transition-opacity duration-300 ease-out ${
              isSpotlightVisible ? "opacity-100" : "opacity-0"
            }`}
          />
        </>
      ) : (
        <div
          role="img"
          aria-label={alt}
          className="flex h-full w-full flex-col items-center justify-between border border-line bg-surface/95 px-4 py-5 text-center"
        >
          <span className="text-[10px] font-medium tracking-[0.2em] uppercase text-muted">
            Portrait
          </span>

          <svg
            aria-hidden="true"
            viewBox="0 0 120 140"
            className="h-28 w-24 text-headline/80 sm:h-36 sm:w-28"
            fill="none"
          >
            <circle
              cx="60"
              cy="44"
              r="22"
              stroke="currentColor"
              strokeWidth="1.75"
            />
            <path
              d="M20 126c2-24 18-38 40-38s38 14 40 38"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
            />
          </svg>

          <span className="text-[11px] leading-tight text-muted">
            Add <code className="font-mono text-[10px] text-headline">christian-portrait.webp</code>
          </span>
        </div>
      )}
    </div>
  );
}

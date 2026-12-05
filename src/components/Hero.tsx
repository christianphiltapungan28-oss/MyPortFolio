import { personalInfo } from "@/data/portfolio";
import { HeroPortrait } from "./HeroPortrait";
import { HeroRotatingIntro } from "./HeroRotatingIntro";
import { Parallax } from "./Parallax";

interface HeroProps {
  portraitExists: boolean;
}

export function Hero({ portraitExists }: HeroProps) {
  return (
    <section
      id="home"
      aria-label="Introduction"
      className="relative flex min-h-[calc(100svh-4rem)] scroll-mt-16 flex-col items-center justify-center overflow-x-clip px-4 py-10 sm:px-6 md:py-14 lg:px-8"
    >
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center">
        <p className="hero-stagger hero-delay-1 text-center text-xs font-medium tracking-[0.22em] uppercase text-muted sm:text-sm">
          {personalInfo.fullName}
        </p>

        {/* Layered editorial centerpiece: headline sits behind portrait via z-index */}
        <div className="relative mt-4 grid w-full place-items-center sm:mt-6">
          <div className="hero-stagger hero-delay-1 relative z-10 col-start-1 row-start-1 w-full">
            <Parallax mode="scroll" offset={-18}>
              <h1 className="flex w-full flex-col items-center text-center font-heading text-[clamp(2.1rem,11vw,3.5rem)] leading-[0.88] font-extrabold tracking-[-0.025em] text-headline uppercase select-none sm:text-[clamp(3.6rem,10.5vw,6.75rem)] lg:text-[clamp(5.25rem,10vw,8.5rem)]">
                <span className="block whitespace-nowrap">
                  {personalInfo.heroHeadlineLines[0]}
                </span>
                <span className="block whitespace-nowrap">
                  {personalInfo.heroHeadlineLines[1]}
                </span>
              </h1>
            </Parallax>
          </div>

          <div className="hero-stagger hero-delay-2 relative z-20 col-start-1 row-start-2 -mt-3 flex items-end justify-center sm:row-start-1 sm:mt-0">
            <Parallax mode="scroll" offset={12}>
              <HeroPortrait
                src={personalInfo.portraitPath}
                alt={personalInfo.portraitAlt}
                initialExists={portraitExists}
              />
            </Parallax>
          </div>
        </div>

        <HeroRotatingIntro />

        <div className="hero-stagger hero-delay-4 mt-7 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
          <a
            href="#projects"
            className="inline-flex items-center justify-center bg-headline px-6 py-3 text-sm font-medium tracking-wide text-page transition-colors hover:bg-headline/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-headline"
          >
            View My Work
          </a>
          <a
            href="#contact"
            className="inline-flex items-center justify-center border border-headline px-6 py-3 text-sm font-medium tracking-wide text-headline transition-colors hover:bg-headline hover:text-page focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-headline"
          >
            Let’s Collaborate
          </a>
        </div>
      </div>
    </section>
  );
}

import { aboutContent, personalInfo } from "@/data/portfolio";
import { Reveal } from "./Reveal";

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-16 border-t border-line py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-12 md:gap-12">
          <div className="md:col-span-4">
            <Reveal>
              <p className="text-xs font-medium tracking-[0.2em] uppercase text-muted">
                {aboutContent.eyebrow}
              </p>
            </Reveal>
            <Reveal delayMs={90}>
              <h2
                id="about-heading"
                className="mt-3 font-heading text-2xl leading-tight font-bold tracking-tight text-headline sm:text-3xl"
              >
                {aboutContent.heading}
              </h2>
            </Reveal>
          </div>

          <div className="md:col-span-8">
            <div className="space-y-5">
              {aboutContent.paragraphs.map((paragraph, index) => (
                <Reveal key={paragraph} delayMs={index * 100}>
                  <p className="text-base leading-relaxed text-body sm:text-[17px]">
                    {paragraph}
                  </p>
                </Reveal>
              ))}
            </div>

            <Reveal delayMs={aboutContent.paragraphs.length * 100 + 50}>
              <div className="mt-8">
                <a
                  href={personalInfo.resumePath}
                  download
                  className="inline-flex items-center gap-2.5 border border-headline px-5 py-3 text-sm font-medium tracking-wide text-headline transition-colors hover:bg-headline hover:text-page focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-headline"
                >
                  <span>{aboutContent.resumeLabel}</span>
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.75}
                    className="h-4 w-4"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 4v11m0 0l-4-4m4 4l4-4M4 19h16"
                    />
                  </svg>
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

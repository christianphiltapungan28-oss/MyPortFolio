import { skillCategories } from "@/data/portfolio";
import { Reveal } from "./Reveal";

export function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="scroll-mt-16 border-t border-line py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <Reveal>
            <p className="text-xs font-medium tracking-[0.2em] uppercase text-muted">
              Skills
            </p>
          </Reveal>
          <Reveal delayMs={90}>
            <h2
              id="skills-heading"
              className="mt-3 font-heading text-2xl leading-tight font-bold tracking-tight text-headline sm:text-3xl"
            >
              Core technologies and tools across web and mobile.
            </h2>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-x-12 gap-y-12 md:grid-cols-2">
          {skillCategories.map((category, index) => (
            <Reveal key={category.title} delayMs={index * 100}>
              <div className="border-t border-headline pt-5">
                <h3 className="font-heading text-lg font-bold tracking-tight text-headline">
                  {category.title}
                </h3>
                <ul className="mt-4 divide-y divide-line border-b border-line">
                  {category.items.map((skill) => (
                    <li
                      key={skill}
                      className="py-2.5 text-sm font-medium text-body sm:text-[15px]"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

import type { ProjectItem } from "@/data/portfolio";
import { ProjectCard } from "./ProjectCard";
import { Reveal } from "./Reveal";

interface ProjectsProps {
  projects: ProjectItem[];
  screenshotAvailability: Record<string, boolean>;
}

export function Projects({ projects, screenshotAvailability }: ProjectsProps) {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="scroll-mt-16 border-t border-line py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <Reveal>
            <p className="text-xs font-medium tracking-[0.2em] uppercase text-muted">
              Projects
            </p>
          </Reveal>
          <Reveal delayMs={90}>
            <h2
              id="projects-heading"
              className="mt-3 font-heading text-2xl leading-tight font-bold tracking-tight text-headline sm:text-3xl"
            >
              Selected web and mobile work.
            </h2>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <Reveal key={project.id} delayMs={index * 100} className="h-full">
              <ProjectCard
                project={project}
                screenshotExists={Boolean(screenshotAvailability[project.id])}
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

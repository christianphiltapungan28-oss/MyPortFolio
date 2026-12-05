"use client";

import Image from "next/image";
import { useState } from "react";
import type { ProjectItem } from "@/data/portfolio";
import { Parallax } from "./Parallax";

interface ProjectCardProps {
  project: ProjectItem;
  screenshotExists: boolean;
}

export function ProjectCard({ project, screenshotExists }: ProjectCardProps) {
  const [hasError, setHasError] = useState(false);

  const liveUrl = project.liveUrl?.trim() ?? "";
  const githubUrl = project.githubUrl?.trim() ?? "";
  const previewHref = liveUrl || githubUrl;
  const hasLinks = Boolean(liveUrl || githubUrl);
  const showScreenshot = Boolean(project.screenshot) && screenshotExists && !hasError;

  const previewMedia =
    showScreenshot && project.screenshot ? (
      <Parallax mode="viewport" offset={10} className="relative h-full w-full">
        <Image
          src={project.screenshot}
          alt={project.screenshotAlt}
          fill
          sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
          className="scale-[1.07] object-cover grayscale transition-[transform,filter] duration-300 group-hover:scale-[1.09] group-hover:grayscale-0"
          onError={() => setHasError(true)}
        />
      </Parallax>
    ) : (
      <Parallax mode="viewport" offset={8} className="h-full w-full">
        <div
          role="img"
          aria-label={project.screenshotAlt}
          className="flex h-full w-full flex-col items-center justify-center gap-3 px-6 text-center"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 64 44"
            fill="none"
            className="h-9 w-14 text-muted/70"
          >
            <rect
              x="1.5"
              y="1.5"
              width="61"
              height="41"
              stroke="currentColor"
              strokeWidth="1.5"
            />
            <path d="M1.5 11.5h61" stroke="currentColor" strokeWidth="1.5" />
            <path
              d="M13 33l11-11 9 8 8-7 10 10"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span className="text-[11px] font-medium tracking-[0.16em] uppercase text-muted">
            {project.title} Preview
          </span>
        </div>
      </Parallax>
    );

  return (
    <article className="group flex h-full flex-col border border-line bg-page transition-colors hover:border-headline/40">
      <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-line bg-surface">
        {previewHref ? (
          <a
            href={previewHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${project.title} ${liveUrl ? "live website" : "repository"}`}
            className="block h-full w-full focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-headline"
          >
            {previewMedia}
          </a>
        ) : (
          previewMedia
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-heading text-xl font-bold tracking-tight text-headline">
          {project.title}
        </h3>

        <p className="mt-2.5 text-sm leading-relaxed text-body">
          {project.description}
        </p>

        {project.technologies.length > 0 && (
          <ul
            aria-label={`${project.title} technologies`}
            className="mt-5 flex flex-wrap gap-1.5"
          >
            {project.technologies.map((tech) => (
              <li
                key={tech}
                className="border border-line px-2.5 py-1 text-xs font-medium text-body"
              >
                {tech}
              </li>
            ))}
          </ul>
        )}

        {hasLinks && (
          <div className="mt-auto pt-6">
            <div className="flex flex-wrap items-center gap-5 border-t border-line pt-4">
              {liveUrl && (
                <a
                  href={liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-headline underline underline-offset-4 transition-opacity hover:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-headline"
                >
                  <span>Live Website</span>
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.75}
                    className="h-3.5 w-3.5"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M7 17L17 7M9 7h8v8"
                    />
                  </svg>
                </a>
              )}

              {githubUrl && (
                <a
                  href={githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-headline underline underline-offset-4 transition-opacity hover:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-headline"
                >
                  <span>GitHub</span>
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.75}
                    className="h-3.5 w-3.5"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M7 17L17 7M9 7h8v8"
                    />
                  </svg>
                </a>
              )}
            </div>
          </div>
        )}
      </div>
    </article>
  );
}

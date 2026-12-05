import { personalInfo } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="border-t border-line py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <p className="text-sm text-muted">
          {personalInfo.fullName}
        </p>

        <a
          href="#home"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-headline transition-opacity hover:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-headline"
        >
          <span>Back to top</span>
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
              d="M12 19V5m0 0l-5 5m5-5l5 5"
            />
          </svg>
        </a>
      </div>
    </footer>
  );
}

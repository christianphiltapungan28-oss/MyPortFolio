import { contactContent } from "@/data/portfolio";
import { Reveal } from "./Reveal";

export function Contact() {
  const email = contactContent.links.email.trim();
  const github = contactContent.links.github.trim();
  const linkedin = contactContent.links.linkedin.trim();

  const items = [
    email
      ? {
          label: "Email",
          value: email,
          href: `mailto:${email}`,
          external: false,
        }
      : null,
    github
      ? {
          label: "GitHub",
          value: github.replace(/^https?:\/\//, ""),
          href: github,
          external: true,
        }
      : null,
    linkedin
      ? {
          label: "LinkedIn",
          value: linkedin.replace(/^https?:\/\//, ""),
          href: linkedin,
          external: true,
        }
      : null,
  ].filter((item): item is NonNullable<typeof item> => item !== null);

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-16 border-t border-line py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-12 md:gap-12">
          <div className="md:col-span-5">
            <Reveal>
              <p className="text-xs font-medium tracking-[0.2em] uppercase text-muted">
                {contactContent.eyebrow}
              </p>
            </Reveal>
            <Reveal delayMs={90}>
              <h2
                id="contact-heading"
                className="mt-3 font-heading text-2xl leading-tight font-bold tracking-tight text-headline sm:text-3xl"
              >
                {contactContent.heading}
              </h2>
            </Reveal>
          </div>

          <div className="md:col-span-7">
            <Reveal>
              <p className="max-w-xl text-base leading-relaxed text-body sm:text-[17px]">
                {contactContent.description}
              </p>
            </Reveal>

            {items.length > 0 && (
              <ul className="mt-8 divide-y divide-line border-y border-line">
                {items.map((item, index) => (
                  <li key={item.label}>
                    <Reveal delayMs={index * 100}>
                      <a
                        href={item.href}
                        target={item.external ? "_blank" : undefined}
                        rel={item.external ? "noopener noreferrer" : undefined}
                        className="group flex items-center justify-between gap-4 py-4 transition-colors hover:text-headline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-headline"
                      >
                        <span className="text-xs font-medium tracking-[0.18em] uppercase text-muted">
                          {item.label}
                        </span>
                        <span className="flex items-center gap-2 text-sm font-medium text-headline sm:text-base">
                          <span className="underline decoration-line underline-offset-4 transition-colors group-hover:decoration-headline">
                            {item.value}
                          </span>
                          <svg
                            aria-hidden="true"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth={1.75}
                            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M7 17L17 7M9 7h8v8"
                            />
                          </svg>
                        </span>
                      </a>
                    </Reveal>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

import { ArrowUpRight } from "lucide-react";
import { certifications, education } from "@/data/education";

export default function Education() {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="flex min-h-dvh snap-start snap-always flex-col justify-center pt-20 pb-5 sm:pt-24"
    >
      <div className="mx-auto w-full max-w-360 px-5 sm:px-8 lg:px-12">
        <p className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.24em] text-ink dark:text-muted">
          <span aria-hidden="true" className="h-px w-7 bg-accent" />
          Education &amp; Certifications
        </p>
        <h2
          id="education-heading"
          className="mt-3 font-heading text-[clamp(1.5rem,3.3vw,3.1875rem)] leading-[1.05] font-semibold tracking-tight"
        >
          My{" "}
          <em className="font-serif font-normal tracking-normal text-accent">
            academic
          </em>{" "}
          journey.
        </h2>
        <div className="mt-5 grid gap-4 border-l border-ink/15 pl-5 sm:pl-8 [&>article]:relative [&>article]:rounded-2xl [&>article]:border [&>article]:border-line [&>article]:p-4 sm:[&>article]:p-7">
          <article>
            <span
              aria-hidden="true"
              className="absolute top-5 -left-7 size-3 rounded-full border-2 border-accent bg-paper sm:-left-10"
            />
            <div className="flex flex-wrap items-start justify-between gap-3">
              <h3 className="font-display text-xl font-semibold tracking-tight sm:text-3xl">
                {education.institution}
              </h3>
              <span className="rounded-full bg-ink px-4 py-1.5 font-mono text-[11px] tracking-widest text-paper uppercase">
                {education.time}
              </span>
            </div>
            <p className="mt-2 font-serif text-lg leading-tight text-accent italic sm:text-xl">
              {education.degree}
            </p>
          </article>
          <article>
            <span
              aria-hidden="true"
              className="absolute top-5 -left-7 size-3 rounded-full border-2 border-accent bg-paper sm:-left-10"
            />
            <h3 className="font-display text-xl font-semibold tracking-tight sm:text-3xl">
              Certifications
            </h3>
            <ul className="mt-3 divide-y divide-line">
              {certifications.map(({ title, issuer, url }) => (
                <li key={url}>
                  <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 py-3 text-sm hover:text-accent sm:text-base"
                  >
                    <span className="rounded-full bg-ink/5 px-3 py-1 font-mono text-xs">
                      {issuer}
                    </span>
                    {title}
                    <ArrowUpRight
                      aria-hidden="true"
                      className="ml-auto shrink-0 text-accent"
                      size={18}
                    />
                    <span className="sr-only">
                      Open certificate in a new tab
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}

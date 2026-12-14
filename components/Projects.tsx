import { ArrowUpRight } from "lucide-react";
import { projects } from "@/data/projects";

export default function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="flex min-h-dvh snap-start snap-always flex-col justify-center pt-20 pb-6 sm:pt-24"
    >
      <div className="mx-auto w-full max-w-360 px-5 sm:px-8 lg:px-12">
        <p className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.24em] text-ink dark:text-muted">
          <span aria-hidden="true" className="h-px w-7 bg-accent" />
          Projects
        </p>
        <h2
          id="projects-heading"
          className="mt-3 font-heading text-[clamp(1.5rem,3.3vw,3.1875rem)] leading-[1.05] font-semibold tracking-tight"
        >
          What I’ve{" "}
          <em className="font-serif font-normal tracking-normal text-accent">
            built
          </em>{" "}
          along the way.
        </h2>
        <div className="mt-6 divide-y divide-line border-y border-line sm:mt-10">
          {projects.map(({ title, subtitle, points, tags, repository }) => (
            <article
              key={title}
              className="grid gap-3 py-5 sm:py-8 md:grid-cols-[2fr_3fr] md:gap-10"
            >
              <div>
                <h3 className="font-display text-xl font-semibold leading-tight tracking-tight sm:text-3xl">
                  {title}
                </h3>
                <p className="mt-1 font-serif text-lg leading-tight text-accent italic sm:text-xl">
                  {subtitle}
                </p>
                {repository && (
                  <a
                    href={repository}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1 font-mono text-xs tracking-wider uppercase hover:text-accent"
                    aria-label={`View ${title} on GitHub (opens in a new tab)`}
                  >
                    GitHub <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                )}
              </div>
              <div>
                <ul className="list-disc space-y-2 pl-4 text-sm leading-5 marker:text-accent dark:text-muted lg:text-base">
                  {points.map((point) => (
                    <li key={point} className="text-justify">
                      {point}
                    </li>
                  ))}
                </ul>
                <ul
                  className="mt-3 flex flex-wrap gap-2"
                  aria-label="Technologies used"
                >
                  {tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-full bg-ink/5 px-3 py-1 font-mono text-[10px] tracking-wide uppercase dark:text-muted sm:text-[11px]"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

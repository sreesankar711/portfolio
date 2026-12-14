import { skillGroups } from "@/data/skills";

export default function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="flex min-h-dvh snap-start snap-always flex-col justify-center pt-20 pb-6 sm:pt-24 sm:pb-10"
    >
      <div className="mx-auto w-full max-w-360 px-5 sm:px-8 lg:px-12">
        <p className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.24em] text-ink dark:text-muted">
          <span aria-hidden="true" className="h-px w-7 bg-accent" />
          Technical skills
        </p>
        <h2
          id="skills-heading"
          className="mt-3 mb-[clamp(1.25rem,4dvh,3rem)] font-display text-[clamp(1.5rem,3.3vw,3.1875rem)] font-semibold leading-[1.05] tracking-tight text-balance"
        >
          A toolkit built for{" "}
          <em className="font-serif font-normal tracking-normal text-accent">
            production
          </em>{" "}
          systems.
        </h2>
        <dl className="divide-y divide-line border-y border-line">
          {skillGroups.map(({ title, items }, index) => (
            <div
              key={title}
              className="grid gap-1 py-2 md:grid-cols-[30%_1fr] md:items-baseline md:gap-5 md:py-[clamp(0.75rem,2dvh,1.75rem)]"
            >
              <dt className="flex items-baseline gap-3 font-display font-semibold lg:gap-5 lg:text-xl">
                <span
                  aria-hidden="true"
                  className="font-mono text-xs font-normal text-accent"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                {title}
              </dt>
              <dd>
                <ul className="flex flex-wrap gap-x-2.5 text-sm leading-5 text-ink dark:text-muted md:gap-x-3 md:leading-relaxed lg:text-base">
                  {items.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-1.5 md:gap-3"
                    >
                      <span
                        aria-hidden="true"
                        className="size-1 shrink-0 rounded-full bg-accent/75"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

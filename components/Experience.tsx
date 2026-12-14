import { experience } from "@/data/experience";

export default function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="flex min-h-dvh snap-start snap-always flex-col justify-center pt-20 pb-5 max-sm:[@media(max-height:630px)]:py-0 max-sm:[@media(max-height:630px)]:pt-16 sm:pt-24 sm:pb-5"
    >
      <div className="mx-auto w-full max-w-360 px-5 sm:px-8 lg:px-12">
        <p className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.24em] text-ink dark:text-muted">
          <span aria-hidden="true" className="h-px w-7 bg-accent" />
          Experience
        </p>
        <h2
          id="experience-heading"
          className="mt-3 font-heading text-[clamp(1.5rem,3.3vw,3.1875rem)] leading-[1.05] font-semibold tracking-tight"
        >
          Where I’ve{" "}
          <em className="font-serif font-normal tracking-normal text-accent">
            worked
          </em>{" "}
          &amp; learned.
        </h2>

        <ol className="relative mt-5 space-y-4 before:absolute before:inset-y-0 before:left-[5.5px] before:w-px before:bg-ink/15 sm:before:left-1.75 [@media(max-height:780px)]:mt-3 [@media(max-height:780px)]:space-y-3">
          {experience.map(
            ({ company, role, period, points, summary, tags }) => (
              <li key={company} className="relative pl-5 sm:pl-8">
                <span
                  aria-hidden="true"
                  className="absolute top-5 left-0 size-3 rounded-full border-2 border-accent bg-paper sm:size-3.75 sm:border-[3px]"
                />
                <article className="rounded-2xl border border-line bg-paper p-3 sm:px-6 sm:py-[clamp(0.75rem,calc(6dvh-2rem),2rem)] lg:px-8">
                  <header className="flex items-start justify-between gap-1">
                    <div>
                      <h3 className="font-display text-xl font-semibold tracking-tight sm:text-3xl [@media(min-height:900px)]:lg:text-4xl">
                        {company}
                      </h3>
                      <p className="font-serif text-lg leading-tight text-accent italic sm:text-xl">
                        {role}
                      </p>
                    </div>
                    <p className="rounded-full border border-ink bg-ink px-2 py-1 font-mono text-[9px] whitespace-nowrap text-paper uppercase sm:px-4 sm:py-1.5 sm:text-[11px] sm:tracking-[0.16em]">
                      {period}
                    </p>
                  </header>
                  {[points, summary].map((list) => (
                    <ul
                      key={list === summary ? "summary" : "details"}
                      className={`mt-2 space-y-1 text-sm leading-5 text-ink dark:text-muted sm:mt-[clamp(0.5rem,calc(5dvh-1.75rem),1.25rem)] sm:space-y-2 lg:[@media(min-height:820px)]:text-base ${list === summary ? "hidden max-sm:[@media(max-height:780px)]:block" : "max-sm:[@media(max-height:780px)]:hidden"}`}
                    >
                      {list.map((point) => (
                        <li key={point} className="flex gap-3 text-justify">
                          <span
                            aria-hidden="true"
                            className="mt-[0.55em] size-1.5 shrink-0 rotate-45 bg-accent"
                          />
                          {point}
                        </li>
                      ))}
                    </ul>
                  ))}
                  <ul
                    aria-label="Technologies used"
                    className="mt-2 flex flex-wrap gap-x-2 gap-y-1 border-t border-line pt-2 max-sm:[@media(max-height:630px)]:hidden sm:mt-3 sm:pt-3 sm:[@media(min-height:900px)]:mt-5 sm:[@media(min-height:900px)]:pt-5"
                  >
                    {tags.map((tag) => (
                      <li
                        key={tag}
                        className="font-mono text-[10px] text-ink dark:text-muted uppercase sm:rounded-full sm:bg-ink/5 sm:px-3 sm:py-1 sm:text-[11px] sm:tracking-wide"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </article>
              </li>
            ),
          )}
        </ol>
      </div>
    </section>
  );
}

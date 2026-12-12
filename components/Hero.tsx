import { profile } from "@/data/portfolio";

export default function Hero() {
  const [firstName, ...rest] = profile.name.split(" ");

  return (
    <section
      id="top"
      aria-labelledby="name"
      className="py-16 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-360 px-5 sm:px-8 lg:px-12">
        <p className="flex flex-wrap gap-x-5 gap-y-2 font-mono text-sm text-muted">
          <span>{profile.location}</span>
          <span>{profile.role}</span>
          <span>{profile.edu}</span>
        </p>
        <h1
          id="name"
          className="mt-6 font-display text-[clamp(2.5rem,12vw,10.5rem)] font-semibold uppercase leading-[0.95] tracking-tight"
        >
          <span className="block">{firstName}</span>{" "}
          <span className="block">
            {rest.join(" ")}
            <span aria-hidden="true" className="text-accent">
              .
            </span>
          </span>
        </h1>
        <div className="mt-8 grid items-center gap-6 lg:grid-cols-2">
          <p className="max-w-xl text-xl leading-relaxed text-muted">
            {profile.intro}
          </p>
          <div className="flex flex-wrap items-center gap-4 lg:justify-end">
            <a
              href="#projects"
              className="rounded-full bg-ink px-5 py-3 text-paper"
            >
              View projects
            </a>
            <a
              href={profile.resumeUrl}
              download
              className="rounded-full border border-line px-5 py-3"
            >
              Download resume
            </a>
            <a href={profile.github} className="underline hover:text-accent">
              GitHub
            </a>
            <a href={profile.linkedin} className="underline hover:text-accent">
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

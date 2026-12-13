import { profile } from "@/data/portfolio";
import { ArrowUpRight, Download, MapPin } from "lucide-react";
import { FiGithub, FiLinkedin } from "react-icons/fi";

export default function Hero() {
  const [firstName, ...rest] = profile.name.split(" ");

  return (
    <section
      id="top"
      aria-labelledby="name"
      className="pt-8 pb-16 sm:pt-10 sm:pb-24 lg:pt-12 lg:pb-32"
    >
      <div className="mx-auto max-w-360 px-5 sm:px-8 lg:px-12">
        <p className="flex flex-col items-start gap-y-2 font-mono text-[11px] uppercase tracking-[0.28em] text-muted md:flex-row md:items-center md:gap-x-3">
          <span className="inline-flex items-center gap-2">
            <MapPin size={13} className="text-accent" aria-hidden="true" />
            {profile.location}
          </span>
          <span aria-hidden="true" className="hidden text-ink/25 md:inline">
            /
          </span>
          <span>{profile.role}</span>
          <span aria-hidden="true" className="hidden text-ink/25 md:inline">
            /
          </span>
          <span className="inline-flex items-center gap-2">
            <span
              aria-hidden="true"
              className="size-2 rounded-full bg-[#0e6b5e] motion-safe:animate-pulse dark:bg-[#2dc8af]"
            />
            {profile.edu}
          </span>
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
        <div className="mt-8 flex lg:justify-end">
          <div className="flex w-full max-w-md flex-col gap-5">
            <p className="text-base leading-relaxed text-muted">
              {profile.intro}
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#experience"
                className="inline-flex h-12 items-center gap-2 rounded-full bg-ink px-4 font-mono text-xs uppercase tracking-[0.18em] text-paper transition-colors hover:bg-accent"
              >
                View Experience
                <ArrowUpRight size={15} strokeWidth={1.8} />
              </a>
              <a
                href={profile.resumeUrl}
                className="inline-flex h-12 items-center gap-2 rounded-full border border-ink/25 px-4 font-mono text-xs uppercase tracking-[0.18em] transition-colors hover:border-accent hover:text-accent"
              >
                <Download size={15} strokeWidth={1.8} />
                Resume
              </a>
              <div className="flex items-center gap-1">
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="flex size-12 items-center justify-center rounded-full border border-ink/25 transition-colors hover:border-accent hover:text-accent"
                >
                  <FiGithub size={18} strokeWidth={1.5} />
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="flex size-12 items-center justify-center rounded-full border border-ink/25 transition-colors hover:border-accent hover:text-accent"
                >
                  <FiLinkedin size={18} strokeWidth={1.5} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

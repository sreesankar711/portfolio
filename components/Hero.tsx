import { profile } from "@/data/portfolio";
import { ArrowUpRight, Download, MapPin } from "lucide-react";
import { DM_Sans } from "next/font/google";
import { FiGithub, FiLinkedin } from "react-icons/fi";

const dmSans = DM_Sans({ subsets: ["latin"], weight: "500" });

export default function Hero() {
  const [firstName, ...rest] = profile.name.split(" ");

  return (
    <section
      id="about"
      aria-labelledby="name"
      className="hero scroll-mt-16 pt-[clamp(1rem,4dvh,3rem)] [@media(max-height:780px)]:pt-4"
    >
      <div className="mx-auto max-w-360 px-5 max-sm:[--hero-gap:clamp(0.5rem,calc(9dvh-2.75rem),2.5rem)] sm:px-8 lg:px-12">
        <p className="flex flex-col items-start gap-y-2 font-mono text-[11px] font-bold uppercase tracking-[0.28em] text-muted [@media(max-height:620px)]:gap-y-1 md:flex-row md:items-center md:gap-x-3">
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
          className="mt-4 font-display text-base font-semibold uppercase leading-[0.88] tracking-[-0.02em] max-sm:mt-(--hero-gap) lg:mt-6"
        >
          <span className="block pb-1 text-[clamp(3.4rem,12vw,10.5rem)]">
            {firstName}
          </span>{" "}
          <span className="block text-[clamp(3.4rem,12vw,10.5rem)]">
            {rest.join(" ")}
            <span aria-hidden="true" className="text-accent">
              .
            </span>
          </span>
        </h1>
        <div className="hero-details mt-4 flex flex-col gap-4 max-sm:mt-(--hero-gap) max-sm:gap-(--hero-gap) lg:mt-8 lg:flex-row lg:items-end lg:justify-between lg:gap-8">
          <p className="hero-statement font-heading text-[clamp(1.25rem,6.8vw,2.5rem)] font-semibold leading-[1.15] tracking-tight lg:text-[min(3.4vw,2.5rem)]">
            Making complex systems
            <br />
            work{" "}
            <em className="font-serif font-normal italic tracking-normal text-accent">
              beautifully together.
            </em>
          </p>
          <div className="hero-bio flex w-full max-w-md flex-col gap-4 max-sm:gap-(--hero-gap) lg:gap-5">
            <p
              className={`${dmSans.className} text-base leading-relaxed text-justify text-muted [@media(max-height:780px)_and_(max-width:1023px)]:text-sm`}
            >
              {profile.intro}
            </p>
            <div className="grid grid-cols-[1.35fr_1fr_auto] items-center gap-2 sm:grid-cols-[1fr_auto_auto] sm:gap-3">
              <a
                href="#experience"
                className="inline-flex h-11 items-center justify-center gap-1 rounded-full bg-ink font-mono text-[11px] uppercase tracking-wider text-paper transition-colors hover:bg-accent sm:h-12 sm:gap-2 sm:px-4 sm:text-xs sm:tracking-[0.18em]"
              >
                <span>
                  <span className="hidden sm:inline">View </span>Experience
                </span>
                <ArrowUpRight
                  className="max-[375px]:hidden"
                  size={15}
                  strokeWidth={1.8}
                />
              </a>
              <a
                href={profile.resumeUrl}
                className="inline-flex h-11 items-center justify-center gap-1 rounded-full border border-ink/25 font-mono text-[11px] uppercase tracking-wider transition-colors hover:border-accent hover:text-accent sm:h-12 sm:gap-2 sm:px-4 sm:text-xs sm:tracking-[0.18em]"
              >
                <Download
                  className="max-[375px]:hidden"
                  size={15}
                  strokeWidth={1.8}
                />
                Resume
              </a>
              <div className="flex items-center gap-2 max-sm:[&>a]:size-11 sm:gap-3">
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

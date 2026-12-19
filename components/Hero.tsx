import { profile } from "@/data/portfolio";
import { ArrowUpRight, Download, MapPin } from "lucide-react";
import { DM_Sans } from "next/font/google";
import { FiGithub, FiLinkedin } from "react-icons/fi";

const dmSans = DM_Sans({ subsets: ["latin"], weight: "500" });

function AvailabilityBadge() {
  return (
    <a
      href="#contact"
      aria-label="Open to work — get in touch"
      className="group absolute right-0 bottom-[51%] size-[clamp(4rem,19vw,6rem)] -rotate-12 rounded-full text-accent outline-offset-4 motion-safe:transition-transform motion-safe:duration-300 motion-safe:hover:rotate-0 motion-safe:hover:scale-105 motion-safe:focus-visible:rotate-0 sm:top-1/2 sm:right-[6%] sm:size-[clamp(6rem,14vw,11rem)] sm:-translate-y-1/2"
    >
      <svg viewBox="0 0 164 164" aria-hidden="true" className="size-full">
        {/* A ring of rounded dashes forms the scalloped edge. */}
        <circle
          cx="82" cy="82" r="72" pathLength="32"
          fill="currentColor" stroke="currentColor" strokeWidth="17"
          strokeLinecap="round" strokeDasharray="0 1"
        />
        <g className="text-paper" fill="currentColor">
          <circle cx="82" cy="82" r="69" fill="none" stroke="currentColor" strokeWidth="1.4" />
          <defs>
            <path id="availability-arc" d="M26 74 Q82 -4 138 74" />
          </defs>
          <text className="font-mono font-bold" fontSize="18" letterSpacing="2" textAnchor="middle">
            <textPath href="#availability-arc" startOffset="50%">OPEN TO</textPath>
          </text>
          <text x="80" y="105" textAnchor="middle" className="font-serif italic" fontSize="64" letterSpacing="-2">
            Work
          </text>
          <path d="M45 115l2 6 6 2-6 2-2 6-2-6-6-2 6-2zm74 0 2 6 6 2-6 2-2 6-2-6-6-2 6-2z" />
          <ArrowUpRight
            x="66" y="111" size={32} strokeWidth={2}
            className="motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
          />
        </g>
      </svg>
    </a>
  );
}

export default function Hero() {
  const [firstName, ...rest] = profile.name.split(" ");
  const openToWork = process.env.OPEN_TO_WORK === "true";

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
        <div className="hero-name relative mt-4 max-sm:mt-(--hero-gap) lg:mt-6">
          <h1
            id="name"
            className="font-display text-[clamp(min(3.4rem,15vw),12vw,10.5rem)] font-semibold uppercase leading-[0.88] tracking-[-0.02rem]"
          >
            <span className="block pb-1">{firstName}</span>{" "}
            <span className="block">
              {rest.join(" ")}
              <span aria-hidden="true" className="text-accent">
                .
              </span>
            </span>
          </h1>
          {openToWork && <AvailabilityBadge />}
        </div>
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

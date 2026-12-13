import { Asterisk } from "lucide-react";
import { technologies } from "@/data/portfolio";

export default function Marquee() {
  const row = (hidden: boolean) => (
    <div
      className={
        hidden
          ? "flex shrink-0 items-center motion-reduce:hidden"
          : "flex shrink-0 items-center motion-reduce:flex-wrap motion-reduce:justify-center"
      }
      aria-hidden={hidden || undefined}
    >
      {technologies.map((item) => (
        <span key={item} className="flex items-center">
          <span className="whitespace-nowrap px-6 font-display text-lg font-medium uppercase tracking-wide text-bone sm:text-xl">
            {item}
          </span>
          <Asterisk
            size={20}
            className="shrink-0 text-accent"
            aria-hidden="true"
          />
        </span>
      ))}
    </div>
  );
  return (
    <div
      className="overflow-hidden bg-night py-4"
      role="marquee"
      aria-label="Technologies"
    >
      <div className="flex w-max animate-marquee hover:[animation-play-state:paused] motion-reduce:block motion-reduce:w-full motion-reduce:animate-none">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}

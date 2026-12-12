import { technologies } from "@/data/portfolio";

export default function Marquee() {
  return (
    <div className="bg-[#0a0a0a] text-[#f7f3ec]">
      <ul
        aria-label="Technologies"
        className="mx-auto flex max-w-360 flex-wrap justify-center gap-x-8 gap-y-3 px-5 py-5 font-mono text-sm"
      >
        {technologies.map((technology) => (
          <li key={technology}>{technology}</li>
        ))}
      </ul>
    </div>
  );
}

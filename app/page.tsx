import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import { navLinks } from "@/data/portfolio";
import Marquee from "@/components/Marquee";
import SectionScroll from "@/components/SectionScroll";

export default function Home() {
  const sections = navLinks.filter(({ id }) => id !== "about");

  return (
    <>
      <Navbar />
      <SectionScroll />
      <main id="main" tabIndex={-1}>
        <div
          id="top"
          className="flex min-h-dvh snap-start snap-always flex-col pt-16"
        >
          <Hero />
          <div className="flex flex-1 flex-col justify-center py-2 [@media(max-height:600px)]:py-1">
            <Marquee />
          </div>
        </div>
        {sections.map(({ id, label }, index) => (
          <section
            key={id}
            id={id}
            className={`min-h-dvh snap-start snap-always pt-24 pb-16 lg:pt-28 ${index > 0 ? "border-t border-line" : ""}`}
          >
            <div className="mx-auto max-w-360 px-5 sm:px-8 lg:px-12">
              <h2 className="font-display text-3xl font-semibold">{label}</h2>
            </div>
          </section>
        ))}
      </main>
    </>
  );
}

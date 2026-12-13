import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import { navLinks } from "@/data/portfolio";
import Marquee from "@/components/Marquee";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="pt-16" id="main" tabIndex={-1}>
        <Hero />
        <Marquee />
        {navLinks.map(({ id, label }) => (
          <section
            key={id}
            id={id}
            className="min-h-80 border-t border-line py-16"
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

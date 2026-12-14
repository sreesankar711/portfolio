import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import Marquee from "@/components/Marquee";
import SectionScroll from "@/components/SectionScroll";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Education from "@/components/Education";
import Contact from "@/components/Contact";

export default function Home() {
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
        <Skills />
        <Experience />
        <Projects />
        <Education />
        <Contact />
      </main>
    </>
  );
}

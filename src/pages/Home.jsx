import HeroSection from "./HeroSection";
import About from "./About";
import Experience from "./Experience";
import Projects from "./Projects";
import Skills from "./Skills";
import Contact from "./Contact";

export default function Home() {
  return (
    <main className="flex flex-col gap-32 md:gap-40">
      <HeroSection />
      <About />
      <Experience />
      <Projects />
      <Skills />
      <Contact />
    </main>
  );
}

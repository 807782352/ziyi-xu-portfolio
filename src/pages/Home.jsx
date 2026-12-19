import About from "./About";
import HeroSection from "./HeroSection";
import MileStone from "./Milestone";
import Project from "./Project";
import Skill from "./Skill";
import Contact from "./Contact";
import Footer from "./Footer";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col bg-slate-950" id="home">
      <div className="container mx-auto mt-[100px] flex w-10/12 flex-col items-center justify-around gap-[100px] px-6 py-20">
        <HeroSection />
        <About />
        <Skill />
        <MileStone />
        <Project />
        <Contact />
        <Footer />
      </div>
    </main>
  );
}

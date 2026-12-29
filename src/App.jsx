import { Navbar } from "@/layout/Navbar";
import { Hero } from "@/sections/Hero";
import { Projects } from "@/sections/Projects";
import { Skills } from "@/sections/Skills";
import { Education, Achievements, CodingProfiles } from "@/sections/Background";
import { About } from "@/sections/About";
import { Certificates } from "@/sections/Certificates";
import { Contact } from "@/sections/Contact";
import { Footer } from "@/layout/Footer";
import { useMotion } from "@/useMotion";

export default function App() {
  const { motion, toggleMotion } = useMotion();
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Navbar />
      <main id="main">
        <Hero motion={motion} toggleMotion={toggleMotion} />
        <About />
        <Education />
        <Skills />
        <Projects />
        <Achievements />
        <CodingProfiles />
        <Certificates />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

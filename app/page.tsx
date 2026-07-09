import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import SectionDivider from "@/components/SectionDivider";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <div className="aurora" />

      <Navbar />

      <Hero />

      <SectionDivider />
      <About />

      <SectionDivider />
      <Skills />

      <SectionDivider />
      <Projects />

      <SectionDivider />
      <Contact />

      <Footer />
    </>
  );
}
import { Navbar } from "../components/site/Navbar";
import { Hero } from "../components/site/Hero";
import { About } from "../components/site/About";
import { Skills } from "../components/site/Skills";
import { Experience } from "../components/site/Experience";
import { Education } from "../components/site/Education";
import { Projects } from "../components/site/Projects";
import { Contact } from "../components/site/Contact";
import { Footer } from "../components/site/Footer";

export default function Index() {
  return (
    <div className="bg-[#f7f7f7]">
      <Navbar />
      <main className="pt-[72px]">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Education />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

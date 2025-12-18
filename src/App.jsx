import React, { useEffect, useCallback } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Research from "./components/Research";
import Skills from "./components/Skills";
import Leadership from "./components/Leadership";
import Achievements from "./components/Achievements";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { useActiveSection } from "./components/useActiveSection";

const sections = [
  "home",
  "about",
  "experience",
  "projects",
  "research",
  "skills",
  "leadership",
  "achievements",
  "contact",
];

function App() {
  const { activeSection, registerSectionRef } = useActiveSection(sections);

  const scrollToSection = useCallback((id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  useEffect(() => {
    // Ensure we start at the top on initial load
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="app">
      <Navbar
        sections={sections}
        activeSection={activeSection}
        onNavClick={scrollToSection}
      />
      <main>
        <Hero
          registerRef={registerSectionRef("home")}
          onViewProjects={() => scrollToSection("projects")}
        />
        <About registerRef={registerSectionRef("about")} />
        <Experience registerRef={registerSectionRef("experience")} />
        <Projects registerRef={registerSectionRef("projects")} />
        <Research registerRef={registerSectionRef("research")} />
        <Skills registerRef={registerSectionRef("skills")} />
        <Leadership registerRef={registerSectionRef("leadership")} />
        <Achievements registerRef={registerSectionRef("achievements")} />
        <Contact registerRef={registerSectionRef("contact")} />
      </main>
      <Footer />
    </div>
  );
}

export default App;



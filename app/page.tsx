"use client";
import { useRef } from "react";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";

export default function Home() {
  const projectsRef = useRef<HTMLElement>(null);
  
  const scrollToProjects = () => {
    projectsRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <main className="overflow-hidden">
      <Hero onScrollToProjects={scrollToProjects} />
      <About />
      <Skills />
      <Projects ref={projectsRef} />
    </main>
  );
}
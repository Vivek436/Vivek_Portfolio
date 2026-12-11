import { useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { initSmoothScroll, lockScroll, ScrollTrigger } from "./lib/scroll";
import Preloader from "./components/Preloader";
import Cursor from "./components/Cursor";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import GithubActivity from "./components/GithubActivity";
import Resume from "./components/Resume";
import Contact from "./components/Contact";

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => initSmoothScroll(), []);

  useEffect(() => {
    lockScroll(loading);
    if (!loading) {
      window.scrollTo(0, 0);
      // Layout settles after the preloader leaves — recompute trigger positions.
      requestAnimationFrame(() => ScrollTrigger.refresh());
    }
  }, [loading]);

  return (
    <>
      <AnimatePresence mode="wait">
        {loading && <Preloader key="pre" onDone={() => setLoading(false)} />}
      </AnimatePresence>

      <div className="grain" aria-hidden="true" />
      <Cursor />
      <Navbar ready={!loading} />

      <main>
        <Hero ready={!loading} />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <GithubActivity />
        <Resume />
        <Contact />
      </main>
    </>
  );
}

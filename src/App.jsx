import { useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { initSmoothScroll, lockScroll, prefersReducedMotion, ScrollTrigger } from "./lib/scroll";
// Folder is "Components" (capital C) — import paths must match exactly, or the
// build breaks on case-sensitive systems like Vercel/Linux.
import Preloader from "./Components/Preloader";
import Cursor from "./Components/Cursor";
import Navbar from "./Components/Navbar";
import Hero from "./Components/Hero";
import About from "./Components/About";
import Skills from "./Components/Skills";
import Experience from "./Components/Experience";
import Projects from "./Components/Projects";
import Testimonials from "./Components/Testimonials";
import GithubActivity from "./Components/GithubActivity";
import Notes from "./Components/Notes";
import Resume from "./Components/Resume";
import Contact from "./Components/Contact";

const SEEN_KEY = "preloader-seen";

// Show the intro once per browser session — repeat visits and reloads go
// straight to the content.
function shouldShowPreloader() {
  if (prefersReducedMotion()) return false;
  try {
    return !sessionStorage.getItem(SEEN_KEY);
  } catch {
    return true;
  }
}

export default function App() {
  const [loading, setLoading] = useState(shouldShowPreloader);

  useEffect(() => initSmoothScroll(), []);

  useEffect(() => {
    lockScroll(loading);
    if (!loading) {
      try {
        sessionStorage.setItem(SEEN_KEY, "1");
      } catch {
        /* ignore */
      }
      // Layout settles after the preloader leaves — recompute trigger positions.
      requestAnimationFrame(() => ScrollTrigger.refresh());
    }
  }, [loading]);

  return (
    <>
      <AnimatePresence mode="wait">
        {loading && (
          <Preloader
            key="pre"
            onDone={() => {
              window.scrollTo(0, 0);
              setLoading(false);
            }}
          />
        )}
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
        <Testimonials />
        <GithubActivity />
        <Notes />
        <Resume />
        <Contact />
      </main>
    </>
  );
}

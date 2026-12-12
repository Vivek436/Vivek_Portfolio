import { useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { initSmoothScroll, lockScroll, prefersReducedMotion, ScrollTrigger } from "./lib/scroll";
// Folder is "components" (capital C) — import paths must match exactly, or the
// build breaks on case-sensitive systems like Vercel/Linux.
import Preloader from "./components/Preloader";
import Cursor from "./components/Cursor";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Testimonials from "./components/Testimonials";
import GithubActivity from "./components/GithubActivity";
import Notes from "./components/Notes";
import Resume from "./components/Resume";
import Contact from "./components/Contact";

const SEEN_KEY = "preloader-seen";

// Show the intro once per browser session — repeat visits and reloads go
// straight to the content.s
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

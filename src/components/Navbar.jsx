import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { scrollTo, lockScroll } from "../lib/scroll";
import { FiMoon, FiSun, FiMousePointer } from "react-icons/fi";
import { socials } from "../data";
import { toggleTheme, useTheme } from "../lib/theme";

const links = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Journey" },
  { id: "work", label: "Work" },
  { id: "notes", label: "Notes" },
  { id: "resume", label: "Resume" },
  { id: "contact", label: "Contact" },
];

export default function Navbar({ ready, cursorMode = "custom", onCursorModeChange }) {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const [cursorMenuOpen, setCursorMenuOpen] = useState(false);
  const theme = useTheme();

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(y > prev && y > 300 && !open);
    setScrolled(y > 40);
  });

  // Highlight the link of the section currently in view..
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    links.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (ready) lockScroll(open);
  }, [open, ready]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") {
        setOpen(false);
        setCursorMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const go = (e, id) => {
    e.preventDefault();
    setOpen(false);
    // Wait a tick so scroll is unlocked before scrolling.
    setTimeout(() => scrollTo(id === "top" ? 0 : `#${id}`), open ? 350 : 0);
  };

  return (
    <>
      <motion.header
        className={`nav ${scrolled ? "nav--scrolled" : ""}`}
        initial={{ y: -100 }}
        animate={{ y: ready && !hidden ? 0 : -100 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        <a href="#top" className="nav__logo" onClick={(e) => go(e, "top")} aria-label="Back to top">
          VS<span>.</span>
        </a>

        <nav className="nav__links" aria-label="Primary">
          {links.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              onClick={(e) => go(e, l.id)}
              className={active === l.id ? "is-active" : ""}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="nav__end">
          <div className="cursor-control">
            <button
              className={`cursor-toggle ${cursorMenuOpen ? "is-open" : ""}`}
              onClick={() => setCursorMenuOpen((value) => !value)}
              aria-label="Choose cursor style"
              aria-haspopup="menu"
              aria-expanded={cursorMenuOpen}
              title={`Cursor: ${cursorMode === "custom" ? "Custom" : "Normal"}`}
            >
              <FiMousePointer />
            </button>
            <AnimatePresence>
              {cursorMenuOpen && (
                <motion.div
                  className="cursor-menu"
                  role="menu"
                  initial={{ opacity: 0, y: 8, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.96 }}
                  transition={{ duration: 0.18 }}
                >
                  <span className="cursor-menu__label">CURSOR STYLE</span>
                  <button
                    role="menuitemradio"
                    aria-checked={cursorMode === "normal"}
                    className={cursorMode === "normal" ? "is-selected" : ""}
                    onClick={() => { onCursorModeChange?.("normal"); setCursorMenuOpen(false); }}
                  >
                    <span className="cursor-preview cursor-preview--normal" />
                    Normal cursor
                    {cursorMode === "normal" && <span className="cursor-menu__check">✓</span>}
                  </button>
                  <button
                    role="menuitemradio"
                    aria-checked={cursorMode === "custom"}
                    className={cursorMode === "custom" ? "is-selected" : ""}
                    onClick={() => { onCursorModeChange?.("custom"); setCursorMenuOpen(false); }}
                  >
                    <span className="cursor-preview cursor-preview--custom" />
                    Custom cursor
                    {cursorMode === "custom" && <span className="cursor-menu__check">✓</span>}
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <button
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
            title={theme === "dark" ? "Light mode" : "Dark mode"}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={theme}
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.25 }}
              >
                {theme === "dark" ? <FiSun /> : <FiMoon />}
              </motion.span>
            </AnimatePresence>
          </button>

          <a href="#contact" className="nav__cta" onClick={(e) => go(e, "contact")}>
            <span className="pulse-dot" /> Let's talk
          </a>

          <button
            className={`nav__burger ${open ? "is-open" : ""}`}
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            <span />
            <span />
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="menu"
            initial={{ clipPath: "circle(0% at calc(100% - 40px) 36px)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 40px) 36px)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 40px) 36px)" }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          >
            <nav className="menu__links" aria-label="Mobile">
              {links.map((l, i) => (
                <motion.a
                  key={l.id}
                  href={`#${l.id}`}
                  onClick={(e) => go(e, l.id)}
                  initial={{ y: 60, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.2 + i * 0.06, duration: 0.5 }}
                >
                  <span>0{i + 1}</span>
                  {l.label}
                </motion.a>
              ))}
            </nav>
            <div className="menu__socials">
              {socials.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noreferrer">
                  {s.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

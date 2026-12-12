import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import { useGSAP } from "@gsap/react";
import { gsap, scrollTo } from "../lib/scroll";
import { profile } from "../data";
import Magnetic from "./Magnetic";
// Same (latest) resume as the Resume section — one file, bundled once..
import resumePdf from "../assets/Projects/Vivek Sharma - Resume.pdf";

function useClock() {
  const fmt = () =>
    new Intl.DateTimeFormat("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
      timeZone: "Asia/Kolkata",
    }).format(new Date());
  const [time, setTime] = useState(fmt);
  useEffect(() => {
    const id = setInterval(() => setTime(fmt()), 10_000);
    return () => clearInterval(id);
  }, []);
  return time;
}

function RoleRotator({ roles }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI((n) => (n + 1) % roles.length), 2400);
    return () => clearInterval(id);
  }, [roles.length]);
  return (
    <span className="role-rotator">
      <AnimatePresence mode="wait">
        <motion.span
          key={roles[i]}
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          {roles[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

const Letters = ({ word }) =>
  word.split("").map((ch, i) => (
    <span className="char" key={i}>
      {ch}
    </span>
  ));

export default function Hero({ ready }) {
  const root = useRef(null);
  const time = useClock();

  // Glow that trails the pointer.
  const mx = useSpring(useMotionValue(-400), { stiffness: 60, damping: 20 });
  const my = useSpring(useMotionValue(-400), { stiffness: 60, damping: 20 });
  const onMove = (e) => {
    const r = root.current.getBoundingClientRect();
    mx.set(e.clientX - r.left - 300);
    my.set(e.clientY - r.top - 300);
  };

  useGSAP(
    () => {
      if (!ready) return;
      const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
      tl.from(".hero__name .char", { yPercent: 115, duration: 1.3, stagger: 0.045 })
        .from(".hero__meta > *", { y: 20, opacity: 0, duration: 0.8, stagger: 0.08 }, "-=1")
        .from(".hero__bottom > *", { y: 30, opacity: 0, duration: 0.9, stagger: 0.1 }, "-=0.8")
        .from(".hero__scroll", { opacity: 0, duration: 0.8 }, "-=0.4");

      // Parallax-out on scroll.
      gsap.to(".hero__name", {
        yPercent: -30,
        opacity: 0.15,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
      });
      gsap.to(".hero__glow", {
        scale: 1.6,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
      });
    },
    { scope: root, dependencies: [ready] }
  );

  return (
    <section id="top" ref={root} className="hero" onPointerMove={onMove}>
      <div className="hero__grid" aria-hidden="true" />
      <motion.div className="hero__glow" style={{ x: mx, y: my }} aria-hidden="true" />

      <div className="hero__meta container">
        <span>Portfolio © {new Date().getFullYear()}</span>
        <span>Based in {profile.location}</span>
        <span>
          Local time <b>{time}</b> IST
        </span>
      </div>

      <h1 className="hero__name" aria-label={profile.name}>
        <span className="hero__line">
          <Letters word={profile.firstName.toUpperCase()} />
        </span>
        <span className="hero__line hero__line--outline">
          <Letters word={profile.lastName.toUpperCase()} />
          <span className="char hero__star" aria-hidden="true">
            ✳
          </span>
        </span>
      </h1>

      <div className="hero__bottom container">
        <div className="hero__intro">
          <p className="hero__role">
            I'm a <RoleRotator roles={profile.roles} />
          </p>
          <p className="hero__tagline">{profile.tagline}</p>
        </div>

        <div className="hero__actions">
          {profile.available && (
            <span className="status-pill">
              <span className="pulse-dot" /> Open to opportunities
            </span>
          )}
          <div className="hero__buttons">
            <Magnetic>
              <a
                href="#work"
                className="btn btn--primary"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo("#work");
                }}
              >
                View my work <span aria-hidden="true">↘</span>
              </a>
            </Magnetic>
            <Magnetic>
              <a href={resumePdf} download="Vivek_Sharma_Resume.pdf" className="btn btn--ghost">
                Download CV <span aria-hidden="true">↓</span>
              </a>
            </Magnetic>
          </div>
        </div>
      </div>

      <div className="hero__scroll" aria-hidden="true">
        <span>Scroll</span>
        <i />
      </div>
    </section>
  );
}

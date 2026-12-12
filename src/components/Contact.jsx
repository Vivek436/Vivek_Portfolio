import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { FiArrowUpRight, FiCopy, FiCheck } from "react-icons/fi";
import { profile, socials } from "../data";
import { scrollTo } from "../lib/scroll";
import Magnetic from "./Magnetic";
import ContactForm from "./ContactForm";
//contact
export default function Contact() {
  const root = useRef(null);
  const [copied, setCopied] = useState(false);
  const { scrollYProgress } = useScroll({ target: root, offset: ["start end", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], ["-25%", "0%"]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <footer id="contact" ref={root} className="contact">
      <div className="contact__marquee" aria-hidden="true">
        <motion.span style={{ x }}>
          Let's work together ✳ Let's work together ✳ Let's work together ✳
        </motion.span>
      </div>

      <div className="container contact__inner">
        <div className="contact__lead">
          <p className="eyebrow">
            <span className="eyebrow__num">08</span> / Contact
          </p>
          <h2>
            Have an idea, a role,
            <br />
            or just want to say <em>hi?</em>
          </h2>
          <ContactForm />
        </div>

        <div className="contact__actions">
          <Magnetic strength={0.25}>
            <a href={`mailto:${profile.email}`} className="contact__circle" data-cursor="Say hi">
              Get in touch
              <FiArrowUpRight />
            </a>
          </Magnetic>
          <button className="contact__email" onClick={copy}>
            {profile.email}
            {copied ? <FiCheck /> : <FiCopy />}
            <span className="sr-only" aria-live="polite">
              {copied ? "Email copied" : ""}
            </span>
          </button>
        </div>
      </div>

      <div className="container contact__bottom">
        <ul className="contact__socials">
          {socials.map((s) => (
            <li key={s.label}>
              <a href={s.href} target="_blank" rel="noreferrer">
                <span>{s.label}</span>
                <small>{s.handle}</small>
                <FiArrowUpRight />
              </a>
            </li>
          ))}
        </ul>
        <div className="contact__legal">
          <span>© {new Date().getFullYear()} Vivek Sharma. Designed & built by me.</span>
          <button className="link-btn" onClick={() => scrollTo(0)}>
            Back to top ↑
          </button>
        </div>
      </div>
    </footer>
  );
}

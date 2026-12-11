import { useRef } from "react";
import { motion } from "framer-motion";
import { useGSAP } from "@gsap/react";
import { gsap } from "../lib/scroll";
import { about, stats } from "../data";
import SectionHeading from "./SectionHeading";

export default function About() {
  const root = useRef(null);

  useGSAP(
    () => {
      // Words light up one by one as you scroll through the paragraph.
      gsap.fromTo(
        ".about__text .word",
        { opacity: 0.12 },
        {
          opacity: 1,
          stagger: 0.05,
          ease: "none",
          scrollTrigger: {
            trigger: ".about__text",
            start: "top 80%",
            end: "bottom 45%",
            scrub: true,
          },
        }
      );
    },
    { scope: root }
  );

  return (
    <section id="about" ref={root} className="section about container">
      <SectionHeading index="01" label="About">
        A little about <em>me</em>
      </SectionHeading>

      <div className="about__layout">
        <p className="about__text">
          {about.split(" ").map((w, i) => (
            <span className="word" key={i}>
              {w}{" "}
            </span>
          ))}
        </p>

        <div className="about__side">
          <div className="about__stats">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                className="stat"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ delay: i * 0.1, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              >
                <span className="stat__value">{s.value}</span>
                <span className="stat__label">{s.label}</span>
              </motion.div>
            ))}
          </div>

          <motion.div
            className="now-card"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ delay: 0.3, duration: 0.7 }}
          >
            <p className="mono-label">Currently</p>
            <ul>
              <li>Building an Airbnb clone with the MERN stack</li>
              <li>Exploring React Native for mobile</li>
              <li>Looking for a full-time developer role</li>
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

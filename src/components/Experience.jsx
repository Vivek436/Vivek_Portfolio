import { useRef } from "react";
import { motion } from "framer-motion";
import { useGSAP } from "@gsap/react";
import { gsap } from "../lib/scroll";
import { experience } from "../data";
import SectionHeading from "./SectionHeading";
// Testing automatic Vercel deployment
export default function Experience() {
  const root = useRef(null);

  useGSAP(
    () => {
      // The timeline rail "draws" itself as you scroll.
      gsap.fromTo(
        ".timeline__progress",
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: { trigger: ".timeline", start: "top 70%", end: "bottom 60%", scrub: true },
        }
      );
    },
    { scope: root }
  );

  return (
    <section id="experience" ref={root} className="section container">
      <SectionHeading index="03" label="Journey">
        Experience & <em>education</em>
      </SectionHeading>

      <ol className="timeline">
        <span className="timeline__rail" aria-hidden="true">
          <span className="timeline__progress" />
        </span>
        {experience.map((item, i) => (
          <motion.li
            key={item.company}
            className="timeline__item"
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="timeline__dot" aria-hidden="true" />
            <div className="timeline__when">
              <span className="mono-label">{item.period}</span>
              <span className="timeline__place">{item.place}</span>
            </div>
            <div className="timeline__card">
              <span className="timeline__index">0{i + 1}</span>
              <h3>{item.role}</h3>
              <p className="timeline__company">{item.company}</p>
              <ul>
                {item.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
          </motion.li>
        ))}
      </ol>
    </section>
  );
}

import { motion } from "framer-motion";
import { DiJavascript1, DiReact, DiNodejs, DiMongodb, DiGit } from "react-icons/di";
import {
  SiExpress,
  SiTailwindcss,
  SiBootstrap,
  SiHtml5,
  SiCss,
  SiPostman,
  SiVercel,
  SiNetlify,
  SiJquery,
  SiAntdesign,
} from "react-icons/si";
import { TbBrandReactNative } from "react-icons/tb";
import { VscVscode } from "react-icons/vsc";
import { skillGroups } from "../data";
import SectionHeading from "./SectionHeading";

const marqueeA = [
  ["JavaScript", DiJavascript1],
  ["React", DiReact],
  ["Node.js", DiNodejs],
  ["Express", SiExpress],
  ["MongoDB", DiMongodb],
  ["React Native", TbBrandReactNative],
  ["Tailwind", SiTailwindcss],
];
const marqueeB = [
  ["HTML5", SiHtml5],
  ["CSS3", SiCss],
  ["Bootstrap", SiBootstrap],
  ["Ant Design", SiAntdesign],
  ["jQuery", SiJquery],
  ["Git", DiGit],
  ["VS Code", VscVscode],
  ["Postman", SiPostman],
  ["Vercel", SiVercel],
  ["Netlify", SiNetlify],
];

function Marquee({ items, reverse }) {
  // Content is duplicated so the CSS loop is seamless.
  const row = [...items, ...items];
  return (
    <div className={`marquee ${reverse ? "marquee--reverse" : ""}`}>
      <div className="marquee__track">
        {row.map(([name, Icon], i) => (
          <span className="marquee__item" key={i} aria-hidden={i >= items.length}>
            <Icon /> {name}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="section skills">
      <div className="container">
        <SectionHeading index="02" label="Toolkit">
          Skills & <em>stack</em>
        </SectionHeading>
      </div>

      <div className="skills__marquees">
        <Marquee items={marqueeA} />
        <Marquee items={marqueeB} reverse />
      </div>

      <div className="container skills__grid">
        {skillGroups.map((g, gi) => (
          <motion.div
            key={g.title}
            className="skill-card"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ delay: gi * 0.12, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="mono-label">0{gi + 1}</p>
            <h3>{g.title}</h3>
            <ul>
              {g.items.map((s, i) => (
                <motion.li
                  key={s}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: gi * 0.12 + i * 0.05 + 0.2 }}
                  whileHover={{ y: -3 }}
                >
                  {s}
                </motion.li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

import { lazy, Suspense } from "react";
import { motion } from "framer-motion";
import { FiDownload, FiExternalLink } from "react-icons/fi";
import resumePdf from "../assets/Projects/Vivek Sharma - Resume.pdf";
import SectionHeading from "./SectionHeading";
import Magnetic from "./Magnetic";
import LazyMount from "./LazyMount";

// pdf.js is heavy — load it only when this section scrolls near the viewport..
const ResumeViewer = lazy(() => import("./ResumeViewer"));

export default function Resume() {
  return (
    <section id="resume" className="section container resume">
      <SectionHeading index="07" label="Resume">
        The <em>paper</em> version
      </SectionHeading>

      <div className="resume__layout">
        <motion.div
          className="resume__info"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.8 }}
        >
          <p>
            Everything above, condensed into one page — internships, projects, skills and education.
            Grab a copy or open it full-size.
          </p>
          <div className="resume__buttons">
            <Magnetic>
              <a href={resumePdf} download="Vivek_Sharma_Resume.pdf" className="btn btn--primary">
                <FiDownload /> Download CV
              </a>
            </Magnetic>
            <Magnetic>
              <a href={resumePdf} target="_blank" rel="noreferrer" className="btn btn--ghost">
                <FiExternalLink /> Open in new tab
              </a>
            </Magnetic>
          </div>
        </motion.div>

        <motion.div
          className="resume__paper"
          initial={{ opacity: 0, y: 80, rotate: 3 }}
          whileInView={{ opacity: 1, y: 0, rotate: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        >
          <LazyMount fallback={<div className="resume__loading">Loading resume…</div>}>
            <Suspense fallback={<div className="resume__loading">Loading resume…</div>}>
              <ResumeViewer file={resumePdf} />
            </Suspense>
          </LazyMount>
        </motion.div>
      </div>
    </section>
  );
}

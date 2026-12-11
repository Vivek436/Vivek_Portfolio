import { motion } from "framer-motion";

const ease = [0.22, 1, 0.36, 1];

/** Numbered section label + large heading that slides up on enter.
 *  The in-view trigger sits on the wrapper: the masked inner span starts fully
 *  clipped, so an observer on it would never fire. */
export default function SectionHeading({ index, label, children }) {
  return (
    <motion.div
      className="section-heading"
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, margin: "-60px" }}
    >
      <motion.p
        className="eyebrow"
        variants={{ hidden: { opacity: 0, x: -20 }, shown: { opacity: 1, x: 0 } }}
        transition={{ duration: 0.6, ease }}
      >
        <span className="eyebrow__num">{index}</span> / {label}
      </motion.p>
      <h2 className="section-title">
        <span className="line-mask">
          <motion.span
            variants={{ hidden: { y: "110%" }, shown: { y: "0%" } }}
            transition={{ duration: 0.9, ease, delay: 0.1 }}
          >
            {children}
          </motion.span>
        </span>
      </h2>
    </motion.div>
  );
}

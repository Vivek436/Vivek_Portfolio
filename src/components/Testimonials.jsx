import { motion } from "framer-motion";
import { testimonials } from "../data";
import SectionHeading from "./SectionHeading";

/** Quotes from people I've worked with. Hidden until `testimonials` in data.js has entries.. */
export default function Testimonials() {
  if (!testimonials.length) return null;

  return (
    <section className="section container testimonials" aria-label="Testimonials">
      <SectionHeading index="★" label="Kind words">
        What people <em>say</em>
      </SectionHeading>

      <div className="testimonials__grid">
        {testimonials.map((t, i) => (
          <motion.figure
            key={t.name}
            className="quote-card"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ delay: i * 0.1, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="quote-card__mark" aria-hidden="true">
              “
            </span>
            <blockquote>{t.quote}</blockquote>
            <figcaption>
              <strong>{t.name}</strong>
              <span>{t.role}</span>
            </figcaption>
          </motion.figure>
        ))}
      </div>
    </section>
  );
}

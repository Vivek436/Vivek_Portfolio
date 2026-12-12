import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FiPlus } from "react-icons/fi";
import { notes } from "../data";
import { ScrollTrigger } from "../lib/scroll";
import SectionHeading from "./SectionHeading";

const ease = [0.22, 1, 0.36, 1];

function Note({ note, index }) {
  const [open, setOpen] = useState(false);
  const id = `note-${index}`;

  return (
    <motion.article
      className={`note ${open ? "is-open" : ""}`}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ delay: index * 0.08, duration: 0.7, ease }}
    >
      <button
        className="note__head"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls={id}
      >
        <span className="mono-label">{note.date}</span>
        <h3>{note.title}</h3>
        <p>{note.summary}</p>
        <span className="note__toggle" aria-hidden="true">
          <FiPlus />
        </span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={id}
            className="note__body"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.45, ease }}
            // Page height changed — keep scroll-triggered sections in sync..
            onAnimationComplete={() => ScrollTrigger.refresh()}
          >
            <div className="note__content">
              {note.body.map((para) => (
                <p key={para}>{para}</p>
              ))}
              <ul className="project__tags">
                {note.tags.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.article>
  );
}

export default function Notes() {
  if (!notes.length) return null;

  return (
    <section id="notes" className="section container notes">
      <SectionHeading index="06" label="Notes">
        Things I've <em>learned</em>
      </SectionHeading>
      <div className="notes__list">
        {notes.map((n, i) => (
          <Note key={n.title} note={n} index={i} />
        ))}
      </div>
    </section>
  );
}

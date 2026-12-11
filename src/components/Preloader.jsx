import { useEffect, useRef, useState } from "react";
import { motion, animate } from "framer-motion";

const words = ["Design", "Develop", "Deploy"];

export default function Preloader({ onDone }) {
  const [count, setCount] = useState(0);
  const doneRef = useRef(onDone);
  doneRef.current = onDone;

  useEffect(() => {
    let timer;
    const controls = animate(0, 100, {
      duration: 1.8,
      ease: [0.65, 0, 0.35, 1],
      onUpdate: (v) => setCount(Math.round(v)),
      onComplete: () => {
        timer = setTimeout(() => doneRef.current(), 250);
      },
    });
    return () => {
      controls.stop();
      clearTimeout(timer);
    };
  }, []);

  const wordIndex = Math.min(words.length - 1, Math.floor(count / 34));

  return (
    <motion.div
      className="preloader"
      initial={{ clipPath: "inset(0 0 0% 0)" }}
      exit={{ clipPath: "inset(0 0 100% 0)" }}
      transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
    >
      <div className="preloader__word">
        <motion.span
          key={wordIndex}
          initial={{ y: "100%" }}
          animate={{ y: "0%" }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          {words[wordIndex]}
        </motion.span>
      </div>
      <div className="preloader__count">
        {String(count).padStart(3, "0")}
        <span>%</span>
      </div>
      <div className="preloader__bar">
        <span style={{ transform: `scaleX(${count / 100})` }} />
      </div>
    </motion.div>
  );
}

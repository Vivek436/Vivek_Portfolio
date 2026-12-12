import { useRef } from "react";
import { useInView } from "framer-motion";

/** Renders children only once the box scrolls near the viewport, so heavy
 *  lazy chunks (pdf.js, the GitHub calendar) aren't downloaded on first load..
 *  `minHeight` reserves space up front to avoid layout shift. */
export default function LazyMount({ children, fallback = null, minHeight, margin = "600px" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin });
  return (
    <div ref={ref} style={{ minHeight: inView ? undefined : minHeight, width: "100%" }}>
      {inView ? children : fallback}
    </div>
  );
}

import { lazy, Suspense } from "react";
import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import LazyMount from "./LazyMount";
import { useTheme } from "../lib/theme";

// The calendar pulls in date-fns; load it only when the section is near..
const GitHubCalendar = lazy(() => import("react-github-calendar"));

const theme = {
  dark: ["#1f1f23", "#3b4a12", "#6b8a1a", "#a6d42a", "#d4ff3f"],
  light: ["#e4e4dc", "#d3ec8f", "#a9d23c", "#6f9a12", "#3f5a00"],
};

const loading = <p className="mono-label">Loading contributions…</p>;

export default function GithubActivity() {
  const mode = useTheme();
  return (
    <section className="section container github">
      <SectionHeading index="05" label="Consistency">
        Days I <em>code</em>
      </SectionHeading>
      <motion.div
        className="github__card"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.8 }}
      >
        <LazyMount fallback={loading} minHeight={160}>
          <Suspense fallback={loading}>
            <GitHubCalendar
              username="Vivek436"
              colorScheme={mode}
              theme={theme}
              blockSize={13}
              blockMargin={4}
              blockRadius={3}
              fontSize={13}
              errorMessage="Couldn't load GitHub activity right now."
            />
          </Suspense>
        </LazyMount>
      </motion.div>
    </section>
  );
}

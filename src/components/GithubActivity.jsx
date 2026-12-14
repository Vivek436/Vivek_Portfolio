import { cloneElement, lazy, Suspense, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FiGithub, FiArrowUpRight } from "react-icons/fi";
import SectionHeading from "./SectionHeading";
import LazyMount from "./LazyMount";
import { useTheme } from "../lib/theme";

// The calendar pulls in date-fns; load it only when the section is near..
const GitHubCalendar = lazy(() => import("react-github-calendar"));

const USERNAME = "Vivek436";
// Same public API react-github-calendar uses internally.
const API = `https://github-contributions-api.jogruber.de/v4/${USERNAME}?y=last`;

const theme = {
  dark: ["#1f1f23", "#3b4a12", "#6b8a1a", "#a6d42a", "#d4ff3f"],
  light: ["#e4e4dc", "#d3ec8f", "#a9d23c", "#6f9a12", "#3f5a00"],
};

const loading = <p className="mono-label">Loading contributions…</p>;

const fmtDate = (iso) =>
  new Date(iso + "T00:00:00").toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

function computeStats(days) {
  const sorted = [...days].sort((a, b) => a.date.localeCompare(b.date));
  let total = 0;
  let active = 0;
  let longest = 0;
  let run = 0;
  let best = null;
  for (const d of sorted) {
    total += d.count;
    if (d.count > 0) {
      active += 1;
      run += 1;
      longest = Math.max(longest, run);
      if (!best || d.count > best.count) best = d;
    } else {
      run = 0;
    }
  }
  // Current streak: count back from today (today itself may still be empty).
  let current = 0;
  let i = sorted.length - 1;
  if (i >= 0 && sorted[i].count === 0) i -= 1;
  for (; i >= 0 && sorted[i].count > 0; i -= 1) current += 1;
  return { total, active, longest, current, best };
}

function useContributionStats() {
  const [stats, setStats] = useState(null);
  useEffect(() => {
    let alive = true;
    fetch(API)
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((json) => alive && setStats(computeStats(json.contributions || [])))
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);
  return stats;
}

function Stat({ value, label, hint }) {
  return (
    <div className="github__stat">
      <span className="github__stat-value">{value ?? "—"}</span>
      <span className="github__stat-label">{label}</span>
      {hint && <span className="github__stat-hint">{hint}</span>}
    </div>
  );
}

// Native tooltip on every square: "3 contributions on Apr 2, 2026".
const renderBlock = (block, activity) =>
  cloneElement(
    block,
    {},
    <title>
      {`${activity.count || "No"} contribution${activity.count === 1 ? "" : "s"} on ${fmtDate(activity.date)}`}
    </title>
  );

export default function GithubActivity() {
  const mode = useTheme();
  const stats = useContributionStats();
  const plural = (n, w) => (n == null ? null : `${n} ${w}${n === 1 ? "" : "s"}`);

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
        <header className="github__head">
          <div className="github__who">
            <span className="github__icon">
              <FiGithub />
            </span>
            <div>
              <p className="github__handle">@{USERNAME}</p>
              <p className="github__sub">Contribution activity · last 12 months</p>
            </div>
          </div>
          <a
            className="github__link"
            href={`https://github.com/${USERNAME}`}
            target="_blank"
            rel="noreferrer"
          >
            View profile <FiArrowUpRight />
          </a>
        </header>

        <div className="github__stats">
          <Stat value={stats?.total} label="Contributions" hint="in the last year" />
          <Stat value={plural(stats?.current, "day")} label="Current streak" hint="keep it going" />
          <Stat value={plural(stats?.longest, "day")} label="Longest streak" hint="personal best" />
          <Stat
            value={stats?.best?.count}
            label="Best day"
            hint={stats?.best ? fmtDate(stats.best.date) : "—"}
          />
        </div>

        <div className="github__calendar">
          <LazyMount fallback={loading} minHeight={160}>
            <Suspense fallback={loading}>
              <GitHubCalendar
                username={USERNAME}
                colorScheme={mode}
                theme={theme}
                blockSize={13}
                blockMargin={4}
                blockRadius={3}
                fontSize={13}
                renderBlock={renderBlock}
                errorMessage="Couldn't load GitHub activity right now."
              />
            </Suspense>
          </LazyMount>
        </div>

        {stats && (
          <p className="github__foot">
            Active on <strong>{stats.active}</strong> of the last 365 days · hover a square for
            details
          </p>
        )}
      </motion.div>
    </section>
  );
}

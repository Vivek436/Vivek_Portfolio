
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import { motion, useInView } from "framer-motion";

import {
  DiJavascript1,
  DiReact,
  DiNodejs,
  DiMongodb,
  DiGit,
} from "react-icons/di";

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
  SiNextdotjs,
  SiRedux,
  SiReactquery,
  SiSocketdotio,
  SiJavascript,
  SiReact,
  SiNodedotjs,
  SiMongodb,
  SiGithub,
} from "react-icons/si";

import {
  TbBrandReactNative,
  TbApi,
  TbDevices,
} from "react-icons/tb";

import {
  FiCloud,
  FiDatabase,
  FiMonitor,
  FiServer,
} from "react-icons/fi";

import { VscVscode } from "react-icons/vsc";
import { skillTree } from "../data";
import SectionHeading from "./SectionHeading";

/* ================= Marquee Data ================= */

const marqueeA = [
  ["JavaScript", DiJavascript1],
  ["React", DiReact],
  ["Next.js", SiNextdotjs],
  ["Redux Toolkit", SiRedux],
  ["RTK Query", SiRedux],
  ["TanStack Query", SiReactquery],
  ["Node.js", DiNodejs],
  ["Express", SiExpress],
  ["MongoDB", DiMongodb],
  ["React Native", TbBrandReactNative],
];

const marqueeB = [
  ["Tailwind", SiTailwindcss],
  ["Socket.IO", SiSocketdotio],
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

/* ================= Marquee ================= */

function Marquee({ items, reverse }) {
  const row = [...items, ...items];

  return (
    <div className={`marquee ${reverse ? "marquee--reverse" : ""}`}>
      <div className="marquee__track">
        {row.map(([name, Icon], i) => (
          <span
            className="marquee__item"
            key={i}
            aria-hidden={i >= items.length}
          >
            <Icon /> {name}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ================= Skills Section ================= */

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

      <div className="container">
        <SkillTree />
      </div>
    </section>
  );
}

/* ================= Skill Tree ================= */

const ease = [0.22, 1, 0.36, 1];

const icons = {
  Frontend: FiMonitor,
  Backend: FiServer,
  Databases: FiDatabase,
  "DevOps & Tools": FiCloud,
  HTML5: SiHtml5,
  CSS3: SiCss,
  "Tailwind CSS": SiTailwindcss,
  Bootstrap: SiBootstrap,
  "Ant Design": SiAntdesign,
  "Responsive Design": TbDevices,
  JavaScript: SiJavascript,
  "JavaScript (ES6+)": SiJavascript,
  jQuery: SiJquery,
  "React.js": SiReact,
  React: SiReact,
  "Next.js": SiNextdotjs,
  "React Native": TbBrandReactNative,
  "Redux Toolkit": SiRedux,
  "RTK Query": SiRedux,
  "TanStack Query": SiReactquery,
  "Node.js": SiNodedotjs,
  "Express.js": SiExpress,
  "REST APIs": TbApi,
  "Socket.IO": SiSocketdotio,
  MongoDB: SiMongodb,
  "Git & GitHub": SiGithub,
  Postman: SiPostman,
  Vercel: SiVercel,
  Netlify: SiNetlify,
  "VS Code": VscVscode,
};

/* ================= Build Graph ================= */

function buildGraph(data) {
  const edges = [];
  const parentOf = {};
  const step = { r: 0 };

  let skills = 0;

  const walk = (raw, id, depth) => {
    const n = typeof raw === "string" ? { label: raw } : raw;

    const kids = n.children || [];

    const kind =
      depth === 0
        ? "root"
        : n.type || (kids.length ? "parent" : "leaf");

    if (kind === "parent" || kind === "leaf") {
      skills++;
    }

    const node = {
      id,
      label: n.label,
      kind,
      depth,
      stack: n.layout === "stack",
      children: [],
    };

    let prev = id;

    kids.forEach((c, i) => {
      const childId = `${id}-${i}`;

      const from = node.stack ? prev : id;

      parentOf[childId] = from;
      step[childId] = step[from] + 1;

      edges.push({
        from,
        parent: id,
        to: childId,
        kind: node.stack ? "line" : "curve",
      });

      node.children.push(walk(c, childId, depth + 1));

      prev = childId;
    });

    return node;
  };

  const root = walk(data, "r", 0);

  return {
    root,
    edges,
    parentOf,
    step,
    skills,
  };
}

const graph = buildGraph(skillTree);

const VERTICAL_MQ = "(max-width: 999px)";

/* ================= Wire Paths ================= */

function elbowPath(a, c, box) {
  const x1 = a.left + 22 - box.left;
  const y1 = a.bottom - box.top;

  const x2 = c.left - box.left;
  const y2 = c.top + c.height / 2 - box.top;

  const r = Math.min(
    10,
    (x2 - x1) / 2,
    Math.max(0, y2 - y1)
  );

  return `M${x1},${y1} L${x1},${y2 - r} Q${x1},${y2} ${x1 + r},${y2} L${x2},${y2}`;
}

function wirePath(edge, a, c, box) {
  const x1 = a.left + a.width / 2 - box.left;
  const y1 = a.bottom - box.top;

  const x2 = c.left + c.width / 2 - box.left;
  const y2 = c.top - box.top;

  if (edge.kind === "line") {
    return `M${x1},${y1} L${x2},${y2}`;
  }

  const k = (y2 - y1) * 0.6;

  return `M${x1},${y1} C${x1},${y1 + k} ${x2},${y2 - k} ${x2},${y2}`;
}

/* ================= Skill Tree Component ================= */

function SkillTree() {
  const board = useRef(null);
  const scroller = useRef(null);
  const pills = useRef({});

  const [paths, setPaths] = useState({});
  const [lit, setLit] = useState(null);

  const inView = useInView(board, {
    once: true,
    margin: "-120px",
  });

  // Enable drag on desktop AND touch devices.
  const canDrag = true;

  const vertical = useRef(
    window.matchMedia(VERTICAL_MQ).matches
  );

  /* ================= Measure Wires ================= */

  const measure = useCallback(() => {
    if (!board.current) return;

    const box = board.current.getBoundingClientRect();

    const next = {};

    for (const e of graph.edges) {
      const c = pills.current[e.to];

      if (vertical.current) {
        const a = pills.current[e.parent];

        if (a && c) {
          next[e.to] = elbowPath(
            a.getBoundingClientRect(),
            c.getBoundingClientRect(),
            box
          );
        }
      } else {
        const a = pills.current[e.from];

        if (a && c) {
          next[e.to] = wirePath(
            e,
            a.getBoundingClientRect(),
            c.getBoundingClientRect(),
            box
          );
        }
      }
    }

    setPaths(next);
  }, []);

  /* ================= Responsive Layout ================= */

  useEffect(() => {
    const mq = window.matchMedia(VERTICAL_MQ);

    const onChange = () => {
      vertical.current = mq.matches;
      measure();
    };

    mq.addEventListener("change", onChange);

    return () => {
      mq.removeEventListener("change", onChange);
    };
  }, [measure]);

  /* ================= Animation Frame Tracking ================= */

  const until = useRef(0);
  const raf = useRef(0);

  const trackFor = useCallback(
    (ms, exact = false) => {
      const end = performance.now() + ms;

      until.current = exact
        ? end
        : Math.max(until.current, end);

      if (raf.current) return;

      const tick = () => {
        measure();

        raf.current =
          performance.now() < until.current
            ? requestAnimationFrame(tick)
            : 0;
      };

      raf.current = requestAnimationFrame(tick);
    },
    [measure]
  );

  /* ================= Initial Measurement ================= */

  useLayoutEffect(() => {
    if (!board.current) return;

    measure();

    const ro = new ResizeObserver(measure);

    ro.observe(board.current);

    document.fonts?.ready.then(measure);

    return () => {
      ro.disconnect();
      cancelAnimationFrame(raf.current);
    };
  }, [measure]);

  useEffect(() => {
    if (inView) {
      trackFor(2600);
    }
  }, [inView, trackFor]);

  /* ================= Highlight Path ================= */

  const litPath = useMemo(() => {
    if (!lit) return null;

    const set = new Set();

    for (
      let id = lit;
      id;
      id = graph.parentOf[id]
    ) {
      set.add(id);
    }

    return set;
  }, [lit]);

  const ctx = {
    pills,
    inView,
    canDrag,
    litPath,
    setLit,
    trackFor,
  };

  return (
    <div className="skilltree">
      <div
        className="skilltree__scroller"
        ref={scroller}
      >
        <div
          className={`skilltree__board ${litPath ? "has-lit" : ""}`}
          ref={board}
        >
          <svg
            className="skilltree__wires"
            aria-hidden="true"
          >
            {graph.edges.map((e) =>
              paths[e.to] ? (
                <motion.path
                  key={e.to}
                  d={paths[e.to]}
                  className={`wire wire--${e.kind} ${
                    litPath?.has(e.to) ? "is-lit" : ""
                  }`}
                  initial={{
                    pathLength: 0,
                    opacity: 0,
                  }}
                  animate={
                    inView
                      ? {
                          pathLength: 1,
                          opacity: 1,
                        }
                      : undefined
                  }
                  transition={{
                    duration: 0.55,
                    delay: graph.step[e.to] * 0.12,
                    ease,
                  }}
                />
              ) : null
            )}
          </svg>

          <TreeNode
            node={graph.root}
            ctx={ctx}
          />
        </div>
      </div>

      {canDrag && (
        <p className="skilltree__hint">
          ✦ Drag any skill — it springs back
        </p>
      )}
    </div>
  );
}

/* ================= Tree Node ================= */

function TreeNode({ node, ctx }) {
  return (
    <div className="tn">
      <Pill
        node={node}
        ctx={ctx}
      />

      {node.children.length > 0 && (
        <div
          className={
            node.stack
              ? "tn__stack"
              : `tn__row tn__row--d${node.depth}`
          }
        >
          {node.children.map((c) => (
            <TreeNode
              key={c.id}
              node={c}
              ctx={ctx}
            />
          ))}
        </div>
      )}
    </div>
  );
}

/* ================= Draggable Pill ================= */

function Pill({ node, ctx }) {
  const Icon = icons[node.label];

  const draggable =
    ctx.canDrag && node.kind !== "root";

  const isLit = ctx.litPath?.has(node.id);

  return (
    <motion.div
      ref={(el) => {
        ctx.pills.current[node.id] = el;
      }}

      className={`pill pill--${node.kind} ${
        isLit ? "is-lit" : ""
      }`}

      initial={{
        opacity: 0,
        scale: 0.6,
      }}

      animate={
        ctx.inView
          ? {
              opacity: 1,
              scale: 1,
            }
          : undefined
      }

      transition={{
        duration: 0.5,
        delay: graph.step[node.id] * 0.12,
        ease,
      }}

      // Drag support for mouse and touch.
      drag={draggable}
      dragSnapToOrigin

      dragMomentum={false}

      dragElastic={0.15}

      dragTransition={{
        bounceStiffness: 300,
        bounceDamping: 18,
      }}

      whileDrag={{
        scale: 1.08,
        zIndex: 5,
      }}

      // Prevent browser scrolling while dragging a skill.
      style={{
        touchAction: draggable ? "none" : "auto",
        userSelect: "none",
        WebkitUserSelect: "none",
        WebkitTouchCallout: "none",
        cursor: draggable ? "grab" : "default",
      }}

      onDragStart={() => {
        ctx.trackFor(60000);
      }}

      onDragEnd={() => {
        ctx.trackFor(1200, true);
      }}

      onPointerEnter={() => {
        ctx.setLit(node.id);
      }}

      onPointerLeave={() => {
        ctx.setLit(null);
      }}

      data-cursor={draggable ? "Drag" : undefined}
    >
      {node.kind === "root" ? (
        <>
          <span
            className="pill__logo"
            aria-hidden="true"
          >
            VS
          </span>

          {node.label}

          <span className="pill__count">
            {graph.skills} skills
          </span>
        </>
      ) : (
        <>
          {Icon && (
            <Icon
              className="pill__icon"
              aria-hidden="true"
            />
          )}

          {node.label}
        </>
      )}
    </motion.div>
  );
}

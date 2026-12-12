import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useGSAP } from "@gsap/react";
import { FiGithub, FiArrowUpRight, FiLock, FiServer } from "react-icons/fi";
import { gsap } from "../lib/scroll";
import { projects } from "../data";
import SectionHeading from "./SectionHeading";

function ProjectCard({ project, index }) {
  const rx = useSpring(useMotionValue(0), { stiffness: 150, damping: 18 });
  const ry = useSpring(useMotionValue(0), { stiffness: 150, damping: 18 });
  const glareX = useTransform(ry, [-8, 8], ["0%", "100%"]);

  const onMove = (e) => {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    ry.set(px * 16);
    rx.set(-py * 16);
  };
  const reset = () => {
    rx.set(0);
    ry.set(0);
  };

  const { hue } = project;
  // Private projects have nothing to link to — render the visual as a plain box..
  const href = project.demo || project.github;
  const Visual = href ? "a" : "div";
  const initials = project.title
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2);

  return (
    <motion.article
      className="project"
      style={{ rotateX: rx, rotateY: ry, "--hue": hue }}
      onPointerMove={onMove}
      onPointerLeave={reset}
    >
      <Visual
        className={`project__visual ${project.image ? "has-shot" : ""}`}
        {...(href
          ? {
              href,
              target: "_blank",
              rel: "noreferrer",
              "data-cursor": "View",
              "aria-label": `Open ${project.title}`,
            }
          : {})}
      >
        {project.image && (
          <img
            className="project__shot"
            src={`/${project.image}`}
            width={project.width}
            height={project.height}
            alt={`Screenshot of ${project.title}`}
            loading="lazy"
            decoding="async"
          />
        )}
        <div className="project__browser">
          <span />
          <span />
          <span />
        </div>
        {!project.image && (
          <span className="project__initials">{initials}</span>
        )}
        <span className="project__num">0{index + 1}</span>
        <motion.span
          className="project__glare"
          style={{ left: glareX }}
          aria-hidden="true"
        />
      </Visual>

      <div className="project__body">
        <div className="project__head">
          <h3>{project.title}</h3>
          <span
            className={`project__status ${project.status === "In progress" ? "is-wip" : ""}`}
          >
            {project.status}
          </span>
        </div>
        <p>{project.description}</p>
        <ul className="project__tags">
          {project.tags.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        <div className="project__links">
          {project.private && (
            <span className="project__private">
              <FiLock /> Private codebase — happy to walk through it
            </span>
          )}
          {project.github && (
            <a href={project.github} target="_blank" rel="noreferrer">
              <FiGithub /> {project.api ? "Frontend" : "Code"}
            </a>
          )}
          {project.api && (
            <a href={project.api} target="_blank" rel="noreferrer">
              <FiServer /> API
            </a>
          )}
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noreferrer"
              className="is-primary"
            >
              Live demo <FiArrowUpRight />
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const root = useRef(null);
  const track = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      // Desktop: pin the section and scroll the cards horizontally.
      mm.add(
        "(min-width: 960px) and (prefers-reduced-motion: no-preference)",
        () => {
          const distance = () =>
            track.current.scrollWidth - window.innerWidth + 64;
          gsap.to(track.current, {
            x: () => -distance(),
            ease: "none",
            scrollTrigger: {
              trigger: ".work__pin",
              start: "top top",
              end: () => `+=${distance()}`,
              pin: true,
              scrub: 1,
              invalidateOnRefresh: true,
              anticipatePin: 1,
            },
          });
          gsap.to(".work__progress span", {
            scaleX: 1,
            ease: "none",
            scrollTrigger: {
              trigger: ".work__pin",
              start: "top top",
              end: () => `+=${distance()}`,
              scrub: true,
            },
          });
        },
      );
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section id="work" ref={root} className="section work">
      <div className="work__pin">
        <div className="container work__header">
          <SectionHeading index="04" label="Selected work">
            Things I've <em>built</em>
          </SectionHeading>
          <div className="work__progress" aria-hidden="true">
            <span />
          </div>
        </div>
        <div className="work__track" ref={track}>
          {projects.map((p, i) => (
            <ProjectCard key={p.title} project={p} index={i} />
          ))}
          <a
            className="project project--more"
            href="https://github.com/Vivek436"
            target="_blank"
            rel="noreferrer"
          >
            <span>More on GitHub</span>
            <FiArrowUpRight />
          </a>
        </div>
      </div>
    </section>
  );
}

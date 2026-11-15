"use client";

import { forwardRef } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { usePrefersReducedMotion } from "./ThemeProvider";
import { ArrowUpRight, Award, Plus } from "lucide-react";
import { Github } from "./ui/BrandIcons";
import type { Project } from "@/data/projects";
import { EASE } from "@/lib/anim";

const ProjectCard = forwardRef<
  HTMLElement,
  { project: Project; onOpen: () => void }
>(function ProjectCard({ project, onOpen }, ref) {
  const reduce = usePrefersReducedMotion();
  return (
    <motion.article
      ref={ref}
      layout={!reduce}
      initial={reduce ? false : { opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: reduce ? 1 : 0.98 }}
      transition={{ duration: reduce ? 0 : 0.35, ease: EASE }}
      className="group min-w-0"
    >
      <div className="project-card card flex flex-col">
        <button
          type="button"
          onClick={onOpen}
          aria-label={`Open case study for ${project.name}`}
          className="flex w-full flex-1 flex-col text-left focus-visible:outline-offset-[-4px]"
        >
          {/* visual */}
          <div className="project-visual w-full border-b border-line-soft">
            <div className="project-screenshot">
              {project.image ? (
                <Image
                  src={project.image}
                  alt={`${project.name} project preview`}
                  fill
                  unoptimized
                  sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 370px"
                  className={`transition-transform duration-700 motion-safe:group-hover:scale-[1.035] ${project.imageFit === "contain" ? "object-contain p-6" : "object-cover object-top"}`}
                />
              ) : (
                <ProjectCover project={project} />
              )}
              {project.recognition && (
                <span className="badge badge-solid absolute left-3 top-3 shadow-sm">
                  <Award size={11} strokeWidth={2} />
                  {project.recognition.badge}
                </span>
              )}
              <span className="absolute bottom-3 right-3 grid h-9 w-9 place-items-center rounded-full border border-line bg-card text-accent shadow-sm transition-colors group-hover:bg-accent group-hover:text-accent-ink">
                <Plus size={16} />
              </span>
            </div>
          </div>
          {/* body */}
          <div className="w-full flex-1 p-6">
            <div className="mono mb-3 flex items-center justify-between gap-3 text-[9px] uppercase tracking-widest text-muted">
              <span>
                {project.category[0] === "fullstack"
                  ? "Full-stack"
                  : project.category[0]}
              </span>
              <span>{project.year}</span>
            </div>
            <h3 className="text-[22px] font-medium tracking-[-0.035em]">
              {project.name}
            </h3>
            <p className="mt-1 text-[12px] font-medium text-accent">
              {project.subtitle}
            </p>
            <p className="mt-4 text-[13px] leading-[1.8] text-muted">
              {project.description}
            </p>
          </div>
        </button>
        <div
          className={`mx-6 flex flex-wrap gap-1.5 border-t border-line-soft pt-4 ${project.github ? "" : "mb-6"}`}
        >
          {project.technologies.slice(0, 3).map((technology) => (
            <span className="chip" key={technology}>
              {technology}
            </span>
          ))}
        </div>
        {/* github — outside the button so it stays a real link */}
        {project.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            aria-label={`${project.name} on GitHub`}
            className="mx-6 mb-4 mt-2 inline-flex min-h-11 items-center gap-2 self-start text-[11px] text-muted transition-colors hover:text-accent"
          >
            <Github size={13} />
            <span className="link-underline">View source</span>
            <ArrowUpRight size={12} />
          </a>
        )}
      </div>
    </motion.article>
  );
});

/** A typographic cover for projects that have no screenshot yet. */
function ProjectCover({ project }: { project: Project }) {
  return (
    <div className="project-cover" aria-hidden>
      <p className="mono text-[10px] uppercase tracking-widest text-muted">
        {project.name} / {project.category.join(" · ")}
      </p>
      {/* one short line per step down the left edge, so nothing wraps at
          narrow card widths and the open button keeps the bottom-right */}
      {project.flow && (
        <ol className="space-y-1">
          {project.flow.map((step, index) => (
            <li
              key={step}
              className="mono flex w-fit items-baseline gap-2.5 whitespace-nowrap text-[10px] leading-4"
            >
              <span className="text-accent">0{index + 1}</span>
              <span className="text-ink">{step}</span>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}

export default ProjectCard;

"use client";

import { useRef } from "react";
import Image from "next/image";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { Github } from "./ui/BrandIcons";
import type { Project } from "@/data/projects";
import { EASE } from "@/lib/anim";

export default function ProjectCard({
  project,
  onOpen,
  priority,
}: {
  project: Project;
  onOpen: () => void;
  priority?: boolean;
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);

  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const rx = useSpring(useTransform(py, [0, 1], [5, -5]), {
    stiffness: 220,
    damping: 22,
  });
  const ry = useSpring(useTransform(px, [0, 1], [-6, 6]), {
    stiffness: 220,
    damping: 22,
  });
  const glare = useTransform(
    [px, py],
    ([x, y]: number[]) =>
      `radial-gradient(340px circle at ${x * 100}% ${y * 100}%, rgba(110,107,255,0.10), transparent 70%)`
  );

  const wide = project.span === "wide";
  const tall = project.span === "tall";

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 28, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -10, scale: 0.98 }}
      transition={{ duration: 0.55, ease: EASE }}
      className={[
        "group relative",
        wide ? "md:col-span-2" : "",
        tall ? "md:row-span-2" : "",
      ].join(" ")}
      style={{ perspective: 1200 }}
    >
      <motion.div
        ref={ref}
        className="glow-ring relative h-full overflow-hidden rounded-xl border border-white/8 bg-[#0a0a0a]"
        style={
          reduce
            ? undefined
            : { rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }
        }
        onPointerMove={(e) => {
          if (reduce || e.pointerType !== "mouse") return;
          const r = e.currentTarget.getBoundingClientRect();
          px.set((e.clientX - r.left) / r.width);
          py.set((e.clientY - r.top) / r.height);
        }}
        onPointerLeave={() => {
          px.set(0.5);
          py.set(0.5);
        }}
      >
        <button
          type="button"
          onClick={onOpen}
          data-cursor-label="VIEW"
          aria-label={`Open case study for ${project.name}`}
          className="flex h-full w-full flex-col text-left outline-none"
        >
          {/* visual */}
          <div
            className={`relative w-full shrink-0 overflow-hidden bg-[#0f0f0f] ${
              tall ? "aspect-[4/3]" : wide ? "aspect-[16/8]" : "aspect-[16/10]"
            }`}
          >
            {project.image ? (
              <>
                <Image
                  src={project.image}
                  alt=""
                  fill
                  priority={priority}
                  sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 640px"
                  className="object-cover object-top opacity-55 transition-all duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform group-hover:scale-[1.045] group-hover:opacity-80"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/35 to-transparent" />
                <div className="absolute inset-0 bg-[#6e6bff]/0 mix-blend-overlay transition-colors duration-700 group-hover:bg-[#6e6bff]/12" />
              </>
            ) : (
              <div className="absolute inset-0 dot-field opacity-40" />
            )}

            {/* corner ticks */}
            <span className="absolute left-3 top-3 h-3 w-3 border-l border-t border-white/15 transition-all duration-500 group-hover:border-[#6e6bff]/70" />
            <span className="absolute right-3 top-3 h-3 w-3 border-r border-t border-white/15 transition-all duration-500 group-hover:border-[#6e6bff]/70" />

            <span className="mono absolute right-4 top-4 text-[9px] tracking-[0.16em] text-white/25">
              {project.year}
            </span>
          </div>

          {/* body */}
          <div className="relative flex flex-1 flex-col p-6 md:p-7">
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0">
                <h3
                  className={`font-medium tracking-[-0.025em] text-white transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1 ${
                    wide ? "text-[1.6rem] md:text-[2rem]" : "text-[1.4rem]"
                  }`}
                >
                  {project.name}
                </h3>
                <p className="mono mt-1.5 text-[10px] tracking-[0.12em] text-white/32 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1">
                  {project.subtitle.toUpperCase()}
                </p>
              </div>

              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-white/10 text-white/40 transition-all duration-500 group-hover:border-[#6e6bff]/50 group-hover:bg-[#6e6bff]/10 group-hover:text-white">
                <ArrowUpRight
                  size={14}
                  className="transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </span>
            </div>

            <p
              className={`mt-4 text-[13.5px] leading-relaxed text-white/40 ${
                wide ? "max-w-xl" : ""
              }`}
            >
              {project.description}
            </p>

            {/* tech metadata — settles in on hover */}
            <div className="mono mt-auto flex flex-wrap gap-x-3 gap-y-1.5 pt-6 text-[9.5px] tracking-[0.12em] text-white/22 transition-all duration-500 group-hover:text-white/45">
              {project.technologies.slice(0, wide ? 7 : 5).map((t) => (
                <span key={t}>{t.toUpperCase()}</span>
              ))}
            </div>
          </div>
        </button>

        {/* github — outside the button so it stays a real link */}
        <a
          href={project.github}
          target="_blank"
          rel="noreferrer"
          onClick={(e) => e.stopPropagation()}
          data-cursor-label="GITHUB"
          aria-label={`${project.name} on GitHub`}
          className="absolute bottom-5 right-5 z-10 grid h-8 w-8 place-items-center rounded-full border border-white/10 bg-[#0a0a0a]/80 text-white/40 opacity-0 backdrop-blur transition-all duration-500 hover:border-white/30 hover:text-white group-hover:opacity-100 focus-visible:opacity-100 md:bottom-6 md:right-6"
        >
          <Github size={13} />
        </a>

        {/* pointer glare */}
        {!reduce && (
          <motion.div
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            style={{ background: glare }}
          />
        )}
      </motion.div>
    </motion.article>
  );
}

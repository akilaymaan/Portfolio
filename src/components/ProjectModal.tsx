"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, X } from "lucide-react";
import { Github } from "./ui/BrandIcons";
import type { Project } from "@/data/projects";
import { EASE } from "@/lib/anim";

export default function ProjectModal({
  project,
  onClose,
}: {
  project: Project | null;
  onClose: () => void;
}) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!project) return;
    const prevFocus = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return onClose();
      if (e.key !== "Tab") return;
      const nodes = panelRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      if (!nodes?.length) return;
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      prevFocus?.focus();
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-[110] flex items-end justify-center sm:items-center sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            className="absolute inset-0 bg-black/75 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            onClick={onClose}
          />

          <motion.div
            ref={panelRef}
            className="relative flex max-h-[92svh] w-full max-w-3xl flex-col overflow-hidden rounded-t-2xl border border-white/10 bg-[#0a0a0a] sm:rounded-2xl"
            initial={{ opacity: 0, y: 40, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.98 }}
            transition={{ duration: 0.45, ease: EASE }}
          >
            {/* header visual */}
            <div className="relative aspect-[16/7] w-full shrink-0 overflow-hidden bg-[#0f0f0f]">
              {project.image ? (
                <>
                  {project.imageFit === "contain" && (
                    <div className="absolute inset-0 dot-field opacity-25" />
                  )}
                  <Image
                    src={project.image}
                    alt=""
                    fill
                    sizes="768px"
                    className={`opacity-50 ${
                      project.imageFit === "contain"
                        ? "object-contain object-center p-8"
                        : "object-cover object-top"
                    }`}
                  />
                </>
              ) : (
                <div className="absolute inset-0 dot-field opacity-40" />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/50 to-transparent" />

              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                aria-label="Close"
                className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full border border-white/12 bg-[#050505]/70 text-white/60 backdrop-blur transition-colors hover:border-white/30 hover:text-white"
              >
                <X size={15} />
              </button>

              <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
                <span className="mono text-[10px] tracking-[0.16em] text-[#8f8dff]">
                  {project.year}
                </span>
                <h2
                  id="project-modal-title"
                  className="mt-2 text-[clamp(1.8rem,5vw,2.6rem)] font-medium tracking-[-0.035em] text-white"
                >
                  {project.name}
                </h2>
                <p className="mono mt-1 text-[10.5px] tracking-[0.12em] text-white/40">
                  {project.subtitle.toUpperCase()}
                </p>
              </div>
            </div>

            {/* scrollable body */}
            <div className="flex-1 overflow-y-auto overscroll-contain p-6 md:p-8">
              <section>
                <h3 className="label mb-3">Overview</h3>
                <p className="text-[14.5px] leading-relaxed text-white/55">
                  {project.description}
                </p>
              </section>

              <div className="mt-9 grid gap-9 sm:grid-cols-2">
                <section>
                  <h3 className="label mb-3">Problem</h3>
                  <p className="text-[13.5px] leading-relaxed text-white/45">
                    {project.problem}
                  </p>
                </section>
                <section>
                  <h3 className="label mb-3">Solution</h3>
                  <p className="text-[13.5px] leading-relaxed text-white/45">
                    {project.solution}
                  </p>
                </section>
              </div>

              <section className="mt-9">
                <h3 className="label mb-4">Architecture</h3>
                <ol className="flex flex-col">
                  {project.architecture.map((a, i) => (
                    <li
                      key={a}
                      className="flex items-baseline gap-4 border-b border-white/6 py-3 last:border-0"
                    >
                      <span className="mono shrink-0 text-[10px] tracking-[0.14em] text-[#6e6bff]/60">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="text-[13.5px] leading-relaxed text-white/45">
                        {a}
                      </span>
                    </li>
                  ))}
                </ol>
              </section>

              <section className="mt-9">
                <h3 className="label mb-4">Technology</h3>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((t) => (
                    <span
                      key={t}
                      className="mono rounded border border-white/8 bg-white/[0.02] px-2.5 py-1.5 text-[10px] tracking-[0.1em] text-white/45"
                    >
                      {t.toUpperCase()}
                    </span>
                  ))}
                </div>
              </section>

              {project.achievement && (
                <p className="mono mt-8 rounded-lg border border-amber-300/20 bg-amber-300/[0.05] px-4 py-3 text-[10px] tracking-[0.14em] text-amber-200/80">
                  🏆 {project.achievement.toUpperCase()}
                </p>
              )}
            </div>

            {/* footer */}
            <div className="shrink-0 border-t border-white/8 p-5 md:px-8">
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                data-cursor-label="GITHUB"
                className="group inline-flex items-center gap-2.5 text-[13px] text-white/70 transition-colors hover:text-white"
              >
                <Github
                  size={15}
                  className="transition-transform duration-500 group-hover:rotate-[14deg]"
                />
                <span className="link-underline">View source on GitHub</span>
                <ArrowUpRight
                  size={13}
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

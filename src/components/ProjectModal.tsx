"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { usePrefersReducedMotion } from "./ThemeProvider";
import { ArrowUpRight, Award, Flag, Trophy, X } from "lucide-react";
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
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const reduce = usePrefersReducedMotion();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!project || !dialog) return;
    const previousFocus = document.activeElement as HTMLElement | null;
    const overflow = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = "hidden";
    closeRef.current?.focus({ preventScroll: true });
    return () => {
      dialog.close();
      document.body.style.overflow = overflow;
      previousFocus?.focus({ preventScroll: true });
    };
  }, [project]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="project-modal-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onKeyDown={(event) => {
        if (event.key !== "Tab") return;
        const nodes = event.currentTarget.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex="0"]',
        );
        const first = nodes[0];
        const last = nodes[nodes.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      className="m-auto max-h-[92dvh] w-[calc(100%-24px)] max-w-[760px] overflow-hidden rounded-2xl border border-line bg-card p-0 text-ink shadow-2xl"
    >
      {project && (
        <motion.div
          key={project.id}
          initial={reduce ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduce ? 0 : 0.25, ease: EASE }}
          className="flex max-h-[92dvh] flex-col"
        >
          <div className="flex shrink-0 items-center justify-between gap-4 border-b border-line-soft p-4 sm:px-6">
            <div>
              <h2
                id="project-modal-title"
                className="text-xl font-medium tracking-tight"
              >
                {project.name}
              </h2>
              <p className="mt-1 text-xs text-muted">{project.subtitle}</p>
            </div>
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="icon-button shrink-0"
            >
              <X size={17} />
            </button>
          </div>
          {/* scrollable body */}
          <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
            {/* header visual */}
            {project.image && (
              <div className="relative aspect-[16/7] border-b border-line-soft bg-surface">
                <Image
                  src={project.image}
                  alt={`${project.name} interface preview`}
                  fill
                  unoptimized
                  sizes="(max-width: 768px) 95vw, 760px"
                  className={
                    project.imageFit === "contain"
                      ? "object-contain p-8"
                      : "object-cover object-top"
                  }
                />
              </div>
            )}
            <div className="space-y-8 p-5 sm:p-8">
              <section>
                <h3 className="label mb-3">Overview / {project.year}</h3>
                <p className="text-sm leading-relaxed text-muted">
                  {project.description}
                </p>
              </section>
              <div className="grid gap-8 sm:grid-cols-2">
                <section>
                  <h3 className="label mb-3">Problem</h3>
                  <p className="text-[13px] leading-relaxed text-muted">
                    {project.problem}
                  </p>
                </section>
                <section>
                  <h3 className="label mb-3">Solution</h3>
                  <p className="text-[13px] leading-relaxed text-muted">
                    {project.solution}
                  </p>
                </section>
              </div>
              {project.contributions && (
                <section>
                  <h3 className="label mb-3">
                    {project.contributionsLabel ?? "What I built"}
                  </h3>
                  <ul className="grid gap-x-6 gap-y-2 sm:grid-cols-2">
                    {project.contributions.map((item) => (
                      <li
                        key={item}
                        className="flex items-baseline gap-2.5 text-[13px] leading-relaxed text-muted"
                      >
                        <span aria-hidden className="text-accent">
                          ↳
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </section>
              )}
              <section>
                <h3 className="label mb-3">Architecture</h3>
                <ol className="divide-y divide-line-soft">
                  {project.architecture.map((step, index) => (
                    <li key={step} className="flex items-baseline gap-4 py-3">
                      <span className="mono shrink-0 text-[10px] text-accent">
                        0{index + 1}
                      </span>
                      <span className="text-[13px] leading-relaxed text-muted">
                        {step}
                      </span>
                    </li>
                  ))}
                </ol>
              </section>
              <section>
                <h3 className="label mb-4">Technology</h3>
                <div className="flex flex-wrap gap-1.5">
                  {project.technologies.map((technology) => (
                    <span key={technology} className="chip">
                      {technology}
                    </span>
                  ))}
                </div>
              </section>
              {project.testing && (
                <section>
                  <h3 className="label mb-3">Testing</h3>
                  <ul className="grid gap-x-6 gap-y-2 sm:grid-cols-2">
                    {project.testing.map((item) => (
                      <li
                        key={item}
                        className="flex items-baseline gap-2.5 text-[13px] leading-relaxed text-muted"
                      >
                        <span aria-hidden className="text-accent">
                          ↳
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </section>
              )}
              {project.recognition && (
                <div className="flex flex-wrap items-center gap-x-3 gap-y-2 rounded-xl border border-line bg-surface p-4">
                  {project.recognition.badge === "Winner" ? (
                    <Trophy size={16} className="text-accent" />
                  ) : (
                    <Award size={16} className="text-accent" />
                  )}
                  <p className="min-w-0 flex-1 text-xs">
                    <span className="font-medium text-ink">
                      {project.recognition.badge}
                    </span>
                    <span className="text-muted">
                      {" "}
                      — {project.recognition.event}
                    </span>
                  </p>
                  {project.recognition.href && (
                    <a
                      href={project.recognition.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-10 items-center gap-1.5 text-xs font-medium text-accent"
                    >
                      <span className="link-underline">
                        {project.recognition.hrefLabel ??
                          "Official announcement"}
                      </span>
                      <ArrowUpRight size={12} />
                    </a>
                  )}
                </div>
              )}
              {project.context && (
                <p className="flex items-center gap-3 rounded-xl border border-line-soft p-4 text-xs text-muted">
                  <Flag size={15} className="shrink-0 text-accent" />
                  {project.context}
                </p>
              )}
            </div>
          </div>
          {/* footer */}
          {project.github || project.links?.length ? (
            <div className="flex shrink-0 flex-wrap gap-x-6 border-t border-line-soft px-5 py-4 sm:px-8">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-10 items-center gap-2.5 text-[13px] font-medium text-accent"
                >
                  <Github size={15} />
                  <span className="link-underline">View source on GitHub</span>
                  <ArrowUpRight size={13} />
                </a>
              )}
              {project.links?.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-10 items-center gap-2 text-[13px] font-medium text-accent"
                >
                  <span className="link-underline">{link.label}</span>
                  <ArrowUpRight size={13} />
                </a>
              ))}
            </div>
          ) : null}
        </motion.div>
      )}
    </dialog>
  );
}

"use client";

import { useCallback, useMemo, useState } from "react";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import {
  filters,
  projects,
  type Category,
  type Project,
} from "@/data/projects";
import { SectionHeader } from "./ui/SectionHeader";
import ProjectCard from "./ProjectCard";
import ProjectModal from "./ProjectModal";
import { usePrefersReducedMotion } from "./ThemeProvider";

export default function ProjectGrid() {
  const reduce = usePrefersReducedMotion();
  const [filter, setFilter] = useState<Category | "all">("all");
  const [open, setOpen] = useState<Project | null>(null);
  const close = useCallback(() => setOpen(null), []);
  const shown = useMemo(
    () =>
      filter === "all"
        ? projects
        : projects.filter((project) => project.category.includes(filter)),
    [filter],
  );
  const availableFilters = filters.filter(
    (item) =>
      item.id === "all" ||
      projects.some((project) =>
        project.category.includes(item.id as Category),
      ),
  );

  return (
    <section id="projects">
      <div className="shell">
        <SectionHeader
          label="03 / Selected work"
          title="Less talk. More shipped."
          lede="From AI platforms to DeFi automation and zero-knowledge credentials — experiments turned into working products, each with a problem to solve and a story behind the code."
        />
        {/* filters */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div
            className="flex flex-wrap gap-1 rounded-xl border border-line-soft bg-card p-1"
            role="group"
            aria-label="Filter projects by category"
          >
            <LayoutGroup id="project-filters">
              {availableFilters.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setFilter(item.id)}
                  aria-pressed={filter === item.id}
                  className={`relative min-h-11 rounded-lg px-4 text-[12px] font-medium transition-colors ${filter === item.id ? "text-accent-ink" : "text-muted hover:text-ink"}`}
                >
                  {filter === item.id && (
                    <motion.span
                      layoutId="filter-pill"
                      className="absolute inset-0 rounded-lg bg-accent"
                      transition={{ duration: reduce ? 0 : 0.25 }}
                    />
                  )}
                  <span className="relative">{item.label}</span>
                </button>
              ))}
            </LayoutGroup>
          </div>
          <p aria-live="polite" className="mono text-[10px] text-muted">
            {String(shown.length).padStart(2, "0")} projects
          </p>
        </div>
        {/* grid */}
        <motion.div
          layout={!reduce}
          className="grid items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {shown.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onOpen={() => setOpen(project)}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
      <ProjectModal project={open} onClose={close} />
    </section>
  );
}

"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { filters, projects, type Category } from "@/data/projects";
import type { Project } from "@/data/projects";
import { SectionHeader } from "./ui/SectionHeader";
import ProjectCard from "./ProjectCard";
import ProjectModal from "./ProjectModal";

export default function ProjectGrid() {
  const [filter, setFilter] = useState<Category | "all">("all");
  const [open, setOpen] = useState<Project | null>(null);

  const shown = useMemo(
    () =>
      filter === "all"
        ? projects
        : projects.filter((p) => p.category.includes(filter)),
    [filter]
  );

  return (
    <section id="projects" className="relative z-10 scroll-mt-24 py-24 md:py-28">
      <div className="shell">
        <SectionHeader
          label="The Archive"
          align="split"
          title="Selected builds"
          lede="Seven additional builds across AI, Web3 and full-stack product work. Every one is open source — the descriptions come from what the repositories actually contain."
        />

        {/* filters */}
        <div
          className="-mt-4 mb-12 flex flex-wrap gap-2"
          role="group"
          aria-label="Filter projects by category"
        >
          <LayoutGroup id="project-filters">
            {filters.map((f) => {
              const on = filter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setFilter(f.id)}
                  data-cursor="hover"
                  aria-pressed={on}
                  className={`relative rounded-full px-4 py-2 text-[12px] transition-colors duration-300 ${
                    on ? "text-white" : "text-white/40 hover:text-white/75"
                  }`}
                >
                  {on && (
                    <motion.span
                      layoutId="filter-pill"
                      className="absolute inset-0 rounded-full border border-[#6e6bff]/45 bg-[#6e6bff]/12"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    />
                  )}
                  <span className="relative z-10">{f.label}</span>
                </button>
              );
            })}
          </LayoutGroup>
        </div>

        {/* grid */}
        <motion.div
          layout
          className="grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 xl:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {shown.map((p, i) => (
              <ProjectCard
                key={p.id}
                project={p}
                priority={i < 2}
                onOpen={() => setOpen(p)}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        {shown.length === 0 && (
          <p className="mono py-16 text-center text-[11px] tracking-[0.16em] text-white/25">
            NO BUILDS IN THIS CATEGORY
          </p>
        )}
      </div>

      <ProjectModal project={open} onClose={() => setOpen(null)} />
    </section>
  );
}

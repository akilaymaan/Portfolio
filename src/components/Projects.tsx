"use client";

import React, { useState } from "react";
import SectionReveal from "./SectionReveal";
import { projects, type Project } from "@/data/projects";

const uniqueFilters = [
  { label: "All", value: "all" },
  { label: "AI / ML", value: "ai" },
  { label: "Web3", value: "web3" },
  { label: "Stellar", value: "stellar" },
  { label: "Zero-Knowledge", value: "zk" },
  { label: "Full-Stack", value: "fullstack" },
];

function ProjectCard({
  project,
  onExpand,
}: {
  project: Project;
  onExpand: () => void;
}) {
  return (
    <article
      className={`group relative flex flex-col rounded-2xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.04] hover:border-white/10 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_8px_40px_rgba(114,9,183,0.15)] ${
        project.featured ? "sm:col-span-2" : ""
      }`}
    >
      {project.featured && (
        <div className="absolute -top-3 left-6 z-10">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-wider text-[#0a0a14] bg-gradient-to-r from-[#F72585] to-[#ff6b6b] rounded-full">
            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
            </svg>
            Hackathon Winner
          </span>
        </div>
      )}

      {/* Image / Gradient Header */}
      <div className={`relative h-44 overflow-hidden rounded-t-2xl ${
        project.featured ? "" : ""
      }`}>
        {project.image ? (
          <img
            src={project.image}
            alt={project.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className={`w-full h-full bg-gradient-to-br ${project.gradient || "from-[#1a1a2e] via-[#2d2d44] to-[#0a0a14]"} flex items-center justify-center`}>
            <span className="text-4xl font-bold text-white/10">{project.name.charAt(0)}</span>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a14] via-transparent to-transparent" />
      </div>

      <div className={`p-6 ${project.featured ? "pt-4" : ""} flex flex-col flex-grow`}>
        <div className="flex items-start justify-between gap-3 mb-3">
          <div>
            <h3 className="text-xl font-bold text-white group-hover:text-white/95 transition-colors">
              {project.name}
            </h3>
            <p className="text-sm text-white/40 mt-0.5">{project.subtitle}</p>
          </div>
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-shrink-0 p-2 rounded-lg border border-white/5 bg-white/[0.03] hover:bg-white/[0.08] hover:border-white/15 transition-all"
            aria-label={`${project.name} GitHub`}
          >
            <svg
              className="w-4 h-4 text-white/50"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
            </svg>
          </a>
        </div>

        <p className="text-sm text-white/50 leading-relaxed mb-4 flex-grow">
          {project.description}
        </p>

        {project.achievement && (
          <div className="mb-4 px-3 py-2 rounded-lg bg-[#F72585]/5 border border-[#F72585]/10">
            <p className="text-xs font-medium text-[#F72585]/80">
              {project.achievement}
            </p>
          </div>
        )}

        <div className="flex flex-wrap gap-1.5 mb-5">
          {project.technologies.slice(0, 5).map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-1 text-[0.65rem] font-medium text-white/50 bg-white/[0.04] border border-white/5 rounded-full"
            >
              {tech}
            </span>
          ))}
          {project.technologies.length > 5 && (
            <span className="px-2.5 py-1 text-[0.65rem] font-medium text-white/30">
              +{project.technologies.length - 5}
            </span>
          )}
        </div>

        <button
          onClick={onExpand}
          className="w-full py-2.5 text-xs font-medium text-white/50 hover:text-white/80 border border-white/5 hover:border-white/15 rounded-xl transition-all bg-white/[0.02] hover:bg-white/[0.05]"
        >
          View details
        </button>
      </div>
    </article>
  );
}

function ProjectModal({
  project,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />
      <div
        className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-2xl border border-white/10 bg-[#0f0f1a] p-6 sm:p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-lg border border-white/10 bg-white/5 hover:bg-white/10 transition-colors"
          aria-label="Close"
        >
          <svg
            className="w-4 h-4 text-white/60"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>

        {project.achievement && (
          <div className="mb-4 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#F72585]/10 border border-[#F72585]/20">
            <svg
              className="w-3.5 h-3.5 text-[#F72585]"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
            </svg>
            <span className="text-xs font-semibold text-[#F72585]/90">
              {project.achievement}
            </span>
          </div>
        )}

        <h2 className="text-2xl sm:text-3xl font-bold text-white mb-1">
          {project.name}
        </h2>
        <p className="text-sm text-white/40 mb-6">{project.subtitle}</p>

        <p className="text-sm text-white/60 leading-relaxed mb-6">
          {project.description}
        </p>

        {project.problem && (
          <div className="mb-5">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-white/40 mb-2">
              Problem
            </h4>
            <p className="text-sm text-white/55 leading-relaxed">
              {project.problem}
            </p>
          </div>
        )}

        {project.solution && (
          <div className="mb-6">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-white/40 mb-2">
              Solution
            </h4>
            <p className="text-sm text-white/55 leading-relaxed">
              {project.solution}
            </p>
          </div>
        )}

        <div className="mb-6">
          <h4 className="text-xs font-semibold uppercase tracking-wider text-white/40 mb-3">
            Technologies
          </h4>
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1.5 text-xs font-medium text-white/60 bg-white/[0.05] border border-white/8 rounded-full"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-6 py-2.5 text-sm font-semibold text-[#0a0a14] bg-white/90 hover:bg-white rounded-full transition-all hover:scale-105"
        >
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
          </svg>
          View on GitHub
        </a>
      </div>
    </div>
  );
}

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [expandedProject, setExpandedProject] = useState<Project | null>(null);

  const filteredProjects =
    activeFilter === "all"
      ? projects
      : projects.filter((p) => p.category.includes(activeFilter));

  return (
    <section id="projects" className="py-24 sm:py-32 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <SectionReveal>
          <div className="mb-8">
            <span className="text-[0.65rem] uppercase tracking-[0.25em] text-[#00f5ff]/70 font-medium">
              Projects
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mt-3">
              Selected work
            </h2>
            <p className="text-sm text-white/40 mt-2 max-w-lg">
              Real systems built across AI, Web3, and full-stack development.
            </p>
          </div>
        </SectionReveal>

        <SectionReveal delay={100}>
          <div className="flex flex-wrap gap-2 mb-10">
            {uniqueFilters.map((f) => (
              <button
                key={f.value}
                onClick={() => setActiveFilter(f.value)}
                className={`px-4 py-2 text-xs font-medium rounded-full border transition-all ${
                  activeFilter === f.value
                    ? "bg-white/10 border-white/20 text-white"
                    : "bg-transparent border-white/5 text-white/40 hover:text-white/70 hover:border-white/10"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </SectionReveal>

        <div className="grid sm:grid-cols-2 gap-5">
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onExpand={() => setExpandedProject(project)}
            />
          ))}
        </div>

        {expandedProject && (
          <ProjectModal
            project={expandedProject}
            onClose={() => setExpandedProject(null)}
          />
        )}
      </div>
    </section>
  );
}

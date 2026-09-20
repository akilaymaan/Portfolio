"use client";

import Image from "next/image";
import { ArrowUpRight, ChevronDown, ShieldCheck, Trophy } from "lucide-react";
import { Github } from "./ui/BrandIcons";
import { nebula, nebulaPipeline } from "@/data/projects";
import { Reveal } from "./ui/Reveal";
import { SectionHeader } from "./ui/SectionHeader";

export default function NebulaCaseStudy() {
  return (
    <section id="nebula" className="border-y border-line-soft bg-card/40">
      <div className="shell">
        <SectionHeader
          label="02 / Featured project"
          index={nebula.year}
          title="Heavy computation. Verifiable results."
          lede="An award-winning exploration of what happens when intensive workloads move off-chain — without giving up trust."
        />
        <div className="grid items-center gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
          <Reveal className="min-w-0">
            <div className="featured-frame">
              <div className="relative overflow-hidden rounded-xl border border-line bg-surface shadow-xl">
                <div className="mono flex items-center justify-between border-b border-line-soft px-4 py-3 text-[10px] text-muted">
                  <span className="flex items-center gap-2">
                    <span className="status-dot" />
                    nebula / stellar
                  </span>
                  <ShieldCheck size={13} />
                </div>
                <div className="relative aspect-[1847/929]">
                  <Image
                    src="/nebula.png"
                    alt="Nebula verifiable compute interface"
                    fill
                    unoptimized
                    sizes="(max-width: 1024px) 90vw, 600px"
                    className="object-contain"
                  />
                </div>
              </div>
              <div className="relative mt-5 flex items-center gap-3 rounded-xl border border-line bg-card p-4">
                <Trophy size={20} className="text-accent" />
                <div>
                  <p className="text-[12px] font-medium">
                    Web3 Hackathon Winner
                  </p>
                  <p className="mt-1 text-[11px] text-muted">
                    Stellar BuildStation · Kozhikode
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <span className="label text-accent">
              Verifiable compute / Zero-knowledge
            </span>
            <h3 className="mt-4 text-5xl font-medium tracking-[-0.055em]">
              Nebula<span className="text-accent">.</span>
            </h3>
            <p className="mt-5 text-[15px] leading-[1.85] text-muted">
              {nebula.description}
            </p>
            <div className="mt-6 flex flex-wrap gap-1.5">
              {["Rust", "RISC Zero", "Soroban", "Stellar"].map((technology) => (
                <span className="chip" key={technology}>
                  {technology}
                </span>
              ))}
            </div>
            <a
              href={nebula.github}
              target="_blank"
              rel="noreferrer"
              className="btn-primary mt-8"
            >
              <Github size={15} />
              Explore the source
              <ArrowUpRight size={14} />
            </a>
          </Reveal>
        </div>

        {/* the pipeline, as one quiet line */}
        <Reveal className="mt-8">
          <div className="mono flex flex-wrap items-center gap-x-3 gap-y-2 text-[10px] text-muted">
            {nebulaPipeline.map((stage, index) => (
              <span className="inline-flex items-center gap-3" key={stage.id}>
                {index > 0 && (
                  <span aria-hidden className="text-accent">
                    →
                  </span>
                )}
                {stage.label}
              </span>
            ))}
          </div>
        </Reveal>

        {/* problem / approach */}
        <details className="group mt-8 rounded-xl border border-line-soft bg-card">
          <summary className="flex list-none items-center justify-between gap-4 px-5 py-5 text-sm font-medium [&::-webkit-details-marker]:hidden">
            Inside the architecture
            <span className="flex items-center gap-3">
              <span className="mono hidden text-[10px] text-muted sm:inline">
                PROBLEM → PROOF → SETTLEMENT
              </span>
              <ChevronDown
                size={16}
                className="transition-transform group-open:rotate-180"
              />
            </span>
          </summary>
          <div className="border-t border-line-soft p-5 md:p-8">
            <div className="grid gap-8 md:grid-cols-2">
              <div>
                <h4 className="label mb-3">The Problem</h4>
                <p className="text-[14px] leading-relaxed text-muted">
                  {nebula.problem}
                </p>
              </div>
              <div>
                <h4 className="label mb-3">The Approach</h4>
                <p className="text-[14px] leading-relaxed text-muted">
                  {nebula.solution}
                </p>
              </div>
            </div>
            {/* architecture + stack */}
            <div className="mt-8 grid gap-8 border-t border-line-soft pt-8 md:grid-cols-[1fr_0.7fr]">
              <div>
                <h4 className="label mb-3">Architecture</h4>
                <ol className="space-y-4">
                  {nebula.architecture.map((step, index) => (
                    <li
                      key={step}
                      className="flex gap-3 text-[13px] leading-relaxed text-muted"
                    >
                      <span className="mono text-accent">0{index + 1}</span>
                      {step}
                    </li>
                  ))}
                </ol>
              </div>
              <div>
                <h4 className="label mb-4">Stack</h4>
                <div className="flex flex-wrap gap-1.5">
                  {nebula.technologies.map((technology) => (
                    <span className="chip" key={technology}>
                      {technology}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </details>
      </div>
    </section>
  );
}

"use client";

import {
  Bot,
  Braces,
  BrainCircuit,
  Layers3,
  ShieldCheck,
  Workflow,
} from "lucide-react";
import { builds } from "@/data/builds";
import { Reveal } from "./ui/Reveal";
import { SectionHeader } from "./ui/SectionHeader";

const icons = [BrainCircuit, Bot, Workflow, Layers3, ShieldCheck, Braces];

export default function BuildsSection() {
  return (
    <section id="build">
      <div className="shell">
        <SectionHeader
          label="01 / The craft"
          title="From an idea to a working system."
          lede="I work across the stack, with a focus on AI that earns its place and infrastructure you can trust. Here’s where I spend my time."
        />
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {builds.map((build, index) => {
            const Icon = icons[index];
            return (
              <Reveal
                as="li"
                key={build.n}
                delay={(index % 3) * 0.06}
                className="h-full"
              >
                <div className="skill-card group h-full">
                  <div className="flex items-center justify-between">
                    <span className="grid h-10 w-10 place-items-center rounded-xl border border-line-soft bg-surface text-accent">
                      <Icon size={19} strokeWidth={1.5} />
                    </span>
                    <span className="mono text-[10px] text-muted">
                      /{build.n}
                    </span>
                  </div>
                  <h3 className="mt-6 text-[18px] font-medium tracking-tight">
                    {build.title}
                  </h3>
                  <p className="mt-3 text-[13px] leading-[1.8] text-muted">
                    {build.description}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {build.tags.map((tag) => (
                      <span key={tag} className="chip">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

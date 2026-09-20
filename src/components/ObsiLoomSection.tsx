"use client";

import {
  ArrowUpRight,
  Bot,
  Check,
  GitBranch,
  Play,
  Wrench,
  Zap,
} from "lucide-react";
import { obsiloomFlow, obsiloomUseCases } from "@/data/builds";
import { Reveal } from "./ui/Reveal";
import { SectionHeader } from "./ui/SectionHeader";

const icons = [Zap, Bot, Wrench, GitBranch, Play, Check];

export default function ObsiLoomSection() {
  return (
    <section id="obsiloom" className="border-y border-line-soft bg-surface/40">
      <div className="shell">
        <SectionHeader
          label="04 / Currently building"
          title="ObsiLoom. Less busywork. More possibility."
          lede="My AI automation venture. Custom agents and intelligent workflows that take repeated business processes off people's desks."
        />
        <div className="card p-5 md:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-accent text-accent-ink">
                <Bot size={24} strokeWidth={1.5} />
              </span>
              <div>
                <h3 className="text-lg font-medium tracking-tight">ObsiLoom</h3>
                <p className="mt-1 text-xs text-muted">
                  Founder & AI Automation Engineer
                </p>
              </div>
            </div>
            <span className="chip">
              <span className="status-dot" />
              2026 — Present
            </span>
          </div>
          {/* agent workflow, as a single quiet line */}
          <ol className="my-8 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
            {obsiloomFlow.map((step, index) => {
              const Icon = icons[index];
              return (
                <Reveal as="li" key={step.id} delay={index * 0.09} y={14}>
                  <div className="workflow-step h-full">
                    <div className="flex items-center justify-between">
                      <Icon size={16} className="text-accent" />
                      <span className="mono text-[9px] text-muted">
                        0{index + 1}
                      </span>
                    </div>
                    <p className="mt-4 text-xs font-medium">{step.label}</p>
                    <p className="mt-1.5 text-[10px] leading-relaxed text-muted">
                      {step.meta}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </ol>
          <ul className="grid gap-x-6 gap-y-6 border-t border-line-soft pt-7 sm:grid-cols-2 lg:grid-cols-4">
            {obsiloomUseCases.map((useCase) => (
              <li key={useCase.title}>
                <h4 className="text-[13px] font-medium">{useCase.title}</h4>
                <p className="mt-2 text-[12px] leading-[1.8] text-muted">
                  {useCase.description}
                </p>
              </li>
            ))}
          </ul>
          <a
            href="#contact"
            className="mt-7 inline-flex min-h-11 items-center gap-2 text-[13px] font-medium text-accent"
          >
            <span className="link-underline">Have a workflow in mind?</span>
            <ArrowUpRight size={14} />
          </a>
        </div>
      </div>
    </section>
  );
}

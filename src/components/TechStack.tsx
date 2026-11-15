"use client";

import { Blocks, BrainCircuit, Code2, Server, Workflow } from "lucide-react";
import { techStack, type TechCategory } from "@/data/techstack";
import { Reveal } from "./ui/Reveal";
import { SectionHeader } from "./ui/SectionHeader";

const icons: Record<TechCategory["id"], typeof Blocks> = {
  ai: BrainCircuit,
  backend: Server,
  frontend: Code2,
  automation: Workflow,
  web3: Blocks,
};

/** Two wide categories on top, three narrower ones beneath. */
const spans: Record<TechCategory["id"], string> = {
  ai: "lg:col-span-3",
  backend: "lg:col-span-3",
  frontend: "lg:col-span-2",
  automation: "lg:col-span-2",
  web3: "sm:col-span-2 lg:col-span-2",
};

export default function TechStack() {
  return (
    <section id="stack" className="border-y border-line-soft bg-surface/30">
      <div className="shell">
        <SectionHeader
          label="07 / The toolkit"
          title="The right tools. Not just the trendy ones."
          lede="Languages, frameworks, and infrastructure I reach for to turn ideas into useful, maintainable software — from model to contract."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {techStack.map((category, index) => {
            const Icon = icons[category.id];
            return (
              <Reveal
                key={category.id}
                delay={(index % 3) * 0.06}
                className={spans[category.id]}
              >
                <div className="card h-full p-6 sm:p-8">
                  <div className="mb-6 flex items-center gap-3">
                    <Icon size={20} className="text-accent" strokeWidth={1.5} />
                    <h3 className="text-[16px] font-medium tracking-tight">
                      {category.name}
                    </h3>
                    <span className="mono ml-auto text-[10px] text-muted">
                      {String(category.items.length).padStart(2, "0")}
                    </span>
                  </div>
                  <ul className="flex flex-wrap gap-2">
                    {category.items.map((item) => (
                      <li
                        key={item}
                        className="rounded-lg border border-line-soft bg-paper px-3 py-2 text-[12px] text-muted transition-colors hover:border-accent/50 hover:text-accent"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

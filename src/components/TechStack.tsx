"use client";

import { Blocks, BrainCircuit, Cloud, Code2 } from "lucide-react";
import { techStack } from "@/data/techstack";
import { Reveal } from "./ui/Reveal";
import { SectionHeader } from "./ui/SectionHeader";

const icons = [BrainCircuit, Cloud, Code2, Blocks];

export default function TechStack() {
  return (
    <section id="stack" className="border-y border-line-soft bg-surface/30">
      <div className="shell">
        <SectionHeader
          label="05 / The toolkit"
          title="The right tools. Not just the trendy ones."
          lede="Languages, frameworks, and infrastructure I reach for to turn ideas into useful, maintainable software."
        />
        <div className="grid gap-4 sm:grid-cols-2">
          {techStack.map((category, index) => {
            const Icon = icons[index];
            return (
              <Reveal key={category.id} delay={(index % 2) * 0.08}>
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

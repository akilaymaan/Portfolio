"use client";

import React from "react";
import SectionReveal from "./SectionReveal";
import { techStack } from "@/data/techstack";

const categoryColors: Record<string, string> = {
  "AI & Machine Learning": "from-[#7209B7]/20 to-[#F72585]/10 border-[#7209B7]/20",
  "Cloud & Infrastructure": "from-[#00f5ff]/15 to-[#4361ee]/10 border-[#00f5ff]/15",
  "Full-Stack": "from-[#4361ee]/15 to-[#3A0CA3]/10 border-[#4361ee]/15",
  "Web3": "from-[#F72585]/15 to-[#7209B7]/10 border-[#F72585]/15",
};

const badgeColors: Record<string, string> = {
  "AI & Machine Learning": "bg-[#7209B7]/15 text-[#c084fc] border-[#7209B7]/25",
  "Cloud & Infrastructure": "bg-[#00f5ff]/10 text-[#67e8f9] border-[#00f5ff]/20",
  "Full-Stack": "bg-[#4361ee]/10 text-[#93c5fd] border-[#4361ee]/20",
  "Web3": "bg-[#F72585]/10 text-[#fda4af] border-[#F72585]/20",
};

export default function TechStack() {
  return (
    <section className="py-24 sm:py-32 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <SectionReveal>
          <div className="mb-12">
            <span className="text-[0.65rem] uppercase tracking-[0.25em] text-[#00f5ff]/70 font-medium">
              Tech Stack
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mt-3">
              Technical Arsenal
            </h2>
          </div>
        </SectionReveal>

        <div className="grid sm:grid-cols-2 gap-4">
          {techStack.map((category, idx) => (
            <SectionReveal key={category.name} delay={idx * 80}>
              <div
                className={`p-6 rounded-2xl border bg-gradient-to-br ${
                  categoryColors[category.name] || "from-white/5 to-white/0 border-white/10"
                } transition-all duration-300 hover:border-white/15`}
              >
                <h3 className="text-sm font-semibold text-white/80 mb-4 tracking-wide">
                  {category.name}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {category.items.map((item) => (
                    <span
                      key={item}
                      className={`inline-flex items-center px-3 py-1.5 text-[0.7rem] font-medium rounded-full border ${
                        badgeColors[category.name] ||
                        "bg-white/5 text-white/70 border-white/10"
                      }`}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import React from "react";
import SectionReveal from "./SectionReveal";
import { experiences } from "@/data/experience";

export default function Experience() {
  return (
    <section id="experience" className="py-24 sm:py-32 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <SectionReveal>
          <div className="mb-12">
            <span className="text-[0.65rem] uppercase tracking-[0.25em] text-[#00f5ff]/70 font-medium">
              Experience
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mt-3">
              Where I&apos;ve worked
            </h2>
          </div>
        </SectionReveal>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-4 sm:left-6 top-0 bottom-0 w-[1px] bg-gradient-to-b from-white/10 via-white/5 to-transparent" />

          <div className="space-y-8">
            {experiences.map((exp, idx) => (
              <SectionReveal key={exp.id} delay={idx * 100}>
                <div
                  className={`relative pl-12 sm:pl-16 ${
                    exp.highlight ? "" : ""
                  }`}
                >
                  {/* Timeline dot */}
                  <div
                    className={`absolute left-2.5 sm:left-4.5 top-1.5 w-3 h-3 rounded-full border-2 ${
                      exp.highlight
                        ? "bg-[#00f5ff] border-[#00f5ff] shadow-[0_0_12px_rgba(0,245,255,0.4)]"
                        : "bg-transparent border-white/20"
                    }`}
                  />

                  <div
                    className={`p-6 rounded-2xl border transition-all duration-300 ${
                      exp.highlight
                        ? "bg-gradient-to-br from-[#00f5ff]/5 to-transparent border-[#00f5ff]/15 hover:border-[#00f5ff]/30"
                        : "bg-white/[0.02] border-white/5 hover:border-white/10"
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 mb-3">
                      <div>
                        <h3 className="text-lg font-semibold text-white">
                          {exp.role}
                        </h3>
                        <p
                          className={`text-sm font-medium ${
                            exp.highlight ? "text-[#00f5ff]/80" : "text-white/50"
                          }`}
                        >
                          {exp.company}
                        </p>
                      </div>
                      <span className="text-xs text-white/40 font-medium whitespace-nowrap">
                        {exp.period}
                      </span>
                    </div>

                    <p className="text-sm text-white/50 mb-4 leading-relaxed">
                      {exp.description}
                    </p>

                    <ul className="space-y-2">
                      {exp.responsibilities.map((resp, rIdx) => (
                        <li
                          key={rIdx}
                          className="flex items-start gap-2 text-sm text-white/45"
                        >
                          <span className="mt-1.5 w-1 h-1 rounded-full bg-white/20 flex-shrink-0" />
                          {resp}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

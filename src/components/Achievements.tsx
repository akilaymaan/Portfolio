"use client";

import React from "react";
import SectionReveal from "./SectionReveal";
import { achievements } from "@/data/achievements";

export default function Achievements() {
  return (
    <section id="achievements" className="py-24 sm:py-32 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <SectionReveal>
          <div className="mb-12">
            <span className="text-[0.65rem] uppercase tracking-[0.25em] text-[#00f5ff]/70 font-medium">
              Achievements
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mt-3">
              Recognition
            </h2>
          </div>
        </SectionReveal>

        <div className="space-y-4">
          {achievements.map((ach, idx) => (
            <SectionReveal key={ach.id} delay={idx * 100}>
              <div className="group p-6 sm:p-8 rounded-2xl border border-[#F72585]/10 bg-gradient-to-br from-[#F72585]/5 to-transparent hover:border-[#F72585]/25 transition-all duration-300">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-[#F72585]/10 border border-[#F72585]/20 flex items-center justify-center">
                    <svg
                      className="w-6 h-6 text-[#F72585]"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white mb-1">
                      {ach.title}
                    </h3>
                    <p className="text-sm font-medium text-[#F72585]/70 mb-2">
                      {ach.event}
                    </p>
                    <p className="text-sm text-white/50 leading-relaxed">
                      {ach.description}
                    </p>
                  </div>
                </div>
              </div>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

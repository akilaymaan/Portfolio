"use client";

import React from "react";
import SectionReveal from "./SectionReveal";

const focusAreas = [
  {
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 0 1-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 0 1 4.5 0m0 0v5.714a2.25 2.25 0 0 0 .659 1.591L19 14.5m-4.25-11.396c.251.023.501.05.75.082M5 14.5l-1.093 1.093A2.25 2.25 0 0 0 4.659 17.38L12 14.5m-7 2.836 3.348 3.348m0 0a24.07 24.07 0 0 0 4.392 0m-4.392 0 3.348-3.348m0 0A24.07 24.07 0 0 1 12 17.38" />
      </svg>
    ),
    title: "AI Systems",
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
      </svg>
    ),
    title: "AI Automation",
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 7.5l-2.25-1.313M21 7.5v2.25m0-2.25l-2.25 1.313M3 7.5l2.25-1.313M3 7.5l2.25 1.313M3 7.5v2.25m9 3l2.25-1.313M12 12.75l-2.25-1.313M12 12.75V15m0 6.75l2.25-1.313M12 21.75V19.5m0 2.25l-2.25-1.313m0-16.875L12 2.25l2.25 1.313M21 14.25v2.25l-2.25 1.313m-13.5 0L3 16.5v-2.25" />
      </svg>
    ),
    title: "Web3 Infrastructure",
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5" />
      </svg>
    ),
    title: "Full-Stack Products",
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 1 0-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 0 0 2.25-2.25v-6.75a2.25 2.25 0 0 0-2.25-2.25H6.75a2.25 2.25 0 0 0-2.25 2.25v6.75a2.25 2.25 0 0 0 2.25 2.25z" />
      </svg>
    ),
    title: "Zero-Knowledge Systems",
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M11.42 15.17l-5.384 3.18A1.125 1.125 0 014.5 17.29V5.71a1.125 1.125 0 011.536-1.06l5.384 3.18M11.42 15.17l5.384 3.18A1.125 1.125 0 0018.356 17.29V5.71a1.125 1.125 0 00-1.536-1.06l-5.384 3.18m0 0V15.17" />
      </svg>
    ),
    title: "Developer Tools",
  },
];

export default function About() {
  return (
    <section id="about" className="py-24 sm:py-32 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <SectionReveal>
          <div className="mb-12">
            <span className="text-[0.65rem] uppercase tracking-[0.25em] text-[#00f5ff]/70 font-medium">
              About
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mt-3">
              Engineering Intelligent Systems
            </h2>
          </div>
        </SectionReveal>

        <div className="grid lg:grid-cols-5 gap-8 lg:gap-12 items-start">
          <SectionReveal className="lg:col-span-3">
            <div className="flex items-start gap-5 mb-6">
              <div className="hidden sm:block flex-shrink-0">
                <div className="w-20 h-20 rounded-2xl overflow-hidden border border-white/10">
                  <img
                    src="/profile.png"
                    alt="Akil Ayman"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <div className="space-y-5 text-white/60 text-sm sm:text-base leading-relaxed">
              <p>
                I am an AI/ML engineer and builder working across AI agents,
                automation, full-stack development, and Web3 infrastructure. My
                work focuses on building systems that operate autonomously, make
                intelligent decisions, and interface with decentralized
                networks.
              </p>
              <p>
                My technical interests span LLM applications, RAG pipeline
                design, autonomous AI agents, MCP integrations, AI automation,
                zero-knowledge systems, Stellar/Soroban development, verifiable
                computation, and full-stack product engineering.
              </p>
              <p>
                I build products that solve real problems — from hackathon-winning
                Web3 protocols to AI-powered automation systems for businesses.
              </p>
            </div>
            </div>
          </SectionReveal>

          <SectionReveal className="lg:col-span-2" delay={100}>
            <div className="grid grid-cols-2 gap-3">
              {focusAreas.map((area) => (
                <div
                  key={area.title}
                  className="group p-4 rounded-2xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.05] hover:border-white/10 transition-all duration-300"
                >
                  <div className="text-[#00f5ff]/60 group-hover:text-[#00f5ff] transition-colors mb-2">
                    {area.icon}
                  </div>
                  <span className="text-xs font-medium text-white/70 group-hover:text-white/90 transition-colors">
                    {area.title}
                  </span>
                </div>
              ))}
            </div>
          </SectionReveal>
        </div>
      </div>
    </section>
  );
}

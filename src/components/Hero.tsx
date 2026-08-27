"use client";

import React from "react";
import SectionReveal from "./SectionReveal";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 pt-20 overflow-hidden">
      {/* Animated grid background */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      {/* Gradient orbs */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full bg-[#7209B7]/10 blur-[120px] animate-[pulse_8s_ease-in-out_infinite]" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-[#00f5ff]/8 blur-[100px] animate-[pulse_10s_ease-in-out_infinite_2s]" />

      <div className="relative z-10 max-w-5xl mx-auto text-center">
        <SectionReveal>
          <div className="mb-8 flex justify-center">
            <div className="relative">
              <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full overflow-hidden border-2 border-white/10 shadow-[0_0_40px_rgba(114,9,183,0.3)]">
                <img
                  src="/profile.png"
                  alt="Akil Ayman"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-emerald-400 border-2 border-[#0a0a14] animate-pulse" />
            </div>
          </div>
        </SectionReveal>

        <SectionReveal delay={50}>
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm mb-8">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs font-medium text-white/60 tracking-wide">
              Currently building with AI + Web3
            </span>
          </div>
        </SectionReveal>

        <SectionReveal delay={100}>
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold tracking-tight leading-[1.05] text-white mb-6">
            Building{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00f5ff] via-[#7209B7] to-[#F72585]">
              Intelligent Systems
            </span>{" "}
            at the Intersection of{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#7209B7] to-[#F72585]">
              AI
            </span>
            ,{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F72585] to-[#ff6b6b]">
              Automation
            </span>{" "}
            &{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00f5ff] to-[#4361ee]">
              Web3
            </span>
            .
          </h1>
        </SectionReveal>

        <SectionReveal delay={200}>
          <p className="text-base sm:text-lg md:text-xl text-white/50 max-w-2xl mx-auto mb-4 leading-relaxed">
            AI Engineer &bull; AI Automation Builder &bull; Web3 Developer
          </p>
        </SectionReveal>

        <SectionReveal delay={250}>
          <p className="text-sm sm:text-base text-white/40 max-w-xl mx-auto mb-10 leading-relaxed">
            I build AI agents, automation systems, full-stack products, and
            verifiable Web3 infrastructure &mdash; turning complex ideas into working
            products.
          </p>
        </SectionReveal>

        <SectionReveal delay={300}>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                document
                  .getElementById("projects")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              className="px-8 py-3.5 text-sm font-semibold text-[#0a0a14] bg-white/90 hover:bg-white rounded-full transition-all hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50"
            >
              View Projects
            </a>
            <a
              href="https://github.com/akilaymaan"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3.5 text-sm font-semibold text-white/80 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 rounded-full transition-all hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/30"
            >
              GitHub
            </a>
          </div>
        </SectionReveal>

        {/* Scroll indicator */}
        <SectionReveal delay={500}>
          <div className="mt-20 flex flex-col items-center gap-2 animate-bounce">
            <span className="text-[0.65rem] uppercase tracking-[0.2em] text-white/30">
              Scroll
            </span>
            <div className="w-[1px] h-8 bg-gradient-to-b from-white/20 to-transparent" />
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}

"use client";

import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Trophy } from "lucide-react";
import { EASE, VIEWPORT_SOFT } from "@/lib/anim";
import { SectionHeader } from "./ui/SectionHeader";

export default function Achievements() {
  const reduce = useReducedMotion();

  return (
    <section
      id="achievements"
      className="relative z-10 scroll-mt-24 py-24 md:py-28"
    >
      <div className="shell">
        <SectionHeader label="Achievements" title="Recognition" />

        <motion.div
          className="glow-ring relative overflow-hidden rounded-2xl border border-amber-300/15 bg-[#0a0a0a]"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_SOFT}
          transition={{ duration: 0.85, ease: EASE }}
        >
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_100%_at_10%_0%,rgba(251,191,36,0.09),transparent_60%)]" />
          <div className="pointer-events-none absolute inset-0 dot-field opacity-[0.35]" />

          <div className="relative grid gap-10 p-8 md:grid-cols-[auto_1fr_auto] md:items-center md:gap-12 md:p-12">
            {/* trophy */}
            <div className="relative grid h-20 w-20 shrink-0 place-items-center rounded-full border border-amber-300/25 bg-amber-300/[0.06]">
              <Trophy size={26} className="text-amber-300" />
              {!reduce && (
                <motion.span
                  className="absolute inset-0 rounded-full border border-amber-300/30"
                  animate={{ scale: [1, 1.5], opacity: [0.6, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeOut" }}
                />
              )}
            </div>

            <div>
              <span className="mono text-[10px] tracking-[0.2em] text-amber-200/70">
                WEB3 HACKATHON WINNER
              </span>
              <h3 className="mt-3 text-[clamp(1.6rem,4vw,2.6rem)] font-medium tracking-[-0.03em] text-white">
                Stellar BuildStation
              </h3>
              <p className="mono mt-2 text-[11px] tracking-[0.14em] text-white/35">
                KOZHIKODE
              </p>
              <p className="mt-5 max-w-lg text-[14px] leading-relaxed text-white/45">
                Won with <span className="text-white/80">Nebula</span> — a
                zero-knowledge verifiable compute layer that offloads heavy
                workloads off-chain and settles their proofs on Stellar through
                Soroban.
              </p>
            </div>

            <a
              href="#nebula"
              data-cursor="hover"
              className="group inline-flex items-center gap-2.5 self-start rounded-full border border-white/12 px-5 py-2.5 text-[12px] text-white/70 transition-all duration-300 hover:border-amber-300/45 hover:bg-amber-300/[0.07] hover:text-white md:self-center"
            >
              See the case study
              <ArrowUpRight
                size={13}
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

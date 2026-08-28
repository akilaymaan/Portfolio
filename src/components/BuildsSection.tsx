"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { builds } from "@/data/builds";
import { EASE, VIEWPORT_SOFT } from "@/lib/anim";
import { SectionHeader } from "./ui/SectionHeader";
import Portrait from "./Portrait";

export default function BuildsSection() {
  const [active, setActive] = useState<number | null>(null);
  const reduce = useReducedMotion();

  return (
    <section id="build" className="relative z-10 scroll-mt-24 py-24 md:py-28">
      <div className="shell">
        <SectionHeader
          label="What I Build"
          align="split"
          title={
            <>
              Systems, not
              <span className="text-white/30"> demos.</span>
            </>
          }
          lede="Six areas that most of my work falls into — from language model applications and autonomous agents through to verifiable on-chain infrastructure."
        />

        {/* portrait anchors the grid rather than sitting in a column of its own */}
        <div className="grid gap-10 lg:grid-cols-[260px_1fr] lg:gap-12">
          <Portrait />

          <ul className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-white/8 bg-white/[0.06] sm:grid-cols-2">
          {builds.map((b, i) => {
            const on = active === i;
            const off = active !== null && !on;
            return (
              <motion.li
                key={b.n}
                className="group relative bg-[#080808]"
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_SOFT}
                transition={{ duration: 0.7, ease: EASE, delay: i * 0.07 }}
                onHoverStart={() => setActive(i)}
                onHoverEnd={() => setActive(null)}
              >
                <motion.div
                  className="relative h-full p-7 md:p-8"
                  animate={{ opacity: off && !reduce ? 0.4 : 1 }}
                  transition={{ duration: 0.35, ease: EASE }}
                  tabIndex={0}
                  onFocus={() => setActive(i)}
                  onBlur={() => setActive(null)}
                >
                  {/* hover wash */}
                  <motion.div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#6e6bff]/[0.09] to-transparent"
                    animate={{ opacity: on ? 1 : 0 }}
                    transition={{ duration: 0.4, ease: EASE }}
                  />
                  {/* top accent rule */}
                  <motion.div
                    className="absolute inset-x-0 top-0 h-px origin-left bg-gradient-to-r from-[#6e6bff] via-[#a78bfa] to-transparent"
                    animate={{ scaleX: on ? 1 : 0 }}
                    transition={{ duration: 0.55, ease: EASE }}
                  />

                  <div className="relative flex h-full flex-col">
                    <div className="flex items-start justify-between">
                      <motion.span
                        className="mono text-[11px] tracking-[0.2em]"
                        animate={{
                          color: on ? "#8f8dff" : "rgba(255,255,255,0.2)",
                        }}
                        transition={{ duration: 0.3 }}
                      >
                        {b.n}
                      </motion.span>
                      <motion.span
                        className="h-1 w-1 rounded-full bg-[#6e6bff]"
                        animate={{ opacity: on ? 1 : 0, scale: on ? 1 : 0.4 }}
                        transition={{ duration: 0.3 }}
                      />
                    </div>

                    <motion.h3
                      className="mt-14 text-[1.35rem] font-medium tracking-[-0.02em] text-white md:text-[1.5rem]"
                      animate={{ x: on && !reduce ? 4 : 0 }}
                      transition={{ duration: 0.45, ease: EASE }}
                    >
                      {b.title}
                    </motion.h3>

                    <p className="mt-3 text-[13.5px] leading-relaxed text-white/40">
                      {b.description}
                    </p>

                    <motion.div
                      className="mono mt-6 flex flex-wrap gap-x-3 gap-y-1.5 overflow-hidden text-[10px] tracking-[0.12em] text-white/25"
                      animate={{
                        opacity: on ? 1 : 0.35,
                        y: on && !reduce ? 0 : 4,
                      }}
                      transition={{ duration: 0.4, ease: EASE }}
                    >
                      {b.tags.map((t) => (
                        <span key={t}>{t.toUpperCase()}</span>
                      ))}
                    </motion.div>
                  </div>
                </motion.div>
              </motion.li>
            );
          })}
          </ul>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring, useReducedMotion } from "motion/react";
import { experiences } from "@/data/experience";
import { EASE, VIEWPORT_SOFT } from "@/lib/anim";
import { SectionHeader } from "./ui/SectionHeader";

export default function ExperienceTimeline() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 75%", "end 65%"],
  });
  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <section
      id="experience"
      className="relative z-10 scroll-mt-24 py-28 md:py-40"
    >
      <div className="shell">
        <SectionHeader
          label="Experience"
          align="split"
          title="Where the work happens"
          lede="Building an AI automation venture, alongside applied AI engineering work across energy and agricultural operations."
        />

        <div ref={ref} className="relative">
          {/* rail */}
          <div className="absolute left-[7px] top-2 hidden h-full w-px bg-white/8 md:block" />
          <motion.div
            className="absolute left-[7px] top-2 hidden w-px origin-top bg-gradient-to-b from-[#6e6bff] via-[#a78bfa] to-[#6e6bff]/0 md:block"
            style={{ height: "100%", scaleY: reduce ? 1 : progress }}
          />

          <ol className="flex flex-col">
            {experiences.map((e, i) => (
              <motion.li
                key={e.id}
                className="group relative md:pl-16"
                initial={{ opacity: 0, y: 34 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_SOFT}
                transition={{ duration: 0.85, ease: EASE }}
              >
                {/* node */}
                <span className="absolute left-0 top-[30px] hidden md:block">
                  <span
                    className={`relative block h-[15px] w-[15px] rounded-full border transition-colors duration-500 ${
                      e.highlight
                        ? "border-[#6e6bff] bg-[#6e6bff]/25"
                        : "border-white/20 bg-[#0a0a0a] group-hover:border-white/45"
                    }`}
                  >
                    {e.highlight && (
                      <>
                        <span className="absolute inset-[4px] rounded-full bg-[#8f8dff]" />
                        {!reduce && (
                          <motion.span
                            className="absolute -inset-1 rounded-full border border-[#6e6bff]/50"
                            animate={{ scale: [1, 1.8], opacity: [0.7, 0] }}
                            transition={{
                              duration: 2.8,
                              repeat: Infinity,
                              ease: "easeOut",
                            }}
                          />
                        )}
                      </>
                    )}
                  </span>
                </span>

                <div
                  className={`relative overflow-hidden border-t border-white/8 py-9 transition-colors duration-500 md:py-11 ${
                    e.highlight ? "" : ""
                  } ${i === experiences.length - 1 ? "border-b" : ""}`}
                >
                  {/* highlight wash for ObsiLoom */}
                  {e.highlight && (
                    <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_60%_120%_at_0%_50%,rgba(110,107,255,0.10),transparent_65%)]" />
                  )}
                  <div className="pointer-events-none absolute inset-0 -z-10 bg-white/[0.015] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                  <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:gap-12">
                    <div className="lg:w-[38%] lg:shrink-0">
                      <div className="mono flex items-center gap-3 text-[10px] tracking-[0.18em]">
                        <span className="text-white/20">{e.index}</span>
                        <span
                          className={
                            e.highlight ? "text-[#8f8dff]" : "text-white/35"
                          }
                        >
                          {e.period.toUpperCase()}
                        </span>
                        {e.highlight && (
                          <span className="rounded-full border border-[#6e6bff]/35 bg-[#6e6bff]/10 px-2 py-0.5 text-[9px] text-[#8f8dff]">
                            CURRENT
                          </span>
                        )}
                      </div>

                      <h3
                        className={`mt-4 font-medium tracking-[-0.03em] text-white ${
                          e.highlight
                            ? "text-[clamp(1.9rem,4.4vw,3rem)]"
                            : "text-[clamp(1.5rem,3vw,2.1rem)]"
                        }`}
                      >
                        {e.company}
                      </h3>
                      <p className="mt-1.5 text-[14px] text-white/45">
                        {e.role}
                      </p>
                    </div>

                    <div className="lg:flex-1 lg:pt-1">
                      <p className="max-w-xl text-[14.5px] leading-relaxed text-white/50">
                        {e.description}
                      </p>

                      <ul className="mt-6 grid gap-x-8 gap-y-2 sm:grid-cols-2">
                        {e.responsibilities.map((r) => (
                          <li
                            key={r}
                            className="flex items-baseline gap-2.5 text-[13px] leading-relaxed text-white/38"
                          >
                            <span className="mt-[7px] h-px w-2.5 shrink-0 bg-white/20 transition-colors duration-500 group-hover:bg-[#6e6bff]/70" />
                            {r}
                          </li>
                        ))}
                      </ul>

                      {e.stack && (
                        <div className="mono mt-7 flex flex-wrap gap-2">
                          {e.stack.map((s) => (
                            <span
                              key={s}
                              className="rounded border border-white/8 bg-white/[0.02] px-2.5 py-1 text-[10px] tracking-[0.1em] text-white/35 transition-all duration-300 hover:-translate-y-px hover:border-white/16 hover:text-white/60"
                            >
                              {s.toUpperCase()}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

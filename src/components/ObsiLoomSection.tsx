"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { obsiloomFlow, obsiloomUseCases } from "@/data/builds";
import { EASE, VIEWPORT_SOFT } from "@/lib/anim";
import { Reveal, MaskLine } from "./ui/Reveal";

export default function ObsiLoomSection() {
  const reduce = useReducedMotion();
  const [step, setStep] = useState(0);
  const [running, setRunning] = useState(false);

  // The workflow only animates while it's actually on screen.
  useEffect(() => {
    if (reduce || !running) return;
    const t = setInterval(
      () => setStep((s) => (s + 1) % (obsiloomFlow.length + 1)),
      950
    );
    return () => clearInterval(t);
  }, [reduce, running]);

  return (
    <section
      id="obsiloom"
      className="relative z-10 scroll-mt-24 overflow-hidden py-24 md:py-28"
    >
      {/* section-local ambience */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_60%_at_50%_0%,rgba(110,107,255,0.10),transparent_65%)]"
      />

      <div className="shell relative">
        {/* masthead */}
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <span className="mono inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-[10px] tracking-[0.18em] text-white/45">
              <span className="h-1 w-1 rounded-full bg-[#6e6bff]" />
              THE VENTURE
            </span>
          </Reveal>

          <h2 className="display mt-8 text-[clamp(3rem,10vw,7rem)] text-white">
            <MaskLine>OBSILOOM</MaskLine>
          </h2>

          <Reveal delay={0.12}>
            <p className="mt-5 text-[clamp(1rem,2vw,1.35rem)] font-light tracking-[-0.02em] text-white/50">
              AI Automation for Businesses
            </p>
          </Reveal>

          <Reveal delay={0.18}>
            <p className="mx-auto mt-7 max-w-xl text-[14.5px] leading-relaxed text-white/40">
              Custom AI agents and intelligent workflows that take repeated
              business processes off people&apos;s desks — across sales,
              operations and customer support.
            </p>
          </Reveal>
        </div>

        {/* workflow */}
        <motion.div
          className="mt-20 rounded-2xl border border-white/8 bg-[#080808]/70 p-6 backdrop-blur-sm md:p-10"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_SOFT}
          transition={{ duration: 0.85, ease: EASE }}
          onViewportEnter={() => setRunning(true)}
          onViewportLeave={() => setRunning(false)}
        >
          <div className="mono mb-9 flex items-center justify-between text-[10px] tracking-[0.18em] text-white/25">
            <span>AGENT WORKFLOW</span>
            <span className="flex items-center gap-2">
              <motion.span
                className="h-1.5 w-1.5 rounded-full bg-emerald-400"
                animate={reduce ? undefined : { opacity: [1, 0.25, 1] }}
                transition={{ duration: 1.8, repeat: Infinity }}
              />
              LIVE
            </span>
          </div>

          <ol className="flex flex-col gap-0 md:flex-row md:items-stretch">
            {obsiloomFlow.map((f, i) => {
              const on = !reduce && step > i;
              const firing = !reduce && step === i + 1;
              return (
                <li
                  key={f.id}
                  className="relative flex flex-1 items-center gap-4 md:flex-col md:items-center md:gap-0 md:text-center"
                >
                  {/* connector */}
                  {i < obsiloomFlow.length - 1 && (
                    <>
                      {/* desktop: horizontal */}
                      <div className="absolute left-1/2 top-[21px] hidden h-px w-full md:block">
                        <div className="absolute inset-0 bg-white/8" />
                        <motion.div
                          className="absolute inset-0 origin-left bg-gradient-to-r from-[#6e6bff] to-[#a78bfa]"
                          animate={{ scaleX: on ? 1 : 0 }}
                          transition={{ duration: 0.45, ease: EASE }}
                        />
                      </div>
                      {/* mobile: vertical */}
                      <div className="absolute left-[21px] top-[42px] h-full w-px md:hidden">
                        <div className="absolute inset-0 bg-white/8" />
                        <motion.div
                          className="absolute inset-0 origin-top bg-gradient-to-b from-[#6e6bff] to-[#a78bfa]"
                          animate={{ scaleY: on ? 1 : 0 }}
                          transition={{ duration: 0.45, ease: EASE }}
                        />
                      </div>
                    </>
                  )}

                  <div className="relative z-10 grid h-[42px] w-[42px] shrink-0 place-items-center">
                    <span className="absolute inset-0 rounded-full border border-white/10 bg-[#0a0a0a]" />
                    <motion.span
                      className="absolute inset-0 rounded-full border border-[#6e6bff] bg-[#6e6bff]/12"
                      animate={{ opacity: on ? 1 : 0, scale: on ? 1 : 0.7 }}
                      transition={{ duration: 0.35, ease: EASE }}
                    />
                    {firing && (
                      <motion.span
                        className="absolute inset-0 rounded-full border border-[#6e6bff]"
                        initial={{ scale: 1, opacity: 0.8 }}
                        animate={{ scale: 1.9, opacity: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                      />
                    )}
                    <motion.span
                      className="relative h-1.5 w-1.5 rounded-full"
                      animate={{
                        backgroundColor: on ? "#8f8dff" : "rgba(255,255,255,0.25)",
                      }}
                      transition={{ duration: 0.3 }}
                    />
                  </div>

                  <div className="py-4 md:pt-5">
                    <p className="mono text-[10.5px] tracking-[0.12em] text-white md:min-h-[3em]">
                      {f.label.toUpperCase()}
                    </p>
                    <p className="mono mt-1 text-[9px] tracking-[0.1em] text-white/28">
                      {f.meta}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </motion.div>

        {/* use cases */}
        <div className="mt-16 grid gap-px overflow-hidden rounded-xl border border-white/8 bg-white/[0.06] sm:grid-cols-2 lg:grid-cols-4">
          {obsiloomUseCases.map((u, i) => (
            <motion.div
              key={u.title}
              className="group relative bg-[#080808] p-7"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_SOFT}
              transition={{ duration: 0.6, ease: EASE, delay: i * 0.07 }}
            >
              <div className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-gradient-to-r from-[#6e6bff] to-transparent transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100" />
              <span className="mono text-[10px] tracking-[0.16em] text-white/20">
                0{i + 1}
              </span>
              <h3 className="mt-5 text-[16px] font-medium tracking-[-0.015em] text-white transition-transform duration-500 group-hover:translate-x-1">
                {u.title}
              </h3>
              <p className="mt-2.5 text-[13px] leading-relaxed text-white/38">
                {u.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import { motion } from "motion/react";
import { techStack } from "@/data/techstack";
import { EASE, VIEWPORT_SOFT } from "@/lib/anim";
import { SectionHeader } from "./ui/SectionHeader";

export default function TechStack() {
  return (
    <section id="stack" className="relative z-10 scroll-mt-24 py-24 md:py-28">
      <div className="shell">
        <SectionHeader
          label="Stack"
          align="split"
          title="The tools underneath"
          lede="What I actually reach for. No percentages — these are either things I've shipped with or things I haven't."
        />

        <div className="flex flex-col">
          {techStack.map((cat, ci) => (
            <motion.div
              key={cat.id}
              className="group grid gap-6 border-t border-white/8 py-9 last:border-b md:grid-cols-[240px_1fr] md:gap-10 md:py-11"
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_SOFT}
              transition={{ duration: 0.7, ease: EASE, delay: ci * 0.05 }}
            >
              <div className="flex items-baseline gap-4 md:block">
                <span className="mono text-[10px] tracking-[0.18em] text-white/20 transition-colors duration-500 group-hover:text-[#8f8dff]">
                  {cat.n}
                </span>
                <h3 className="text-[17px] font-medium tracking-[-0.02em] text-white/85 md:mt-3">
                  {cat.name}
                </h3>
              </div>

              <ul className="flex flex-wrap items-baseline gap-x-2 gap-y-2.5">
                {cat.items.map((item, i) => (
                  <li key={item} className="flex items-baseline gap-2">
                    <motion.span
                      className="mono inline-block cursor-default text-[12px] tracking-[0.02em] text-white/40 transition-colors duration-300 hover:text-white"
                      whileHover={{ y: -2 }}
                      transition={{ type: "spring", stiffness: 500, damping: 24 }}
                    >
                      {item}
                    </motion.span>
                    {i < cat.items.length - 1 && (
                      <span className="text-white/12" aria-hidden>
                        /
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

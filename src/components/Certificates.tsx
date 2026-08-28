"use client";

import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { certificates } from "@/data/certificates";
import { education } from "@/data/site";
import { EASE, VIEWPORT_SOFT } from "@/lib/anim";
import { SectionHeader } from "./ui/SectionHeader";

export default function Certificates() {
  return (
    <section
      id="certificates"
      className="relative z-10 scroll-mt-24 py-24 md:py-28"
    >
      <div className="shell">
        <SectionHeader
          label="Certificates"
          align="split"
          title="Credentials"
          lede="Verified IBM credentials. Every entry links to its live certificate page."
        />

        <ul className="flex flex-col">
          {certificates.map((c, i) => (
            <motion.li
              key={c.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_SOFT}
              transition={{ duration: 0.6, ease: EASE, delay: i * 0.06 }}
            >
              <a
                href={c.url}
                target="_blank"
                rel="noreferrer"
                data-cursor-label="VERIFY"
                className="group relative flex items-center gap-6 border-t border-white/8 py-6 transition-colors last:border-b md:py-7"
              >
                {/* hover wash */}
                <span className="pointer-events-none absolute inset-x-[-0.75rem] inset-y-0 rounded-lg bg-white/[0.02] opacity-0 transition-opacity duration-500 group-hover:opacity-100 md:inset-x-[-1.5rem]" />

                <span className="mono relative w-8 shrink-0 text-[10px] tracking-[0.16em] text-white/20 transition-colors duration-300 group-hover:text-[#8f8dff]">
                  {String(i + 1).padStart(2, "0")}
                </span>

                <div className="relative min-w-0 flex-1">
                  <h3 className="text-[15px] font-medium tracking-[-0.015em] text-white/85 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1 group-hover:text-white md:text-[17px]">
                    {c.name}
                  </h3>
                  <p className="mono mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] tracking-[0.12em] text-white/28">
                    <span>{c.issuer.toUpperCase()}</span>
                    {c.code && (
                      <>
                        <span className="text-white/12">·</span>
                        <span>{c.code}</span>
                      </>
                    )}
                  </p>
                </div>

                <span className="mono relative hidden shrink-0 text-[10px] tracking-[0.14em] text-white/25 sm:block">
                  {c.date.toUpperCase()}
                </span>

                <span className="relative grid h-8 w-8 shrink-0 place-items-center rounded-full border border-white/10 text-white/35 transition-all duration-500 group-hover:border-[#6e6bff]/50 group-hover:bg-[#6e6bff]/10 group-hover:text-white">
                  <ArrowUpRight
                    size={13}
                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </span>
              </a>
            </motion.li>
          ))}
        </ul>

        {/* education — deliberately quiet */}
        <motion.div
          className="mt-16 flex flex-col gap-2 border-l border-white/10 pl-6"
          initial={{ opacity: 0, x: -12 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={VIEWPORT_SOFT}
          transition={{ duration: 0.7, ease: EASE }}
        >
          <span className="label">Education</span>
          <p className="mt-2 text-[17px] font-medium tracking-[-0.02em] text-white/85">
            {education.institution}
          </p>
          <p className="text-[13.5px] text-white/40">{education.degree}</p>
        </motion.div>
      </div>
    </section>
  );
}

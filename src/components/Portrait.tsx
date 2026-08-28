"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import { EASE, VIEWPORT_SOFT } from "@/lib/anim";
import { site } from "@/data/site";

/**
 * Editorial portrait for the About section. The source is a square frame on a
 * bright warm backdrop, so it is crushed down and cooled to sit inside the
 * palette rather than on top of it — otherwise it becomes the brightest object
 * on a near-black page and outweighs the type.
 */
export default function Portrait() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["12px", "-12px"]);

  return (
    <motion.div
      ref={ref}
      className="group relative w-[180px] sm:w-[210px] lg:sticky lg:top-28 lg:w-full lg:self-start"
      initial={{ opacity: 0, y: reduce ? 0 : 24, scale: reduce ? 1 : 0.975 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={VIEWPORT_SOFT}
      transition={{ duration: 0.9, ease: EASE, delay: 0.05 }}
      style={{ y: reduce ? undefined : y }}
    >
      {/* atmospheric glow behind the frame */}
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-10 -z-10 opacity-60 blur-[52px] transition-opacity duration-700 group-hover:opacity-90"
        style={{
          background:
            "radial-gradient(ellipse 65% 55% at 50% 40%, rgba(110,107,255,0.22), rgba(167,139,250,0.05) 60%, transparent 78%)",
        }}
      />

      <div className="relative overflow-hidden rounded-xl border border-white/8 bg-[#080808] transition-colors duration-500 group-hover:border-white/16">
        <div className="relative aspect-[4/5]">
          <Image
            src="/profile.jpg"
            alt={`${site.name} — AI Engineer and Web3 Developer`}
            fill
            sizes="(max-width: 639px) 180px, (max-width: 1023px) 210px, 260px"
            className="object-cover object-top brightness-[0.62] contrast-[1.18] saturate-[0.3] transition-all duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform group-hover:scale-[1.03] group-hover:brightness-[0.78] group-hover:saturate-[0.55]"
          />

          {/* pull the remaining warmth toward the palette */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-[#6e6bff]/16 mix-blend-color"
          />
          {/* settle the whole frame into the page ground */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-[#050505]/35 transition-opacity duration-700 group-hover:opacity-60"
          />
          {/* fade the bottom edge out instead of cutting it */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/30 to-transparent"
          />
          {/* faint light rake from the top-left */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/[0.05] via-transparent to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100"
          />
        </div>

        {/* corner ticks, echoing the project cards */}
        <span
          aria-hidden
          className="absolute left-3 top-3 h-3 w-3 border-l border-t border-white/12 transition-colors duration-500 group-hover:border-[#6e6bff]/60"
        />
        <span
          aria-hidden
          className="absolute bottom-3 right-3 h-3 w-3 border-b border-r border-white/12 transition-colors duration-500 group-hover:border-[#6e6bff]/60"
        />
      </div>
    </motion.div>
  );
}

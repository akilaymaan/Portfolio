"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import { ArrowUpRight, Mail } from "lucide-react";
import { Github, Linkedin } from "./ui/BrandIcons";
import { site } from "@/data/site";
import { EASE, VIEWPORT_SOFT } from "@/lib/anim";
import { MaskLine, Reveal } from "./ui/Reveal";
import { Magnetic } from "./ui/Magnetic";

export default function Contact() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center center"],
  });
  const glow = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const glowScale = useTransform(scrollYProgress, [0, 1], [0.7, 1]);

  return (
    <section
      id="contact"
      ref={ref}
      className="relative z-10 scroll-mt-24 overflow-hidden pb-24 pt-32 md:pb-32 md:pt-44"
    >
      {/* radial glow behind the CTA */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 h-[70vw] w-[70vw] max-h-[720px] max-w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[120px]"
        style={{
          opacity: reduce ? 0.55 : glow,
          scale: reduce ? 1 : glowScale,
          background:
            "radial-gradient(circle, rgba(110,107,255,0.22) 0%, rgba(167,139,250,0.09) 45%, transparent 70%)",
        }}
      />

      <div className="shell relative text-center">
        <Reveal>
          <span className="mono inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-[10px] tracking-[0.18em] text-white/45">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inset-0 rounded-full bg-emerald-400" />
              {!reduce && (
                <motion.span
                  className="absolute inset-0 rounded-full bg-emerald-400"
                  animate={{ scale: [1, 2.6, 1], opacity: [0.7, 0, 0.7] }}
                  transition={{ duration: 2.6, repeat: Infinity, ease: "easeOut" }}
                />
              )}
            </span>
            {site.availability.toUpperCase()}
          </span>
        </Reveal>

        <h2 className="display mx-auto mt-10 max-w-5xl text-[clamp(2.6rem,8vw,6.5rem)] text-white">
          <MaskLine>Let&apos;s build</MaskLine>
          <MaskLine delay={0.08}>
            <span className="bg-gradient-to-r from-white via-white to-[#8f8dff]/70 bg-clip-text text-transparent">
              something intelligent.
            </span>
          </MaskLine>
        </h2>

        <Reveal delay={0.2}>
          <p className="mx-auto mt-8 max-w-lg text-[15px] leading-relaxed text-white/45 md:text-base">
            AI systems. Automation. Web3 infrastructure. Let&apos;s turn the idea
            into something real.
          </p>
        </Reveal>

        {/* actions */}
        <motion.div
          className="mt-14 flex flex-wrap items-center justify-center gap-3"
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_SOFT}
          transition={{ duration: 0.8, ease: EASE, delay: 0.24 }}
        >
          <Magnetic strength={0.32}>
            <a
              href={`mailto:${site.email}`}
              data-cursor-label="EMAIL"
              className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-white px-7 py-3.5 text-[13px] font-medium text-[#050505]"
            >
              <span className="absolute inset-0 -translate-y-full bg-gradient-to-b from-[#8f8dff] to-[#6e6bff] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0" />
              <Mail
                size={14}
                className="relative z-10 transition-colors duration-300 group-hover:text-white"
              />
              <span className="relative z-10 transition-colors duration-300 group-hover:text-white">
                Email me
              </span>
              <ArrowUpRight
                size={14}
                className="relative z-10 transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-white"
              />
            </a>
          </Magnetic>

          <Magnetic strength={0.32}>
            <a
              href={site.github}
              target="_blank"
              rel="noreferrer"
              data-cursor-label="GITHUB"
              className="group inline-flex items-center gap-2.5 rounded-full border border-white/12 px-7 py-3.5 text-[13px] text-white/75 transition-all duration-300 hover:border-[#6e6bff]/55 hover:bg-[#6e6bff]/[0.08] hover:text-white"
            >
              <Github
                size={14}
                className="transition-transform duration-500 group-hover:rotate-[14deg]"
              />
              GitHub
            </a>
          </Magnetic>

          <Magnetic strength={0.32}>
            <a
              href={site.linkedin}
              target="_blank"
              rel="noreferrer"
              data-cursor-label="LINKEDIN"
              className="group inline-flex items-center gap-2.5 rounded-full border border-white/12 px-7 py-3.5 text-[13px] text-white/75 transition-all duration-300 hover:border-[#6e6bff]/55 hover:bg-[#6e6bff]/[0.08] hover:text-white"
            >
              <Linkedin
                size={14}
                className="transition-transform duration-500 group-hover:-rotate-[10deg]"
              />
              LinkedIn
            </a>
          </Magnetic>
        </motion.div>

        <Reveal delay={0.34}>
          <a
            href={`mailto:${site.email}`}
            className="mono mt-12 inline-block text-[12px] tracking-[0.14em] text-white/30 transition-colors hover:text-white/70"
          >
            <span className="link-underline">
              {site.email.toUpperCase()}
            </span>
          </a>
        </Reveal>
      </div>
    </section>
  );
}

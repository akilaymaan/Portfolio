"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import { ArrowDown, MapPin } from "lucide-react";
import { Github } from "./ui/BrandIcons";
import { site } from "@/data/site";
import { EASE } from "@/lib/anim";
import SystemVisualization from "./SystemVisualization";
import { Magnetic } from "./ui/Magnetic";

const BASE = 1.55; // waits out the loader

export default function Hero() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);

  // Below lg the hero is taller than the viewport, so the scroll-out would
  // empty it while it is still on screen. Keep the recede for lg and up.
  const [wide, setWide] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const sync = () => setWide(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  // The hero doesn't cut — it recedes into the section below it. The copy's
  // downward drift is bounded: at the original 38% it travelled further than
  // the gap to the next section, landing the CTAs and the meta strip on top of
  // the "What I Build" heading between roughly 1024px and 1280px, where the
  // hero is shortest relative to its content. The fade curve is unchanged.
  const copyY = useTransform(scrollYProgress, [0, 0.6], ["0%", "10%"]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.62], [1, 0]);
  // Once it has faded out, the copy must not keep intercepting clicks.
  const copyPointer = useTransform(copyOpacity, (v) => (v < 0.05 ? "none" : "auto"));
  const vizScale = useTransform(scrollYProgress, [0, 1], [1, 0.7]);
  const vizY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const vizOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const vizBlur = useTransform(scrollYProgress, [0, 0.9], ["blur(0px)", "blur(6px)"]);

  /** Drops a scroll-linked value when it shouldn't apply. */
  const s = <T,>(v: T) => (reduce || !wide ? undefined : v);

  return (
    <section
      id="top"
      ref={ref}
      className="relative z-10 min-h-[100svh] pb-16 pt-[calc(var(--nav-h)+3rem)] md:pb-20 lg:pb-0"
    >
      <div className="shell grid items-center gap-14 lg:min-h-[calc(100svh-var(--nav-h)-3rem)] lg:grid-cols-[1.05fr_1fr] lg:gap-8">
        {/* ---------- copy ---------- */}
        <motion.div
          className="relative z-10 max-w-[42rem]"
          style={{
            y: s(copyY),
            opacity: s(copyOpacity),
            pointerEvents: s(copyPointer),
          }}
        >
          <motion.div
            className="flex items-center gap-3"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE, delay: BASE }}
          >
            <span className="h-px w-8 bg-gradient-to-r from-[#6e6bff] to-transparent" />
            <span className="label text-white/45">{site.eyebrow}</span>
          </motion.div>

          <h1 className="display mt-7 text-[clamp(2.75rem,7.6vw,5.6rem)] text-white">
            {site.headline.map((line, i) => (
              <span key={line} className="block overflow-hidden pb-[0.06em]">
                <motion.span
                  className="block will-change-transform"
                  initial={reduce ? { opacity: 0 } : { y: "110%" }}
                  animate={reduce ? { opacity: 1 } : { y: "0%" }}
                  transition={{
                    duration: 1.05,
                    ease: EASE,
                    delay: BASE + 0.08 + i * 0.09,
                  }}
                >
                  {i === 1 ? (
                    <span className="bg-gradient-to-r from-white via-white to-white/45 bg-clip-text text-transparent">
                      {line}
                    </span>
                  ) : (
                    line
                  )}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            className="mt-8 max-w-lg text-[15px] leading-relaxed text-white/45 md:text-[16px]"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: BASE + 0.34 }}
          >
            {site.sub}
          </motion.p>

          {/* CTAs */}
          <motion.div
            className="mt-11 flex flex-wrap items-center gap-3"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: BASE + 0.44 }}
          >
            <Magnetic strength={0.28}>
              <a
                href="#nebula"
                data-cursor="hover"
                className="group relative inline-flex items-center gap-2.5 overflow-hidden rounded-full bg-white px-6 py-3 text-[13px] font-medium text-[#050505] transition-colors"
              >
                <span className="absolute inset-0 -translate-y-full bg-gradient-to-b from-[#8f8dff] to-[#6e6bff] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0" />
                <span className="relative z-10 transition-colors duration-300 group-hover:text-white">
                  View Projects
                </span>
                <ArrowDown
                  size={14}
                  className="relative z-10 transition-all duration-300 group-hover:translate-y-0.5 group-hover:text-white"
                />
              </a>
            </Magnetic>

            <Magnetic strength={0.28}>
              <a
                href={site.github}
                target="_blank"
                rel="noreferrer"
                data-cursor-label="GITHUB"
                className="group inline-flex items-center gap-2.5 rounded-full border border-white/12 px-6 py-3 text-[13px] text-white/75 transition-all duration-300 hover:border-[#6e6bff]/55 hover:bg-[#6e6bff]/[0.08] hover:text-white"
              >
                <Github
                  size={14}
                  className="transition-transform duration-500 group-hover:rotate-[14deg]"
                />
                GitHub
              </a>
            </Magnetic>
          </motion.div>

          {/* meta strip */}
          <motion.div
            className="mono mt-12 flex flex-wrap items-center gap-x-7 gap-y-3 text-[11px] tracking-[0.14em] text-white/30"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, ease: EASE, delay: BASE + 0.6 }}
          >
            <span className="inline-flex items-center gap-2">
              <MapPin size={11} className="text-white/25" />
              {site.location.toUpperCase()}
            </span>
            <span className="inline-flex items-center gap-2.5">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inset-0 rounded-full bg-emerald-400" />
                {!reduce && (
                  <motion.span
                    className="absolute inset-0 rounded-full bg-emerald-400"
                    animate={{ scale: [1, 2.8, 1], opacity: [0.7, 0, 0.7] }}
                    transition={{ duration: 2.6, repeat: Infinity, ease: "easeOut" }}
                  />
                )}
              </span>
              {site.availability.toUpperCase()}
            </span>
          </motion.div>
        </motion.div>

        {/* ---------- visualization ---------- */}
        <motion.div
          className="relative -mx-2 sm:mx-0 lg:-mr-6"
          style={{
            scale: s(vizScale),
            y: s(vizY),
            opacity: s(vizOpacity),
            filter: s(vizBlur),
          }}
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.3, ease: EASE, delay: BASE + 0.15 }}
        >
          <div className="mono mb-3 flex items-center justify-between px-1 text-[10px] tracking-[0.18em] text-white/20">
            <span>SYSTEM MAP</span>
            <span className="hidden sm:inline">v2026.1</span>
          </div>
          <SystemVisualization />
        </motion.div>
      </div>

      {/* scroll cue */}
      <motion.div
        className="pointer-events-none absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 lg:flex"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        style={{ opacity: s(copyOpacity) }}
        transition={{ duration: 1, delay: BASE + 0.8 }}
      >
        <span className="mono text-[9px] tracking-[0.24em] text-white/20">
          SCROLL
        </span>
        <div className="relative h-9 w-px overflow-hidden bg-white/10">
          {!reduce && (
            <motion.div
              className="absolute inset-x-0 h-3 bg-gradient-to-b from-transparent via-[#6e6bff] to-transparent"
              animate={{ y: ["-100%", "300%"] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
            />
          )}
        </div>
      </motion.div>
    </section>
  );
}

"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";

/**
 * Ambient environment: a masked technical grid, two very slow light bodies,
 * and a faint scanning sweep. Everything is transform/opacity only.
 */
export default function Background() {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const gridY = useTransform(scrollYProgress, [0, 1], ["0px", "-140px"]);
  const warmth = useTransform(scrollYProgress, [0, 0.82, 1], [0, 0, 1]);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* base wash */}
      <div className="absolute inset-0 bg-[#050505]" />

      {/* technical grid, radially masked so it fades at the edges */}
      <motion.div
        style={{ y: reduce ? 0 : gridY }}
        className="absolute inset-x-0 -top-24 h-[130%] grid-field opacity-[0.55]"
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_58%_45%_at_50%_28%,transparent_0%,#050505_78%)]" />
      </motion.div>

      {/* slow light body — indigo */}
      <motion.div
        className="absolute left-[8%] top-[-14%] h-[62vw] w-[62vw] max-h-[820px] max-w-[820px] rounded-full blur-[130px]"
        style={{
          background:
            "radial-gradient(circle, rgba(110,107,255,0.16) 0%, rgba(110,107,255,0.05) 42%, transparent 70%)",
        }}
        animate={reduce ? undefined : { x: [0, 70, -30, 0], y: [0, 44, 14, 0] }}
        transition={{ duration: 44, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* slow light body — violet */}
      <motion.div
        className="absolute right-[-8%] top-[42%] h-[52vw] w-[52vw] max-h-[700px] max-w-[700px] rounded-full blur-[140px]"
        style={{
          background:
            "radial-gradient(circle, rgba(167,139,250,0.11) 0%, rgba(79,157,255,0.04) 45%, transparent 72%)",
        }}
        animate={reduce ? undefined : { x: [0, -56, 22, 0], y: [0, -38, -8, 0] }}
        transition={{ duration: 56, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* the page warms slightly as the contact section arrives */}
      <motion.div
        className="absolute inset-x-0 bottom-0 h-[70vh]"
        style={{
          opacity: warmth,
          background:
            "radial-gradient(ellipse 70% 100% at 50% 118%, rgba(110,107,255,0.20) 0%, rgba(110,107,255,0.05) 45%, transparent 72%)",
        }}
      />

      {/* vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_90%_70%_at_50%_50%,transparent_40%,rgba(0,0,0,0.55)_100%)]" />
    </div>
  );
}

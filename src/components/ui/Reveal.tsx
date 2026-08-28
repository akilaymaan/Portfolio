"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";
import { EASE, VIEWPORT_SOFT } from "@/lib/anim";

/** Mask-reveal for a single line of display type. */
export function MaskLine({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  // The observer has to sit on the clipping wrapper: an IntersectionObserver on
  // the inner span never fires, because the ancestor's overflow clips it out.
  return (
    <motion.span
      className={`block overflow-hidden ${className}`}
      initial="hidden"
      whileInView="show"
      viewport={VIEWPORT_SOFT}
    >
      <motion.span
        className="block will-change-transform"
        variants={
          reduce
            ? { hidden: { opacity: 0 }, show: { opacity: 1 } }
            : { hidden: { y: "110%" }, show: { y: "0%" } }
        }
        transition={{ duration: 1, ease: EASE, delay }}
      >
        {children}
      </motion.span>
    </motion.span>
  );
}

/** Generic rise-in on scroll. */
export function Reveal({
  children,
  delay = 0,
  y = 22,
  className = "",
  as = "div",
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  as?: "div" | "li" | "section" | "span" | "p";
}) {
  const reduce = useReducedMotion();
  const M = motion[as] as typeof motion.div;
  return (
    <M
      className={className}
      initial={{ opacity: 0, y: reduce ? 0 : y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_SOFT}
      transition={{ duration: 0.8, ease: EASE, delay }}
    >
      {children}
    </M>
  );
}

/** A hairline that draws itself horizontally into view. */
export function DrawLine({ className = "" }: { className?: string }) {
  return (
    <motion.div
      className={`h-px w-full origin-left bg-white/10 ${className}`}
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={VIEWPORT_SOFT}
      transition={{ duration: 1.1, ease: EASE }}
    />
  );
}

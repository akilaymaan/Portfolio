"use client";

import { motion } from "motion/react";
import { usePrefersReducedMotion } from "../ThemeProvider";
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
  const reduce = usePrefersReducedMotion();
  // The observer has to sit on the clipping wrapper: an IntersectionObserver on
  // the inner span never fires, because the ancestor's overflow clips it out.
  if (reduce) return <span className={`block ${className}`}>{children}</span>;
  return (
    <motion.span
      className={`block overflow-hidden ${className}`}
      initial={reduce ? false : "hidden"}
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
        transition={{
          duration: reduce ? 0 : 0.7,
          ease: EASE,
          delay: reduce ? 0 : delay,
        }}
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
  const reduce = usePrefersReducedMotion();
  const M = motion[as] as typeof motion.div;
  if (reduce) {
    const Tag = as;
    return <Tag className={className}>{children}</Tag>;
  }
  return (
    <M
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_SOFT}
      transition={{
        duration: reduce ? 0 : 0.65,
        ease: EASE,
        delay: reduce ? 0 : delay,
      }}
    >
      {children}
    </M>
  );
}

/** A hairline that draws itself horizontally into view. */
export function DrawLine({ className = "" }: { className?: string }) {
  const reduce = usePrefersReducedMotion();
  return (
    <motion.div
      className={`h-px w-full origin-left bg-line-soft ${className}`}
      initial={reduce ? false : { scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={VIEWPORT_SOFT}
      transition={{ duration: reduce ? 0 : 0.8, ease: EASE }}
    />
  );
}

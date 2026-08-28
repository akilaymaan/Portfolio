import type { Variants, Transition } from "motion/react";

export const EASE = [0.16, 1, 0.3, 1] as const;
export const EASE_IO = [0.65, 0, 0.35, 1] as const;

export const spring: Transition = {
  type: "spring",
  stiffness: 380,
  damping: 34,
  mass: 0.7,
};

export const softSpring: Transition = {
  type: "spring",
  stiffness: 160,
  damping: 24,
};

/** Container that staggers its children in. */
export const stagger = (delay = 0, each = 0.06): Variants => ({
  hidden: {},
  show: {
    transition: { delayChildren: delay, staggerChildren: each },
  },
});

/** Standard rise-in child. */
export const rise: Variants = {
  hidden: { opacity: 0, y: 22 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: EASE },
  },
};

export const riseSm: Variants = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
};

export const fade: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.9, ease: EASE } },
};

/** Text mask reveal — pair with an overflow-hidden wrapper. */
export const maskUp: Variants = {
  hidden: { y: "110%" },
  show: {
    y: "0%",
    transition: { duration: 1, ease: EASE },
  },
};

/** Draws an SVG path. Requires pathLength on the element. */
export const draw: Variants = {
  hidden: { pathLength: 0, opacity: 0 },
  show: {
    pathLength: 1,
    opacity: 1,
    transition: { pathLength: { duration: 1.4, ease: EASE }, opacity: { duration: 0.2 } },
  },
};

export const VIEWPORT = { once: true, amount: 0.25 } as const;
export const VIEWPORT_SOFT = { once: true, amount: 0.12 } as const;

"use client";

import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { EASE } from "@/lib/anim";

const STEPS = [
  { n: "01", text: "Initializing system" },
  { n: "02", text: "Loading projects" },
  { n: "03", text: "Ready" },
];

/** ~1.4s cinematic boot sequence. Skipped under reduced motion. */
export default function PageLoader() {
  const reduce = useReducedMotion();
  const [done, setDone] = useState(false);
  const [step, setStep] = useState(0);

  // The loader is client-only: the server has no way to know the user's
  // motion preference, so it renders nothing until after hydration.
  const subscribe = useCallback(() => () => {}, []);
  const mounted = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );

  useEffect(() => {
    if (!mounted || reduce) return;
    document.body.style.overflow = "hidden";
    const t = [
      setTimeout(() => setStep(1), 430),
      setTimeout(() => setStep(2), 830),
      setTimeout(() => setDone(true), 1380),
    ];
    return () => {
      t.forEach(clearTimeout);
      document.body.style.overflow = "";
    };
  }, [mounted, reduce]);

  useEffect(() => {
    if (done) document.body.style.overflow = "";
  }, [done]);

  if (!mounted || reduce) return null;

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[120] flex flex-col justify-between bg-[#050505] px-[var(--gutter)] py-10"
          exit={{ opacity: 0, filter: "blur(8px)" }}
          transition={{ duration: 0.6, ease: EASE }}
        >
          <motion.div
            className="mono flex items-center gap-3 text-[11px] tracking-[0.22em] text-white/35"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#6e6bff] shadow-[0_0_10px_2px_rgba(110,107,255,0.7)]" />
            KERALA, INDIA
          </motion.div>

          <div className="flex flex-col gap-8">
            <h1 className="display overflow-hidden text-[clamp(2.5rem,9vw,7rem)] text-white">
              <motion.span
                className="block"
                initial={{ y: "110%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 0.9, ease: EASE, delay: 0.05 }}
              >
                AKIL AYMAN
              </motion.span>
            </h1>

            <div className="h-5">
              <AnimatePresence mode="wait">
                <motion.div
                  key={step}
                  className="mono flex items-center gap-3 text-[11px] tracking-[0.2em] text-white/40"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25, ease: EASE }}
                >
                  <span className="text-[#6e6bff]">{STEPS[step].n}</span>
                  <span>{STEPS[step].text.toUpperCase()}</span>
                  <span className="text-white/20">
                    {step === 2 ? "." : "..."}
                  </span>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <div className="relative h-px w-full bg-white/8">
            <motion.div
              className="absolute inset-y-0 left-0 bg-gradient-to-r from-[#6e6bff] to-[#a78bfa]"
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ duration: 1.34, ease: [0.4, 0, 0.2, 1] }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

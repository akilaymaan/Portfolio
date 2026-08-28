"use client";

import { useEffect, useState } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useReducedMotion,
  AnimatePresence,
} from "motion/react";

type Mode = { scale: number; label: string | null };

const IDLE: Mode = { scale: 1, label: null };

/**
 * Desktop-only cursor. Elements opt into states with:
 *   data-cursor="hover"                — gentle expansion
 *   data-cursor-label="VIEW"           — labelled ring
 * Disabled entirely on touch devices and under prefers-reduced-motion.
 */
export default function Cursor() {
  const reduce = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [mode, setMode] = useState<Mode>(IDLE);
  const [visible, setVisible] = useState(false);
  const [down, setDown] = useState(false);

  const mx = useMotionValue(-100);
  const my = useMotionValue(-100);
  const dotX = useSpring(mx, { stiffness: 1400, damping: 60, mass: 0.2 });
  const dotY = useSpring(my, { stiffness: 1400, damping: 60, mass: 0.2 });
  const ringX = useSpring(mx, { stiffness: 260, damping: 26, mass: 0.5 });
  const ringY = useSpring(my, { stiffness: 260, damping: 26, mass: 0.5 });

  useEffect(() => {
    if (reduce) return;
    const fine = window.matchMedia("(pointer: fine)");
    const apply = () => setEnabled(fine.matches);
    apply();
    fine.addEventListener("change", apply);
    return () => fine.removeEventListener("change", apply);
  }, [reduce]);

  useEffect(() => {
    document.body.dataset.cursor = enabled ? "on" : "off";
    return () => {
      document.body.dataset.cursor = "off";
    };
  }, [enabled]);

  useEffect(() => {
    if (!enabled) return;

    const onMove = (e: PointerEvent) => {
      mx.set(e.clientX);
      my.set(e.clientY);
      if (!visible) setVisible(true);

      const el = (e.target as HTMLElement | null)?.closest<HTMLElement>(
        "[data-cursor-label], [data-cursor], a, button, input, textarea, select"
      );
      if (!el) return setMode(IDLE);

      const label = el.dataset.cursorLabel;
      if (label) return setMode({ scale: 3.4, label });
      setMode({ scale: 1.9, label: null });
    };

    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);
    const onDown = () => setDown(true);
    const onUp = () => setDown(false);

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    document.addEventListener("pointerenter", onEnter);
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("pointerenter", onEnter);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
    };
  }, [enabled, mx, my, visible]);

  if (!enabled) return null;

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[90]">
      {/* outer ring */}
      <motion.div
        className="absolute left-0 top-0 grid place-items-center rounded-full border border-white/25 backdrop-blur-[1px]"
        style={{ x: ringX, y: ringY, width: 34, height: 34, marginLeft: -17, marginTop: -17 }}
        animate={{
          scale: (mode.label ? 1 : mode.scale) * (down ? 0.86 : 1),
          opacity: visible ? 1 : 0,
          width: mode.label ? 82 : 34,
          height: mode.label ? 82 : 34,
          marginLeft: mode.label ? -41 : -17,
          marginTop: mode.label ? -41 : -17,
          borderColor: mode.label
            ? "rgba(110,107,255,0.65)"
            : mode.scale > 1
              ? "rgba(110,107,255,0.55)"
              : "rgba(255,255,255,0.22)",
          backgroundColor: mode.label
            ? "rgba(110,107,255,0.10)"
            : "rgba(110,107,255,0)",
        }}
        transition={{ type: "spring", stiffness: 340, damping: 28, mass: 0.5 }}
      >
        <AnimatePresence mode="wait">
          {mode.label && (
            <motion.span
              key={mode.label}
              className="mono select-none text-[9px] font-medium tracking-[0.18em] text-white"
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.7 }}
              transition={{ duration: 0.16 }}
            >
              {mode.label}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>

      {/* glowing point */}
      <motion.div
        className="absolute left-0 top-0 h-[5px] w-[5px] rounded-full bg-[#8f8dff]"
        style={{
          x: dotX,
          y: dotY,
          marginLeft: -2.5,
          marginTop: -2.5,
          boxShadow: "0 0 12px 2px rgba(110,107,255,0.7)",
        }}
        animate={{ opacity: visible && !mode.label ? 1 : 0, scale: down ? 0.6 : 1 }}
        transition={{ duration: 0.18 }}
      />
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { navSections, site } from "@/data/site";
import { EASE } from "@/lib/anim";

export default function Navbar() {
  const reduce = useReducedMotion();
  const [compact, setCompact] = useState(false);
  const [active, setActive] = useState<string>("");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setCompact(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = navSections.map((s) => s.id);
    const els = ids
      .map((id) => document.getElementById(id))
      .filter((e): e is HTMLElement => Boolean(e));
    if (!els.length) return;

    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (hit) setActive(hit.target.id);
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: [0, 0.2, 0.6] }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <motion.header
        className="fixed inset-x-0 top-0 z-[80]"
        initial={reduce ? false : { y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: EASE, delay: reduce ? 0 : 1.5 }}
      >
        <motion.div
          className="border-b border-white/[0.06] backdrop-blur-xl"
          animate={{
            backgroundColor: compact
              ? "rgba(5,5,5,0.78)"
              : "rgba(5,5,5,0.15)",
            borderBottomColor: compact
              ? "rgba(255,255,255,0.07)"
              : "rgba(255,255,255,0)",
          }}
          transition={{ duration: 0.4, ease: EASE }}
        >
          <motion.nav
            aria-label="Primary"
            className="shell flex items-center justify-between"
            animate={{ height: compact ? 60 : 76 }}
            transition={{ duration: 0.4, ease: EASE }}
          >
            <a
              href="#top"
              className="group flex items-center gap-2.5"
              aria-label="Akil Ayman — back to top"
            >
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inset-0 rounded-full bg-[#6e6bff] shadow-[0_0_10px_2px_rgba(110,107,255,0.6)]" />
                {!reduce && (
                  <motion.span
                    className="absolute inset-0 rounded-full bg-[#6e6bff]"
                    animate={{ scale: [1, 2.6, 1], opacity: [0.6, 0, 0.6] }}
                    transition={{ duration: 2.8, repeat: Infinity, ease: "easeOut" }}
                  />
                )}
              </span>
              <span className="mono text-[12px] font-medium tracking-[0.2em] text-white/85 transition-colors group-hover:text-white">
                AKIL AYMAN
              </span>
            </a>

            {/* desktop links */}
            <ul className="hidden items-center gap-1 md:flex">
              {navSections.map((s) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    data-cursor="hover"
                    className="relative block px-3.5 py-2 text-[13px] text-white/50 transition-colors hover:text-white"
                    aria-current={active === s.id ? "true" : undefined}
                  >
                    {s.label}
                    {active === s.id && (
                      <motion.span
                        layoutId="nav-dot"
                        className="absolute inset-x-3.5 -bottom-0.5 h-px bg-gradient-to-r from-transparent via-[#6e6bff] to-transparent"
                        transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      />
                    )}
                  </a>
                </li>
              ))}
            </ul>

            <div className="flex items-center gap-3">
              <a
                href="#contact"
                data-cursor="hover"
                className="group hidden items-center gap-2 rounded-full border border-white/12 bg-white/[0.03] px-4 py-2 text-[12px] text-white/80 transition-all hover:border-[#6e6bff]/55 hover:bg-[#6e6bff]/10 hover:text-white md:inline-flex"
              >
                Let&apos;s Talk
                <ArrowUpRight
                  size={13}
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>

              <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                aria-expanded={open}
                aria-label={open ? "Close menu" : "Open menu"}
                className="relative z-[110] flex h-9 w-9 flex-col items-center justify-center gap-[5px] md:hidden"
              >
                <motion.span
                  className="block h-px w-5 bg-white"
                  animate={open ? { rotate: 45, y: 3 } : { rotate: 0, y: 0 }}
                  transition={{ duration: 0.3, ease: EASE }}
                />
                <motion.span
                  className="block h-px w-5 bg-white"
                  animate={open ? { rotate: -45, y: -3 } : { rotate: 0, y: 0 }}
                  transition={{ duration: 0.3, ease: EASE }}
                />
              </button>
            </div>
          </motion.nav>
        </motion.div>
      </motion.header>

      {/* mobile fullscreen menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[100] flex flex-col justify-between bg-[#050505]/97 px-[var(--gutter)] pb-12 pt-28 backdrop-blur-2xl md:hidden"
            initial={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
            exit={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.55, ease: EASE }}
          >
            <ul className="flex flex-col gap-1">
              {navSections.map((s, i) => (
                <li key={s.id} className="overflow-hidden">
                  <motion.a
                    href={`#${s.id}`}
                    onClick={() => setOpen(false)}
                    className="flex items-baseline gap-4 py-2.5 text-[clamp(2rem,10vw,3rem)] font-medium tracking-[-0.03em] text-white/90"
                    initial={{ y: "110%" }}
                    animate={{ y: "0%" }}
                    exit={{ y: "110%" }}
                    transition={{ duration: 0.6, ease: EASE, delay: 0.06 + i * 0.05 }}
                  >
                    <span className="mono text-[11px] text-[#6e6bff]">
                      0{i + 1}
                    </span>
                    {s.label}
                  </motion.a>
                </li>
              ))}
            </ul>

            <motion.div
              className="flex flex-col gap-5"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ delay: 0.3, duration: 0.5, ease: EASE }}
            >
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="inline-flex w-full items-center justify-between rounded-full border border-[#6e6bff]/40 bg-[#6e6bff]/10 px-6 py-4 text-sm text-white"
              >
                Let&apos;s Talk
                <ArrowUpRight size={16} />
              </a>
              <div className="mono flex flex-wrap gap-x-5 gap-y-2 text-[11px] tracking-[0.14em] text-white/35">
                <a href={site.github} target="_blank" rel="noreferrer">
                  GITHUB
                </a>
                <a href={site.linkedin} target="_blank" rel="noreferrer">
                  LINKEDIN
                </a>
                <a href={`mailto:${site.email}`}>EMAIL</a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

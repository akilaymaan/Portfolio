"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useScroll } from "motion/react";
import { ArrowUpRight, Code2, Menu, Moon, Sun, X } from "lucide-react";
import { navSections } from "@/data/site";
import { EASE } from "@/lib/anim";
import { usePrefersReducedMotion, useTheme } from "./ThemeProvider";

export default function Navbar() {
  const reduce = usePrefersReducedMotion();
  const { theme, toggleTheme } = useTheme();
  const { scrollYProgress } = useScroll();
  const pathname = usePathname();
  const onHome = pathname === "/";
  const hrefFor = (id: string) => (onHome ? `#${id}` : `/#${id}`);
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const menuRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (window.location.hash) return;
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);

  useEffect(() => {
    // Every top-level section takes part, so one without a nav item (the
    // toolkit, say) clears the highlight instead of leaving the previous one lit.
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>("main > section[id]"),
    );
    const navFor = (id: string) =>
      navSections.find(
        (section) => section.id === id || section.match?.includes(id),
      )?.id ?? "";
    let frame = 0;
    const update = () => {
      const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      const current = atBottom
        ? sections.at(-1)
        : sections
            .filter((element) => element.getBoundingClientRect().top <= 180)
            .sort((a, b) => b.offsetTop - a.offsetTop)[0];
      setActive(current ? navFor(current.id) : "");
      frame = 0;
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuRef.current?.focus();
      }
    };
    const onPointer = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const media = window.matchMedia("(min-width: 768px)");
    const onResize = () => {
      if (media.matches) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    media.addEventListener("change", onResize);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
      media.removeEventListener("change", onResize);
    };
  }, [open]);

  return (
    <header
      ref={headerRef}
      className="fixed inset-x-0 top-0 z-[80] border-b border-line-soft bg-paper/95 backdrop-blur-xl"
    >
      <nav
        aria-label="Primary"
        className="shell flex h-20 items-center justify-between gap-4"
      >
        <a
          href={hrefFor("top")}
          onClick={() => setOpen(false)}
          className="group flex shrink-0 items-center gap-3"
          aria-label="Akil Ayman — back to top"
        >
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-accent text-accent-ink transition-transform group-hover:-rotate-6">
            <Code2 size={19} />
          </span>
          <span className="text-[15px] font-semibold tracking-tight">
            akil<span className="text-muted">.ayman</span>
          </span>
        </a>
        <ul className="hidden items-center gap-1 md:flex">
          {navSections.map((section) => (
            <li key={section.id}>
              <a
                href={hrefFor(section.id)}
                aria-current={active === section.id ? "location" : undefined}
                className={`relative block rounded-lg px-4 py-3 text-[13px] transition-colors ${active === section.id ? "text-accent" : "text-muted hover:text-ink"}`}
              >
                {active === section.id && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-0 rounded-lg bg-surface"
                    transition={{ duration: reduce ? 0 : 0.3, ease: EASE }}
                  />
                )}
                <span className="relative">{section.label}</span>
              </a>
            </li>
          ))}
          <li>
            <Link
              href="/cv"
              aria-current={pathname === "/cv" ? "page" : undefined}
              className={`relative block rounded-lg px-4 py-3 text-[13px] transition-colors ${pathname === "/cv" ? "text-accent" : "text-muted hover:text-ink"}`}
            >
              {pathname === "/cv" && (
                <motion.span
                  layoutId="nav-active"
                  className="absolute inset-0 rounded-lg bg-surface"
                  transition={{ duration: reduce ? 0 : 0.3, ease: EASE }}
                />
              )}
              <span className="relative">CV</span>
            </Link>
          </li>
        </ul>
        <div className="flex items-center gap-2">
          <a
            href={hrefFor("contact")}
            className="mr-2 hidden items-center gap-2 text-[13px] font-medium text-ink lg:inline-flex"
          >
            Let&apos;s talk <ArrowUpRight size={14} />
          </a>
          <button
            type="button"
            className="icon-button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          >
            <Moon size={17} className="theme-moon" />
            <Sun size={17} className="theme-sun" />
          </button>
          <button
            ref={menuRef}
            type="button"
            onClick={() => setOpen(!open)}
            className="icon-button md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-navigation"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-navigation"
            aria-label="Mobile"
            className="absolute inset-x-0 top-full border-b border-line bg-paper p-5 shadow-lg md:hidden"
            initial={{ opacity: 0, y: reduce ? 0 : -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: reduce ? 0 : -8 }}
            transition={{ duration: reduce ? 0 : 0.18 }}
          >
            {navSections.map((section, index) => (
              <a
                key={section.id}
                href={hrefFor(section.id)}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between rounded-lg px-4 py-4 text-base text-ink hover:bg-surface"
              >
                {section.label}
                <span className="mono text-xs text-muted">0{index + 1}</span>
              </a>
            ))}
            <Link
              href="/cv"
              onClick={() => setOpen(false)}
              aria-current={pathname === "/cv" ? "page" : undefined}
              className="flex items-center justify-between rounded-lg px-4 py-4 text-base text-ink hover:bg-surface"
            >
              CV
              <span className="mono text-xs text-muted">
                0{navSections.length + 1}
              </span>
            </Link>
          </motion.nav>
        )}
      </AnimatePresence>
      <motion.div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-px origin-left bg-accent"
        style={{ scaleX: scrollYProgress }}
      />
    </header>
  );
}

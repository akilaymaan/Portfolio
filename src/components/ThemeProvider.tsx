"use client";

import {
  createContext,
  useContext,
  useEffect,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { MotionConfig } from "motion/react";

type Theme = "light" | "dark";
const key = "portfolio-theme";

function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  document.documentElement.style.colorScheme = theme;
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute("content", theme === "dark" ? "#0d0c0b" : "#fcfcfa");
  window.dispatchEvent(new Event("portfolio-theme-change"));
}

function systemTheme(): Theme {
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function storedTheme(): Theme {
  try {
    const value = localStorage.getItem(key);
    if (value === "light" || value === "dark") return value;
  } catch {}
  return systemTheme();
}

function subscribeTheme(listener: () => void) {
  const media = window.matchMedia("(prefers-color-scheme: dark)");
  const sync = () => applyTheme(storedTheme());
  const onStorage = (event: StorageEvent) => {
    if (event.key === key || event.key === null) sync();
  };
  window.addEventListener("portfolio-theme-change", listener);
  window.addEventListener("storage", onStorage);
  media.addEventListener("change", sync);
  sync();
  return () => {
    window.removeEventListener("portfolio-theme-change", listener);
    window.removeEventListener("storage", onStorage);
    media.removeEventListener("change", sync);
  };
}

export function useTheme() {
  const theme = useSyncExternalStore(
    subscribeTheme,
    () =>
      document.documentElement.dataset.theme === "dark" ? "dark" : "light",
    () => "light",
  );
  const toggleTheme = () => {
    const next =
      document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    try {
      localStorage.setItem(key, next);
    } catch {}
    applyTheme(next);
  };
  return { theme, toggleTheme };
}

const ReducedMotionContext = createContext(false);
const motionQuery = "(prefers-reduced-motion: reduce)";

function subscribeMotionPreference(listener: () => void) {
  const media = window.matchMedia(motionQuery);
  media.addEventListener("change", listener);
  return () => media.removeEventListener("change", listener);
}

export function usePrefersReducedMotion() {
  return useContext(ReducedMotionContext);
}

export default function ThemeProvider({ children }: { children: ReactNode }) {
  const reduce = useSyncExternalStore(
    subscribeMotionPreference,
    () => window.matchMedia(motionQuery).matches,
    () => false,
  );
  useEffect(() => {
    document.documentElement.dataset.hydrated = "true";
  }, []);
  return (
    <ReducedMotionContext.Provider value={reduce}>
      <MotionConfig reducedMotion={reduce ? "always" : "never"}>
        {children}
      </MotionConfig>
    </ReducedMotionContext.Provider>
  );
}

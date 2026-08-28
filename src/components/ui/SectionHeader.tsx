"use client";

import type { ReactNode } from "react";
import { MaskLine, Reveal, DrawLine } from "./Reveal";

export function SectionHeader({
  index,
  label,
  title,
  lede,
  align = "left",
}: {
  index?: string;
  label: string;
  title: ReactNode;
  lede?: ReactNode;
  align?: "left" | "split";
}) {
  return (
    <header className="mb-14 md:mb-20">
      <Reveal>
        <div className="flex items-center gap-4">
          {index && (
            <span className="mono text-[11px] tracking-[0.2em] text-white/25">
              {index}
            </span>
          )}
          <span className="label">{label}</span>
          <span className="h-px flex-1 bg-white/8" aria-hidden />
        </div>
      </Reveal>

      <div
        className={
          align === "split"
            ? "mt-8 grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-end"
            : "mt-8"
        }
      >
        <h2 className="display text-[clamp(2.4rem,6.5vw,5rem)] text-white">
          <MaskLine>{title}</MaskLine>
        </h2>
        {lede && (
          <Reveal delay={0.12}>
            <p className="max-w-xl text-[15px] leading-relaxed text-white/45 md:text-base">
              {lede}
            </p>
          </Reveal>
        )}
      </div>

      <div className="mt-10">
        <DrawLine />
      </div>
    </header>
  );
}

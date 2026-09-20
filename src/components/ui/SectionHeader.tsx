"use client";

import type { ReactNode } from "react";
import { MaskLine, Reveal } from "./Reveal";

export function SectionHeader({
  index,
  label,
  title,
  lede,
}: {
  index?: string;
  label: string;
  title: ReactNode;
  lede?: ReactNode;
  align?: "left" | "split";
}) {
  return (
    <header className="mb-9 md:mb-12">
      <Reveal y={10}>
        <div className="flex items-center gap-3">
          <span className="h-1.5 w-1.5 rounded-sm bg-accent" aria-hidden />
          <span className="label">{label}</span>
          <span className="ml-2 h-px flex-1 bg-line-soft" aria-hidden />
          {index && (
            <span className="mono text-[10px] text-muted">{index}</span>
          )}
        </div>
      </Reveal>
      <div className="mt-6 grid gap-5 md:grid-cols-[1.1fr_0.9fr] md:items-end md:gap-14">
        <h2 className="section-heading text-ink">
          <MaskLine>{title}</MaskLine>
        </h2>
        {lede && (
          <Reveal delay={0.08}>
            <p className="max-w-xl text-[14px] leading-[1.8] text-muted">
              {lede}
            </p>
          </Reveal>
        )}
      </div>
    </header>
  );
}

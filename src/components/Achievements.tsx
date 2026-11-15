"use client";

import { ArrowUpRight, Award, BadgeCheck, Trophy } from "lucide-react";
import { recognitions } from "@/data/recognition";
import { Reveal } from "./ui/Reveal";
import { SectionHeader } from "./ui/SectionHeader";

const icons = {
  "Hackathon win": Trophy,
  "Special mention": Award,
  Selection: BadgeCheck,
} as const;

export default function Achievements() {
  return (
    <section id="achievements">
      <div className="shell">
        <SectionHeader
          label="05 / Recognition"
          title="Built it. Proved it."
          lede="A hackathon win, a special mention from Arc, and an ambassador role in the Stellar ecosystem — recognition for work that shipped, and a role helping others ship."
        />

        <Reveal>
          <ol className="card grid divide-y divide-line-soft overflow-hidden lg:grid-cols-3 lg:divide-x lg:divide-y-0">
            {recognitions.map((item, index) => {
              const Icon = icons[item.kind];
              return (
                <li key={item.id} className="flex flex-col p-6 sm:p-8">
                  <div className="flex items-center justify-between gap-4">
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-line bg-paper">
                      <Icon
                        size={21}
                        className="text-accent"
                        strokeWidth={1.5}
                      />
                    </span>
                    <span className="mono text-[10px] text-muted">
                      0{index + 1} / {item.kind}
                    </span>
                  </div>
                  <span
                    className={`badge mt-7 self-start ${item.kind === "Selection" ? "" : "badge-solid"}`}
                  >
                    {item.badge}
                  </span>
                  <h3 className="mt-4 text-[22px] font-medium leading-[1.2] tracking-[-0.03em] text-ink"
                  >
                    {item.title}
                  </h3>
                  <p className="mono mt-2 text-[10px] uppercase tracking-[0.1em] text-muted">
                    {item.context}
                  </p>
                  <p className="mt-4 text-[13px] leading-[1.75] text-muted">
                    {item.detail}
                  </p>
                  <div className="mt-auto flex flex-wrap gap-x-5 pt-6">
                    {item.links.map((link) => {
                      const external = link.href.startsWith("http");
                      return (
                        <a
                          key={link.href}
                          href={link.href}
                          target={external ? "_blank" : undefined}
                          rel={external ? "noreferrer" : undefined}
                          className="group inline-flex min-h-11 items-center gap-1.5 text-[13px] font-medium text-ink transition-colors hover:text-accent"
                        >
                          <span className="link-underline">{link.label}</span>
                          <ArrowUpRight
                            size={13}
                            className="transition-transform duration-300 motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
                          />
                        </a>
                      );
                    })}
                  </div>
                </li>
              );
            })}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}

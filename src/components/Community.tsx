"use client";

import { Globe, Network } from "lucide-react";
import { ecosystemEvents } from "@/data/community";
import { Reveal } from "./ui/Reveal";
import { SectionHeader } from "./ui/SectionHeader";

const icons = [Globe, Network];

export default function Community() {
  return (
    <section id="community">
      <div className="shell">
        <SectionHeader
          label="06 / Ecosystem & community"
          title="Beyond building."
          lede="Shipping is half the work. The other half is showing up where the ecosystem meets — learning from founders, protocol teams, and developers building what comes next."
        />
        <div className="grid gap-5 md:grid-cols-2">
          {ecosystemEvents.map((event, index) => {
            const Icon = icons[index % icons.length];
            return (
              <Reveal key={event.id} delay={index * 0.08} className="min-w-0">
                <article className="card flex h-full flex-col p-6 sm:p-8">
                  <div className="flex items-center justify-between gap-4">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-line-soft bg-surface">
                      <Icon size={19} className="text-accent" strokeWidth={1.5} />
                    </span>
                    <span className="mono text-right text-[10px] uppercase tracking-widest text-muted">
                      {event.short} · Participant
                      {event.place && ` · ${event.place}`}
                    </span>
                  </div>
                  <h3 className="mt-7 text-[clamp(26px,3vw,32px)] font-medium leading-[1.1] tracking-[-0.045em]">
                    {event.name}
                    <span className="text-accent">.</span>
                  </h3>
                  <p className="mt-2 text-[12px] font-medium text-muted">
                    {event.kind}
                  </p>
                  <p className="mt-5 text-[14px] leading-[1.8] text-muted">
                    {event.summary}
                  </p>
                  <div className="mt-6 border-t border-line-soft pt-6">
                    <h4 className="label mb-4">Ecosystem engagement</h4>
                    <ul className="space-y-2.5">
                      {event.activities.map((activity) => (
                        <li
                          key={activity}
                          className="flex items-baseline gap-2.5 text-[13px] leading-relaxed text-muted"
                        >
                          <span aria-hidden className="text-accent">
                            ↳
                          </span>
                          {activity}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

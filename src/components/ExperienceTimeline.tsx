"use client";

import { experiences } from "@/data/experience";
import { Reveal } from "./ui/Reveal";
import { SectionHeader } from "./ui/SectionHeader";

export default function ExperienceTimeline() {
  return (
    <section id="experience">
      <div className="shell">
        <SectionHeader
          label="04 / Experience"
          title="Learning by building. Growing by doing."
          lede="From applied AI in energy and agriculture to building my own automation venture — each role adds a different perspective."
        />
        <ol className="space-y-5">
          {experiences.map((experience) => (
            <Reveal as="li" key={experience.id}>
              <div className="grid gap-4 md:grid-cols-[220px_1fr] md:gap-10">
                <div className="flex items-center gap-3 pt-3 md:items-start">
                  <span
                    className={`mt-1 h-2 w-2 shrink-0 rounded-full ${experience.highlight ? "bg-accent shadow-[0_0_0_5px_var(--surface)]" : "bg-line"}`}
                  />
                  <div>
                    <p className="mono text-[11px] leading-relaxed text-muted">
                      {experience.period}
                    </p>
                    {experience.highlight && (
                      <span className="mt-2 inline-block text-[11px] font-medium text-accent">
                        Currently here
                      </span>
                    )}
                  </div>
                </div>
                <div className="card p-6 sm:p-8">
                  <div className="flex items-center gap-4">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-line-soft bg-surface text-sm font-semibold text-accent">
                      {experience.company
                        .split(" ")
                        .slice(0, 2)
                        .map((part) => part[0])
                        .join("")}
                    </span>
                    <div>
                      <h3 className="text-[20px] font-medium tracking-tight">
                        {experience.company}
                      </h3>
                      <p className="mt-1 text-[12px] text-muted">
                        {experience.role}
                      </p>
                    </div>
                  </div>
                  <p className="mt-5 text-[14px] leading-[1.8] text-muted">
                    {experience.description}
                  </p>
                  <ul className="mt-5 grid gap-x-6 gap-y-2 sm:grid-cols-2">
                    {experience.responsibilities.map((responsibility) => (
                      <li
                        key={responsibility}
                        className="flex items-baseline gap-2.5 text-[12px] leading-relaxed text-muted"
                      >
                        <span aria-hidden className="text-accent">
                          ↳
                        </span>
                        {responsibility}
                      </li>
                    ))}
                  </ul>
                  {experience.stack && (
                    <div className="mt-6 flex flex-wrap gap-1.5">
                      {experience.stack.map((technology) => (
                        <span className="chip" key={technology}>
                          {technology}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

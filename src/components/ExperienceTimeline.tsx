"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { experiences } from "@/data/experience";
import { Reveal } from "./ui/Reveal";
import { SectionHeader } from "./ui/SectionHeader";

export default function ExperienceTimeline() {
  return (
    <section id="experience">
      <div className="shell">
        <SectionHeader
          label="01 / Experience"
          title="Learning by building. Growing by doing."
          lede="From applied AI in agriculture to co-founding an AI-native product and representing the Stellar ecosystem — each role adds a different perspective."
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
                        Current
                      </span>
                    )}
                  </div>
                </div>
                <div className="card p-6 sm:p-8">
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
                    {experience.logo ? (
                      <Image
                        src={experience.logo}
                        alt={`${experience.company} logo`}
                        width={44}
                        height={44}
                        className="h-11 w-11 shrink-0 rounded-xl border border-line-soft object-cover"
                      />
                    ) : (
                      <span
                        aria-hidden
                        className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-line-soft bg-surface text-[13px] font-semibold tracking-tight text-accent"
                      >
                        {experience.monogram ??
                          experience.company
                            .split(" ")
                            .slice(0, 2)
                            .map((part) => part[0])
                            .join("")}
                      </span>
                    )}
                    <div className="min-w-0 flex-1">
                      <h3 className="text-[20px] font-medium tracking-tight">
                        {experience.company}
                      </h3>
                      <p className="mt-1 text-[12px] text-muted">
                        {experience.role}
                      </p>
                    </div>
                    {experience.url && (
                      <a
                        href={experience.url}
                        target="_blank"
                        rel="noreferrer"
                        className="mono inline-flex min-h-11 items-center gap-1.5 text-[11px] text-muted transition-colors hover:text-accent"
                      >
                        <span className="link-underline">
                          {new URL(experience.url).hostname}
                        </span>
                        <ArrowUpRight size={12} />
                      </a>
                    )}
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

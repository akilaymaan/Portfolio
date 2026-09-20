"use client";

import { ArrowUpRight, Trophy } from "lucide-react";
import { Reveal } from "./ui/Reveal";
import { SectionHeader } from "./ui/SectionHeader";

export default function Achievements() {
  return (
    <section id="achievements" className="scroll-mt-24 py-14">
      <div className="shell">
        <SectionHeader
          label="06 / A milestone"
          title="Built it. Proved it."
          lede="A little recognition for solving a genuinely interesting problem."
        />

        <Reveal>
          <div className="card flex flex-col gap-6 p-6 sm:flex-row sm:items-center sm:gap-7 md:p-8">
            <div className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-line bg-paper">
              <Trophy size={22} className="text-accent" strokeWidth={1.5} />
            </div>

            <div className="min-w-0 flex-1">
              <span className="label">Web3 Hackathon Winner</span>
              <h3 className="mt-2 text-[22px] font-medium leading-[26px] tracking-[-0.34px] text-ink">
                Stellar BuildStation
              </h3>
              <p className="mono mt-1.5 text-[10px] uppercase tracking-[0.1em] text-muted">
                Kozhikode
              </p>
              <p className="mt-4 max-w-lg text-[13px] leading-[20px] text-muted">
                Won with <span className="font-medium text-ink">Nebula</span> —
                a zero-knowledge verifiable compute layer that offloads heavy
                workloads off-chain and settles their proofs on Stellar through
                Soroban.
              </p>
            </div>

            <a
              href="#nebula"
              className="group inline-flex shrink-0 items-center gap-2 self-start text-[13px] font-medium text-ink sm:self-center"
            >
              <span className="link-underline">See the case study</span>
              <ArrowUpRight
                size={13}
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

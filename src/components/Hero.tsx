"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { usePrefersReducedMotion } from "./ThemeProvider";
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  Code2,
  GitBranch,
  MapPin,
  Terminal,
} from "lucide-react";
import { Github } from "./ui/BrandIcons";
import { site } from "@/data/site";
import { projects } from "@/data/projects";
import { certificates } from "@/data/certificates";
import { EASE } from "@/lib/anim";

const snippets = {
  agents: {
    file: "agent.config.ts",
    tag: "AI / AUTOMATION",
    lines: [
      "const agent = createAgent({",
      '  name: "business-assistant",',
      '  model: "reasoning",',
      '  context: ["retrieval", "memory"],',
      "  tools: [",
      '    "search", "crm", "workflows"',
      "  ],",
      '  onUncertainty: "ask-human",',
      "});",
      "",
      "await agent.run(task);",
    ],
    footer: "Context → reasoning → action",
  },
  stellar: {
    file: "nebula.pipeline.ts",
    tag: "WEB3 / VERIFIABLE COMPUTE",
    lines: [
      "const job = await submit(input);",
      "",
      "const receipt = await zkVM.prove({",
      "  program: job.program,",
      "  privateInput: job.input,",
      "});",
      "",
      "await soroban.verify({",
      "  proof: receipt.proof,",
      "  digest: receipt.digest,",
      "});",
    ],
    footer: "Compute off-chain. Verify on-chain.",
  },
};

const glance = [
  {
    n: String(projects.length + 1).padStart(2, "0"),
    label: "Open-source projects",
    meta: "AI, Web3 & full-stack",
  },
  {
    n: "Founder",
    label: "Building ObsiLoom",
    meta: "AI automation for businesses",
  },
  {
    n: "Winner",
    label: "Stellar BuildStation",
    meta: "Web3 hackathon · Kozhikode",
  },
  {
    n: String(certificates.length).padStart(2, "0"),
    label: "IBM credentials",
    meta: "Learning, applied",
  },
];

export default function Hero() {
  const reduce = usePrefersReducedMotion();
  const [focus, setFocus] = useState<keyof typeof snippets>("agents");
  const snippet = snippets[focus];
  const rise = (delay: number) => ({
    initial: reduce ? (false as const) : { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: {
      duration: reduce ? 0 : 0.75,
      ease: EASE,
      delay: reduce ? 0 : delay,
    },
  });

  return (
    <section id="top" className="hero-section">
      <div className="shell">
        <div className="grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
          <div className="min-w-0">
            <motion.div className="mb-7 flex items-center gap-3" {...rise(0)}>
              <Image
                src="/profile.jpg"
                alt="Akil Ayman"
                width={44}
                height={44}
                priority
                className="h-11 w-11 rounded-full border border-line object-cover grayscale"
              />
              <div>
                <p className="text-sm font-medium">
                  Hey, I&apos;m {site.name}.
                </p>
                <p className="mono mt-1 text-[10px] uppercase tracking-widest text-muted">
                  Engineer. Builder. Founder.
                </p>
              </div>
            </motion.div>
            <motion.h1 className="hero-title text-ink" {...rise(0.08)}>
              {site.headline[0]}
              <br />
              <span className="text-accent">{site.headline[1]}</span>
            </motion.h1>
            <motion.p
              className="mt-7 max-w-[470px] text-[16px] leading-[1.8] text-muted"
              {...rise(0.16)}
            >
              I build AI agents, thoughtful products, and verifiable Web3
              infrastructure. From the first idea to the last API call — I like
              making things work.
            </motion.p>

            {/* meta */}
            <motion.div
              className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 text-[12px] text-muted"
              {...rise(0.22)}
            >
              <span className="inline-flex items-center gap-2">
                <span className="status-dot" />
                Open to interesting builds
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin size={12} />
                {site.location}
              </span>
            </motion.div>

            {/* actions */}
            <motion.div
              className="mt-8 flex flex-wrap items-center gap-3"
              {...rise(0.28)}
            >
              <a href="#projects" className="btn-primary">
                Explore my work <ArrowDown size={15} />
              </a>
              <a
                href={site.github}
                target="_blank"
                rel="noreferrer"
                className="btn-secondary"
              >
                <Github size={15} />
                GitHub <ArrowUpRight size={13} />
              </a>
            </motion.div>
          </div>

          <motion.div
            className="relative min-w-0 pb-3 pr-3 lg:pt-8"
            {...rise(0.3)}
          >
            <div className="hero-code card">
              <div className="flex items-center justify-between gap-3 border-b border-line-soft px-5 py-4">
                <div className="flex gap-1.5" aria-hidden>
                  <span className="h-2 w-2 rounded-full bg-muted/40" />
                  <span className="h-2 w-2 rounded-full bg-muted/25" />
                  <span className="h-2 w-2 rounded-full bg-accent/65" />
                </div>
                <span className="mono text-[10px] text-muted">
                  {snippet.file}
                </span>
                <Code2 size={14} className="text-muted" />
              </div>
              <div
                className="flex items-center gap-1 border-b border-line-soft px-4 py-2"
                role="group"
                aria-label="Explore engineering focus"
              >
                {(
                  [
                    ["agents", "AI agents"],
                    ["stellar", "Web3 systems"],
                  ] as const
                ).map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setFocus(key)}
                    aria-pressed={focus === key}
                    className={`rounded-md px-3 py-2.5 text-[11px] font-medium transition-colors ${focus === key ? "bg-surface text-accent" : "text-muted hover:text-ink"}`}
                  >
                    {label}
                  </button>
                ))}
              </div>
              <div className="overflow-x-auto px-4 py-6 sm:px-5">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={focus}
                    initial={{ opacity: 0, y: reduce ? 0 : 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: reduce ? 0 : -6 }}
                    transition={{ duration: reduce ? 0 : 0.18 }}
                  >
                    <pre
                      className="mono text-[10px] sm:text-[12px]"
                      aria-label={`${snippet.tag} illustrative code`}
                    >
                      <code>
                        {snippet.lines.map((line, index) => (
                          <span key={index} className="code-line">
                            <span aria-hidden>{index + 1}</span>
                            <span
                              className={
                                line.includes('"')
                                  ? "text-accent"
                                  : "text-ink/85"
                              }
                            >
                              {line || " "}
                            </span>
                            {"\n"}
                          </span>
                        ))}
                      </code>
                    </pre>
                  </motion.div>
                </AnimatePresence>
              </div>
              <div className="mx-4 mb-4 rounded-lg border border-line-soft bg-paper p-4 sm:mx-5 sm:mb-5">
                <p className="mono flex items-center gap-2 text-[10px] text-muted">
                  <Terminal size={12} />
                  ENGINEERING BLUEPRINT{" "}
                  <span className="code-cursor ml-auto" aria-hidden />
                </p>
                <p className="mt-3 flex items-center gap-2 text-[11px] text-accent">
                  <Check size={12} />
                  {snippet.footer}
                </p>
              </div>
              <div className="mono flex items-center justify-between rounded-b-[20px] border-t border-line-soft px-5 py-3 text-[9px] text-muted">
                <span className="flex items-center gap-1.5">
                  <GitBranch size={11} />
                  main
                </span>
                <span>BUILT WITH INTENT</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* at a glance */}
        <motion.div
          className="mt-16 grid grid-cols-2 gap-y-7 border-y border-line-soft py-7 md:mt-20 md:grid-cols-4"
          {...rise(0.4)}
        >
          {glance.map((stat, index) => (
            <div
              key={stat.label}
              className={`px-3 first:pl-0 sm:px-6 ${index > 0 ? "md:border-l md:border-line-soft" : ""}`}
            >
              <p className="text-[26px] font-medium tracking-[-0.04em] text-ink sm:text-[30px]">
                {stat.n}
                <span className="text-accent">.</span>
              </p>
              <p className="mt-2 text-[12px] font-medium">{stat.label}</p>
              <p className="mt-1 text-[11px] leading-relaxed text-muted">
                {stat.meta}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

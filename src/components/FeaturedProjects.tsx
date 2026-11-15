"use client";

import Image from "next/image";
import type { ReactNode } from "react";
import {
  ArrowUpRight,
  Award,
  ChevronDown,
  Flag,
  Gauge,
  Layers,
  ShieldCheck,
  Trophy,
} from "lucide-react";
import { Github } from "./ui/BrandIcons";
import {
  dabba,
  dabbaPipeline,
  nebula,
  nebulaPipeline,
  openBucket,
  openBucketPipeline,
  type Project,
} from "@/data/projects";
import { Reveal } from "./ui/Reveal";
import { SectionHeader } from "./ui/SectionHeader";

function FeaturedProject({
  project,
  label,
  visual,
  pipeline,
  disclosure,
  diagram,
  reverse = false,
}: {
  project: Project;
  label: string;
  visual: ReactNode;
  pipeline: readonly { id: string; label: string }[];
  disclosure: { title: string; meta: string };
  /** optional explainer drawn beside the problem and approach */
  diagram?: ReactNode;
  reverse?: boolean;
}) {
  const recognition = project.recognition;
  const RecognitionIcon = recognition?.badge === "Winner" ? Trophy : Award;
  const stack = project.keyStack ?? project.technologies.slice(0, 5);

  return (
    <article id={project.id} aria-labelledby={`${project.id}-title`}>
      {/* Small screens read top to bottom: heading, visual, then the details.
          Large screens put the heading and details in one column beside the
          visual, which spans both rows and stays in view while they scroll. */}
      <div
        className={`grid items-start gap-8 lg:gap-x-12 lg:gap-y-0 ${reverse ? "lg:grid-cols-[0.85fr_1.15fr]" : "lg:grid-cols-[1.15fr_0.85fr]"}`}
      >
        <Reveal
          delay={0.1}
          className={`min-w-0 lg:row-start-1 ${reverse ? "lg:col-start-1" : "lg:col-start-2"}`}
        >
          {recognition && (
            <span className="badge badge-solid mb-5">
              <RecognitionIcon size={12} strokeWidth={2} />
              {recognition.badge}
            </span>
          )}
          <span className="label block text-accent">{label}</span>
          <h3
            id={`${project.id}-title`}
            className="mt-4 text-5xl font-medium tracking-[-0.055em]"
          >
            {project.name}
            <span className="text-accent">.</span>
          </h3>
          <p className="mt-3 text-[13px] font-medium text-ink">
            {project.subtitle}
          </p>
        </Reveal>
        <Reveal
          className={`min-w-0 lg:sticky lg:top-28 lg:row-span-2 lg:row-start-1 lg:self-start ${reverse ? "lg:col-start-2" : "lg:col-start-1"}`}
        >
          <div className="featured-frame">
            {visual}
            {recognition && (
              <div className="relative mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 rounded-xl border border-line bg-card p-4">
                <RecognitionIcon size={20} className="text-accent" />
                <div className="min-w-0 flex-1">
                  <p className="text-[12px] font-medium">{recognition.badge}</p>
                  <p className="mt-1 text-[11px] text-muted">
                    {recognition.event}
                  </p>
                </div>
                {recognition.href && (
                  <a
                    href={recognition.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-11 items-center gap-1.5 text-[12px] font-medium text-ink transition-colors hover:text-accent"
                  >
                    <span className="link-underline">
                      {recognition.hrefLabel ?? "Official announcement"}
                    </span>
                    <ArrowUpRight size={12} />
                  </a>
                )}
              </div>
            )}
            {/* hackathon context with no award: shown plainly, never as a badge */}
            {!recognition && project.context && (
              <div className="relative mt-5 flex items-center gap-3 rounded-xl border border-line-soft bg-card p-4">
                <Flag size={18} className="shrink-0 text-accent" />
                <p className="text-[12px] leading-relaxed text-muted">
                  {project.context}
                </p>
              </div>
            )}
          </div>
        </Reveal>
        <Reveal
          delay={0.15}
          className={`min-w-0 lg:row-start-2 ${reverse ? "lg:col-start-1" : "lg:col-start-2"}`}
        >
          <p className="text-[15px] leading-[1.85] text-muted lg:mt-4">
            {project.description}
          </p>
          {project.contributions && (
            <div className="mt-6">
              <h4 className="label mb-3">
                {project.contributionsLabel ?? "What I built"}
              </h4>
              <ul className="space-y-2">
                {project.contributions.map((item) => (
                  <li
                    key={item}
                    className="flex items-baseline gap-2.5 text-[13px] leading-relaxed text-muted"
                  >
                    <span aria-hidden className="text-accent">
                      ↳
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          )}
          <div className="mt-6 flex flex-wrap gap-1.5">
            {stack.map((technology) => (
              <span className="chip" key={technology}>
                {technology}
              </span>
            ))}
          </div>
          <div className="mt-8">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="btn-primary"
              >
                <Github size={15} />
                Explore the source
                <ArrowUpRight size={14} />
              </a>
            )}
            {/* secondary links get their own row so none wraps on its own */}
            {project.links?.length ? (
              <div
                className={`flex flex-wrap gap-x-6 ${project.github ? "mt-3" : ""}`}
              >
                {project.links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-11 items-center gap-1.5 text-[13px] font-medium text-ink transition-colors hover:text-accent"
                  >
                    <span className="link-underline">{link.label}</span>
                    <ArrowUpRight size={13} />
                  </a>
                ))}
              </div>
            ) : null}
          </div>
        </Reveal>
      </div>

      {/* the pipeline, as one quiet line */}
      <Reveal className="mt-8">
        <ol
          aria-label={`${project.name} flow`}
          className="mono flex flex-wrap items-center gap-x-3 gap-y-2 text-[10px] text-muted"
        >
          {pipeline.map((stage, index) => (
            <li className="inline-flex items-center gap-3" key={stage.id}>
              {index > 0 && (
                <span aria-hidden className="text-accent">
                  →
                </span>
              )}
              {stage.label}
            </li>
          ))}
        </ol>
      </Reveal>

      {/* problem / approach */}
      <details className="group mt-8 rounded-xl border border-line-soft bg-card">
        <summary className="flex min-h-11 list-none items-center justify-between gap-4 px-5 py-5 text-sm font-medium [&::-webkit-details-marker]:hidden">
          {disclosure.title}
          <span className="flex items-center gap-3">
            <span className="mono hidden text-[10px] text-muted sm:inline">
              {disclosure.meta}
            </span>
            <ChevronDown
              size={16}
              className="transition-transform group-open:rotate-180"
            />
          </span>
        </summary>
        <div className="border-t border-line-soft p-5 md:p-8">
          <div
            className={`grid gap-8 ${diagram ? "items-start lg:grid-cols-[0.9fr_1.1fr]" : "md:grid-cols-2"}`}
          >
            <div
              className={diagram ? "grid gap-8 md:grid-cols-2 lg:grid-cols-1" : "contents"}
            >
              <div>
                <h4 className="label mb-3">The Problem</h4>
                <p className="text-[14px] leading-relaxed text-muted">
                  {project.problem}
                </p>
              </div>
              <div>
                <h4 className="label mb-3">The Approach</h4>
                <p className="text-[14px] leading-relaxed text-muted">
                  {project.solution}
                </p>
              </div>
            </div>
            {diagram && <div className="min-w-0">{diagram}</div>}
          </div>
          {/* architecture + stack */}
          <div className="mt-8 grid gap-8 border-t border-line-soft pt-8 md:grid-cols-[1fr_0.7fr]">
            <div>
              <h4 className="label mb-3">Architecture</h4>
              <ol className="space-y-4">
                {project.architecture.map((step, index) => (
                  <li
                    key={step}
                    className="flex gap-3 text-[13px] leading-relaxed text-muted"
                  >
                    <span className="mono text-accent">0{index + 1}</span>
                    {step}
                  </li>
                ))}
              </ol>
            </div>
            <div className="space-y-8">
              <div>
                <h4 className="label mb-4">Stack</h4>
                <div className="flex flex-wrap gap-1.5">
                  {project.technologies.map((technology) => (
                    <span className="chip" key={technology}>
                      {technology}
                    </span>
                  ))}
                </div>
              </div>
              {project.testing && (
                <div>
                  <h4 className="label mb-3">Testing</h4>
                  <ul className="space-y-2">
                    {project.testing.map((item) => (
                      <li
                        key={item}
                        className="flex items-baseline gap-2.5 text-[13px] leading-relaxed text-muted"
                      >
                        <span aria-hidden className="text-accent">
                          ↳
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </details>
    </article>
  );
}

/** A product screenshot in a quiet window frame. */
function ScreenshotVisual({
  label,
  icon: Icon,
  src,
  alt,
  width,
  height,
}: {
  label: string;
  icon: typeof ShieldCheck;
  src: string;
  alt: string;
  width: number;
  height: number;
}) {
  return (
    <div className="relative overflow-hidden rounded-xl border border-line bg-surface shadow-xl">
      <div className="mono flex items-center justify-between border-b border-line-soft px-4 py-3 text-[10px] text-muted">
        <span className="flex items-center gap-2">
          <span className="status-dot" />
          {label}
        </span>
        <Icon size={13} />
      </div>
      <div className="relative" style={{ aspectRatio: `${width} / ${height}` }}>
        <Image
          src={src}
          alt={alt}
          fill
          unoptimized
          sizes="(max-width: 1024px) 90vw, 600px"
          className="object-contain"
        />
      </div>
    </div>
  );
}

const basket = [
  { ticker: "NVDA", name: "NVIDIA" },
  { ticker: "AAPL", name: "Apple" },
  { ticker: "MSFT", name: "Microsoft" },
  { ticker: "USDC", name: "USD Coin" },
];

/** How the basket, hook, reserve, fee, and oracle fit together. */
function DabbaDiagram() {
  return (
    <div
      role="img"
      aria-label="Dabba architecture: a basket token of NVDA, AAPL, MSFT and USDC at 25% each, traded through one Uniswap v4 hook that runs six pools against a single shared reserve, with dynamic fees and Chainlink CRE price data."
      className="relative overflow-hidden rounded-xl border border-line-soft bg-surface"
    >
      <div className="mono flex items-center justify-between border-b border-line-soft px-4 py-3 text-[10px] text-muted">
        <span className="flex items-center gap-2">
          <span className="status-dot" />
          basket / hook / reserve
        </span>
        <Layers size={13} />
      </div>
      <div className="space-y-3 p-4 sm:p-6">
        <p className="mono text-[9px] uppercase tracking-widest text-muted">
          Basket token · equal weight
        </p>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {basket.map((asset) => (
            <div
              key={asset.ticker}
              className="rounded-lg border border-line-soft bg-card px-3 py-3"
            >
              <p className="text-[17px] font-medium tracking-tight">
                {asset.ticker}
              </p>
              <p className="mt-0.5 text-[10px] text-muted">{asset.name}</p>
              <p className="mono mt-2 text-[10px] text-accent">25%</p>
            </div>
          ))}
        </div>
        <p className="mono text-center text-[11px] text-accent">↓</p>
        <div className="rounded-lg border border-line bg-card p-4">
          <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
            <p className="text-[13px] font-medium">Uniswap v4 hook</p>
            <p className="mono text-[10px] text-muted">
              6 pools → 1 shared reserve
            </p>
          </div>
          <p className="mt-1.5 text-[11px] leading-relaxed text-muted">
            Prices every swap itself · fees stay in the basket
          </p>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <div className="rounded-lg border border-line-soft bg-card p-3">
            <p className="mono text-[9px] uppercase tracking-widest text-muted">
              Fees
            </p>
            <p className="mt-1 text-[12px] font-medium">Dynamic swap fee</p>
          </div>
          <div className="rounded-lg border border-line-soft bg-card p-3">
            <p className="mono text-[9px] uppercase tracking-widest text-muted">
              Oracle
            </p>
            <p className="mt-1 text-[12px] font-medium">Chainlink CRE</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function FeaturedProjects() {
  return (
    <section id="featured" className="border-y border-line-soft bg-card/40">
      <div className="shell">
        <SectionHeader
          label="02 / Featured projects"
          title="Hard problems. Working protocols."
          lede="A zero-knowledge compute layer that won Stellar BuildStation, a stock-basket protocol that received a special mention from Arc at ETHGlobal Mumbai, and a DeFi loan-exit protocol built for Monad Blitz."
        />
        <FeaturedProject
          project={nebula}
          label="Verifiable compute / Zero-knowledge"
          visual={
            <ScreenshotVisual
              label="nebula / stellar"
              icon={ShieldCheck}
              src="/nebula.png"
              alt="Nebula verifiable compute interface"
              width={1600}
              height={805}
            />
          }
          pipeline={nebulaPipeline}
          disclosure={{
            title: "Inside the architecture",
            meta: "PROBLEM → PROOF → SETTLEMENT",
          }}
        />
        <div className="mt-16 border-t border-line-soft pt-16 md:mt-20 md:pt-20">
          <FeaturedProject
            project={dabba}
            label="Tokenized stocks / DeFi"
            visual={
              <ScreenshotVisual
                label="dabba / uniswap v4 · arc"
                icon={Layers}
                src="/dabba.png"
                alt="Dabba landing page: “What if your index fund paid you instead of charging you?” — a basket of Nvidia, Apple, Microsoft and USDC in one token, built on Arc as a Uniswap v4 hook"
                width={1897}
                height={967}
              />
            }
            pipeline={dabbaPipeline}
            disclosure={{
              title: "Inside the protocol",
              meta: "BASKET → HOOK → RESERVE",
            }}
            diagram={<DabbaDiagram />}
            reverse
          />
        </div>
        <div className="mt-16 border-t border-line-soft pt-16 md:mt-20 md:pt-20">
          <FeaturedProject
            project={openBucket}
            label="DeFi automation / Lending"
            visual={
              <ScreenshotVisual
                label="openbucket / monad"
                icon={Gauge}
                src="/openbucket.png"
                alt="Open Bucket landing page: “What if your loan paid itself back before you lost your ETH?” — your Aave loan and vault deposit in one contract with your exit rules, built on Monad"
                width={1900}
                height={952}
              />
            }
            pipeline={openBucketPipeline}
            disclosure={{
              title: "Inside the protocol",
              meta: "RULES → KEEPER → EXIT",
            }}
          />
        </div>
      </div>
    </section>
  );
}

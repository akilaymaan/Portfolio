"use client";

import { useRef } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useReducedMotion,
  type MotionValue,
} from "motion/react";
import { ArrowUpRight, Trophy } from "lucide-react";
import { Github } from "./ui/BrandIcons";
import { nebula, nebulaPipeline } from "@/data/projects";
import { EASE, VIEWPORT_SOFT } from "@/lib/anim";
import { Reveal, MaskLine, DrawLine } from "./ui/Reveal";
import { Magnetic } from "./ui/Magnetic";

const N = nebulaPipeline.length;

/* ------------------------------------------------------------------
   One stage of the horizontal, scroll-driven pipeline (desktop)
   ------------------------------------------------------------------ */
function Stage({
  i,
  progress,
  label,
  meta,
  last,
}: {
  i: number;
  progress: MotionValue<number>;
  label: string;
  meta: string;
  last: boolean;
}) {
  // Each stage owns a slice of the scroll range.
  const start = i / N;
  const end = (i + 0.55) / N;

  const opacity = useTransform(progress, [start - 0.06, end], [0.25, 1]);
  const y = useTransform(progress, [start - 0.06, end], [14, 0]);
  const ring = useTransform(progress, [start, end], [0, 1]);
  const ringScale = useTransform(ring, [0, 1], [0.6, 1]);
  const lineScale = useTransform(
    progress,
    [end - 0.02, (i + 1) / N],
    [0, 1]
  );

  return (
    <div className="relative flex flex-1 items-start">
      <motion.div
        style={{ opacity, y }}
        className="relative z-10 flex w-full flex-col items-center px-1 text-center"
      >
        <div className="relative mb-5 grid h-12 w-12 place-items-center">
          <motion.span
            className="absolute inset-0 rounded-full border border-[#6e6bff]"
            style={{ opacity: ring, scale: ringScale }}
          />
          <motion.span
            className="absolute inset-0 rounded-full bg-[#6e6bff]/15 blur-md"
            style={{ opacity: ring }}
          />
          <span className="absolute inset-0 rounded-full border border-white/10" />
          <motion.span
            className="relative h-2 w-2 rounded-full bg-[#8f8dff]"
            style={{ opacity: ring }}
          />
          <span className="mono absolute -top-6 text-[9px] tracking-[0.2em] text-white/20">
            {String(i + 1).padStart(2, "0")}
          </span>
        </div>

        <span className="mono block min-h-[2.75em] text-[10px] font-medium leading-snug tracking-[0.12em] text-white">
          {label.toUpperCase()}
        </span>
        <span className="mono mt-1.5 text-[9px] leading-snug tracking-[0.1em] text-white/28">
          {meta}
        </span>
      </motion.div>

      {/* connector to the next stage */}
      {!last && (
        <div className="absolute left-1/2 top-6 h-px w-full">
          <div className="absolute inset-0 bg-white/8" />
          <motion.div
            className="absolute inset-0 origin-left bg-gradient-to-r from-[#6e6bff] to-[#a78bfa]"
            style={{ scaleX: lineScale }}
          />
        </div>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------
   Desktop: sticky, scroll-driven pipeline
   ------------------------------------------------------------------ */
function PipelineSticky() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });
  const progress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 28,
    restDelta: 0.001,
  });

  const packetX = useTransform(progress, [0.02, 0.97], ["0%", "100%"]);
  const packetOpacity = useTransform(
    progress,
    [0, 0.04, 0.94, 1],
    [0, 1, 1, 0]
  );
  const settled = useTransform(progress, [0.9, 1], [0, 1]);
  const captionIdx = useTransform(progress, (v) =>
    Math.min(N - 1, Math.max(0, Math.floor(v * N)))
  );

  return (
    <div ref={ref} className="relative hidden h-[340vh] lg:block">
      <div className="sticky top-0 flex h-screen flex-col justify-center">
        <div className="shell">
          <div className="mono mb-10 flex items-center justify-between text-[10px] tracking-[0.2em] text-white/25">
            <span>PIPELINE — COMPUTE OFF-CHAIN, VERIFY ON-CHAIN</span>
            <motion.span style={{ opacity: settled }} className="text-emerald-400">
              ● VERIFICATION CONFIRMED
            </motion.span>
          </div>

          <div className="relative rounded-2xl border border-white/8 bg-[#080808]/60 px-8 py-14 backdrop-blur-sm">
            {/* soft field behind the rail */}
            <motion.div
              className="pointer-events-none absolute inset-0 rounded-2xl bg-[radial-gradient(ellipse_70%_140%_at_50%_50%,rgba(110,107,255,0.10),transparent_70%)]"
              style={{ opacity: progress }}
            />

            {/* travelling packet */}
            <div className="pointer-events-none absolute inset-x-8 top-[86px] h-px">
              <motion.div
                className="absolute top-1/2 h-[7px] w-[7px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white"
                style={{
                  left: packetX,
                  opacity: packetOpacity,
                  boxShadow:
                    "0 0 16px 4px rgba(110,107,255,0.9), 0 0 40px 10px rgba(110,107,255,0.35)",
                }}
              />
            </div>

            <div className="relative flex items-start">
              {nebulaPipeline.map((s, i) => (
                <Stage
                  key={s.id}
                  i={i}
                  progress={progress}
                  label={s.label}
                  meta={s.meta}
                  last={i === N - 1}
                />
              ))}
            </div>
          </div>

          {/* running commentary */}
          <div className="mt-10 h-6">
            <motion.p className="mono text-[11px] tracking-[0.14em] text-white/35">
              <StageCaption index={captionIdx} />
            </motion.p>
          </div>
        </div>
      </div>
    </div>
  );
}

const CAPTIONS = [
  "A client submits a compute job over the REST API.",
  "The job is persisted to PostgreSQL and enters the state machine.",
  "The executor service runs the workload off-chain.",
  "The guest program executes inside the RISC Zero zkVM.",
  "A succinct receipt is produced over the execution trace.",
  "The proof digest is submitted to a Soroban verification contract.",
  "Stellar confirms. Private inputs never left the off-chain environment.",
];

function StageCaption({ index }: { index: MotionValue<number> }) {
  const text = useTransform(index, (i) => CAPTIONS[Math.round(i)] ?? CAPTIONS[0]);
  return <motion.span>{text}</motion.span>;
}

/* ------------------------------------------------------------------
   Mobile / tablet: vertical pipeline, revealed on entry
   ------------------------------------------------------------------ */
function PipelineStacked({ always = false }: { always?: boolean }) {
  return (
    <div className={`shell ${always ? "" : "lg:hidden"}`}>
      <div className="mono mb-8 text-[10px] tracking-[0.18em] text-white/25">
        PIPELINE
      </div>
      <ol className="relative flex flex-col gap-0 border-l border-white/8 pl-8">
        {nebulaPipeline.map((s, i) => (
          <motion.li
            key={s.id}
            className="relative pb-9 last:pb-0"
            initial={{ opacity: 0, x: -12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.6, ease: EASE }}
          >
            <span className="absolute -left-[35px] top-1 grid h-3.5 w-3.5 place-items-center rounded-full border border-[#6e6bff]/60 bg-[#050505]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#8f8dff]" />
            </span>
            <div className="mono flex items-baseline gap-3 text-[11px] tracking-[0.12em] text-white">
              <span className="text-white/20">
                {String(i + 1).padStart(2, "0")}
              </span>
              {s.label.toUpperCase()}
            </div>
            <p className="mono mt-1 text-[10px] tracking-[0.1em] text-white/28">
              {s.meta}
            </p>
            <p className="mt-2 max-w-md text-[13px] leading-relaxed text-white/40">
              {CAPTIONS[i]}
            </p>
          </motion.li>
        ))}
      </ol>
    </div>
  );
}

/* ------------------------------------------------------------------
   Section
   ------------------------------------------------------------------ */
export default function NebulaCaseStudy() {
  const reduce = useReducedMotion();

  return (
    <section id="nebula" className="relative z-10 scroll-mt-24 py-24 md:py-28">
      {/* ---------- masthead ---------- */}
      <div className="shell">
        <Reveal>
          <div className="flex items-center gap-4">
            <span className="label text-[#8f8dff]">Featured Build</span>
            <span className="h-px flex-1 bg-gradient-to-r from-[#6e6bff]/40 to-transparent" />
            <span className="mono text-[10px] tracking-[0.18em] text-white/20">
              {nebula.year}
            </span>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-12 lg:grid-cols-[1.15fr_1fr] lg:items-end">
          <div>
            <h2 className="display text-[clamp(3.5rem,13vw,10rem)] leading-[0.85] text-white">
              <MaskLine>
                <span className="bg-gradient-to-br from-white via-white to-[#8f8dff]/70 bg-clip-text text-transparent">
                  NEBULA
                </span>
              </MaskLine>
            </h2>
            <Reveal delay={0.1}>
              <p className="mt-5 text-[clamp(1.05rem,2.2vw,1.5rem)] font-light tracking-[-0.02em] text-white/55">
                {nebula.subtitle}
              </p>
            </Reveal>

            <Reveal delay={0.18}>
              <a
                href="#achievements"
                className="group mt-8 inline-flex items-center gap-3 rounded-full border border-amber-300/25 bg-amber-300/[0.06] px-4 py-2 transition-colors hover:border-amber-300/45 hover:bg-amber-300/10"
              >
                <Trophy size={13} className="text-amber-300" />
                <span className="mono text-[10px] tracking-[0.16em] text-amber-200/90">
                  WEB3 HACKATHON WINNER
                </span>
                <span className="hidden h-3 w-px bg-amber-300/25 sm:block" />
                <span className="mono hidden text-[10px] tracking-[0.14em] text-amber-200/50 sm:block">
                  STELLAR BUILDSTATION, KOZHIKODE
                </span>
              </a>
            </Reveal>
          </div>

          <Reveal delay={0.15}>
            <div className="lg:pb-4">
              {/* the concept, set as a statement */}
              <p className="text-[clamp(1.6rem,3.4vw,2.4rem)] font-light leading-[1.15] tracking-[-0.03em] text-white">
                Compute off-chain.
                <br />
                <span className="text-white/35">Verify on-chain.</span>
              </p>
              <p className="mt-6 max-w-md text-[14.5px] leading-relaxed text-white/45">
                {nebula.description}
              </p>
              <Magnetic strength={0.25}>
                <a
                  href={nebula.github}
                  target="_blank"
                  rel="noreferrer"
                  data-cursor-label="GITHUB"
                  className="group mt-7 inline-flex items-center gap-2.5 text-[13px] text-white/70 transition-colors hover:text-white"
                >
                  <Github
                    size={15}
                    className="transition-transform duration-500 group-hover:rotate-[14deg]"
                  />
                  <span className="link-underline">nebula_stellar</span>
                  <ArrowUpRight
                    size={13}
                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </a>
              </Magnetic>
            </div>
          </Reveal>
        </div>

        <div className="mt-16">
          <DrawLine />
        </div>
      </div>

      {/* ---------- pipeline ---------- */}
      <div className="mt-12 md:mt-16">
        {reduce ? (
          <PipelineStacked always />
        ) : (
          <>
            <PipelineSticky />
            <PipelineStacked />
          </>
        )}
      </div>

      {/* ---------- narrative ---------- */}
      <div className="shell mt-24 md:mt-32">
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <div>
              <h3 className="label mb-5">The Problem</h3>
              <p className="text-[15px] leading-relaxed text-white/50 md:text-[16px]">
                {nebula.problem}
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div>
              <h3 className="label mb-5">The Approach</h3>
              <p className="text-[15px] leading-relaxed text-white/50 md:text-[16px]">
                {nebula.solution}
              </p>
            </div>
          </Reveal>
        </div>

        {/* architecture + stack */}
        <div className="mt-20 grid gap-14 border-t border-white/8 pt-14 lg:grid-cols-[1fr_0.85fr] lg:gap-20">
          <div>
            <h3 className="label mb-6">Architecture</h3>
            <ol className="flex flex-col">
              {nebula.architecture.map((a, i) => (
                <motion.li
                  key={a}
                  className="group flex items-baseline gap-5 border-b border-white/6 py-4 last:border-0"
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEWPORT_SOFT}
                  transition={{ duration: 0.6, ease: EASE, delay: i * 0.06 }}
                >
                  <span className="mono shrink-0 text-[10px] tracking-[0.16em] text-[#6e6bff]/60 transition-colors group-hover:text-[#8f8dff]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-[14px] leading-relaxed text-white/45 transition-colors group-hover:text-white/70">
                    {a}
                  </span>
                </motion.li>
              ))}
            </ol>
          </div>

          <div>
            <h3 className="label mb-6">Stack</h3>
            <dl className="grid grid-cols-2 gap-x-6 gap-y-0">
              {nebula.technologies.map((t, i) => (
                <motion.div
                  key={t}
                  className="group flex items-center justify-between border-b border-white/6 py-2.5"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={VIEWPORT_SOFT}
                  transition={{ duration: 0.5, delay: i * 0.035 }}
                >
                  <dt className="mono text-[10.5px] tracking-[0.1em] text-white/55 transition-colors group-hover:text-white">
                    {t.toUpperCase()}
                  </dt>
                  <dd className="mono text-[9px] text-white/12">
                    {String(i + 1).padStart(2, "0")}
                  </dd>
                </motion.div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}

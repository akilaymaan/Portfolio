"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { EASE } from "@/lib/anim";

type NodeId =
  | "akil"
  | "agents"
  | "obsiloom"
  | "nebula"
  | "stellar"
  | "zk"
  | "fullstack";

interface Node {
  id: NodeId;
  label: string;
  x: number;
  y: number;
  r: number;
  meta: string;
  detail: string;
}

const NODES: Node[] = [
  {
    id: "akil",
    label: "AKIL",
    x: 300,
    y: 280,
    r: 40,
    meta: "core",
    detail: "AI engineer, automation builder and Web3 developer.",
  },
  {
    id: "agents",
    label: "AI AGENTS",
    x: 300,
    y: 78,
    r: 24,
    meta: "reasoning",
    detail: "Autonomous agents with tool access, MCP integrations and decision loops.",
  },
  {
    id: "nebula",
    label: "NEBULA",
    x: 508,
    y: 172,
    r: 26,
    meta: "flagship",
    detail: "Zero-knowledge verifiable compute layer for Stellar. Hackathon winner.",
  },
  {
    id: "stellar",
    label: "STELLAR",
    x: 508,
    y: 388,
    r: 24,
    meta: "settlement",
    detail: "Soroban contracts, oracles, vaults and payment rails on Stellar.",
  },
  {
    id: "zk",
    label: "ZK SYSTEMS",
    x: 300,
    y: 482,
    r: 24,
    meta: "verification",
    detail: "RISC Zero zkVM proofs — verify a result without revealing the inputs.",
  },
  {
    id: "fullstack",
    label: "FULL-STACK",
    x: 92,
    y: 388,
    r: 24,
    meta: "product",
    detail: "Typed APIs, real data models, and interfaces that hold up under use.",
  },
  {
    id: "obsiloom",
    label: "OBSILOOM",
    x: 92,
    y: 172,
    r: 26,
    meta: "venture",
    detail: "AI automation agency — custom agents and intelligent business workflows.",
  },
];

const byId = Object.fromEntries(NODES.map((n) => [n.id, n])) as Record<NodeId, Node>;

interface Edge {
  from: NodeId;
  to: NodeId;
  /** flow particles travel from → to */
  flow?: boolean;
  delay?: number;
}

const EDGES: Edge[] = [
  { from: "akil", to: "agents" },
  { from: "akil", to: "nebula" },
  { from: "akil", to: "stellar" },
  { from: "akil", to: "zk" },
  { from: "akil", to: "fullstack" },
  { from: "akil", to: "obsiloom" },
  // AI AGENTS → OBSILOOM → AUTOMATION
  { from: "agents", to: "obsiloom", flow: true, delay: 0 },
  { from: "obsiloom", to: "fullstack", flow: true, delay: 1.1 },
  // COMPUTE → ZK PROOF → STELLAR
  { from: "nebula", to: "zk", flow: true, delay: 0.55 },
  { from: "zk", to: "stellar", flow: true, delay: 1.65 },
  { from: "nebula", to: "stellar" },
];

/** Trim an edge so it starts and ends at the node's rim, not its centre. */
function trim(a: Node, b: Node) {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len;
  const uy = dy / len;
  const pad = 6;
  return {
    x1: a.x + ux * (a.r + pad),
    y1: a.y + uy * (a.r + pad),
    x2: b.x - ux * (b.r + pad),
    y2: b.y - uy * (b.r + pad),
  };
}

const neighbours = (id: NodeId) =>
  new Set(
    EDGES.flatMap((e) =>
      e.from === id ? [e.to] : e.to === id ? [e.from] : []
    )
  );

export default function SystemVisualization() {
  const reduce = useReducedMotion();
  const [hover, setHover] = useState<NodeId | null>(null);
  const active = hover ?? null;
  const near = active ? neighbours(active) : null;

  const dim = (id: NodeId) =>
    active !== null && id !== active && !near?.has(id);

  const edgeActive = (e: Edge) =>
    active !== null && (e.from === active || e.to === active);

  return (
    <div className="relative w-full">
      <svg
        viewBox="0 0 600 560"
        className="w-full overflow-visible"
        role="img"
        aria-label="Interactive diagram of Akil Ayman's engineering ecosystem: AI agents, ObsiLoom, Nebula, Stellar, zero-knowledge systems and full-stack products."
      >
        <defs>
          <radialGradient id="coreGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#6e6bff" stopOpacity="0.45" />
            <stop offset="55%" stopColor="#6e6bff" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#6e6bff" stopOpacity="0" />
          </radialGradient>
          <filter id="soft" x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation="4" />
          </filter>
        </defs>

        {/* ambient core glow */}
        <motion.circle
          cx={300}
          cy={280}
          r={165}
          fill="url(#coreGlow)"
          animate={reduce ? undefined : { opacity: [0.5, 0.85, 0.5], r: [160, 172, 160] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* orbit rings */}
        {[118, 176, 232].map((r, i) => (
          <motion.circle
            key={r}
            cx={300}
            cy={280}
            r={r}
            fill="none"
            stroke="rgba(255,255,255,0.05)"
            strokeDasharray="2 8"
            style={{ transformOrigin: "300px 280px" }}
            initial={{ opacity: 0 }}
            animate={{
              opacity: 1,
              ...(reduce ? {} : { rotate: i % 2 === 0 ? 360 : -360 }),
            }}
            transition={{
              opacity: { duration: 1, delay: 0.3 + i * 0.12 },
              rotate: {
                duration: 90 + i * 40,
                repeat: Infinity,
                ease: "linear",
              },
            }}
          />
        ))}

        {/* edges */}
        <g>
          {EDGES.map((e, i) => {
            const { x1, y1, x2, y2 } = trim(byId[e.from], byId[e.to]);
            const on = edgeActive(e);
            return (
              <motion.line
                key={`${e.from}-${e.to}`}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke={on ? "rgba(110,107,255,0.75)" : "rgba(255,255,255,0.12)"}
                strokeWidth={on ? 1.4 : 1}
                initial={{ pathLength: 0, opacity: 0 }}
                whileInView={{ pathLength: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{
                  duration: 1.1,
                  ease: EASE,
                  delay: 0.35 + i * 0.06,
                }}
                style={{
                  transition: "stroke 0.35s ease, stroke-width 0.35s ease",
                }}
              />
            );
          })}
        </g>

        {/* travelling packets */}
        {!reduce &&
          EDGES.filter((e) => e.flow).map((e) => {
            const { x1, y1, x2, y2 } = trim(byId[e.from], byId[e.to]);
            return (
              <motion.circle
                key={`p-${e.from}-${e.to}`}
                r={2.6}
                fill="#8f8dff"
                filter="url(#soft)"
                initial={{ cx: x1, cy: y1, opacity: 0 }}
                animate={{
                  cx: [x1, x2],
                  cy: [y1, y2],
                  opacity: [0, 1, 1, 0],
                }}
                transition={{
                  duration: 2.2,
                  repeat: Infinity,
                  repeatDelay: 1.4,
                  delay: (e.delay ?? 0) + 1.2,
                  ease: "easeInOut",
                  opacity: {
                    duration: 2.2,
                    times: [0, 0.15, 0.85, 1],
                    repeat: Infinity,
                    repeatDelay: 1.4,
                    delay: (e.delay ?? 0) + 1.2,
                  },
                }}
              />
            );
          })}

        {/* nodes */}
        {NODES.map((n, i) => {
          const isCore = n.id === "akil";
          const isActive = active === n.id;
          const faded = dim(n.id);
          return (
            <motion.g
              key={n.id}
              tabIndex={0}
              role="button"
              aria-label={`${n.label}: ${n.detail}`}
              onHoverStart={() => setHover(n.id)}
              onHoverEnd={() => setHover(null)}
              onFocus={() => setHover(n.id)}
              onBlur={() => setHover(null)}
              className="outline-none"
              style={{ cursor: "pointer" }}
              initial={{ opacity: 0, scale: 0.6 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.7,
                ease: EASE,
                delay: 0.25 + i * 0.08,
              }}
              animate={{ opacity: faded ? 0.28 : 1 }}
            >
              {/* hit area */}
              <circle cx={n.x} cy={n.y} r={n.r + 20} fill="transparent" />

              {isActive && (
                <motion.circle
                  cx={n.x}
                  cy={n.y}
                  r={n.r + 12}
                  fill="none"
                  stroke="rgba(110,107,255,0.35)"
                  initial={{ scale: 0.85, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  style={{ transformOrigin: `${n.x}px ${n.y}px` }}
                  transition={{ duration: 0.4, ease: EASE }}
                />
              )}

              <motion.circle
                cx={n.x}
                cy={n.y}
                r={n.r}
                fill={isCore ? "rgba(110,107,255,0.10)" : "rgba(10,10,10,0.92)"}
                stroke={
                  isActive || isCore
                    ? "rgba(110,107,255,0.7)"
                    : "rgba(255,255,255,0.18)"
                }
                strokeWidth={isCore ? 1.4 : 1}
                animate={{ scale: isActive ? 1.1 : 1 }}
                style={{ transformOrigin: `${n.x}px ${n.y}px` }}
                transition={{ type: "spring", stiffness: 320, damping: 22 }}
              />

              {isCore && !reduce && (
                <motion.circle
                  cx={n.x}
                  cy={n.y}
                  r={n.r}
                  fill="none"
                  stroke="rgba(110,107,255,0.4)"
                  style={{ transformOrigin: `${n.x}px ${n.y}px` }}
                  animate={{ scale: [1, 1.55], opacity: [0.5, 0] }}
                  transition={{ duration: 3.2, repeat: Infinity, ease: "easeOut" }}
                />
              )}

              <text
                x={n.x}
                y={n.y + 3.5}
                textAnchor="middle"
                className="mono select-none"
                fontSize={isCore ? 13 : 8.5}
                letterSpacing={isCore ? "0.14em" : "0.1em"}
                fill={isActive || isCore ? "#ffffff" : "rgba(255,255,255,0.62)"}
                style={{ transition: "fill 0.3s ease" }}
              >
                {n.label}
              </text>
            </motion.g>
          );
        })}
      </svg>

      {/* info readout */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex justify-center px-2 sm:justify-start">
        <AnimatePresence mode="wait">
          <motion.div
            key={active ?? "idle"}
            initial={{ opacity: 0, y: 10, filter: "blur(4px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -6, filter: "blur(4px)" }}
            transition={{ duration: 0.3, ease: EASE }}
            className="w-full max-w-[340px] rounded-lg border border-white/8 bg-[#0a0a0a]/80 px-4 py-3 backdrop-blur-md"
          >
            {active ? (
              <>
                <div className="flex items-center justify-between gap-3">
                  <span className="mono text-[10px] tracking-[0.18em] text-white">
                    {byId[active].label}
                  </span>
                  <span className="mono text-[9px] tracking-[0.16em] text-[#8f8dff]">
                    {byId[active].meta.toUpperCase()}
                  </span>
                </div>
                <p className="mt-1.5 text-[12px] leading-relaxed text-white/45">
                  {byId[active].detail}
                </p>
              </>
            ) : (
              <div className="flex items-center gap-2.5">
                <span className="h-1 w-1 rounded-full bg-[#6e6bff]" />
                <span className="mono text-[10px] tracking-[0.16em] text-white/30">
                  HOVER A NODE TO INSPECT
                </span>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

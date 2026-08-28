export interface Build {
  n: string;
  title: string;
  description: string;
  tags: string[];
}

export const builds: Build[] = [
  {
    n: "01",
    title: "AI Systems",
    description:
      "LLM applications with retrieval, evaluation and grounding — built to survive contact with real inputs rather than demo prompts.",
    tags: ["LLM", "RAG", "FAISS", "Evaluation"],
  },
  {
    n: "02",
    title: "AI Agents",
    description:
      "Autonomous agents with tool access, MCP integrations and decision loops that know when to act and when to hand back.",
    tags: ["Agents", "MCP", "Tool Use"],
  },
  {
    n: "03",
    title: "Automation",
    description:
      "Business process automation that removes repeated human steps from sales, operations and support workflows end to end.",
    tags: ["n8n", "Zapier", "Workflows"],
  },
  {
    n: "04",
    title: "Web3 Infrastructure",
    description:
      "Soroban smart contracts and Stellar-native systems — oracles, vaults, payment rails and inter-contract execution.",
    tags: ["Stellar", "Soroban", "Rust"],
  },
  {
    n: "05",
    title: "Zero-Knowledge Systems",
    description:
      "Verifiable computation with RISC Zero — proving a result is correct without revealing what produced it.",
    tags: ["RISC Zero", "zkVM", "Proofs"],
  },
  {
    n: "06",
    title: "Full-Stack Products",
    description:
      "Complete products from schema to interface — typed APIs, real data models, and frontends that hold up under use.",
    tags: ["Next.js", "FastAPI", "PostgreSQL"],
  },
];

export const obsiloomFlow = [
  { id: "trigger", label: "Trigger", meta: "event · webhook · schedule" },
  { id: "agent", label: "AI Agent", meta: "reasoning loop" },
  { id: "tools", label: "Tools", meta: "APIs · data · systems" },
  { id: "decision", label: "Decision", meta: "route · escalate · act" },
  { id: "action", label: "Action", meta: "execute" },
  { id: "result", label: "Business Result", meta: "outcome" },
] as const;

export const obsiloomUseCases = [
  {
    title: "Lead Qualification",
    description:
      "Inbound leads scored, enriched and routed automatically before anyone opens the inbox.",
  },
  {
    title: "Sales Automation",
    description:
      "Follow-ups, CRM hygiene and pipeline movement handled by agents instead of reminders.",
  },
  {
    title: "Customer Support",
    description:
      "Tiered response agents that resolve the routine and escalate the rest with full context.",
  },
  {
    title: "Workflow Automation",
    description:
      "Multi-step internal processes wired end to end across the tools a business already runs.",
  },
];

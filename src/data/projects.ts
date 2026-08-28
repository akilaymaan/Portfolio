export type Category =
  | "ai"
  | "agents"
  | "web3"
  | "stellar"
  | "zk"
  | "fullstack";

export interface Project {
  id: string;
  name: string;
  subtitle: string;
  year: string;
  description: string;
  problem: string;
  solution: string;
  architecture: string[];
  technologies: string[];
  github: string;
  achievement?: string;
  category: Category[];
  featured?: boolean;
  image?: string;
  /** layout weight in the asymmetric grid */
  span: "wide" | "tall" | "std";
}

export const filters: { id: Category | "all"; label: string }[] = [
  { id: "all", label: "All" },
  { id: "ai", label: "AI" },
  { id: "agents", label: "AI Agents" },
  { id: "web3", label: "Web3" },
  { id: "stellar", label: "Stellar" },
  { id: "zk", label: "ZK" },
  { id: "fullstack", label: "Full-Stack" },
];

export const nebula: Project = {
  id: "nebula",
  name: "Nebula",
  subtitle: "Verifiable Compute Layer for Stellar",
  year: "2026",
  description:
    "A zero-knowledge verifiable compute layer for Stellar. Computationally intensive workloads are offloaded to an off-chain execution environment, and their results are cryptographically verified on-chain.",
  problem:
    "Smart contract platforms cap how much computation a transaction can do. Anything heavy — risk models, identity checks, cross-chain header validation — has to run off-chain, and once it does there is no way for the ledger to trust the result.",
  solution:
    "Nebula runs the workload inside a RISC Zero zkVM, produces a succinct zero-knowledge proof of correct execution, and submits that proof to a Soroban contract for on-chain verification. Private inputs never leave the off-chain environment — only public commitments and proof digests reach the ledger. A Rust/Axum orchestrator drives jobs through a typed state machine with SSE streaming for real-time status.",
  architecture: [
    "REST API accepts a compute job and persists it to PostgreSQL via SQLx",
    "Executor runs the matching guest program inside the RISC Zero zkVM",
    "Proof service produces a succinct receipt over the execution trace",
    "Verification client submits the proof digest to a Soroban contract",
    "Stellar testnet confirms; job state streams back over SSE",
  ],
  technologies: [
    "Rust",
    "Axum",
    "PostgreSQL",
    "SQLx",
    "RISC Zero",
    "zkVM",
    "Soroban",
    "Stellar",
    "Zero-Knowledge Proofs",
    "SSE",
    "Job Orchestration",
  ],
  github: "https://github.com/akilaymaan/nebula_stellar",
  achievement: "Web3 Hackathon Winner — Stellar BuildStation, Kozhikode",
  category: ["web3", "stellar", "zk"],
  featured: true,
  image: "/nebula.png",
  span: "wide",
};

/** The Nebula pipeline, used by the scroll-driven case-study visualization. */
export const nebulaPipeline = [
  { id: "app", label: "User / Application", meta: "REST client" },
  { id: "job", label: "Compute Job", meta: "queued · persisted" },
  { id: "exec", label: "Off-Chain Execution", meta: "executor service" },
  { id: "zkvm", label: "RISC Zero zkVM", meta: "guest program" },
  { id: "proof", label: "Zero-Knowledge Proof", meta: "succinct receipt" },
  { id: "soroban", label: "Soroban Verification", meta: "on-chain contract" },
  { id: "stellar", label: "Stellar", meta: "settled" },
] as const;

export const projects: Project[] = [
  {
    id: "hemolink",
    name: "HemoLink",
    subtitle: "AI-Powered Blood Donor Platform",
    year: "2026",
    description:
      "An AI-powered blood donor platform combining location-based matching, machine learning eligibility scoring, NLP-based health analysis, and explainable recommendations.",
    problem:
      "Finding a compatible, eligible donor during an emergency is a manual search. Eligibility depends on health history that nobody has time to read, and proximity that nobody has time to compute.",
    solution:
      "A platform that scores donor eligibility with a machine learning model, parses health context with NLP, ranks candidates by location, and surfaces an explanation for every recommendation rather than an opaque score.",
    architecture: [
      "React client for donors and requesters",
      "FastAPI service hosting the eligibility scoring model",
      "Node.js API layer over MongoDB for records and matching",
      "Gemini for NLP-based health text analysis",
      "Explainability layer attached to every recommendation",
    ],
    technologies: [
      "Python",
      "FastAPI",
      "Node.js",
      "MongoDB",
      "React",
      "Gemini",
    ],
    github: "https://github.com/akilaymaan/HemoLink",
    category: ["ai", "fullstack"],
    image: "/hemolink.png",
    span: "wide",
  },
  {
    id: "darktalent",
    name: "DarkTalent",
    subtitle: "Privacy-Preserving Talent Credentials",
    year: "2026",
    description:
      "A privacy-preserving talent credential protocol built on Midnight Network. Prove you hold a credential, and that it meets a requirement, without revealing the credential itself.",
    problem:
      "Verifying a candidate's credentials means handing over the underlying record — employer, dates, salary band, everything. The verifier learns far more than the single fact they actually needed.",
    solution:
      "A zero-knowledge credential protocol where a holder proves ownership of a credential and satisfies an eligibility predicate, while the underlying employment data stays private.",
    architecture: [
      "Credential issuance anchored to the holder's identity",
      "Zero-knowledge ownership proof over the held credential",
      "Predicate circuits for eligibility without disclosure",
      "Verifier checks the proof, never the record",
    ],
    technologies: [
      "Midnight Network",
      "Zero-Knowledge Proofs",
      "Smart Contracts",
      "Privacy-Preserving Credentials",
    ],
    github: "https://github.com/akilaymaan/darktalent",
    category: ["web3", "zk"],
    image: "/darktalent.png",
    span: "std",
  },
  {
    id: "coldchain-pay",
    name: "ColdChain Pay",
    subtitle: "IoT-Driven Stellar Payments",
    year: "2026",
    description:
      "An IoT-driven Stellar payment system where simulated temperature telemetry drives automated micropayments through Soroban smart contracts.",
    problem:
      "Cold chain settlement is retrospective and adversarial. A breach is argued about after delivery, when the sensor data has already become someone's word against someone else's.",
    solution:
      "Temperature readings feed an on-chain oracle that triggers Soroban contract micropayments as conditions are met or violated — settlement becomes continuous rather than a dispute at the end.",
    architecture: [
      "Simulated IoT temperature stream",
      "Oracle contract ingesting readings as payment triggers",
      "Soroban contracts executing automated micropayments",
      "Inter-contract calls between oracle and payment logic",
      "Monitoring dashboard over live contract state",
    ],
    technologies: [
      "Stellar",
      "Soroban",
      "Rust",
      "IoT Telemetry",
      "Smart Contracts",
      "Oracles",
    ],
    github: "https://github.com/akilaymaan/coldchain-pay",
    category: ["web3", "stellar"],
    image: "/coldchainpay.png",
    span: "std",
  },
  {
    id: "chronolegacy",
    name: "ChronoLegacy",
    subtitle: "Cryptographic Dead Man's Switch Vault",
    year: "2026",
    description:
      "A dead man's switch estate vault on Stellar Testnet. Lock XLM into a Soroban vault, designate beneficiaries with percentage allocations, and keep a periodic heartbeat alive.",
    problem:
      "On-chain assets have no inheritance path. If the holder stops being reachable, the keys — and everything behind them — simply stop existing for everyone else.",
    solution:
      "A Soroban vault where the owner must periodically ping a heartbeat. Once the inactivity timer expires, anyone can trigger the claim, and the contract distributes the balance to the designated heirs through Stellar Asset Contract transfers.",
    architecture: [
      "Soroban vault contract holding locked XLM",
      "Owner heartbeat ping resetting the inactivity timer",
      "Multi-beneficiary allocation by percentage",
      "SAC inter-contract transfers on claim",
      "HeartbeatReceived event streaming to the frontend",
      "GitHub Actions CI, Vercel-deployed client",
    ],
    technologies: [
      "Rust",
      "Soroban",
      "Stellar",
      "WebAssembly",
      "StellarWalletsKit",
      "Vite",
      "GitHub Actions",
    ],
    github: "https://github.com/akilaymaan/ChronoLegacy",
    category: ["web3", "stellar"],
    image: "/chronolegacy.png",
    span: "tall",
  },
  {
    id: "stellar-cosmic-split",
    name: "Cosmic Split",
    subtitle: "Group Expense Splitting on Stellar",
    year: "2026",
    description:
      "A Stellar dApp for splitting shared expenses across a group — connect a wallet, compute each share instantly, and distribute payments directly on testnet.",
    problem:
      "Splitting a bill across a group on-chain means doing the arithmetic yourself, then firing off a separate transfer per person and hoping you got the amounts right.",
    solution:
      "A focused dApp that computes each participant's share in real time and distributes payments to every recipient from one flow, with wallet connection, live balance, and transaction status feedback throughout.",
    architecture: [
      "React + Vite client, glassmorphism space-themed UI",
      "Freighter wallet connection via @stellar/freighter-api",
      "Share calculator computing splits in real time",
      "Direct payment distribution through the Stellar SDK",
      "Stellar Expert explorer links for every transaction",
    ],
    technologies: [
      "React",
      "TypeScript",
      "Vite",
      "Stellar SDK",
      "Freighter",
      "Stellar Testnet",
    ],
    github: "https://github.com/akilaymaan/stellar-cosmic-split",
    category: ["web3", "stellar", "fullstack"],
    image: "/stellar-cosmic-split.png",
    span: "std",
  },
  {
    id: "devtrack",
    name: "DevTrack",
    subtitle: "Multi-Source Developer Job Aggregator",
    year: "2026",
    description:
      "A job aggregation dashboard that unifies live developer listings from Remotive, Jobicy, and Arbeitnow into a single filterable feed, with GitHub auth and persistent bookmarking.",
    problem:
      "Remote developer roles are scattered across a dozen boards with different schemas, and nothing carries your saved jobs from one to the next.",
    solution:
      "A Next.js dashboard that pulls three job APIs in parallel, normalizes them into one schema, and indexes them client-side for instant filtering by title and tag — with GitHub OAuth so bookmarks and insights persist.",
    architecture: [
      "Parallel fetch across Remotive, Jobicy and Arbeitnow APIs",
      "Normalization into a single listing schema",
      "Client-side search index for instant title/tag filtering",
      "NextAuth GitHub OAuth for authenticated sessions",
      "MongoDB via Mongoose for bookmarks",
      "Insight pages for top hiring companies and salary data",
    ],
    technologies: [
      "Next.js",
      "React",
      "Tailwind CSS",
      "MongoDB",
      "Mongoose",
      "NextAuth",
      "GitHub OAuth",
    ],
    github: "https://github.com/akilaymaan/DevTrack",
    category: ["fullstack"],
    image: "/devtrack.png",
    span: "wide",
  },
  {
    id: "crm-app",
    name: "CRM App",
    subtitle: "Full-Stack Sales CRM",
    year: "2026",
    description:
      "A full-stack CRM with a drag-and-drop deal pipeline, contact and task management, role-based user administration, and a charted dashboard.",
    problem:
      "Small teams outgrow a spreadsheet long before they can justify an enterprise CRM seat, and the gap between the two is mostly unfilled.",
    solution:
      "A lean CRM covering the parts that actually get used: a Kanban pipeline you can drag deals through, contacts, tasks, users, and a dashboard that charts the state of the funnel — on a JWT-authenticated Express API with scheduled background jobs.",
    architecture: [
      "React + Vite client with React Router across Dashboard, Contacts, Pipeline, Tasks, Users and Settings",
      "Drag-and-drop deal pipeline via @hello-pangea/dnd",
      "Recharts dashboard over pipeline state",
      "Express 5 REST API layered into routes, controllers and services",
      "MongoDB via Mongoose, JWT + bcrypt authentication",
      "node-cron scheduled jobs, Google Generative AI integration",
    ],
    technologies: [
      "React",
      "Vite",
      "Express",
      "MongoDB",
      "Mongoose",
      "JWT",
      "Recharts",
      "Framer Motion",
      "Google Generative AI",
    ],
    github: "https://github.com/akilaymaan/crm-app",
    category: ["fullstack", "ai"],
    image: "/crmapp.png",
    span: "std",
  },
];

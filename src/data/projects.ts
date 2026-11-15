export type Category =
  | "ai"
  | "agents"
  | "web3"
  | "defi"
  | "stellar"
  | "zk"
  | "fullstack";

export interface ProjectLink {
  label: string;
  href: string;
}

/** An award or mention a project earned, with the official source when public. */
export interface Recognition {
  /** badge text, e.g. "Winner" or "Arc Special Mention" */
  badge: string;
  /** where it was earned */
  event: string;
  /** official announcement */
  href?: string;
  hrefLabel?: string;
}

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
  /** headline technologies for featured layouts */
  keyStack?: string[];
  github?: string;
  /** other public links: showcase, demo */
  links?: ProjectLink[];
  contributions?: string[];
  contributionsLabel?: string;
  testing?: string[];
  recognition?: Recognition;
  /** where it was built, when there is no award to claim */
  context?: string;
  category: Category[];
  featured?: boolean;
  image?: string;
  /** how the card/modal visual is framed: screenshots cover, marks contain */
  imageFit?: "cover" | "contain";
  /** stages drawn on the card when there is no screenshot */
  flow?: string[];
}

export const filters: { id: Category | "all"; label: string }[] = [
  { id: "all", label: "All" },
  { id: "ai", label: "AI" },
  { id: "agents", label: "AI Agents" },
  { id: "web3", label: "Web3" },
  { id: "defi", label: "DeFi" },
  { id: "stellar", label: "Stellar" },
  { id: "zk", label: "ZK" },
  { id: "fullstack", label: "Full-Stack" },
];

export const ARC_ANNOUNCEMENT = "https://x.com/arc/status/2120592401853276396";
export const DABBA_SHOWCASE = "https://ethglobal.com/showcase/dabba-24kbh";

export const nebula: Project = {
  id: "nebula",
  name: "Nebula",
  subtitle: "Verifiable Compute Layer for Stellar",
  year: "2026",
  description:
    "A zero-knowledge verifiable compute system built for the Stellar ecosystem. Computationally intensive workloads run off-chain, and their results are cryptographically verified on-chain through Soroban.",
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
  keyStack: ["Rust", "Axum", "PostgreSQL", "RISC Zero", "Soroban"],
  contributions: [
    "Built the off-chain compute pipeline",
    "Implemented zero-knowledge proof workflows",
    "Integrated on-chain proof verification with Soroban",
    "Designed modular job processing with persistent job and event records",
    "Implemented prover and verifier interfaces",
    "Added live job-status updates",
  ],
  github: "https://github.com/akilaymaan/nebula_stellar",
  recognition: {
    badge: "Winner",
    event: "Stellar BuildStation Hackathon · Kozhikode",
  },
  category: ["web3", "stellar", "zk"],
  featured: true,
  image: "/nebula.png",
};

/** The Nebula pipeline, used by the case-study pipeline line. */
export const nebulaPipeline = [
  { id: "app", label: "User / Application", meta: "REST client" },
  { id: "job", label: "Compute Job", meta: "queued · persisted" },
  { id: "exec", label: "Off-Chain Execution", meta: "executor service" },
  { id: "zkvm", label: "RISC Zero zkVM", meta: "guest program" },
  { id: "proof", label: "Zero-Knowledge Proof", meta: "succinct receipt" },
  { id: "soroban", label: "Soroban Verification", meta: "on-chain contract" },
  { id: "stellar", label: "Stellar", meta: "settled" },
] as const;

export const dabba: Project = {
  id: "dabba",
  name: "Dabba",
  subtitle: "Stock-Basket Trading Protocol",
  year: "2026",
  description:
    "A tokenized stock-basket trading protocol built at ETHGlobal Mumbai. One token holds NVIDIA, Apple, Microsoft, and USDC; traders swap against the basket through Uniswap v4 hook pools, and the fees they pay stay in the basket.",
  problem:
    "Holding a basket of tokenized stocks usually means holding each token on its own, with liquidity split across unrelated pools and swap fees flowing to someone else. And while on-chain markets trade around the clock, the stock prices underneath them do not.",
  solution:
    "Dabba is one token backed by a quarter each of NVDA, AAPL, MSFT, and USDC. A single Uniswap v4 hook runs every pair against one shared reserve, prices trades itself, and sets a dynamic fee from stock prices and NYSE hours delivered by a Chainlink CRE workflow — so every swap pays into the basket its holders own.",
  architecture: [
    "Basket token backed equally by NVDA, AAPL, MSFT, and USDC",
    "One Uniswap v4 hook running six pools — every pair of the four assets",
    "A single shared reserve behind all six pools, held as ERC-6909 claims in the PoolManager",
    "Hook-side pricing in beforeSwap with an equal-weight pool formula",
    "MarketClock contract fed by a Chainlink CRE workflow with stock prices and NYSE market hours",
    "Dynamic swap fees that keep part of a trader's edge over the oracle price",
    "USDC settlement on Arc, with a React + viem frontend",
  ],
  technologies: [
    "Solidity",
    "Uniswap v4 Hooks",
    "Chainlink CRE",
    "Arc",
    "USDC",
    "ERC-6909",
    "Foundry",
    "React",
    "viem",
  ],
  keyStack: ["Uniswap v4", "Hooks", "Chainlink CRE", "Arc", "USDC"],
  contributionsLabel: "Core concept",
  contributions: [
    "Tokenized basket of NVDA, AAPL, MSFT, and USDC",
    "Built on Uniswap v4 hook pools",
    "Shared-reserve pool architecture",
    "Dynamic swap fees",
    "Chainlink CRE price and oracle workflows",
  ],
  testing: [
    "Foundry unit, fuzz, and invariant tests for the contracts",
    "Playwright suite driving the live app with a real wallet on Arc testnet",
  ],
  github: "https://github.com/akilaymaan/Tiffin-Fi",
  links: [
    { label: "ETHGlobal showcase", href: DABBA_SHOWCASE },
    { label: "Live demo", href: "https://dabbafi.vercel.app" },
  ],
  recognition: {
    badge: "Arc Special Mention",
    event: "ETHGlobal Mumbai",
    href: ARC_ANNOUNCEMENT,
    hrefLabel: "Arc's announcement",
  },
  category: ["web3", "defi"],
  featured: true,
  image: "/dabba.png",
};

/** How a swap moves through Dabba, for the case-study pipeline line. */
export const dabbaPipeline = [
  { id: "swap", label: "Trader swap" },
  { id: "hook", label: "Uniswap v4 hook" },
  { id: "clock", label: "Chainlink CRE price check" },
  { id: "fee", label: "Dynamic fee" },
  { id: "reserve", label: "Shared reserve" },
  { id: "holders", label: "Basket holders" },
] as const;

export const openBucket: Project = {
  id: "openbucket",
  name: "OpenBucket",
  subtitle: "Automated DeFi Loan Exit Protocol",
  year: "2026",
  description:
    "A DeFi automation protocol on Monad for managing and automating exits from Aave lending positions and vault deposits — user-owned smart contracts plus an automated keeper, with exits triggered by health-factor thresholds and deadlines.",
  problem:
    "A leveraged DeFi position needs watching. If the health factor slides while you are away, liquidation gets there first — and handing a bot control of your funds is a risk of its own.",
  solution:
    "OpenBucket combines user-owned smart contracts with an automated keeper system. Users configure exit conditions based on health-factor thresholds and deadlines; the keeper monitors Monad blocks and triggers the exit when a condition is met. The automation can initiate repayment and collateral return, but it cannot redirect user funds.",
  architecture: [
    "User-owned smart contract holding the Aave lending position and vault deposit",
    "Exit conditions configured by the user — health-factor threshold and deadline",
    "Automated keeper monitoring Monad blocks against those conditions",
    "Exit operations: loan repayment and collateral return to the user",
    "Keeper permissions limited to initiating exits — it cannot redirect funds",
  ],
  contributionsLabel: "Key features",
  contributions: [
    "Automated exit strategies on health-factor and deadline conditions",
    "Aave lending and vault deposits in one user-owned contract",
    "Automated keeper that monitors Monad blocks and triggers exits",
    "User-controlled funds — automation cannot redirect them",
  ],
  technologies: [
    "DeFi Automation",
    "Smart Contracts",
    "Aave V3",
    "Monad",
    "Automated Keepers",
    "Lending Protocols",
  ],
  keyStack: ["Aave V3", "Monad", "Smart Contracts", "Automated Keepers"],
  testing: [
    "Local unit tests",
    "Aave V3 mainnet-fork integration tests",
    "Keeper tests",
    "MetaMask end-to-end testing",
  ],
  context:
    "Built for the Monad Blitz Hackathon, organized by the Monad Foundation during Devcon Mumbai",
  github: "https://github.com/akilaymaan/open-bucket",
  category: ["web3", "defi"],
  featured: true,
  image: "/openbucket.png",
};

/** How an OpenBucket exit happens, for the case-study pipeline line. */
export const openBucketPipeline = [
  { id: "contract", label: "User-owned contract" },
  { id: "rules", label: "Exit rules" },
  { id: "keeper", label: "Keeper watches Monad blocks" },
  { id: "trigger", label: "Rule triggered" },
  { id: "repay", label: "Loan repaid" },
  { id: "return", label: "Collateral back to you" },
] as const;

export const featuredProjects = [nebula, dabba, openBucket];

export const projects: Project[] = [
  {
    id: "volo",
    name: "Volo",
    subtitle: "AI Voice Interviews in 11 Indian Languages",
    year: "2026",
    description:
      "An open-source AI voice interviewer. Paste a job description and Claude drafts the questions; each candidate has a live voice interview with real follow-ups in English or ten Indian languages, and recruiters get a scored report with the recording and transcript.",
    problem:
      "First-round screening eats recruiter hours, and it usually happens in one language — so candidates are judged on their English as much as on what they know.",
    solution:
      "Volo runs the first round. Claude generates questions from the job description; during the call, Sarvam speech-to-text transcribes each answer, Claude decides whether to follow up, move on, or wrap up, and Sarvam text-to-speech voices the reply. When the call ends, Claude scores the interview in the background and builds a report with scores, a hiring recommendation, quotes, and audio-linked evidence.",
    architecture: [
      "Interview editor: Claude generates questions from a pasted or attached job description",
      "Live voice loop: Sarvam saaras speech-to-text → Claude interviewer → Sarvam bulbul text-to-speech",
      "Interviewer personas with Sarvam voices and tunable empathy, depth, rapport, and pace",
      "Background scoring with Claude: overall and communication scores, strengths, gaps, per-question summaries",
      "Reports with recordings, transcripts, and audio-linked evidence; review inbox and analytics",
      "Full-stack Next.js app on PostgreSQL via Drizzle ORM, with Better Auth",
    ],
    technologies: [
      "Claude API",
      "Sarvam AI",
      "Next.js",
      "TypeScript",
      "Speech-to-Text",
      "Text-to-Speech",
      "PostgreSQL",
      "Drizzle ORM",
      "Better Auth",
      "Tailwind CSS",
    ],
    testing: [
      "Vitest unit tests across interviews, recordings, invitations, and deployment",
      "Playwright end-to-end tests for the interview flow, candidate UI, and mobile layouts",
      "CI on GitHub Actions: lint, typecheck, unit tests, build, and end-to-end",
    ],
    github: "https://github.com/akilaymaan/volo",
    links: [{ label: "Live demo", href: "https://volo-delta.vercel.app" }],
    category: ["ai", "fullstack"],
    image: "/volo.png",
  },
  {
    id: "hemolink",
    name: "HemoLink",
    subtitle: "AI-Powered Blood Donor Platform",
    year: "2026",
    description:
      "An AI-powered blood donor platform designed to improve donor discovery and matching — location-based search, machine learning eligibility scoring, and NLP health analysis, with an explanation behind every recommendation.",
    problem:
      "Finding a compatible, eligible donor during an emergency is a manual search. Eligibility depends on health history that nobody has time to read, and proximity that nobody has time to compute.",
    solution:
      "A platform that scores donor eligibility with a machine learning model, parses health context with NLP, ranks candidates by location, and surfaces an explanation for every recommendation rather than an opaque score.",
    architecture: [
      "Location-based donor discovery and matching",
      "FastAPI service hosting the ML eligibility scoring model",
      "Gemini for NLP-based health text analysis",
      "Node.js API layer over MongoDB for records and matching",
      "React client for donors and requesters",
      "Explainability layer attached to every recommendation",
    ],
    technologies: [
      "Python",
      "FastAPI",
      "Machine Learning",
      "NLP",
      "Gemini",
      "Node.js",
      "MongoDB",
      "React",
    ],
    github: "https://github.com/akilaymaan/HemoLink",
    category: ["ai", "fullstack"],
    image: "/hemolink.png",
  },
  {
    id: "deadlock-zero",
    name: "DeadlockZero",
    subtitle: "Lock-Trace Forensics for Concurrent Systems",
    year: "2026",
    description:
      "A lock-trace analyzer for concurrent programs. It builds the wait-for graph, finds deadlock cycles and data races, generates remediation guidance — canonical lock order, a suggested diff, an incident checklist — and stress-tests the fix in a deterministic simulator.",
    problem:
      "Deadlocks, intermittent hangs, and lost updates surface in production long after the code that caused them shipped. The lock trace holds the answer, but reading thousands of acquire, wait, and release events by hand rarely finds the cycle or the unprotected write.",
    solution:
      "DeadlockZero takes a trace of lock and memory events, builds the wait-for graph, and finds every deadlock cycle with Tarjan's strongly connected components and Johnson's elementary cycles. Vector clocks and locksets expose data races, and a starvation check flags resources most workers are blocked on. It then derives the canonical lock order, a suggested code pattern and unified diff, and replays the trace in a seeded, virtual-time simulator before and after the fix.",
    architecture: [
      "Trace validation shared by the browser UI and the API",
      "Wait-for graph built from timestamp-ordered lock events",
      "Deadlock detection: Tarjan SCC, then Johnson's elementary cycles",
      "Race detection with vector clocks and locksets, plus a starvation check",
      "Remediation: canonical lock order, unified diff, and incident checklist",
      "Seeded virtual-time simulator comparing the recorded order with the fix",
      "Stateless Express 5 API serving a React 19 + Tailwind CSS 4 UI",
    ],
    technologies: [
      "TypeScript",
      "React",
      "Express",
      "Node.js",
      "Tailwind CSS",
      "Docker",
      "Graph Algorithms",
      "Vector Clocks",
    ],
    testing: [
      "Unit tests for the graph, detectors, engine, and simulator",
      "HTTP API tests",
      "CI on GitHub Actions",
    ],
    github: "https://github.com/akilaymaan/deadlock-zero",
    category: ["fullstack"],
    flow: ["Lock trace", "Wait-for graph", "Cycles & races", "Fix & simulate"],
  },
  {
    id: "darktalent",
    name: "DarkTalent",
    subtitle: "Privacy-Preserving Talent Protocol",
    year: "2026",
    description:
      "A zero-knowledge credential protocol built around Midnight Network. Private commitments and ownership proofs verify a credential — and that it meets a requirement — without exposing the sensitive information behind it.",
    problem:
      "Verifying a candidate's credentials means handing over the underlying record — employer, dates, salary band, everything. The verifier learns far more than the single fact they actually needed.",
    solution:
      "A zero-knowledge credential protocol where a holder proves ownership of a credential and satisfies an eligibility predicate, while the underlying employment data stays private.",
    architecture: [
      "Private commitments to each issued credential",
      "Zero-knowledge ownership proof over the held credential",
      "Predicate circuits for eligibility without disclosure",
      "Verifier checks the proof, never the record",
    ],
    technologies: [
      "Midnight Network",
      "Zero-Knowledge Proofs",
      "Private Commitments",
      "Smart Contracts",
      "Privacy-Preserving Credentials",
    ],
    github: "https://github.com/akilaymaan/darktalent",
    category: ["zk", "web3"],
    image: "/darktalent.png",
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
  },
  {
    id: "stellar-cosmic-split",
    name: "Stellar Cosmic Split",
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
    imageFit: "contain",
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
  },
];

/** Every project on the site, featured first. */
export const allProjects = [...featuredProjects, ...projects];

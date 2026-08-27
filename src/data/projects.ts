export interface Project {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  problem?: string;
  solution?: string;
  technologies: string[];
  github: string;
  achievement?: string;
  category: string[];
  featured?: boolean;
  image?: string;
  gradient?: string;
}

export const projects: Project[] = [
  {
    id: "nebula",
    name: "Nebula",
    subtitle: "Verifiable Compute Layer for Stellar",
    description:
      "A zero-knowledge verifiable compute layer for Stellar. Enables computationally intensive workloads to execute off-chain while producing cryptographic proofs that can be verified on-chain.",
    problem:
      "Stellar lacks native support for computationally intensive off-chain workloads that need on-chain verification — limiting what developers can build with verifiable computation.",
    solution:
      "Nebula introduces a modular prover infrastructure using RISC Zero zkVM, with a job orchestration system and real-time SSE event streaming. Workloads execute off-chain via Axum services, and zero-knowledge proofs are generated and verified on-chain through Soroban smart contracts.",
    technologies: [
      "Stellar",
      "Soroban",
      "Rust",
      "Axum",
      "PostgreSQL",
      "SQLx",
      "RISC Zero zkVM",
      "Zero-Knowledge Proofs",
      "SSE",
    ],
    github: "https://github.com/akilaymaan/nebula_stellar",
    achievement: "Web3 Hackathon Winner — Stellar BuildStation, Kozhikode",
    category: ["web3", "stellar", "zk"],
    featured: true,
    gradient: "from-[#7209B7] via-[#3A0CA3] to-[#0a0a14]",
  },
  {
    id: "hemolink",
    name: "HemoLink",
    subtitle: "AI-Powered Blood Donor Platform",
    description:
      "An AI-powered donor discovery platform combining location-based matching, machine learning eligibility scoring, NLP-based health analysis, and explainable recommendations.",
    problem:
      "Finding compatible blood donors quickly during emergencies is difficult — existing systems lack intelligent matching and automated eligibility assessment.",
    solution:
      "Built a platform that uses ML-powered eligibility scoring, NLP health analysis via Gemini, location-based spatial matching, and explainable AI reasoning to connect donors with patients in need.",
    technologies: [
      "Python",
      "FastAPI",
      "Node.js",
      "MongoDB",
      "React",
      "Gemini",
      "Scikit-Learn",
      "NLTK",
    ],
    github: "https://github.com/akilaymaan/HemoLink",
    category: ["ai", "fullstack"],
    image: "/hemolink.png",
  },
  {
    id: "darktalent",
    name: "DarkTalent",
    subtitle: "Privacy-Preserving Talent Protocol",
    description:
      "A zero-knowledge talent credential protocol using Midnight Network. Enables users to prove credential ownership and eligibility without exposing sensitive employment information.",
    problem:
      "Traditional credential verification requires exposing sensitive personal employment data, creating privacy risks for job seekers and professionals.",
    solution:
      "Built a zero-knowledge protocol on Midnight Network that allows users to prove they hold specific credentials and meet eligibility criteria without revealing the underlying employment data.",
    technologies: [
      "Midnight Network",
      "Zero-Knowledge Proofs",
      "Privacy-Preserving Credentials",
      "Smart Contracts",
    ],
    github: "https://github.com/akilaymaan/darktalent",
    category: ["web3", "zk"],
    gradient: "from-[#1a1a2e] via-[#16213e] to-[#0f3460]",
  },
  {
    id: "coldchain-pay",
    name: "ColdChain Pay",
    subtitle: "IoT-Driven Stellar Payments",
    description:
      "A Stellar/Soroban logistics payment system connecting simulated IoT temperature data with automated micropayments.",
    problem:
      "Cold chain logistics require trust between parties — manual payment processes create delays and disputes when temperature conditions are violated.",
    solution:
      "Built an oracle-driven system where IoT temperature sensors trigger automated Soroban smart contract micropayments. Includes inter-contract calls, payment automation, and a monitoring dashboard.",
    technologies: [
      "Stellar",
      "Soroban",
      "Rust",
      "IoT",
      "Smart Contracts",
      "Dashboard",
    ],
    github: "https://github.com/akilaymaan/coldchain-pay",
    category: ["web3", "stellar"],
    gradient: "from-[#00b4d8] via-[#0077b6] to-[#023e8a]",
  },
  {
    id: "stellar-cosmic-split",
    name: "Stellar Cosmic Split",
    subtitle: "Stellar Expense Splitting dApp",
    description:
      "A utility dApp for the Stellar Network designed to help friends and groups split expenses seamlessly, built with a glassmorphism interface.",
    problem:
      "Splitting expenses among friends on blockchain requires manual calculation and separate transfers — no integrated solution exists for Stellar.",
    solution:
      "Built a frontend dApp with Freighter wallet integration, a smart calculator for instant share computation, one-click transfers, and Stellar Explorer integration for tracking.",
    technologies: ["React", "TypeScript", "Vite", "Freighter", "Stellar"],
    github: "https://github.com/akilaymaan/stellar-cosmic-split",
    category: ["web3", "stellar", "fullstack"],
    gradient: "from-[#F72585] via-[#7209B7] to-[#3A0CA3]",
  },
  {
    id: "chronolegacy",
    name: "ChronoLegacy",
    subtitle: "Dead Man's Switch Estate Vault on Stellar",
    description:
      "A cryptographic Dead Man's Switch estate vault on Stellar Testnet. Lock XLM into a Soroban vault, designate beneficiaries, and keep a periodic heartbeat alive.",
    problem:
      "Digital estate planning on blockchain lacks automated inheritance mechanisms — if a holder becomes unavailable, assets remain locked without a recovery protocol.",
    solution:
      "Built a Soroban smart contract system with owner heartbeat pings, multi-beneficiary allocation, SAC inter-contract transfers, and a React frontend with CI/CD via GitHub Actions.",
    technologies: [
      "Stellar",
      "Soroban",
      "Rust",
      "React",
      "GitHub Actions",
      "Vercel",
    ],
    github: "https://github.com/akilaymaan/ChronoLegacy",
    category: ["web3", "stellar"],
    gradient: "from-[#fca311] via-[#e63946] to-[#1d3557]",
  },
  {
    id: "crm-app",
    name: "CRM App",
    subtitle: "Full-Stack Customer Relationship Manager",
    description:
      "A full-stack CRM application with a React frontend and Node.js backend, featuring contact management and deployment on Vercel.",
    problem:
      "Small teams need lightweight, customizable CRM tools without enterprise complexity or subscription costs.",
    solution:
      "Built a clean, responsive CRM with a React/TypeScript frontend, Node.js backend, and MongoDB persistence — deployed on Vercel for easy access.",
    technologies: [
      "React",
      "TypeScript",
      "Vite",
      "Node.js",
      "MongoDB",
      "Vercel",
    ],
    github: "https://github.com/akilaymaan/crm-app",
    category: ["fullstack"],
    gradient: "from-[#4361ee] via-[#3A0CA3] to-[#1a1a2e]",
  },
  {
    id: "devtrack",
    name: "DevTrack",
    subtitle: "Developer Job Aggregator Dashboard",
    description:
      "A premium job aggregation dashboard that unifies live job feeds from multiple APIs, with secure bookmarking and data insights.",
    problem:
      "Developers searching for remote jobs must visit multiple job boards — there's no unified, filterable view across platforms.",
    solution:
      "Built a Next.js dashboard aggregating jobs from Remotive, Jobicy, and Arbeitnow APIs in real-time, with GitHub OAuth authentication, persistent bookmarking, and company/salary insights.",
    technologies: [
      "Next.js",
      "React",
      "Tailwind CSS",
      "MongoDB",
      "NextAuth",
    ],
    github: "https://github.com/akilaymaan/DevTrack",
    category: ["fullstack"],
    image: "/devtrack.png",
  },
];

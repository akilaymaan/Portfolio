import { site, education } from "./site";

export const resume = {
  pdf: "/akil-ayman-resume.pdf",
  name: site.name,
  role: site.role,
  summary:
    "AI engineer, Web3 developer, and Stellar Ambassador building AI agents, AI-native products, and zero-knowledge Web3 infrastructure. Co-founder of EVRA, Stellar BuildStation hackathon winner, and Arc special mention at ETHGlobal Mumbai.",
  contacts: [
    { label: site.location },
    { label: site.email, href: `mailto:${site.email}` },
    { label: site.phone, href: `tel:${site.phone.replace(/\s/g, "")}` },
    { label: "linkedin.com/in/akilayman", href: site.linkedin },
    { label: "github.com/akilaymaan", href: site.github },
    { label: "akilaymaan.me", href: site.website },
  ] as { label: string; href?: string }[],
  skills: [
    {
      label: "AI / Machine Learning",
      items:
        "LLM applications, AI agents, RAG, embeddings, FAISS, prompt engineering, MCP, NLP, QLoRA / Unsloth, ranking and scoring algorithms",
    },
    {
      label: "Backend / Cloud",
      items:
        "Python, FastAPI, Flask, REST APIs, PostgreSQL, MongoDB, Docker, GCP (Cloud Run, Vertex AI), microservices, CI/CD",
    },
    {
      label: "Frontend",
      items: "TypeScript, JavaScript, React, Next.js",
    },
    {
      label: "Automation",
      items: "n8n, Zapier",
    },
    {
      label: "Web3 / Blockchain",
      items:
        "Rust, Solidity, Soroban, Uniswap v4, zero-knowledge proofs, smart contracts, DeFi",
    },
  ],
  experience: [
    {
      role: "Ambassador",
      company: "Stellar Blockchain",
      period: "Nov 2026 – Present",
      points: [
        "Selected as an Ambassador to represent and promote the Stellar ecosystem and its developer opportunities.",
        "Share ecosystem initiatives, learning resources, and events, and engage students, developers, and Web3 communities around Stellar tools.",
      ],
    },
    {
      role: "Co-Founder & AI Engineer",
      company: "EVRA",
      period: "2026 – Present",
      points: [
        "Co-building EVRA, an AI-native creator–brand partnership platform, and contributing to its technical direction.",
        "Designing AI-agent-driven workflows for creator discovery, brand matching, partner evaluation, deal coordination, and human-approved AI negotiation.",
      ],
    },
    {
      role: "Founder & AI Automation Engineer",
      company: "ObsiLoom",
      period: "2026 – Present",
      points: [
        "Building an AI automation agency focused on custom AI agents, intelligent workflows, and business process automation.",
        "Developing AI-powered solutions for sales, operations, customer support, and repetitive business processes.",
      ],
    },
    {
      role: "AI Intern",
      company: "Shri Raja Ramtek FPO Ltd.",
      period: "Jun 2026 – Jul 2026",
      points: [
        "Contributed to AI/ML-related tasks and data processing, exploring practical AI and automation opportunities in agricultural and business operations.",
        "Translated business requirements into technical tasks and data-driven workflows.",
      ],
    },
  ],
  projects: [
    {
      name: "Nebula",
      tagline: "Verifiable Compute Layer for Stellar",
      points: [
        "Built a zero-knowledge verifiable compute system for Stellar that executes computational workloads off-chain and verifies results on-chain through Soroban.",
        "Developed Rust/Axum services, PostgreSQL job and event records, RISC Zero proof workflows, prover/verifier interfaces, and live job-status updates.",
      ],
    },
    {
      name: "Dabba",
      tagline: "Stock-Basket Trading Protocol",
      points: [
        "Tokenized basket of NVDA, AAPL, MSFT, and USDC built at ETHGlobal Mumbai on Uniswap v4 hook pools with a shared reserve and dynamic swap fees.",
        "Chainlink CRE price and oracle workflows; received an Arc Special Mention at ETHGlobal Mumbai.",
      ],
    },
    {
      name: "HemoLink",
      tagline: "AI-Powered Blood Donor Platform",
      points: [
        "Developed an AI-powered donor discovery platform combining location-based matching, machine learning eligibility scoring, NLP-based health analysis, and explainable recommendations.",
        "Integrated Python/FastAPI ML services with a Node.js backend, MongoDB, React frontend, and Gemini-powered analysis.",
      ],
    },
    {
      name: "OpenBucket",
      tagline: "Automated DeFi Loan Exit Protocol",
      points: [
        "DeFi automation protocol on Monad combining Aave lending and vault deposits in user-owned smart contracts, with health-factor and deadline exit conditions; built for the Monad Blitz Hackathon (Monad Foundation).",
        "Automated keeper monitors Monad blocks and triggers repayment and collateral return without being able to redirect user funds; covered by unit, Aave V3 mainnet-fork, keeper, and MetaMask end-to-end tests.",
      ],
    },
    {
      name: "DarkTalent",
      tagline: "Privacy-Preserving Talent Protocol",
      points: [
        "Built a zero-knowledge talent credential protocol around Midnight Network to prove credential ownership and eligibility without exposing sensitive employment information.",
        "Implemented private credential commitments, ZK ownership proofs, and automated protocol testing.",
      ],
    },
    {
      name: "ColdChain Pay",
      tagline: "IoT-Driven Stellar Payments",
      points: [
        "Developed a Stellar/Soroban logistics payment system connecting simulated IoT temperature data with automated micropayments.",
        "Implemented oracle-driven payment triggers, inter-contract calls, and a dashboard for monitoring cold-chain conditions and payment flows.",
      ],
    },
  ],
  achievements: [
    {
      title: "Winner — Stellar BuildStation Hackathon, Kozhikode",
      detail:
        "Won with Nebula, a zero-knowledge verifiable compute layer for Stellar that executes intensive workloads off-chain and verifies their proofs on-chain through Soroban.",
    },
    {
      title: "Arc Special Mention — ETHGlobal Mumbai",
      detail:
        "Dabba, a stock-basket protocol on Uniswap v4, was named one of Arc's special mentions at ETHGlobal Mumbai.",
    },
    {
      title: "Stellar Ambassador",
      detail:
        "Selected as an Ambassador associated with the Stellar ecosystem, focused on developer awareness, ecosystem promotion, and community engagement.",
    },
  ],
  community: [
    {
      title: "Devcon 8, Mumbai",
      detail:
        "Engaged with the global Web3 ecosystem — founders, developers, sponsors, and protocol and developer-tool teams.",
    },
    {
      title: "India Blockchain Week",
      detail:
        "Networked with founders, builders, sponsors, and blockchain product teams, and explored real-world blockchain applications.",
    },
  ],
  certifications: [
    { name: "AWS Academy Cloud Foundations", issuer: "AWS Academy" },
    { name: "Deep Learning with TensorFlow", issuer: "IBM" },
    { name: "Watson Services — Rapid Development for AI", issuer: "IBM" },
    { name: "IBM Watson Studio", issuer: "IBM" },
  ],
  education: {
    institution: education.institution,
    degree: `${education.degree} · ${education.status}`,
  },
};

import { site, education } from "./site";

export const resume = {
  pdf: "/akil-ayman-resume.pdf",
  name: site.name,
  role: site.role,
  summary:
    "Final-year B.Tech Artificial Intelligence and Machine Learning student with hands-on experience building LLM-powered applications, AI agents, backend systems and full-stack solutions. Hackathon winner and startup co-founder passionate about solving real-world problems through technology. Seeking a 3–4 month internship in AI, software engineering or IT.",
  contacts: [
    { label: site.location },
    { label: site.email, href: `mailto:${site.email}` },
    { label: "linkedin.com/in/akilayman", href: site.linkedin },
    { label: site.phone, href: `tel:${site.phone.replace(/\s/g, "")}` },
    { label: "github.com/akilaymaan", href: site.github },
    { label: "x.com/akilaymaan", href: site.x },
    { label: "akilaymaan.me", href: site.website },
  ] as { label: string; href?: string }[],
  skills: [
    {
      label: "AI / ML",
      items:
        "LLM applications, AI agents, RAG, embeddings, FAISS, prompt engineering, MCP, NLP, QLoRA / Unsloth, ranking and scoring",
    },
    {
      label: "Backend / Cloud",
      items:
        "Python, FastAPI, Flask, REST APIs, PostgreSQL, MongoDB, Docker, GCP (Cloud Run, Vertex AI, Storage), microservices, CI/CD",
    },
    {
      label: "Frontend / Tools / Web3",
      items:
        "TypeScript, JavaScript, React, Next.js, Git, n8n, Zapier, Rust, Solidity, Soroban, Uniswap v4, zero-knowledge proofs",
    },
  ],
  experience: [
    {
      role: "Ambassador",
      company: "Stellar Blockchain",
      period: "Nov 2026 – Present",
      points: [
        "Represent and promote the Stellar ecosystem to students, developers, and Web3 communities, highlighting its network, ecosystem initiatives, and developer opportunities.",
        "Support community awareness through outreach and event promotion, connecting builders with Stellar learning resources, tools, and opportunities to get involved.",
      ],
    },
    {
      role: "Co-Founder & AI Engineer",
      company: "EVRA",
      period: "2026 – Present",
      points: [
        "Co-building an AI-native creator–brand partnership platform, contributing to product direction and designing workflows for creator discovery, brand matching, and partner evaluation.",
        "Developing agent-driven deal workflows for coordination and negotiation support, with human review and approval retained for important decisions.",
      ],
    },
    {
      role: "AI Intern",
      company: "Shri Raja Ramtek FPO Ltd.",
      period: "Jun 2026 – Jul 2026",
      points: [
        "Contributed to AI/ML-related tasks and data processing, exploring how data-driven methods could support agricultural and business operations.",
        "Helped translate practical business needs into technical tasks and workflow-automation opportunities.",
      ],
    },
  ],
  projects: [
    {
      name: "Volo",
      tagline: "AI voice-interview platform",
      points: [
        "Built role-specific interview generation, adaptive voice interviews, transcripts, and candidate evaluation reports using Next.js, Claude, Drizzle ORM, and PostgreSQL; validated with unit, integration, and browser E2E tests.",
      ],
    },
    {
      name: "HemoLink",
      tagline: "AI-powered blood donor platform",
      points: [
        "Built donor discovery with location matching, ML eligibility scoring, and NLP analysis using FastAPI, Node.js, MongoDB, React, and Gemini.",
      ],
    },
    {
      name: "Nebula",
      tagline: "Verifiable Compute Layer for Stellar",
      points: [
        "Developed a Rust/Axum compute pipeline with PostgreSQL, RISC Zero proofs, and Soroban verification; winner of the Stellar BuildStation hackathon.",
      ],
    },
    {
      name: "Dabba",
      tagline: "Stock-basket trading protocol on Uniswap v4",
      note: "ETHGlobal Showcase",
      points: [
        "Built a tokenized NVDA/AAPL/MSFT/USDC basket using Uniswap v4 hook pools and Chainlink CRE oracle workflows; received a Special Mention from ARC at ETHGlobal Mumbai.",
      ],
    },
    {
      name: "OpenBucket",
      tagline: "DeFi loan exit automation on Monad",
      points: [
        "Designed a user-owned Aave/vault exit system with health-factor and deadline rules, plus an automated keeper; submitted to the Monad Foundation’s Monad Blitz hackathon.",
      ],
    },
  ] as { name: string; tagline: string; note?: string; points: string[] }[],
  achievements: [
    {
      title: "Ambassador — Stellar Blockchain",
      detail:
        "Selected to represent and promote the Stellar ecosystem, sharing developer opportunities, ecosystem updates, and community initiatives with students and builders.",
    },
    {
      title: "Stellar Ecosystem Engagement",
      detail:
        "Supporting developer awareness and encouraging participation in the Stellar community through conversations, outreach, and event promotion.",
    },
    {
      title: "Stellar BuildStation Hackathon Winner",
      detail:
        "Won with Nebula, a zero-knowledge verifiable compute layer for Stellar.",
    },
    {
      title: "ETHGlobal Mumbai — ARC Special Mention",
      detail: "Dabba received a Special Mention from ARC at ETHGlobal Mumbai.",
    },
    {
      title: "Devcon 8",
      detail:
        "Networked with Web3 founders, developers, ecosystem teams, and sponsors; explored emerging protocols, developer tools, and blockchain products.",
    },
    {
      title: "India Blockchain Week (IBW)",
      detail:
        "Connected with builders and industry participants, exchanged ideas, and learned about products and developments across the Web3 ecosystem.",
    },
    {
      title: "Web3 Community Networking",
      detail:
        "Built connections across the ecosystem by engaging with project teams and exploring potential collaborations and technical opportunities.",
    },
  ],
  certifications: [
    "AWS Academy Cloud Foundations",
    "Deep Learning with TensorFlow — IBM Etrain Education (Apr 2026)",
    "Watson Services – Rapid Development for AI — IBM Career Education Program (Oct 2025)",
    "IBM Watson Studio — IBM Career Education Program (Apr 2026)",
    "RDBMS — IBM Career Education Program (Feb 2024)",
  ],
  education: {
    institution: education.institution,
    degree: "B.Tech., Artificial Intelligence & Machine Learning (Final Year)",
  },
};

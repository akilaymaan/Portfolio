import { site } from "./site";

export const resume = {
  pdf: "/akil-ayman-resume.pdf",
  name: site.name,
  role: "AI Engineer & Builder",
  summary:
    "AI Engineer and builder focused on LLM applications, automation, full-stack systems, and zero-knowledge Web3 infrastructure.",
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
      label: "AI & Machine Learning",
      items:
        "LLM application development, RAG pipeline design, FAISS vector stores, autonomous AI agents, MCP integrations, fine-tuning (QLoRA, Unsloth), scoring/ranking algorithms, prompt engineering",
    },
    {
      label: "Cloud & Infrastructure",
      items:
        "GCP (Cloud Run, Vertex AI, Cloud Storage), Docker, microservice architecture, CI/CD pipelines, REST API design, API gateway patterns, Linux/bash scripting",
    },
    {
      label: "Full-Stack Development",
      items:
        "Python (FastAPI, Flask), JavaScript/TypeScript, Next.js, React, PostgreSQL, Firebase, n8n & Zapier automation",
    },
  ],
  experience: [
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
        "Applied AI and machine learning techniques to practical agricultural and business use cases.",
        "Worked with data processing and AI-based workflows to support operational decision-making.",
      ],
    },
  ],
  projects: [
    {
      name: "Nebula",
      tagline: "Verifiable Compute Layer for Stellar",
      points: [
        "Built a zero-knowledge verifiable compute layer for Stellar that executes computational workloads off-chain and verifies results on-chain.",
        "Developed Rust/Axum backend services, PostgreSQL persistence, job orchestration, RISC Zero proof generation, and Soroban verification infrastructure.",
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
      name: "DarkTalent",
      tagline: "Privacy-Preserving Talent Protocol",
      points: [
        "Built a zero-knowledge talent credential protocol using Midnight Network to prove credential ownership and eligibility without exposing sensitive employment information.",
        "Implemented privacy-preserving credential commitments, ZK ownership proofs, and automated protocol testing.",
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
      title: "Web3 Hackathon Winner — Stellar BuildStation, Kozhikode",
      detail:
        "Won with Nebula, a zero-knowledge verifiable compute layer for Stellar that enables computationally intensive workloads to execute off-chain while producing cryptographic proofs for on-chain verification through Soroban.",
    },
    {
      title: "Stellar / Web3 Development",
      detail:
        "Built and deployed multiple applications and smart contracts using Stellar, Soroban, Rust, and zero-knowledge technologies.",
    },
  ],
  certifications: [
    { name: "AWS Academy Cloud Foundations", issuer: "AWS Academy" },
    { name: "Deep Learning with TensorFlow", issuer: "IBM" },
    { name: "Watson Services — Rapid Development for AI", issuer: "IBM" },
    { name: "IBM Watson Studio", issuer: "IBM" },
  ],
  education: {
    institution: "Srinivas University",
    degree: "B.Tech. in Artificial Intelligence & Machine Learning",
  },
};

export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  index: string;
  description: string;
  responsibilities: string[];
  stack?: string[];
  /** a role that is still ongoing */
  highlight?: boolean;
  logo?: string;
  /** shown in place of a logo when there is none */
  monogram?: string;
  url?: string;
}

export const experiences: Experience[] = [
  {
    id: "stellar-ambassador",
    role: "Ambassador",
    company: "Stellar Blockchain",
    period: "Nov 2026 — Present",
    index: "01",
    description:
      "Selected as an Ambassador to represent and promote the Stellar ecosystem — a developer-ecosystem and community engagement role.",
    responsibilities: [
      "Promoting the Stellar ecosystem and its developer opportunities",
      "Sharing ecosystem initiatives, learning resources, and updates",
      "Engaging students, developers, builders, and Web3 communities",
      "Encouraging developer participation and awareness of Stellar tools",
      "Promoting relevant ecosystem events and initiatives",
    ],
    stack: ["Stellar", "Soroban", "Developer Ecosystem", "Community"],
    highlight: true,
    // official mark from stellar.org/brand-resources (Logo Press Kit 2026)
    logo: "/stellar-logo.png",
  },
  {
    id: "evra",
    role: "Co-Founder & AI Engineer",
    company: "EVRA",
    period: "2026 — Present",
    index: "02",
    url: "https://evra.world",
    description:
      "EVRA is an AI-native creator–brand partnership platform. I'm co-building the product and shaping its technical direction — AI agents do the legwork of discovery, matching, and coordination, and people approve what matters.",
    responsibilities: [
      "Co-building the product and contributing to technical direction",
      "AI-agent-driven workflows for creator discovery",
      "Brand matching and partner evaluation workflows",
      "Deal coordination and partnership automation",
      "Human-approved AI negotiation workflows",
    ],
    stack: [
      "AI Agents",
      "Agentic Workflows",
      "Human-in-the-Loop",
      "Product Engineering",
    ],
    highlight: true,
    logo: "/evra-logo.png",
  },
  {
    id: "obsiloom",
    role: "Founder & AI Automation Engineer",
    company: "ObsiLoom",
    period: "2026 — Present",
    index: "03",
    description:
      "Building an AI automation agency focused on custom AI agents, intelligent workflows, and business process automation.",
    responsibilities: [
      "Custom AI agents",
      "Intelligent workflow automation",
      "AI-powered business processes",
      "Sales automation",
      "Operations automation",
      "Customer support automation",
    ],
    stack: ["LLM Agents", "MCP", "RAG", "n8n", "FastAPI", "GCP"],
    highlight: true,
    logo: "/obsiloom-logo.png",
  },
  {
    id: "shri-raja",
    role: "AI Intern",
    company: "Shri Raja Ramtek FPO Ltd.",
    period: "June 2026 — July 2026",
    index: "04",
    description:
      "Contributed to AI/ML work and data processing, exploring where practical AI and automation could support agricultural and business operations.",
    responsibilities: [
      "Contributed to AI/ML-related tasks and data processing",
      "Explored practical AI and automation opportunities in agricultural and business operations",
      "Translated business requirements into technical tasks and data-driven workflows",
    ],
    stack: ["Python", "Machine Learning", "Data Processing"],
  },
];

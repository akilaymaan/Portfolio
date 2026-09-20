export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  index: string;
  description: string;
  responsibilities: string[];
  stack?: string[];
  highlight?: boolean;
}

export const experiences: Experience[] = [
  {
    id: "obsiloom",
    role: "Founder & AI Automation Engineer",
    company: "ObsiLoom",
    period: "2026 — Present",
    index: "01",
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
  },
  {
    id: "shri-raja",
    role: "AI Intern",
    company: "Shri Raja Ramtek FPO Ltd.",
    period: "June 2026 — July 2026",
    index: "02",
    description:
      "Worked on practical AI and machine learning use cases involving agricultural and business operations.",
    responsibilities: [
      "Practical AI and machine learning use cases",
      "Data processing and AI-based workflows",
      "Operational decision-making support",
    ],
    stack: ["Python", "Machine Learning", "Data Processing"],
  },
];

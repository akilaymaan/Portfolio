export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  description: string;
  responsibilities: string[];
  highlight?: boolean;
}

export const experiences: Experience[] = [
  {
    id: "obsiloom",
    role: "Founder & AI Automation Engineer",
    company: "ObsiLoom",
    period: "2026 — Present",
    description:
      "Building an AI automation agency focused on custom AI agents, intelligent workflows, and business process automation.",
    responsibilities: [
      "Building custom AI agents for sales, operations, and customer support",
      "Intelligent workflow automation and AI-powered business process solutions",
      "Designing end-to-end automation systems for repetitive business processes",
    ],
    highlight: true,
  },
  {
    id: "hastus",
    role: "AI Engineer",
    company: "Hastus Energy",
    period: "June 2026 — July 2026",
    description:
      "Developed AI-driven automation workflows and intelligent systems for business and operational use cases.",
    responsibilities: [
      "Integrated AI services and APIs into existing business infrastructure",
      "Streamlined business workflows through intelligent automation",
      "Built automated processes for operational efficiency",
    ],
  },
  {
    id: "shri-raja",
    role: "AI Intern",
    company: "Shri Raja Ramtek FPO Ltd.",
    period: "June 2026 — July 2026",
    description:
      "Worked on practical AI and machine learning use cases involving agricultural and business operations.",
    responsibilities: [
      "Data processing and analysis for agricultural operations",
      "AI-based workflow development for operational decision support",
    ],
  },
];

export interface TechCategory {
  id: string;
  n: string;
  name: string;
  items: string[];
}

export const techStack: TechCategory[] = [
  {
    id: "ai",
    n: "01",
    name: "AI & Machine Learning",
    items: [
      "LLM Application Development",
      "RAG Pipeline Design",
      "FAISS Vector Stores",
      "Autonomous AI Agents",
      "MCP Integrations",
      "Fine-Tuning",
      "QLoRA",
      "Unsloth",
      "Scoring & Ranking Algorithms",
      "Prompt Engineering",
    ],
  },
  {
    id: "cloud",
    n: "02",
    name: "Cloud & Infrastructure",
    items: [
      "GCP",
      "Cloud Run",
      "Vertex AI",
      "Cloud Storage",
      "Docker",
      "Microservice Architecture",
      "CI/CD",
      "REST APIs",
      "API Gateway Patterns",
      "Linux / Bash",
    ],
  },
  {
    id: "fullstack",
    n: "03",
    name: "Full-Stack Development",
    items: [
      "Python",
      "FastAPI",
      "Flask",
      "JavaScript",
      "TypeScript",
      "Next.js",
      "React",
      "PostgreSQL",
      "Firebase",
      "n8n",
      "Zapier",
    ],
  },
  {
    id: "web3",
    n: "04",
    name: "Web3",
    items: [
      "Stellar",
      "Soroban",
      "Rust",
      "Zero-Knowledge Proofs",
      "RISC Zero",
      "Midnight Network",
    ],
  },
];

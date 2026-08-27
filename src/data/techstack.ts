export interface TechCategory {
  name: string;
  items: string[];
}

export const techStack: TechCategory[] = [
  {
    name: "AI & Machine Learning",
    items: [
      "LLM Applications",
      "RAG Pipelines",
      "FAISS Vector Stores",
      "Autonomous AI Agents",
      "MCP Integrations",
      "Fine-Tuning",
      "QLoRA",
      "Unsloth",
      "Scoring & Ranking",
      "Prompt Engineering",
    ],
  },
  {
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
      "Linux & Bash",
    ],
  },
  {
    name: "Full-Stack",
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

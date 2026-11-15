export interface TechCategory {
  id: "ai" | "backend" | "frontend" | "automation" | "web3";
  n: string;
  name: string;
  items: string[];
}

export const techStack: TechCategory[] = [
  {
    id: "ai",
    n: "01",
    name: "AI / Machine Learning",
    items: [
      "LLM Applications",
      "AI Agents",
      "RAG",
      "Embeddings",
      "FAISS",
      "Prompt Engineering",
      "MCP",
      "NLP",
      "QLoRA / Unsloth",
      "Ranking & Scoring Algorithms",
    ],
  },
  {
    id: "backend",
    n: "02",
    name: "Backend / Cloud",
    items: [
      "Python",
      "FastAPI",
      "Flask",
      "REST APIs",
      "PostgreSQL",
      "MongoDB",
      "Docker",
      "GCP",
      "Cloud Run",
      "Vertex AI",
      "Microservices",
      "CI/CD",
    ],
  },
  {
    id: "frontend",
    n: "03",
    name: "Frontend",
    items: ["TypeScript", "JavaScript", "React", "Next.js"],
  },
  {
    id: "automation",
    n: "04",
    name: "Automation",
    items: ["n8n", "Zapier"],
  },
  {
    id: "web3",
    n: "05",
    name: "Web3 / Blockchain",
    items: [
      "Rust",
      "Solidity",
      "Soroban",
      "Uniswap v4",
      "Zero-Knowledge Proofs",
      "Smart Contracts",
      "DeFi",
    ],
  },
];

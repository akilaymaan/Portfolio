export const site = {
  name: "Akil Ayman",
  role: "AI Engineer · Web3 Developer · Stellar Ambassador",
  roles: ["AI Engineer", "Web3 Developer", "Stellar Ambassador"],
  eyebrow: "AI Engineer / Web3 Developer / Stellar Ambassador",
  location: "Kerala, India",
  availability: "Open to interesting builds",
  email: "akilaymaan@gmail.com",
  phone: "+91 8592039202",
  github: "https://github.com/akilaymaan",
  linkedin: "https://linkedin.com/in/akilayman",
  x: "https://x.com/akilaymaan",
  website: "https://akilaymaan.me",
  headline: ["Intelligent systems.", "Real-world impact."],
  intro:
    "I build intelligent AI systems, autonomous agents, and verifiable Web3 infrastructure. From AI-native products to zero-knowledge applications, I turn ideas into working software.",
  sub: "AI systems, autonomous agents, and verifiable Web3 infrastructure.",
  bio: "AI engineer, Web3 developer, and Stellar Ambassador building AI agents, AI-native products, and zero-knowledge Web3 infrastructure.",
} as const;

/**
 * Primary navigation. `match` lists other section ids that should light up
 * the same nav item while they are on screen.
 */
export const navSections: { id: string; label: string; match?: string[] }[] = [
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects", match: ["featured", "obsiloom"] },
  { id: "achievements", label: "Recognition" },
  { id: "contact", label: "Contact" },
];

export const education = {
  institution: "Srinivas University",
  degree: "Bachelor of Technology — Artificial Intelligence & Machine Learning",
  status: "Final year",
} as const;

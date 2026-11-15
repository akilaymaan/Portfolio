import { ARC_ANNOUNCEMENT, DABBA_SHOWCASE } from "./projects";

export interface RecognitionEntry {
  id: string;
  /** what kind of recognition this is, kept distinct on purpose */
  kind: "Hackathon win" | "Special mention" | "Selection";
  badge: string;
  title: string;
  context: string;
  detail: string;
  links: { label: string; href: string }[];
}

export const recognitions: RecognitionEntry[] = [
  {
    id: "stellar-buildstation",
    kind: "Hackathon win",
    badge: "Winner",
    title: "Stellar BuildStation Hackathon",
    context: "Kozhikode · with Nebula",
    detail:
      "Won with Nebula — a zero-knowledge verifiable compute layer for Stellar that proves off-chain execution and verifies the result on-chain through Soroban.",
    links: [{ label: "See the case study", href: "#nebula" }],
  },
  {
    id: "ethglobal-mumbai",
    kind: "Special mention",
    badge: "Arc Special Mention",
    title: "ETHGlobal Mumbai",
    context: "Arc · with Dabba",
    detail:
      "Dabba was one of five special mentions Arc named among the 89 teams that built on Arc at ETHGlobal Mumbai — a stock basket on Uniswap v4 whose trading fees flow back to its holders.",
    links: [
      { label: "Arc's announcement", href: ARC_ANNOUNCEMENT },
      { label: "ETHGlobal showcase", href: DABBA_SHOWCASE },
    ],
  },
  {
    id: "stellar-ambassador",
    kind: "Selection",
    badge: "Ambassador",
    title: "Stellar Ambassador",
    context: "Stellar Blockchain · since Nov 2026",
    detail:
      "Selected as an Ambassador associated with the Stellar ecosystem, focused on developer awareness, ecosystem promotion, and community engagement.",
    links: [{ label: "See the role", href: "#experience" }],
  },
];

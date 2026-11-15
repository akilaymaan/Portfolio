export interface EcosystemEvent {
  id: string;
  name: string;
  /** short form shown in the mono kicker */
  short: string;
  kind: string;
  place?: string;
  /** square logo tile in public/ */
  logo: string;
  summary: string;
  activities: string[];
}

export const ecosystemEvents: EcosystemEvent[] = [
  {
    id: "devcon-8",
    name: "Devcon 8",
    short: "Devcon",
    kind: "Ethereum's global developer conference",
    place: "Mumbai",
    // official Devcon mark from the devcon.org header logo
    logo: "/devcon-logo.png",
    summary:
      "Spent Devcon 8 engaging with the global Web3 ecosystem — founders, developers, sponsors, and the teams behind the protocols and tools I build with.",
    activities: [
      "Networked with Web3 founders and developers",
      "Connected with sponsors and ecosystem teams",
      "Explored blockchain products, protocols, and developer tools",
      "Met people building across the Web3 ecosystem",
      "Built professional connections and explored emerging technologies",
    ],
  },
  {
    id: "india-blockchain-week",
    name: "India Blockchain Week",
    short: "IBW",
    kind: "India's blockchain ecosystem week",
    // official IBW lotus mark from the indiablockchainweek.com header logo
    logo: "/ibw-logo.png",
    summary:
      "Engaged with the wider blockchain community at IBW — trading ideas with founders, builders, and industry participants, and seeing where real-world blockchain applications are heading.",
    activities: [
      "Networked with founders, developers, builders, and industry participants",
      "Connected with sponsors and blockchain product teams",
      "Explored new products, protocols, and real-world blockchain applications",
      "Exchanged ideas and learned about developments across the ecosystem",
      "Built connections within the Web3 community",
    ],
  },
];

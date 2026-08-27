export interface Achievement {
  id: string;
  title: string;
  event: string;
  description: string;
  project?: string;
}

export const achievements: Achievement[] = [
  {
    id: "stellar-buildstation",
    title: "Web3 Hackathon Winner",
    event: "Stellar BuildStation, Kozhikode",
    description:
      "Won the Stellar BuildStation hackathon with Nebula — a zero-knowledge verifiable compute layer for the Stellar network.",
    project: "nebula",
  },
];

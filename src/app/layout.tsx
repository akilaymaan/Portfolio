import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Akil Ayman — AI Engineer, AI Automation Builder & Web3 Developer",
  description:
    "Akil Ayman is an AI engineer and builder working on AI agents, automation systems, full-stack applications, and verifiable Web3 infrastructure.",
  keywords: [
    "AI Engineer",
    "Web3 Developer",
    "AI Automation",
    "Stellar",
    "Soroban",
    "Zero-Knowledge Proofs",
    "RAG",
    "AI Agents",
    "Full-Stack Developer",
  ],
  authors: [{ name: "Akil Ayman" }],
  openGraph: {
    title: "Akil Ayman — AI Engineer, AI Automation Builder & Web3 Developer",
    description:
      "Building intelligent systems at the intersection of AI, automation & Web3.",
    url: "https://akilaymaan.me",
    siteName: "Akil Ayman",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Akil Ayman — AI Engineer, AI Automation Builder & Web3 Developer",
    description:
      "Building intelligent systems at the intersection of AI, automation & Web3.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${inter.variable} antialiased bg-[#0a0a14] text-white`}
      >
        {children}
      </body>
    </html>
  );
}

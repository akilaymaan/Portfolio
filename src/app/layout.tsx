import type { Metadata, Viewport } from "next";
import { Geist, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  variable: "--font-mono-jb",
  subsets: ["latin"],
  display: "swap",
});

const SITE = "https://akilaymaan.me";
const TITLE =
  "Akil Ayman — AI Engineer, AI Automation Builder & Web3 Developer";
const DESCRIPTION =
  "Akil Ayman is an AI engineer and builder working across AI agents, automation systems, full-stack applications, Stellar, zero-knowledge systems, and verifiable Web3 infrastructure.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: {
    default: TITLE,
    template: "%s — Akil Ayman",
  },
  description: DESCRIPTION,
  applicationName: "Akil Ayman",
  keywords: [
    "Akil Ayman",
    "AI Engineer",
    "AI Agents",
    "AI Automation",
    "LLM Applications",
    "RAG",
    "Web3 Developer",
    "Stellar",
    "Soroban",
    "Zero-Knowledge Proofs",
    "RISC Zero",
    "Verifiable Computation",
    "Full-Stack Engineer",
    "Kerala India",
  ],
  authors: [{ name: "Akil Ayman", url: SITE }],
  creator: "Akil Ayman",
  alternates: { canonical: SITE },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE,
    siteName: "Akil Ayman",
    title: TITLE,
    description: DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    creator: "@akilaymaan",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  category: "technology",
};

export const viewport: Viewport = {
  themeColor: "#050505",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Akil Ayman",
  url: SITE,
  email: "mailto:akilaymaan@gmail.com",
  jobTitle: "AI Engineer · AI Automation Builder · Web3 Developer",
  address: {
    "@type": "PostalAddress",
    addressRegion: "Kerala",
    addressCountry: "IN",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Srinivas University",
  },
  knowsAbout: [
    "Artificial Intelligence",
    "AI Agents",
    "LLM Applications",
    "Retrieval Augmented Generation",
    "AI Automation",
    "Full-Stack Engineering",
    "Stellar",
    "Soroban",
    "Zero-Knowledge Proofs",
    "Verifiable Computation",
  ],
  sameAs: [
    "https://github.com/akilaymaan",
    "https://linkedin.com/in/akilayman",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${geist.variable} ${jetbrains.variable}`}>
      <body className="antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        {children}
      </body>
    </html>
  );
}

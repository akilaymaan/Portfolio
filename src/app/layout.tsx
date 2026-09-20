import type { Metadata, Viewport } from "next";
import { DM_Sans, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import ThemeProvider from "@/components/ThemeProvider";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-mono-plex",
  subsets: ["latin"],
  weight: ["400", "500"],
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
  themeColor: "#f7f8f4",
  colorScheme: "light dark",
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
    <html
      lang="en"
      className={`${dmSans.variable} ${plexMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){var t;try{t=localStorage.getItem('portfolio-theme')}catch(e){}if(t!=='light'&&t!=='dark')t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';document.documentElement.dataset.theme=t;document.documentElement.style.colorScheme=t;var m=document.querySelector('meta[name="theme-color"]');if(m)m.content=t==='dark'?'#101413':'#f7f8f4'})()`,
          }}
        />
      </head>
      <body className="antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}

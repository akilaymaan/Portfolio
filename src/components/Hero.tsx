"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { usePrefersReducedMotion } from "./ThemeProvider";
import { ArrowDown, ArrowUpRight, MapPin } from "lucide-react";
import { Github } from "./ui/BrandIcons";
import { site } from "@/data/site";
import { projects } from "@/data/projects";
import { certificates } from "@/data/certificates";
import { EASE } from "@/lib/anim";

const glance = [
  {
    n: String(projects.length + 1).padStart(2, "0"),
    label: "Open-source projects",
    meta: "AI, Web3 & full-stack",
  },
  {
    n: "Founder",
    label: "Building ObsiLoom",
    meta: "AI automation for businesses",
  },
  {
    n: "Winner",
    label: "Stellar BuildStation",
    meta: "Web3 hackathon · Kozhikode",
  },
  {
    n: String(certificates.length).padStart(2, "0"),
    label: "IBM credentials",
    meta: "Learning, applied",
  },
];

export default function Hero() {
  const reduce = usePrefersReducedMotion();
  const rise = (delay: number) => ({
    initial: reduce ? (false as const) : { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: {
      duration: reduce ? 0 : 0.75,
      ease: EASE,
      delay: reduce ? 0 : delay,
    },
  });

  return (
    <section id="top" className="hero-section">
      <div className="shell">
        <div className="mx-auto flex max-w-[780px] flex-col items-center text-center">
          <motion.div
            className="mb-7 flex items-center gap-3 text-left"
            {...rise(0)}
          >
            <Image
              src="/profile.jpg"
              alt="Akil Ayman"
              width={44}
              height={44}
              priority
              className="h-11 w-11 rounded-full border border-line object-cover grayscale"
            />
            <div>
              <p className="text-sm font-medium">Hey, I&apos;m {site.name}.</p>
              <p className="mono mt-1 text-[10px] uppercase tracking-widest text-muted">
                Engineer. Builder. Founder.
              </p>
            </div>
          </motion.div>
          <motion.h1 className="hero-title text-ink" {...rise(0.08)}>
            {site.headline[0]}
            <br />
            <span className="text-accent">{site.headline[1]}</span>
          </motion.h1>
          <motion.p
            className="mt-7 max-w-[560px] text-[16px] leading-[1.8] text-muted"
            {...rise(0.16)}
          >
            I build AI agents, thoughtful products, and verifiable Web3
            infrastructure. From the first idea to the last API call — I like
            making things work.
          </motion.p>

          {/* meta */}
          <motion.div
            className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-3 text-[12px] text-muted"
            {...rise(0.22)}
          >
            <span className="inline-flex items-center gap-2">
              <span className="status-dot" />
              Open to interesting builds
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin size={12} />
              {site.location}
            </span>
          </motion.div>

          {/* actions */}
          <motion.div
            className="mt-8 flex flex-wrap items-center justify-center gap-3"
            {...rise(0.28)}
          >
            <a href="#projects" className="btn-primary">
              Explore my work <ArrowDown size={15} />
            </a>
            <a
              href={site.github}
              target="_blank"
              rel="noreferrer"
              className="btn-secondary"
            >
              <Github size={15} />
              GitHub <ArrowUpRight size={13} />
            </a>
          </motion.div>
        </div>

        {/* at a glance */}
        <motion.div
          className="mt-16 grid grid-cols-2 gap-y-7 border-y border-line-soft py-7 md:mt-20 md:grid-cols-4"
          {...rise(0.4)}
        >
          {glance.map((stat, index) => (
            <div
              key={stat.label}
              className={`px-3 first:pl-0 sm:px-6 ${index > 0 ? "md:border-l md:border-line-soft" : ""}`}
            >
              <p className="text-[26px] font-medium tracking-[-0.04em] text-ink sm:text-[30px]">
                {stat.n}
                <span className="text-accent">.</span>
              </p>
              <p className="mt-2 text-[12px] font-medium">{stat.label}</p>
              <p className="mt-1 text-[11px] leading-relaxed text-muted">
                {stat.meta}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

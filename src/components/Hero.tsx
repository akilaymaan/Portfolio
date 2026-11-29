"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { usePrefersReducedMotion } from "./ThemeProvider";
import {
  ArrowDown,
  ArrowUpRight,
  Award,
  BadgeCheck,
  Blocks,
  Mail,
  MapPin,
  Trophy,
} from "lucide-react";
import { Github, Linkedin, XIcon } from "./ui/BrandIcons";
import { site } from "@/data/site";
import { allProjects } from "@/data/projects";
import { EASE } from "@/lib/anim";

const highlights = [
  {
    icon: BadgeCheck,
    kicker: "Selected",
    title: "Stellar Ambassador",
    meta: "Developer ecosystem & community",
  },
  {
    icon: Trophy,
    kicker: "Hackathon winner",
    title: "Stellar BuildStation",
    meta: "With Nebula · Kozhikode",
  },
  {
    icon: Award,
    kicker: "Special mention",
    title: "Arc · ETHGlobal Mumbai",
    meta: "With Dabba",
  },
  {
    icon: Blocks,
    kicker: "Builder",
    title: "AI & Web3 products",
    meta: `${String(allProjects.length).padStart(2, "0")} projects, from agents to zero-knowledge`,
  },
];

const socials = [
  { label: "GitHub", href: site.github, icon: Github },
  { label: "LinkedIn", href: site.linkedin, icon: Linkedin },
  { label: "X", href: site.x, icon: XIcon },
  { label: "Email", href: `mailto:${site.email}`, icon: Mail },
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
              {/* the negative margin + overflow clip hides any separator
                  that wraps to the start of a line */}
              <p className="mono mt-1 overflow-hidden text-[10px] uppercase tracking-widest text-muted">
                <span className="-ml-4 flex flex-wrap gap-y-0.5">
                  {site.roles.map((role) => (
                    <span
                      key={role}
                      className="before:inline-block before:w-4 before:text-center before:text-accent before:content-['·']"
                    >
                      {role}
                    </span>
                  ))}
                </span>
              </p>
            </div>
          </motion.div>
          <motion.h1 className="hero-title text-ink" {...rise(0.08)}>
            {site.headline[0]}
            <br />
            <span className="text-accent">{site.headline[1]}</span>
          </motion.h1>
          <motion.p
            className="mt-7 max-w-[600px] text-[16px] leading-[1.8] text-muted"
            {...rise(0.16)}
          >
            {site.intro}
          </motion.p>

          {/* meta */}
          <motion.div
            className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-3 text-[12px] text-muted"
            {...rise(0.22)}
          >
            <span className="inline-flex items-center gap-2">
              <span className="status-dot" />
              {site.availability}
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
            <a href="#featured" className="btn-primary">
              Explore my work <ArrowDown size={15} />
            </a>
            <a href="#contact" className="btn-secondary">
              Get in touch <ArrowUpRight size={13} />
            </a>
          </motion.div>
          <motion.ul
            aria-label="Profiles and email"
            className="mt-4 flex flex-wrap items-center justify-center gap-x-2"
            {...rise(0.32)}
          >
            {socials.map(({ label, href, icon: Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noreferrer" : undefined}
                  className="inline-flex min-h-11 items-center gap-2 px-3 text-[12px] text-muted transition-colors hover:text-accent"
                >
                  <Icon size={14} />
                  <span className="link-underline">{label}</span>
                </a>
              </li>
            ))}
          </motion.ul>
        </div>

        {/* quick highlights */}
        <motion.ul
          aria-label="Highlights"
          className="mt-14 grid grid-cols-1 gap-y-6 border-y border-line-soft py-7 sm:grid-cols-2 md:mt-16 lg:grid-cols-4"
          {...rise(0.4)}
        >
          {highlights.map(({ icon: Icon, kicker, title, meta }, index) => (
            <li
              key={title}
              className={`flex gap-3.5 sm:pr-4 ${index % 2 === 1 ? "sm:border-l sm:border-line-soft sm:pl-6" : ""} ${index > 0 ? "lg:border-l lg:border-line-soft lg:pl-6" : ""}`}
            >
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-line-soft bg-card text-accent">
                <Icon size={16} strokeWidth={1.6} />
              </span>
              <div className="min-w-0">
                <p className="mono text-[10px] uppercase tracking-widest text-muted">
                  {kicker}
                </p>
                <p className="mt-1.5 text-[15px] font-medium tracking-tight text-ink">
                  {title}
                </p>
                <p className="mt-1 text-[11px] leading-relaxed text-muted">
                  {meta}
                </p>
              </div>
            </li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}

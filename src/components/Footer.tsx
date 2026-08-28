"use client";

import { Mail } from "lucide-react";
import { Github, Linkedin } from "./ui/BrandIcons";
import { site } from "@/data/site";
import { DrawLine } from "./ui/Reveal";

const links = [
  { label: "GitHub", href: site.github, Icon: Github, cursor: "GITHUB" },
  { label: "LinkedIn", href: site.linkedin, Icon: Linkedin, cursor: "LINKEDIN" },
  { label: "Email", href: `mailto:${site.email}`, Icon: Mail, cursor: "EMAIL" },
];

export default function Footer() {
  return (
    <footer className="relative z-10">
      <div className="shell pb-12 pt-4">
        <DrawLine />
        <div className="flex flex-col gap-10 pt-10 md:flex-row md:items-start md:justify-between">
          <div>
            <p className="mono text-[12px] tracking-[0.2em] text-white/80">
              AKIL AYMAN
            </p>
            <p className="mt-3 max-w-xs text-[13px] leading-relaxed text-white/35">
              AI Engineer · AI Automation Builder · Web3 Developer
            </p>
            <p className="mono mt-2 text-[11px] tracking-[0.14em] text-white/25">
              {site.location.toUpperCase()}
            </p>
          </div>

          <nav aria-label="Footer" className="flex flex-col gap-3">
            {links.map(({ label, href, Icon, cursor }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("mailto") ? undefined : "_blank"}
                rel="noreferrer"
                data-cursor-label={cursor}
                className="group flex items-center gap-2.5 text-[13px] text-white/45 transition-colors hover:text-white"
              >
                <Icon
                  size={14}
                  className="text-white/25 transition-colors group-hover:text-[#8f8dff]"
                />
                <span className="link-underline">{label}</span>
              </a>
            ))}
          </nav>
        </div>

        <p className="mono mt-14 text-[10px] tracking-[0.18em] text-white/20">
          © 2026 AKIL AYMAN
        </p>
      </div>
    </footer>
  );
}

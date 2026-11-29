"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { Github, Linkedin, XIcon } from "./ui/BrandIcons";
import { site } from "@/data/site";
import { Reveal } from "./ui/Reveal";

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "copying" | "copied" | "error">(
    "idle",
  );
  const timeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(
    () => () => {
      if (timeout.current) clearTimeout(timeout.current);
    },
    [],
  );
  const copyEmail = async () => {
    if (timeout.current) clearTimeout(timeout.current);
    setStatus("copying");
    try {
      await navigator.clipboard.writeText(site.email);
      setStatus("copied");
    } catch {
      setStatus("error");
    }
    timeout.current = setTimeout(() => setStatus("idle"), 4000);
  };

  return (
    <section id="contact">
      <div className="shell">
        <Reveal>
          <div className="contact-panel">
            <div className="relative grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr]">
              <div>
                <p className="label flex items-center gap-3">
                  <span className="status-dot" />
                  Open to interesting builds
                </p>
                <h2 className="mt-6 text-[clamp(34px,4.8vw,60px)] font-medium leading-[1.07] tracking-[-0.055em]">
                  Good things start
                  <br />
                  with <span className="text-accent">a conversation.</span>
                </h2>
                <p className="mt-5 max-w-md text-[14px] leading-[1.8] text-muted">
                  Have an idea, a tricky problem, or a project that could use a
                  builder? I&apos;d love to hear about it.
                </p>
                <a href={`mailto:${site.email}`} className="btn-primary mt-7">
                  <Mail size={15} />
                  Let&apos;s build something
                  <ArrowUpRight size={15} />
                </a>
              </div>
              <div className="min-w-0 rounded-2xl border border-line-soft bg-paper p-5 sm:p-7">
                <span className="label">Drop a line</span>
                <div className="mt-4 flex items-center gap-2">
                  <a
                    href={`mailto:${site.email}`}
                    className="min-w-0 flex-1 break-all text-[15px] font-medium text-ink hover:text-accent"
                  >
                    {site.email}
                  </a>
                  <button
                    type="button"
                    onClick={copyEmail}
                    disabled={status === "copying"}
                    aria-label="Copy email address"
                    className="icon-button shrink-0"
                  >
                    {status === "copied" ? (
                      <Check size={15} />
                    ) : (
                      <Copy size={15} />
                    )}
                  </button>
                </div>
                <p
                  role="status"
                  className="mt-2 min-h-8 text-[11px] leading-relaxed text-muted"
                >
                  {status === "copied"
                    ? "Email copied to clipboard."
                    : status === "error"
                      ? "Couldn't copy. Use the email link or select the address above."
                      : status === "copying"
                        ? "Copying…"
                        : "For collaborations, opportunities, or a quick hello."}
                </p>
                <div className="mt-5 flex flex-wrap gap-5 border-t border-line-soft pt-5">
                  <a
                    href={site.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-10 items-center gap-2 text-xs text-muted hover:text-accent"
                  >
                    <Github size={15} />
                    GitHub
                    <ArrowUpRight size={12} />
                  </a>
                  <a
                    href={site.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-10 items-center gap-2 text-xs text-muted hover:text-accent"
                  >
                    <Linkedin size={15} />
                    LinkedIn
                    <ArrowUpRight size={12} />
                  </a>
                  <a
                    href={site.x}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-10 items-center gap-2 text-xs text-muted hover:text-accent"
                  >
                    <XIcon size={14} />
                    X
                    <ArrowUpRight size={12} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

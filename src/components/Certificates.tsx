"use client";

import React from "react";
import SectionReveal from "./SectionReveal";
import { certificates } from "@/data/certificates";

export default function Certificates() {
  return (
    <section id="certificates" className="py-24 sm:py-32 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <SectionReveal>
          <div className="mb-12">
            <span className="text-[0.65rem] uppercase tracking-[0.25em] text-[#00f5ff]/70 font-medium">
              Certifications
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mt-3">
              Certificates
            </h2>
          </div>
        </SectionReveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {certificates.map((cert, idx) => (
            <SectionReveal key={cert.id} delay={idx * 80}>
              <div className="group p-5 rounded-2xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.04] hover:border-white/10 transition-all duration-300 flex flex-col h-full">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-[#4361ee]/10 border border-[#4361ee]/20 flex items-center justify-center flex-shrink-0">
                    <span className="text-sm font-bold text-[#4361ee]">
                      IBM
                    </span>
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-white/80 leading-tight truncate">
                      {cert.name}
                    </p>
                    <p className="text-[0.65rem] text-white/35 mt-0.5">
                      {cert.issuer} {cert.date ? `• ${cert.date}` : ""}
                    </p>
                  </div>
                </div>

                <div className="mt-auto">
                  <a
                    href={cert.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#00f5ff]/60 hover:text-[#00f5ff] transition-colors"
                  >
                    View Certificate
                    <svg
                      className="w-3 h-3"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25"
                      />
                    </svg>
                  </a>
                </div>
              </div>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import { ArrowUpRight, GraduationCap } from "lucide-react";
import { certificates, type Certificate } from "@/data/certificates";
import { education } from "@/data/site";
import { Reveal } from "./ui/Reveal";
import { SectionHeader } from "./ui/SectionHeader";

function CertificateBody({
  certificate,
  index,
}: {
  certificate: Certificate;
  index: number;
}) {
  return (
    <>
      <span className="mono shrink-0 text-[10px] text-accent">
        0{index + 1}
      </span>
      <div className="min-w-0 flex-1">
        <h3
          className={`text-[14px] font-medium ${certificate.url ? "transition-colors group-hover:text-accent" : ""}`}
        >
          {certificate.name}
        </h3>
        <p className="mt-1.5 text-[11px] leading-relaxed text-muted">
          {certificate.issuer}
        </p>
        {(certificate.date || certificate.code) && (
          <p className="mono mt-2 text-[9px] text-muted">
            {[certificate.date, certificate.code].filter(Boolean).join(" / ")}
          </p>
        )}
      </div>
    </>
  );
}

export default function Certificates() {
  return (
    <section id="certificates">
      <div className="shell">
        <SectionHeader
          label="08 / Education & certifications"
          title="Curiosity, with credentials."
          lede="A final-year B.Tech. in Artificial Intelligence & Machine Learning, alongside cloud and AI credentials from AWS Academy and IBM. Learning is part of the work."
        />
        <div className="grid items-start gap-8 lg:grid-cols-[1fr_320px]">
          {/* education first on small screens, beside the list on large ones */}
          <Reveal delay={0.1} className="lg:order-2">
            <div className="card p-7">
              <GraduationCap
                size={27}
                className="mb-7 text-accent"
                strokeWidth={1.5}
              />
              <span className="label">Education</span>
              <h3 className="mt-3 text-[20px] font-medium tracking-tight">
                {education.institution}
              </h3>
              <p className="mt-3 text-[13px] leading-relaxed text-muted">
                {education.degree}
              </p>
              <span className="chip mt-5">
                <span className="status-dot" />
                {education.status}
              </span>
              <div className="mt-6 h-px bg-line-soft" />
              <p className="mono mt-4 text-[10px] text-muted">
                A foundation. Not a finish line.
              </p>
            </div>
          </Reveal>
          <ul
            aria-label="Certifications"
            className="divide-y divide-line-soft border-y border-line-soft"
          >
            {certificates.map((certificate, index) => (
              <Reveal as="li" key={certificate.id} delay={index * 0.04}>
                {certificate.url ? (
                  <a
                    href={certificate.url}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center gap-4 py-5"
                  >
                    <CertificateBody certificate={certificate} index={index} />
                    <ArrowUpRight
                      size={16}
                      className="text-muted transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
                    />
                  </a>
                ) : (
                  <div className="flex items-center gap-4 py-5">
                    <CertificateBody certificate={certificate} index={index} />
                  </div>
                )}
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

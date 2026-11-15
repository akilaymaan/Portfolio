import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowLeft, Download, Scissors } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Reveal } from "@/components/ui/Reveal";
import { resume } from "@/data/resume";

export const metadata: Metadata = {
  title: "CV",
  description: resume.summary,
  alternates: { canonical: "/cv" },
};

function CvSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-10">
      <div className="flex items-center gap-4">
        <h2 className="label shrink-0">{title}</h2>
        <div aria-hidden className="h-px flex-1 bg-line-soft" />
      </div>
      <div className="mt-5">{children}</div>
    </section>
  );
}

function BulletList({ points }: { points: readonly string[] }) {
  return (
    <ul className="mt-2.5 list-disc space-y-1.5 pl-5 text-[14px] leading-relaxed marker:text-muted">
      {points.map((point) => (
        <li key={point.slice(0, 40)}>{point}</li>
      ))}
    </ul>
  );
}

export default function CvPage() {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Navbar />

      <main id="main" tabIndex={-1} className="cv-main">
        <div className="shell">
          <div className="cv-toolbar no-print">
            <Link
              href="/"
              className="link-underline inline-flex min-h-11 items-center gap-2 text-[13px] font-medium text-muted hover:text-ink"
            >
              <ArrowLeft size={14} /> Back to portfolio
            </Link>
            <a href={resume.pdf} download className="btn-primary">
              <Download size={15} /> Download PDF
            </a>
          </div>

          <Reveal>
            <article className="cv-sheet" aria-label={`Résumé — ${resume.name}`}>
              <header>
                <h1 className="text-[clamp(30px,5vw,44px)] leading-[1.05] font-medium tracking-[-0.045em]">
                  {resume.name}
                </h1>
                <p className="mt-2 text-[15px] font-medium text-accent">
                  {resume.role}
                </p>
                <address className="mono mt-5 flex flex-wrap gap-x-4 gap-y-1.5 text-[11px] leading-relaxed text-muted not-italic">
                  {resume.contacts.map(({ label, href }) =>
                    href ? (
                      <a
                        key={label}
                        href={href}
                        target={href.startsWith("http") ? "_blank" : undefined}
                        rel={href.startsWith("http") ? "noreferrer" : undefined}
                        className="link-underline hover:text-ink"
                      >
                        {label}
                      </a>
                    ) : (
                      <span key={label}>{label}</span>
                    ),
                  )}
                </address>
              </header>

              <CvSection title="Summary">
                <p className="max-w-[62ch] text-[14px] leading-relaxed">
                  {resume.summary}
                </p>
              </CvSection>

              <CvSection title="Experience">
                <div className="space-y-7">
                  {resume.experience.map((job) => (
                    <div key={job.company}>
                      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                        <h3 className="text-[15px] font-semibold tracking-tight">
                          {job.role}
                          <span className="font-normal text-muted">
                            {" "}
                            — {job.company}
                          </span>
                        </h3>
                        <p className="mono text-[11px] whitespace-nowrap text-muted">
                          {job.period}
                        </p>
                      </div>
                      <BulletList points={job.points} />
                    </div>
                  ))}
                </div>
              </CvSection>

              <CvSection title="Technical Skills">
                <dl className="space-y-4">
                  {resume.skills.map((group) => (
                    <div
                      key={group.label}
                      className="grid gap-1 sm:grid-cols-[190px_1fr] sm:gap-6"
                    >
                      <dt className="mono pt-0.5 text-[10px] tracking-[0.1em] text-muted uppercase">
                        {group.label}
                      </dt>
                      <dd className="text-[14px] leading-relaxed">
                        {group.items}
                      </dd>
                    </div>
                  ))}
                </dl>
              </CvSection>

              <CvSection title="Selected Projects">
                <div className="space-y-7">
                  {resume.projects.map((project) => (
                    <div key={project.name}>
                      <h3 className="text-[15px] font-semibold tracking-tight">
                        {project.name}
                        <span className="font-normal text-muted">
                          {" "}
                          — {project.tagline}
                        </span>
                      </h3>
                      <BulletList points={project.points} />
                    </div>
                  ))}
                </div>
              </CvSection>

              <CvSection title="Achievements & Recognition">
                <ul className="list-disc space-y-2.5 pl-5 text-[14px] leading-relaxed marker:text-muted">
                  {resume.achievements.map((item) => (
                    <li key={item.title.slice(0, 40)}>
                      <strong className="font-semibold">{item.title}</strong>
                      {": "}
                      {item.detail}
                    </li>
                  ))}
                </ul>
              </CvSection>

              <CvSection title="Ecosystem & Community">
                <ul className="list-disc space-y-2.5 pl-5 text-[14px] leading-relaxed marker:text-muted">
                  {resume.community.map((item) => (
                    <li key={item.title}>
                      <strong className="font-semibold">{item.title}</strong>
                      {": "}
                      {item.detail}
                    </li>
                  ))}
                </ul>
              </CvSection>

              <CvSection title="Certifications">
                <ul className="list-disc space-y-1.5 pl-5 text-[14px] leading-relaxed marker:text-muted">
                  {resume.certifications.map((cert) => (
                    <li key={cert.name}>
                      {cert.name}
                      <span className="text-muted"> — {cert.issuer}</span>
                    </li>
                  ))}
                </ul>
              </CvSection>

              <CvSection title="Education">
                <h3 className="text-[15px] font-semibold tracking-tight">
                  {resume.education.institution}
                </h3>
                <p className="mt-1 text-[14px] text-muted">
                  {resume.education.degree}
                </p>
              </CvSection>

              <div className="cv-tear no-print">
                <Scissors
                  size={16}
                  aria-hidden
                  className="cv-tear-icon text-muted"
                />
                <p className="mono text-[10px] tracking-[0.12em] text-muted uppercase">
                  Tear along the dotted line
                </p>
                <a
                  href={resume.pdf}
                  download
                  className="btn-secondary ml-auto min-h-11 px-5 py-2.5"
                >
                  <Download size={14} /> akil-ayman-resume.pdf
                </a>
              </div>
            </article>
          </Reveal>
        </div>
      </main>

      <Footer />
    </>
  );
}

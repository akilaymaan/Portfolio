import { ArrowUp, Code2 } from "lucide-react";
import { site } from "@/data/site";

const links = [
  { label: "CV", href: "/cv" },
  { label: "GitHub", href: site.github },
  { label: "LinkedIn", href: site.linkedin },
  { label: "X", href: site.x },
  { label: "Email", href: `mailto:${site.email}` },
];

export default function Footer() {
  return (
    <footer className="border-t border-line-soft">
      <div className="shell">
        <div className="flex flex-wrap items-center justify-between gap-6 py-8">
          <div>
            <p className="flex items-center gap-2 text-sm font-medium">
              <Code2 size={17} className="text-accent" />
              {site.name}
            </p>
            <p className="mt-2 text-xs text-muted">
              Built with care, from {site.location}.
            </p>
          </div>
          <nav
            aria-label="Footer"
            className="flex flex-wrap items-center gap-5"
          >
            {links.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noreferrer" : undefined}
                className="inline-flex min-h-11 items-center text-xs text-muted hover:text-accent"
              >
                <span className="link-underline">{label}</span>
              </a>
            ))}
            <a href="#top" className="icon-button" aria-label="Back to top">
              <ArrowUp size={16} />
            </a>
          </nav>
        </div>
        <div className="mono flex flex-wrap justify-between gap-3 border-t border-line-soft py-5 text-[9px] uppercase tracking-widest text-muted">
          <p>
            © {new Date().getFullYear()} {site.name}
          </p>
          <p>Thoughtfully built with Next.js & TypeScript</p>
        </div>
      </div>
    </footer>
  );
}

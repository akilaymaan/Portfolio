# akilaymaan.me

Personal portfolio of **Akil Ayman** — AI engineer, automation builder, and Web3 developer.
Built with Next.js (App Router), TypeScript, Tailwind CSS v4, and Motion.

Live: <https://akilaymaan.me>

## Development

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
npm run lint
```

## Structure

```
src/
  app/            layout, page, metadata, sitemap/robots, OG image
  components/     sections (Hero, Builds, Experience, case studies, Projects, …)
    ui/           shared primitives (Reveal, Magnetic, SectionHeader, BrandIcons)
  data/           site.ts, experience.ts, projects.ts, recognition.ts, community.ts,
                  techstack.ts, builds.ts, certificates.ts, resume.ts
  lib/anim.ts     shared easing + motion variants
```

Content is data-driven: edit the files in `src/data` to update copy, projects, and
credentials — the components read from them. Project screenshots live in `public/`.

Every animated section honours `prefers-reduced-motion`.

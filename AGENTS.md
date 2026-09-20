# Project conventions

- Next.js App Router, Tailwind CSS v4, and Motion. Portfolio content lives in `src/data`.
- Theme colors are semantic CSS variables in `src/app/globals.css`. Use `paper`, `card`, `surface`, `ink`, `muted`, and `accent` rather than hardcoded light/dark colors.
- The root layout bootstraps `portfolio-theme` before paint. `ThemeProvider.tsx` synchronizes system preference, storage changes, and Motion's reduced-motion setting.
- Shared scroll reveals live in `src/components/ui/Reveal.tsx`. Use `usePrefersReducedMotion` from `ThemeProvider.tsx` for SSR-safe preferences; reading the browser preference directly during initial hydration causes mismatched animation styles. Reduced-motion headings render without clipping wrappers.
- Keep component CSS in `@layer components` so Tailwind responsive utilities can override it, particularly `md:hidden` on icon buttons.
- Project details use a native modal dialog for background inertness, with keyboard wrapping and focus restoration.

# Verification

- `npm run dev` starts the development site on port 3000.
- `npm run lint`, `npm run typecheck`, and `npm run build` verify source and production output.
- `npm run test:e2e` runs the Playwright suite in `portfolio.spec.ts`. Start the server first; set `PORTFOLIO_URL` to test another port or a production server.
- Install the matching test browser with `npx playwright install chromium` if needed.
- Browser coverage includes theme persistence/system changes/unavailable storage, mobile navigation, filtering, dialog keyboard and short-screen behavior, copy-email interactions, responsive overflow, reduced motion, and text-token contrast.

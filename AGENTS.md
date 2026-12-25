# Project conventions

- Local Next.js App Router portfolio. Preserve TypeScript strict mode, React, Tailwind and Vercel compatibility. Do not add a database or backend without a requirement.
- Primary design reference: `diseño_porfolio_ideal.png`. Preserve night/ivory alternation, Instrument Serif headings, Manrope body, JetBrains Mono labels and restrained pink accents.
- Public content stays in English. Personal content lives in `src/content/portfolio.ts`; missing content stays explicit and editable.
- Never invent experience, skills, projects, images of the owner, results or links. Missing URLs are `null`, never `#` or example domains.
- VisionOps supports person detection, video processing, annotated output and adjustable confidence thresholds. Tracking and event analysis are planned. Keep the warehouse illustration labelled until real evidence replaces it.
- Keep project details evidence-based. Reuse project data and sections; adapt technical content to the actual project.
- Preserve keyboard access, semantic headings, visible focus, mobile navigation, reduced motion and contrast. Decorative graphics must not become fake demos.
- Canvas must stop offscreen and in hidden tabs, respect reduced motion, cap pixel density and avoid React state updates per frame.
- Fonts are self-hosted. Prefer local optimized assets in `public/`. Videos require actual files and captions or visual descriptions.
- Run lint, typecheck, content validation, production build and relevant Playwright tests after substantive changes. Report only checks actually executed.
- Browser tests use installed Chrome. `PLAYWRIGHT_CHANNEL=chromium` selects Playwright Chromium. Do not commit generated reports, screenshots, `.next`, dependencies, secrets or `.env.local`.
- Configure a real `NEXT_PUBLIC_SITE_URL` before deployment. Never fabricate a canonical domain.
- Do not publish, push, create remote repositories or change external services without explicit authorization. This request authorizes local implementation and deployment preparation.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

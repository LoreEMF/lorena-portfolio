---
name: feature-development
description: Plan, implement and test new portfolio functionality when a request adds a user flow, route, interaction or structured content field.
---

# Feature development

## Procedure

1. Translate the request into observable acceptance criteria, including relevant missing-data or failure states. Outline affected files, implementation order and how each outcome will be tested.
2. Trace the existing feature path. For project data, follow the `Project` type in `src/content/portfolio.ts` through the home cards and `src/app/projects/[slug]/page.tsx`. For navigation, match IDs in `src/lib/site.ts` to home sections and links from detail pages.
3. Extend the smallest existing component or data contract that fits. Prefer Server Components for pages and isolate state or browser APIs in Client Components. Update `scripts/check-content.ts` when a field introduces a new validation rule.
4. Add focused behavioral coverage in `tests/portfolio.spec.ts` using accessible roles and names. Exercise the main flow and a relevant edge case. For new slugs, check direct navigation after a fresh build and verify unknown slugs still return 404.
5. Run the checks required by `AGENTS.md`. Use Playwright MCP to investigate any interaction the automated tests cannot establish.

## Constraints

Before implementation, follow the local Next.js documentation rule in `AGENTS.md`. For unresolved library API questions, check the installed version, resolve the library ID in Context7 and query the matching docs without sending project data. Update existing test expectations only when the intended behavior changes.

## Completion

Map each acceptance criterion to an observed result or a specific gap. Summarize changed files, checks and any content still needed. For a planning request, deliver the plan and validation strategy only.

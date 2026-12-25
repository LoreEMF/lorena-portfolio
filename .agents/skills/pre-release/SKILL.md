---
name: pre-release
description: Assess whether the portfolio is ready to publish when asked for a pre-release check, deployment review or go/no-go decision.
---

# Pre-release verification

## Procedure

1. Compare Node with `.nvmrc` and `package.json` engines. Check the lockfile against the manifest. In a clean environment, use `npm ci` as in `.github/workflows/ci.yml`. Check the public URL before building. If missing, continue local checks and flag the required rebuild.
2. Run `npm audit` and `npm audit --omit=dev`. Trace affected packages to runtime or tooling, assess exposure and record available fixes. Inspect release inputs for leaked secrets or private data without printing values.
3. Run `npm run format:check`, `npm run lint`, `npm run typecheck`, `npm run check:content` and `npm run build`. Separate editorial items in `pendingContent` from failed assertions. Check generated project routes against the current slugs.
4. After a successful build, check port 3000. Playwright starts `next start` if the port is free. Locally it can reuse an existing server, so confirm that server is running the new production build. Run `npm run test:e2e` across desktop, tablet and mobile, including axe. Inspect failure traces and use Playwright MCP to reproduce ambiguous failures.
5. Inspect the built output or use `npm run start` to verify canonical links and Open Graph on home and project pages. Compare `robots.txt` and sitemap entries with the intended origin. Without a valid `NEXT_PUBLIC_SITE_URL`, an empty sitemap can pass tests while deployment remains blocked.

## Constraints

Keep verification local under `AGENTS.md`. Avoid automatic dependency fixes, test edits and release actions. Never use a previous build or historical report as evidence for the current candidate.

## Completion

Report **Blocked** for known release blockers, **Unverified** for missing evidence or **Ready** when required checks pass and configuration is confirmed. Summarize results, skipped checks, advisory risks and the next action for each open issue.

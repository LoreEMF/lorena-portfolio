---
name: frontend-review
description: Audit the existing portfolio in Playwright when asked to reproduce a visible bug, check responsive layout or accessibility, or verify a UI fix in the browser.
---

# Frontend review

## Procedure

1. Identify the affected route, component and expected behavior. Open the current local app with Playwright MCP, starting `npm run dev` if needed. Reproduce a reported bug at its original viewport first.
2. For a general review, follow `/` → `/#projects` → `/projects/visionops` and back at the widths in `playwright.config.ts` (1440, 768 and 390 px). For a focused review, test the affected flow and nearby breakpoints. Check both 600 and 601 px for header changes.
3. Wait for fonts and scroll naturally through revealed sections. Check screenshots for clipping, overlap and horizontal overflow. Compare visual hierarchy with `diseño_porfolio_ideal.png` where relevant.
4. Use accessibility snapshots and keyboard input to check names, focus order and visible focus. Verify Escape returns focus to the mobile menu toggle. For artwork, test pause, resume and reduced motion. Inspect console errors and failed requests during the flow.
5. Use relevant Playwright and axe checks in `tests/portfolio.spec.ts` to confirm findings. The screenshot and axe tests force reveal elements visible, so verify scroll behavior separately. Consult Context7 for unresolved library behavior.

## Constraints

Keep reviews read-only unless fixes are requested. For requested fixes, reproduce the issue, make the smallest targeted change, repeat the failing interaction and run the checks in `AGENTS.md`.

## Completion

Order findings by severity. Include route, viewport, reproduction steps, expected and observed behavior, user impact and recommended fix. Distinguish verified fixes from open issues. If no issues were reproduced, say so and list what was tested and what remains unverified.

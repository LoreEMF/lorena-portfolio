---
name: ui-design
description: Design or refine portfolio layouts, reusable components and interaction states for responsive, accessible use. Use frontend-review for an audit of existing UI.
---

# UI design

## Procedure

1. Identify the visitor's primary action and reading order. Compare the relevant panel in `diseño_porfolio_ideal.png` with the current page. Decide how the heading, action and artwork should share space as the layout narrows.
2. Inspect `src/app/globals.css` for Tailwind theme tokens, CSS variables and patterns such as `.container`, `.section-kicker` and `.button`. Reuse matching icons in `src/components/ui/icon.tsx` and artwork in `src/components/art/`. Check both home and detail variants before changing shared styles.
3. Design for long labels, missing content and keyboard focus. Keep DOM order meaningful when columns stack. Make primary actions usable without hover and check focus contrast on each affected surface.
4. For implemented changes, use Playwright MCP at the relevant sizes from `playwright.config.ts` and across the affected breakpoint. For example, check the header at 600 and 601 px. Wait for fonts, compare screenshots for wrapping and overlap, and use accessibility snapshots and keyboard input to check names and focus. Emulate reduced motion for animated elements.

## Constraints

Use the reference for composition. Its sample portrait, metrics and projects require independent evidence under `AGENTS.md`. Avoid hiding overflow to mask layout defects. For proposal-only requests, leave source files untouched.

## Completion

Explain the design decision and responsive behavior. For implementation, run the project checks and report the widths and states verified, including any unresolved clipping or inaccessible controls.

---
name: code-review
description: Review a portfolio diff, pull request or named source file for bugs, regressions, security risks, maintainability problems and gaps in test coverage.
---

# Code review

## Procedure

1. Establish the review scope and baseline. If Git history is unavailable, inspect the supplied files and identify which conclusions depend on a missing comparison.
2. Trace changed values through their consumers. For slug changes, check the home card, `generateStaticParams`, case study and sitemap. For profile changes, compare `src/lib/site.ts`, rendered metadata and expectations in `tests/portfolio.spec.ts`.
3. Check risks specific to the change. Look for duplicated rules that can drift, missing null handling, unsafe link or asset paths bypassing `scripts/check-content.ts`, and private values reaching client props or public metadata. For interactive code, check hydration and cleanup of observers, listeners and animation frames.
4. Verify each concern with a reachable code path or a focused test. Use Playwright MCP for browser-dependent behavior such as focus restoration or navigation between a project and a home anchor.

## Constraints

Keep the review read-only unless fixes are requested. Use `AGENTS.md` as the project standard. Separate pre-existing issues from regressions and omit style preferences without a concrete cost.

## Completion

Lead with findings ordered by severity. Give the file and line, trigger, impact and smallest useful fix or regression test for each. If none are substantiated, say so. State what was reviewed, what was tested and what remains uncertain.

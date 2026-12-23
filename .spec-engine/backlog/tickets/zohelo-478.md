## Goal
A research piece is published by merging one Markdown file, and the site has no research pages until then.

## Requirements
- WS-109

## Files to change
- src/routes.ts
- react-router.config.ts
- scripts/sitemap.ts
- src/components/Header.tsx
- scripts/a11y.config.mjs
- src/portfolio/studies.ts

## New files
- src/research/pieces.ts
- src/routes/research.tsx
- src/routes/research-piece.tsx
- tests/research.test.ts
- tests/fixtures/research/sample.pl.md

## Scenarios
- S-WS-109-1 | Given no file in content/research | When the site is built | Then there is no /research route or link
- S-WS-109-2 | Given a Polish piece with title, date and summary | When built | Then /research/<slug> shows it and /research lists newest first
- S-WS-109-3 | Given a piece without an English file | When /en/research/<slug> is opened | Then it says it is available in Polish
- S-WS-109-4 | Given a piece with {{chart key}} of a hidden source | When built | Then the build fails with a message naming the key

## Severity
blocked-task

## Blocked by
- #474

## Context
Hold: zohelo-data decision O39 (12 Nov 2026) stops development of zohelo.com. Do not start until the owner answers Q1 in questions.md. Replaces #37, #87, #38, #90. Reuse the loader in src/portfolio/studies.ts, then delete the portfolio code.

## Steps
1. Write the loader and chart shortcode.
2. Add routes only when a piece exists.
3. Delete portfolio code and tests.

## Verify
- `bun install --frozen-lockfile && bun run lint && bun test && bun run build` exits 0

## Out of scope
- Writing content

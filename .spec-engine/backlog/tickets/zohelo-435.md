## Goal
No page has a serious accessibility violation and the baseline is empty.

## Requirements
- WS-94
- WS-93

## Files to change
- src/components/Header.tsx
- src/components/ProductsSection.tsx
- src/growth/HomeChanges.tsx
- src/growth/ChangesList.tsx
- src/growth/ChartOfDayBlock.tsx
- src/indicators/SeriesTable.tsx
- src/routes/sources.tsx
- src/routes/changes.tsx
- src/routes/region.tsx
- scripts/a11y-baseline.json
- tests/shellNav.test.tsx

## New files
- none

## Scenarios
- S-WS-94-1 | Given the built site | When a11y.mjs runs at 1440 and 390 px | Then it reports 0 serious or critical violations and scripts/a11y-baseline.json holds an empty list
- S-WS-93-1 | Given the home link | When axe checks it | Then its accessible name contains the visible text, with no label-content-name-mismatch

## Severity
blocked-task

## Blocked by
- none

## Context
Hold: zohelo-data decision O39 (12 Nov 2026) stops development of zohelo.com. Do not start until the owner answers Q1 in questions.md. Local run on 23 Dec 2026: the check passes, target-size is gone, two rules remain: color-contrast (language switch, header badge, teal links on home, sources and regions, slate-400 subtitles, table summary) and label-content-name-mismatch (header home link). Teal #3B8B94 and slate-400 fail for small text; use #2C6E76 and the muted token. Bugs #436-#445, #457, #458 were closed as duplicates of this one.

## Steps
1. Replace the failing colour classes with tokens.
2. Drop or extend the aria-label on the brand link.
3. Rewrite the baseline to empty.

## Verify
- `bun install --frozen-lockfile && bun run lint && bun test && bun run build` exits 0
- `node scripts/a11y.mjs` exits 0 with no baseline entry

## Out of scope
- Redesign of the header

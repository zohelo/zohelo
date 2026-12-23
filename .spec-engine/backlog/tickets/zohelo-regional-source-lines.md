## Goal
Regional figures on home, /regions and the voivodeship pages show their source and licence.

## Requirements
- WS-91

## Files to change
- src/routes/regions.tsx
- src/routes/region.tsx
- src/routes/home.tsx
- src/regions/HomeSpotlight.tsx
- tests/regionsRoute.test.ts
- tests/regionRoute.test.ts
- tests/homeSpotlight.test.tsx

## New files
- none

## Scenarios
- S-WS-91-1 | Given a selected KPI on /regions | When the table renders | Then a source and licence line names the ranking source
- S-WS-91-2 | Given a voivodeship page | When it renders | Then each card or the block below it names that card's source and licence
- S-WS-91-3 | Given the home spotlight | When it renders | Then it has a source and licence line

## Severity
blocked-task

## Blocked by
- none

## Context
Hold: zohelo-data decision O39 (12 Nov 2026) stops development of zohelo.com. Do not start until the owner answers Q1 in questions.md. This gap has no issue. The `check` workflow requires every PR to close an open Task or Bug, so an issue must exist first (O45 limits new issues; see questions.md Q2). None of the three shows any source today. Use SourceFooter and footerProps.

## Steps
1. Return the ranking source from each loader.
2. Render SourceFooter.

## Verify
- `bun install --frozen-lockfile && bun run lint && bun test && bun run build` exits 0

## Out of scope
- The indicator page

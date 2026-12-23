## Goal
Periods and percentages read the same way in the indicator tile, takeaway, data table and tooltip.

## Requirements
- WS-97

## Files to change
- src/indicators/SeriesTable.tsx
- src/indicators/description.ts
- src/routes/indicator.tsx
- src/components/SeriesChart.client.tsx
- packages/design/src/visuals/specs.ts
- tests/headlineSeries.test.tsx
- tests/indicatorDescription.test.ts
- packages/design/src/visuals/specs.test.ts

## New files
- none

## Scenarios
- S-WS-97-1 | Given a monthly series on /indicators/inflation | When the table renders in PL and EN | Then periods read "lip 2026" and "Jul 2026" and annual ones "2025"
- S-WS-97-2 | Given the takeaway | When it is written | Then it reads "…: 2,9% (wrz 2026)" / "…: 2.9% (Sep 2026)"
- S-WS-97-3 | Given a percent series | When the tooltip opens | Then the value is labelled "Wartość (%)" / "Value (%)"
- S-WS-97-4 | Given the tile | When it renders | Then its period is in words, not "2026-10"

## Severity
annoyance

## Blocked by
- none

## Context
Hold: zohelo-data decision O39 (12 Nov 2026) stops development of zohelo.com. Do not start until the owner answers Q1 in questions.md. The formatter exists: periodLabel in src/growth/chartOfDay.ts. The tile period is an addition seen live on 23 Dec 2026.

## Steps
1. Use periodLabel in the table, takeaway and tile.
2. Add a value title option to lineSpec.
3. Drop the space before %.

## Verify
- `bun install --frozen-lockfile && bun run lint && bun test && bun run build` exits 0

## Out of scope
- Home tiles, which already use words

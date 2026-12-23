## Goal
Each number block on an indicator page names the source and licence of its own numbers.

## Requirements
- WS-90

## Files to change
- src/routes/indicator.tsx
- tests/indicatorRoute.test.ts

## New files
- none

## Scenarios
- S-WS-90-1 | Given a tile from eurostat, a chart from another source and a table from gus_bdl | When the page renders | Then there are three source lines, each with its own source and licence
- S-WS-90-2 | Given a page without chart or table | When it renders | Then one line names the tile's source only
- S-WS-90-3 | Given each line | When it shows a date | Then it is that block's check date or period

## Severity
wrong-numbers

## Blocked by
- none

## Context
Hold: zohelo-data decision O39 (12 Nov 2026) stops development of zohelo.com. Do not start until the owner answers Q1 in questions.md. This gap has no issue. The `check` workflow requires every PR to close an open Task or Bug, so an issue must exist first (O45 limits new issues; see questions.md Q2). Live on 23 Dec 2026: the population page shows GUS BDL voivodeship figures and a Eurostat headline with only "World Bank WDI" named, a wrong attribution under CC BY. Related: #412 made the line name only the drawn source.

## Steps
1. Build footer props per block from tile.sourceKey, series.sourceKey and ranking.source_key.
2. Test three sources.

## Verify
- `bun install --frozen-lockfile && bun run lint && bun test && bun run build` exits 0

## Out of scope
- Choosing which source a block uses

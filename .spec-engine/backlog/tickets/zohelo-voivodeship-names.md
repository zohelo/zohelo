## Goal
Voivodeships show their official names in normal case in both languages.

## Requirements
- WS-92

## Files to change
- src/regions/profile.ts
- src/regions/RankingTable.tsx
- src/regions/mapSpec.ts
- tests/profile.test.ts
- tests/rankingTable.test.tsx
- tests/mapSpec.test.ts

## New files
- none

## Scenarios
- S-WS-92-1 | Given TERC:14 whose geo name_en is "Makroregion województwo mazowieckie" | When the English page renders | Then the heading reads "Mazowieckie"
- S-WS-92-2 | Given a geo name in capitals | When any table, card, map tooltip or heading shows the region | Then it reads like "Dolnośląskie"

## Severity
annoyance

## Blocked by
- none

## Context
Hold: zohelo-data decision O39 (12 Nov 2026) stops development of zohelo.com. Do not start until the owner answers Q1 in questions.md. This gap has no issue. The `check` workflow requires every PR to close an open Task or Bug, so an issue must exist first (O45 limits new issues; see questions.md Q2). Live on 23 Dec 2026: /en/regions/14 has the macroregion name as its heading; all Polish names are upper case. VOIVODESHIP_NAMES already holds the right list. The geo data itself should be fixed in zohelo-data (tell the warehouse owner).

## Steps
1. Use VOIVODESHIP_NAMES for both languages in regionName, rankingRows and the map rows.

## Verify
- `bun install --frozen-lockfile && bun run lint && bun test && bun run build` exits 0

## Out of scope
- Changing the geo file

## Goal
A chart and its table never show another source than the headline above them.

## Requirements
- WS-89

## Files to change
- src/indicators/series.ts
- src/indicators/readHeadline.ts
- tests/headlineSeries.test.tsx
- tests/readHeadline.test.ts
- tests/homeChartOfDay.test.ts

## New files
- none

## Scenarios
- S-WS-89-1 | Given a headline from eurostat and national total rows only from world_bank_wdi | When the series is chosen | Then headlineSeries returns null and the page has no chart
- S-WS-89-2 | Given a headline from eurostat with eurostat national totals | When chosen | Then only eurostat rows are drawn
- S-WS-89-3 | Given the chart of the day picked from eurostat | When home renders | Then the drawn rows are eurostat or there is no chart
- S-WS-89-4 | Given no headline source given | When chosen | Then the source with most national rows is used, as today

## Severity
wrong-numbers

## Blocked by
- none

## Context
Hold: zohelo-data decision O39 (12 Nov 2026) stops development of zohelo.com. Do not start until the owner answers Q1 in questions.md. This gap has no issue. The `check` workflow requires every PR to close an open Task or Bug, so an issue must exist first (O45 limits new issues; see questions.md Q2). Live on 23 Dec 2026: inflation, unemployment_rate and population show Eurostat headlines over World Bank annual series; the home chart of the day names Eurostat under World Bank values. Cause in code: silent fallback in headlineSeries. The likely reason Eurostat rows are excluded is a total member not coded "_T" (inferred); see Q8 for that follow-up. This ticket removes the wrong output; some charts disappear until Q8 is solved.

## Steps
1. Return null when the given source has no national total rows.
2. Change the fallback test.

## Verify
- `bun install --frozen-lockfile && bun run lint && bun test && bun run build` exits 0

## Out of scope
- Recognising other total codes
- The data platform

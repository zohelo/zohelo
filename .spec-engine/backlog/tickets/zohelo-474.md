## Goal
Every chart except the map is one static figure with its source line and a link into zohelo BI.

## Requirements
- WS-104

## Files to change
- src/routes/indicator.tsx
- src/routes/home.tsx
- src/routes/design.tsx
- src/components/SeriesChart.client.tsx
- src/components/SampleChart.client.tsx
- src/growth/ChartOfDayBlock.tsx
- tests/charts.test.tsx
- package.json

## New files
- src/charts/Figure.tsx
- src/charts/biLink.ts
- tests/figure.test.tsx

## Scenarios
- S-WS-104-1 | Given the built HTML of an indicator page | When it is read | Then it contains the chart as <svg>, the data table, the source and licence line and a link to https://bi.zohelo.com/
- S-WS-104-2 | Given biLink for a KPI | When it is called | Then it returns https://bi.zohelo.com/explore?ask=<encoded Polish KPI name> with a TODO naming the missing contract
- S-WS-104-3 | Given a route that renders a chart without biHref | When tests run | Then a test fails
- S-WS-104-4 | Given the built client bundle | When it is inspected | Then no page except the map loads vega

## Severity
blocked-task

## Blocked by
- #472

## Context
Hold: zohelo-data decision O39 (12 Nov 2026) stops development of zohelo.com. Do not start until the owner answers Q1 in questions.md. Link label: "Otwórz w zohelo BI (dostęp na zaproszenie)" / "Open in zohelo BI" (issue default, Q4). Rules from D31: direct labels, no smoothing, y domain is data plus band.

## Steps
1. Write the SVG line and bar renderer and Figure.
2. Replace the client charts.
3. Remove the replaced modules.

## Verify
- `bun install --frozen-lockfile && bun run lint && bun test && bun run build` exits 0

## Out of scope
- Redrawing the map as SVG
- Share cards

## Goal
The home page starts with dated, new content for a returning reader.

## Requirements
- WS-108

## Files to change
- src/App.tsx
- src/routes/home.tsx
- src/components/Header.tsx
- src/components/Footer.tsx
- .github/workflows/deploy.yml
- tests/homeNoMockup.test.tsx

## New files
- tests/homeBlocks.test.tsx

## Scenarios
- S-WS-108-1 | Given every combination of topics, briefs and research present or absent | When home is built | Then no block is empty and the first block is Na czasie when topics exist, else Nowe dane
- S-WS-108-2 | Given briefs | When home renders | Then the 8 newest show under Nowe dane
- S-WS-108-3 | Given the catalogue | When home renders | Then Kluczowe liczby shows HICP, unemployment, real GDP growth, wages and population, each linking to its page
- S-WS-108-4 | Given calendar.json | When home renders | Then Co dalej lists the next 5 releases with the calendar link
- S-WS-108-5 | Given the built home | When it is inspected | Then there is no products block and no chart of the day; header and footer link https://bi.zohelo.com

## Severity
blocked-task

## Blocked by
- #475
- #476
- #474

## Context
Hold: zohelo-data decision O39 (12 Nov 2026) stops development of zohelo.com. Do not start until the owner answers Q1 in questions.md. The issue asks for six tiles and names five; the sixth is Q6. The deploy smoke check greps "Polska w danych" and must keep passing.

## Steps
1. Compose the blocks.
2. Remove products and chart-of-day code and tests.
3. Update navigation.

## Verify
- `bun install --frozen-lockfile && bun run lint && bun test && bun run build` exits 0

## Out of scope
- The sixth tile
- Topic ranking

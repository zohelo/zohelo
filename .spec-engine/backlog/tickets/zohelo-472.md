## Goal
The build can read the published v2 layer and its fixtures without any Parquet dependency.

## Requirements
- WS-103
- WS-02
- WS-03

## Files to change
- src/published.ts
- src/licenceGate.ts
- scripts/fetch-published.ts
- package.json
- bun.lock
- tests/published.test.ts
- tests/fetchPublished.test.ts
- fixtures/published/FIXTURE.txt

## New files
- fixtures/published/v2/catalog.json
- fixtures/published/v2/latest.json
- fixtures/published/v2/calendar.json
- fixtures/published/v2/status.json
- tests/publishedV2.test.ts

## Scenarios
- S-WS-103-1 | Given the v2 fixtures | When the readers run | Then catalog, latest, each series.json (including a series with its own frequency), calendar and status parse
- S-WS-103-2 | Given no briefs.json or topics.json | When the readers run | Then they return null and the build passes
- S-WS-103-3 | Given an invalid briefs.json | When the build runs | Then it fails naming the file
- S-WS-03-1 | Given a v2 layer with a source of unresolved licence | When any v2 reader runs | Then no value of that source is returned
- S-WS-02-1 | Given no lakehouse key and --require | When fetch-published runs | Then it exits 1 naming the variables

## Severity
blocked-task

## Blocked by
- none

## Context
Hold: zohelo-data decision O39 (12 Nov 2026) stops development of zohelo.com. Do not start until the owner answers Q1 in questions.md. Contract: zohelo-data docs/published.md "Published layer contract v2"; fixtures to copy byte for byte from zohelo-data warehouse/published/fixtures/v2/ (briefs.json and topics.json are on main there now). Replaces #461. The issue also asks to commit geo/voivodeship.geojson and drop series-fixture.ts and hyparquet; hyparquet stays until #473 removes the v1 readers.

## Steps
1. Add v2 types and readers beside v1.
2. Apply the licence gate to the v2 readers.
3. Fetch 06_published/v2/.
4. Add fixtures and tests.

## Verify
- `bun install --frozen-lockfile && bun run lint && bun test && bun run build` exits 0

## Out of scope
- Changing any page
- Removing v1 readers

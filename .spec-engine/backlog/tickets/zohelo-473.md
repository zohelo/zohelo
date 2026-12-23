## Goal
Indicator, region and source pages are built from published v2 and old addresses redirect.

## Requirements
- WS-105
- WS-03

## Files to change
- src/routes/indicators.tsx
- src/routes/indicator.tsx
- src/routes/regions.tsx
- src/routes/region.tsx
- src/routes/sources.tsx
- src/routes.ts
- src/site.config.ts
- react-router.config.ts
- scripts/sitemap.ts
- scripts/fetch-published.ts
- scripts/licence-check.ts
- scripts/a11y.config.mjs
- scripts/a11y-baseline.json
- src/published.ts
- package.json
- bun.lock

## New files
- public/_redirects
- public/geo/voivodeship.geojson
- tests/redirects.test.ts

## Scenarios
- S-WS-105-1 | Given the built _redirects | When /indicators/inflation, /indicators/unemployment_rate, /indicators/gdp_current_prices, /indicators/gdp_volume_growth or /indicators/population (PL or EN) is requested | Then it goes to hicp_annual_rate, unemployment_lfs, gdp_nominal, gdp_real_growth or population_total in the same language
- S-WS-105-2 | Given /indicators/gdp_per_capita or /indicators/fx_rate | When requested | Then it goes to /indicators
- S-WS-105-3 | Given /changes or /portfolio | When requested | Then it goes to /briefs or /
- S-WS-105-4 | Given the built site | When /sources renders | Then every listed source feeds at least one shown KPI
- S-WS-03-1 | Given the built site | When licence-check runs | Then it passes

## Severity
blocked-task

## Blocked by
- #472

## Context
Hold: zohelo-data decision O39 (12 Nov 2026) stops development of zohelo.com. Do not start until the owner answers Q1 in questions.md. Completes #30 and replaces #68. /changes redirects to /briefs, so deliver with or after #475, or point it to / until then. Large: split by page if it does not fit one PR. The KPI key mapping is from zohelo-data warehouse/seed_rows/kpi_v2_map.

## Steps
1. Switch loaders to v2.
2. Add _redirects and the geo file.
3. Remove /portfolio, v1 readers, v1 fixtures; take /design out of sitemap with noindex.

## Verify
- `bun install --frozen-lockfile && bun run lint && bun test && bun run build` exits 0
- `grep -r "06_published/v1" src scripts` returns nothing

## Out of scope
- New chart component (#474)
- Controls or breakdowns on indicator pages

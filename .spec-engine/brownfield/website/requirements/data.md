# zohelo.com spec: Published data and licence gate

What the build reads from the data platform and what it may show. Source: zohelo 4c47cfd. Ids are shared across the site spec files (prefix WS-).

## WS-02 Only published data `observed`
- Given the data platform's published files
- When the site is built for production
- Then it uses them, shows a page only for a KPI whose status is `published`, and fails without them

Evidence: scripts/fetch-published.ts (--require), react-router.config.ts. Enforced by: deploy.

## WS-03 No licence, no number `observed`
- Given a source whose licence is unresolved or missing
- When the site is built
- Then none of its numbers is on it

Evidence: src/licenceGate.ts, scripts/licence-check.ts. Enforced by: build.

## WS-12 What is downloaded `observed`
- Given the lakehouse read key
- When fetch-published runs
- Then it empties .published/, then downloads from 06_published/v1/: catalog.json, latest.json of every published KPI not in NO_LATEST and geo/voivodeship.geojson (each required), and series.parquet, the NO_LATEST latest.json, feed/changes.json and feed/calendar.ics (each optional, a miss is logged)

Evidence: scripts/fetch-published.ts.

## WS-13 Without the key, fixtures and a banner `observed`
- Given a missing credential variable
- When fetch-published runs without --require
- Then it copies fixtures/published/, and every page of that build shows a sample-data banner; with --require it exits 1 naming the missing variables, never values

Evidence: scripts/fetch-published.ts, src/components/SampleDataBanner.tsx, src/published.ts isFixtureLayer.

## WS-14 Invalid files stop the build `observed`
- Given a published file that is missing where required, or has the wrong shape
- When a reader opens it
- Then it throws naming the path (catalog version 1 with kpis, latest matching its kpi_key, parquet with all required columns, iCalendar starting with BEGIN:VCALENDAR); the site does not validate against the published JSON schemas

Evidence: src/published.ts, src/types.ts.

## WS-15 Every reader applies the licence gate `observed`
- Given a catalog with a hidden source
- When pages, feeds or sitemap read catalog, latest, series, changes or calendar
- Then hidden sources, their licences and values, KPIs left without a shown source, and their calendar events and feed items are absent; a licence row change in the data is enough to show them again

Evidence: src/licenceGate.ts, src/published.ts.

## WS-16 Leak check after the build `observed`
- Given a finished build
- When licence-check runs
- Then the build fails when a file holds a hidden KPI page or link, a hidden source or licence name, a hidden key in calendar.ics or rss.xml, a distinctive hidden number, or a /downloads/ directory

Evidence: scripts/licence-check.ts.

## WS-17 KPIs without latest.json `observed`
- Given fx_rate (NO_LATEST)
- When pages are built
- Then they show label, unit and link without a value, and no latest.json is required

Evidence: src/published.ts NO_LATEST.

## WS-18 Fixtures and test layer `observed`
- Given fixtures/published/
- When tests or a PR build run
- Then they use a synthetic v1 layer marked by FIXTURE.txt; scripts/series-fixture.ts writes its series files. The set lacks gdp_per_capita and gdp_volume_growth, which the data platform and the live site have

Evidence: fixtures/published/, scripts/series-fixture.ts, #461.

## Code paths

| Path | Requirements |
|---|---|
| `fixtures/published/FIXTURE.txt` | WS-13 |
| `fixtures/published/catalog/catalog.json` | WS-18 |
| `fixtures/published/feed/calendar.ics` | WS-18 |
| `fixtures/published/feed/changes.json` | WS-18 |
| `fixtures/published/geo/voivodeship.geojson` | WS-18 |
| `fixtures/published/kpi/fx_rate/series.parquet` | WS-18 |
| `fixtures/published/kpi/gdp_current_prices/latest.json` | WS-18 |
| `fixtures/published/kpi/gdp_current_prices/series.parquet` | WS-18 |
| `fixtures/published/kpi/inflation/latest.json` | WS-18 |
| `fixtures/published/kpi/inflation/series.parquet` | WS-18 |
| `fixtures/published/kpi/population/latest.json` | WS-18 |
| `fixtures/published/kpi/population/series.parquet` | WS-18 |
| `fixtures/published/kpi/unemployment_rate/latest.json` | WS-18 |
| `fixtures/published/kpi/unemployment_rate/series.parquet` | WS-18 |
| `fixtures/published/manifest.json` | WS-18 |
| `scripts/fetch-published.ts` | WS-02, WS-12, WS-13 |
| `scripts/licence-check.ts` | WS-16 |
| `scripts/series-fixture.ts` | WS-18 |
| `src/components/SampleDataBanner.tsx` | WS-13 |
| `src/licenceGate.ts` | WS-03, WS-15 |
| `src/published.ts` | WS-13, WS-14, WS-15, WS-17 |
| `src/types.ts` | WS-14 |

# zohelo.com spec: Indicator index and indicator pages

/indicators and /indicators/<kpi_key>. Source: zohelo 4c47cfd. Ids are shared across the site spec files (prefix WS-).

## WS-49 Index grouped by domain `observed`
- Given the published KPIs
- When /indicators renders
- Then they are grouped by top domain in the domain sort order, names sorted, each as a tile linking to its page; a KPI with no matching domain is left out

Evidence: src/routes/indicators.tsx, src/indicators/groups.ts.

## WS-50 Which value a tile shows `observed`
- Given latest.json of a KPI
- When a tile is built
- Then it takes the PL row of the first source in the KPI source list that has one, in its latest period; change is value minus previous; without a PL row the value is a dash

Evidence: src/indicators/tile.ts.

## WS-51 Unit and name texts `observed`
- Given a unit key
- When it is shown
- Then the catalogue symbol (English replacements for os., zł, tys., mld), else scale word and upper-case code; never the raw key; four KPIs have hand-written short names

Evidence: src/indicators/unitLabel.ts, editorial.ts.

## WS-52 Indicator page `observed`
- Given a published KPI
- When /indicators/<kpi_key> renders
- Then name, definition if written, tile with full value, chart section with takeaway heading if there is a series, voivodeship table if ranked, source line, calendar links while the calendar has events; an unknown key is 404. The tile period is the raw code (2026-10)

Evidence: src/routes/indicator.tsx.

## WS-53 Definition and target band `observed`
- Given the hand-written note (only inflation)
- When the page renders
- Then the definition shows, and the NBP 1.5-3.5 band is drawn only when the chart shows Eurostat. The note names dataset prc_hicp_manr while the data platform maps PRC_HICP_MINR

Evidence: src/indicators/definition.ts; zohelo-data warehouse/seed_rows/kpi_measure.

## WS-54 Meta description and Dataset data `observed`
- Given a KPI page
- When its head is built
- Then the description is "name: value unit (period). Sources: ..."; Dataset and BreadcrumbList JSON-LD are added, with a licence only when all sources share one

Evidence: src/indicators/description.ts, src/seo.ts.

## WS-55 Which series is drawn `observed`
- Given series.parquet of a KPI
- When the headline series is chosen
- Then national rows with every dimension "_T" are kept; if the headline source has none, the source with most rows is silently used; one measure, one point per period; fewer than 2 points gives no chart. Live on 23 Dec 2026 inflation, unemployment_rate and population draw World Bank annual series under Eurostat headlines

Evidence: src/indicators/series.ts, readHeadline.ts; https://zohelo.com/indicators/inflation.data.

## WS-56 Line chart `observed`
- Given a series
- When the page has hydrated
- Then a line with 3-4 ticks on a phone and up to 8 on a desktop at the series frequency, y in the source precision, straight segments, optional band; it is not in the pre-rendered HTML

Evidence: src/components/SeriesChart.client.tsx, D25.

## WS-57 Data table `observed`
- Given a series
- When the page renders
- Then a closed "Tabela danych" table with period code and value, all rows up to 24, else first and last 12; precision capped at 2 decimals for rates, 0 from 1000, else 4

Evidence: src/indicators/SeriesTable.tsx, series.ts.

## WS-58 Indicator source line `observed`
- Given a KPI page
- When the source line renders
- Then with a chart it names only the chart source (with dataset code if known) and its licence, dated with the tile source check date; without a chart it names every source of the KPI. Tile and voivodeship table sources are not named separately

Evidence: src/indicators/sources.ts, src/routes/indicator.tsx.

## Code paths

| Path | Requirements |
|---|---|
| `src/components/SeriesChart.client.tsx` | WS-56 |
| `src/indicators/SeriesTable.tsx` | WS-57 |
| `src/indicators/definition.ts` | WS-53 |
| `src/indicators/description.ts` | WS-54 |
| `src/indicators/editorial.ts` | WS-51 |
| `src/indicators/groups.ts` | WS-49 |
| `src/indicators/readHeadline.ts` | WS-55 |
| `src/indicators/series.ts` | WS-55, WS-57 |
| `src/indicators/sources.ts` | WS-58 |
| `src/indicators/tile.ts` | WS-50 |
| `src/indicators/unitLabel.ts` | WS-51 |
| `src/routes/indicator.tsx` | WS-52, WS-58 |
| `src/routes/indicators.tsx` | WS-49 |
| `src/seo.ts` | WS-54 |

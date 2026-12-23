# zohelo.com spec: Design package @zohelo/design

packages/design. Source: zohelo 4c47cfd. Ids are shared across the site spec files (prefix WS-).

## WS-77 Tokens generate CSS and types `observed`
- Given tokens.json
- When the package is built
- Then tokens.css (light and dark), theme.css (Tailwind) and typed tokens are generated; text colours include the AA-fixed text-faint

Evidence: packages/design/scripts/build-tokens.ts.

## WS-78 Fonts are self-hosted `observed`
- Given a page
- When fonts load
- Then they come from the site origin, with tabular figures class

Evidence: packages/design/src/fonts.css.

## WS-79 Number formats `observed`
- Given a number and a language
- When it is formatted
- Then PL uses space grouping and comma, EN comma and point, up to 2 decimals, dash for no value

Evidence: packages/design/src/format.ts.

## WS-80 Change and compact formats `observed`
- Given a change or a large level
- When it is formatted
- Then rates change in p.p./pp with a true minus; levels from 100000 are compact, scale words folded in

Evidence: packages/design/src/format.ts.

## WS-81 Date format `observed`
- Given an ISO date
- When it is formatted
- Then "1 sty 2026" / "1 Jan 2026"; periods pass unchanged

Evidence: packages/design/src/format.ts formatDate.

## WS-82 KpiTile `observed`
- Given label, value, unit, period, change
- When it renders
- Then one value size, direction by arrow and word, colour only when good direction is given, exact value as title when compacted, optional notes and link

Evidence: packages/design/src/components/KpiTile.tsx.

## WS-83 DataTable `observed`
- Given columns and rows
- When a header is clicked or Enter pressed
- Then rows sort ascending then descending, empty last, with aria-sort

Evidence: packages/design/src/components/DataTable.tsx.

## WS-84 SourceFooter `observed`
- Given sources, date, licence
- When it renders
- Then "Source: A (code) · B, data as of <date> · licence · zohelo", linking sources that have a url

Evidence: packages/design/src/components/SourceFooter.tsx.

## WS-85 Card, Callout, FreshnessBadge `observed`
- Given their props
- When they render
- Then a titled panel, a toned note (danger is an alert) and a data-date badge

Evidence: packages/design/src/components/.

## WS-86 Chart wrapper `observed`
- Given a spec builder and a label
- When Chart mounts
- Then vega renders SVG with the page locale and aria label, rebuilds on theme change and frees the view on unmount

Evidence: packages/design/src/visuals/Chart.tsx, theme.ts, locale.ts.

## WS-87 Chart specs `observed`
- Given rows and field names
- When a spec is built
- Then line, small multiples (max 16), bar, ranking, choropleth and target band specs with tooltips in the page language

Evidence: packages/design/src/visuals/specs.ts.

## WS-88 Package surface and version `observed`
- Given a consumer
- When it imports the package
- Then root exports components and formats, /visuals the chart code, CSS files by name; version 1.0.0 with an Unreleased changelog section; only the site consumes it (zohelo-bi does not)

Evidence: packages/design/package.json, src/index.ts, CHANGELOG.md; zohelo-bi apps/portal/package.json.

## Code paths

| Path | Requirements |
|---|---|
| `packages/design/CHANGELOG.md` | WS-88 |
| `packages/design/README.md` | WS-88 |
| `packages/design/package.json` | WS-88 |
| `packages/design/scripts/build-tokens.ts` | WS-77 |
| `packages/design/src/components/Callout.tsx` | WS-85 |
| `packages/design/src/components/Card.tsx` | WS-85 |
| `packages/design/src/components/DataTable.tsx` | WS-83 |
| `packages/design/src/components/FreshnessBadge.tsx` | WS-85 |
| `packages/design/src/components/KpiTile.tsx` | WS-82 |
| `packages/design/src/components/SourceFooter.tsx` | WS-84 |
| `packages/design/src/fonts.css` | WS-78 |
| `packages/design/src/format.ts` | WS-79, WS-80, WS-81 |
| `packages/design/src/generated/tokens.ts` | WS-77 |
| `packages/design/src/index.ts` | WS-88 |
| `packages/design/src/visuals/Chart.tsx` | WS-86 |
| `packages/design/src/visuals/index.ts` | WS-88 |
| `packages/design/src/visuals/locale.ts` | WS-86 |
| `packages/design/src/visuals/specs.ts` | WS-87 |
| `packages/design/src/visuals/theme.ts` | WS-86 |
| `packages/design/tokens.json` | WS-77 |
| `packages/design/tsconfig.json` | WS-88 |

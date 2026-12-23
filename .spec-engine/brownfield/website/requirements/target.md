# zohelo.com spec: Target behaviour (not built)

Behaviour the tickets ask for. Nothing here is in the code at 4c47cfd. All inferred: none is approved by the owner unless an issue says so, and O39 (development of zohelo.com stopped) is open, see questions.md. Source: zohelo 4c47cfd. Ids are shared across the site spec files (prefix WS-).

## WS-89 The chart draws the headline source or nothing `inferred`
- Given a headline value from source X
- When the series is chosen
- Then only rows of X are drawn; with none, the page shows no chart and names no other source

Evidence: gap: src/indicators/series.ts fallback, WS-55.

## WS-90 Each number block names its own source `inferred`
- Given a page where tile, chart and regional table come from different sources
- When it renders
- Then each block has its own source line with that source and licence

Evidence: gap: WS-58; #471 (every figure built from licences).

## WS-91 Regional pages and blocks carry a source line `inferred`
- Given /regions, /regions/<teryt> or the home spotlight
- When it renders
- Then every value has a source and licence line

Evidence: gap: WS-43, WS-59, WS-63; #471.

## WS-92 Voivodeship names are the official short names `inferred`
- Given any of the 16 voivodeships
- When its name is shown in either language
- Then it is the name from the fixed list, in normal case, never a macroregion name

Evidence: gap: WS-65.

## WS-93 The name is written lowercase `inferred`
- Given header, footer, titles
- When the brand is shown
- Then it reads "zohelo" or "zohelo.com", and the accessible name of the home link contains its visible text

Evidence: D31 binding rules (zohelo-data docs/decisions.md).

## WS-94 No serious accessibility violation `inferred`
- Given every page of the check at both widths
- When axe runs
- Then no serious or critical violation exists and the baseline is empty

Evidence: #435.

## WS-95 Test coverage is measured by real imports `inferred`
- Given a module in src/ that no test imports
- When the facts script runs
- Then it is listed under Y2; design.tsx has a test

Evidence: mandatory element Y2; WS-28.

## WS-96 No known high or critical advisory `inferred`
- Given the lockfile
- When bun audit runs
- Then it reports no high or critical advisory

Evidence: #33 done-when; bun audit on 23 Dec 2026: 1 critical (vite), 1 high (ws).

## WS-97 Periods and percents read the same everywhere `inferred`
- Given a table, caption, tooltip or tile
- When a period or percent is shown
- Then the period is in words of its frequency, percent has no space before it, the tooltip value is labelled "Wartość (%)" / "Value (%)"

Evidence: #448, D31.

## WS-98 A design package release exists `inferred`
- Given main with version 1.0.0
- When the release is run
- Then release design-v1.0.0 has a downloadable tarball

Evidence: #111, #58.

## WS-99 main requires the check `inferred`
- Given a pull request with a failed check
- When someone tries to merge
- Then GitHub refuses

Evidence: #120, #76.

## WS-100 Visits are counted without cookies `inferred`
- Given the live site
- When a browser loads a page
- Then the Cloudflare Web Analytics beacon is present

Evidence: #112.

## WS-101 Legal pages `inferred`
- Given the site
- When /terms, /privacy or /imprint is opened in PL or EN
- Then terms show a licence table generated from the catalogue, privacy states no cookies and the processor, imprint exists only when its values are filled; all are linked from the footer and listed in the sitemap

Evidence: #471 (absorbs #132, #81).

## WS-102 Content security policy `inferred`
- Given any page
- When it is served
- Then a CSP header allows only the own origin and static.cloudflareinsights.com (plus the beacon report endpoint), and charts and hydration still work

Evidence: #471.

## WS-103 Published v2 is read `inferred`
- Given the v2 layer
- When the build runs
- Then catalog, latest, series.json, calendar and status are read and checked; briefs and topics are optional; no Parquet dependency remains

Evidence: #472; zohelo-data docs/published.md contract v2.

## WS-104 One chart figure `inferred`
- Given any chart outside the map
- When a page is built
- Then the chart is static SVG in the HTML with a table, source and licence line and a required link into zohelo BI

Evidence: #474.

## WS-105 Pages move to v2 keys with redirects `inferred`
- Given an old v1 indicator or removed page address
- When it is requested
- Then it redirects to the v2 page, /briefs or /; pages use v2 keys and definitions; /sources lists only sources that feed something

Evidence: #473.

## WS-106 Release briefs `inferred`
- Given briefs.json
- When the build runs
- Then /briefs, /briefs.xml and the indicator page show one rule-written dated sentence per KPI; no language model; without the file /briefs says so

Evidence: #475.

## WS-107 Topic pages `inferred`
- Given topics.json
- When the build runs
- Then /topics and /topics/<key> show headlines as links with outlet and time only, and the figures of linked KPIs; without the file there are no topic routes or navigation

Evidence: #476, O32, O33.

## WS-108 Home for the returning reader `inferred`
- Given briefs, calendar and optionally topics and research
- When home renders
- Then it shows dated blocks Na czasie, Nowe dane, Kluczowe liczby, Co dalej, research; no empty block in any combination; no products or chart of the day

Evidence: #477.

## WS-109 Research pieces `inferred`
- Given content/research/<slug>.pl.md
- When the build runs
- Then the piece is at /research/<slug>; with no piece there is no route or link

Evidence: #478.

## WS-110 Public window choices are recorded `inferred`
- Given the three answers of the owner
- When they are given
- Then each is a row in docs/decisions.md and affected issues are updated

Evidence: #479, #131.

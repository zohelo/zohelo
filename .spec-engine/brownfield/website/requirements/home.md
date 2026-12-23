# zohelo.com spec: Home page

Route / and /en. Source: zohelo 4c47cfd. Ids are shared across the site spec files (prefix WS-).

## WS-39 Home order `observed`
- Given the home page
- When it renders
- Then a hidden h1, then today strip, what changed, regional spotlight, chart of the day, products; a block without data is left out (what changed stays, with an empty text)

Evidence: src/App.tsx, src/routes/home.tsx.

## WS-40 Today strip `observed`
- Given published inflation, unemployment_rate, gdp_current_prices and population
- When the strip renders
- Then one tile each in that order under "Dziś w danych", linking to the indicator page; a missing one is skipped

Evidence: src/indicators/home.ts, TodayStrip.tsx.

## WS-41 Card anatomy `observed`
- Given a national latest value
- When a card is built
- Then it shows short name and measure, value, period in words (with "dane wstępne" when flagged), change against the named previous period coloured by good direction, the NBP target verdict for inflation, and the source name

Evidence: src/indicators/home.ts, editorial.ts, #411.

## WS-42 What changed block `observed`
- Given the gated change feed
- When home renders
- Then the 10 newest items show date, title, source and dataset, with a link to /changes; no items gives "Brak zmian w ostatnich 30 dniach."

Evidence: src/growth/HomeChanges.tsx, ChangesList.tsx.

## WS-43 Regional spotlight `observed`
- Given unemployment_rate with all 16 voivodeships ranked
- When home renders
- Then it lists the 3 highest and 3 lowest with links, a client-rendered map and a link to /regions; with fewer than 16 the block is absent. The block has no source line

Evidence: src/regions/HomeSpotlight.tsx, spotlight.ts, rankText.ts.

## WS-44 Chart of the day pick `observed`
- Given the national latest rows of all KPIs
- When the site is built
- Then candidates are fresh rows (daily and monthly up to 3 months, quarterly 6, annual 18); the newest calendar release of the last 7 days wins, else the newest change item, else the highest frequency then latest period; ties by a fixed headline order

Evidence: src/growth/chartOfDay.ts, homeChartOfDay.ts, #410.

## WS-45 Chart of the day headline `observed`
- Given the picked value and the previous one
- When the headline is written
- Then a rate says rise or fall in p.p. to the new value, a level says from-to, no previous value states the value, a provisional row says so; PL and EN

Evidence: src/growth/chartOfDay.ts.

## WS-46 Chart of the day block `observed`
- Given a pick
- When it renders
- Then headline, series chart after hydration with its data table, a source line naming the source of the picked value, and a link to the indicator; the drawn series may come from another source (see WS-55)

Evidence: src/growth/ChartOfDayBlock.tsx, src/routes/home.tsx; zohelo.com on 23 Dec 2026.

## WS-47 Products list `observed`
- Given the fixed product list
- When home renders
- Then five cards with status (Dostępne, Koncepcja, W budowie) and a link where the product has a page

Evidence: src/components/ProductsSection.tsx, src/content/productsData.ts.

## WS-48 Home structured data `observed`
- Given the home page
- When it renders
- Then it carries schema.org WebSite JSON-LD with the page address and language

Evidence: src/routes/home.tsx.

## Code paths

| Path | Requirements |
|---|---|
| `src/App.tsx` | WS-39 |
| `src/components/ProductsSection.tsx` | WS-47 |
| `src/content/productsData.ts` | WS-47 |
| `src/growth/ChangesList.tsx` | WS-42 |
| `src/growth/ChartOfDayBlock.tsx` | WS-46 |
| `src/growth/HomeChanges.tsx` | WS-42 |
| `src/growth/chartOfDay.ts` | WS-44, WS-45 |
| `src/growth/homeChartOfDay.ts` | WS-44 |
| `src/indicators/TodayStrip.tsx` | WS-40 |
| `src/indicators/editorial.ts` | WS-41 |
| `src/indicators/home.ts` | WS-40, WS-41 |
| `src/regions/HomeSpotlight.tsx` | WS-43 |
| `src/regions/rankText.ts` | WS-43 |
| `src/regions/spotlight.ts` | WS-43 |
| `src/routes/home.tsx` | WS-39, WS-43, WS-46, WS-48 |

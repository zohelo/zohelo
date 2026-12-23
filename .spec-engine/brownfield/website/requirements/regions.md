# zohelo.com spec: Regions and voivodeship profiles

/regions and /regions/<teryt>. Source: zohelo 4c47cfd. Ids are shared across the site spec files (prefix WS-).

## WS-59 Regions page `observed`
- Given published KPIs with voivodeship data
- When /regions renders
- Then a selector (unemployment first chosen), a client-rendered map and the ranking table; no data gives "Brak danych regionalnych."; no source line

Evidence: src/routes/regions.tsx, src/regions/kpiOptions.ts.

## WS-60 Ranking rules `observed`
- Given voivodeship rows of a KPI
- When they are ranked
- Then only the source with most voivodeship rows, only its latest period, value descending, equal values share a rank; the national value of the same source and period is attached

Evidence: src/regions/ranking.ts.

## WS-61 Ranking table `observed`
- Given a ranking
- When it renders
- Then rank, name linking to the profile, value with unit, provisional note, sortable, national value below

Evidence: src/regions/RankingTable.tsx.

## WS-62 Map `observed`
- Given a ranking and the geo file
- When the map renders
- Then regions are coloured by value, no-data regions in border colour, a click opens the profile; it is not pre-rendered

Evidence: src/components/MapChoropleth.client.tsx, src/regions/mapSpec.ts.

## WS-63 Voivodeship profile `observed`
- Given one of 16 TERYT codes
- When /regions/<teryt> renders
- Then a card per regional KPI with value, period, link, rank text and national value, then neighbouring voivodeships and a link back; other codes are 404; no source line

Evidence: src/routes/region.tsx, src/regions/profile.ts.

## WS-64 Rank wording `observed`
- Given a rank
- When it is written
- Then only when all 16 have values, with "highest value" for rank 1 and "lowest value" when no region is below

Evidence: src/regions/rankText.ts, #413.

## WS-65 Region names come from the geo file `observed`
- Given a region
- When its name is shown
- Then the geo file name is used, a fixed Polish list only when the region is missing; live names are upper case in Polish and TERC:14 reads "Makroregion województwo mazowieckie" in English

Evidence: src/regions/profile.ts regionName; https://zohelo.com/en/regions/14/.

## Code paths

| Path | Requirements |
|---|---|
| `src/components/MapChoropleth.client.tsx` | WS-62 |
| `src/regions/RankingTable.tsx` | WS-61 |
| `src/regions/kpiOptions.ts` | WS-59 |
| `src/regions/mapSpec.ts` | WS-62 |
| `src/regions/profile.ts` | WS-63, WS-65 |
| `src/regions/rankText.ts` | WS-64 |
| `src/regions/ranking.ts` | WS-60 |
| `src/routes/region.tsx` | WS-63 |
| `src/routes/regions.tsx` | WS-59 |

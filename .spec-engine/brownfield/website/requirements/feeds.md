# zohelo.com spec: Sources, changes, feeds and calendar

/sources, /changes, rss.xml, calendar.ics, citation. Source: zohelo 4c47cfd. Ids are shared across the site spec files (prefix WS-).

## WS-66 Sources page `observed`
- Given the gated catalog
- When /sources renders
- Then every shown source with register id, licence link, last load of the KPIs it feeds and those KPIs, sorted by name; cards under 768 px, table above. Sources feeding nothing are listed too

Evidence: src/routes/sources.tsx, src/dataPages/sources.ts.

## WS-67 Changes page `observed`
- Given the change feed
- When /changes renders
- Then all items newest first with the RSS link; a missing feed is an empty list, an invalid one fails the build

Evidence: src/routes/changes.tsx, src/growth/ChangesList.tsx.

## WS-68 RSS `observed`
- Given feed/changes.json
- When the build finishes
- Then rss.xml and en/rss.xml hold the 50 newest items (RSS 2.0, stable guid, date of the feed); no feed file, no RSS

Evidence: scripts/rss.ts, src/growth/rss.ts.

## WS-69 Release calendar file `observed`
- Given feed/calendar.ics
- When the build finishes
- Then calendar.ics is written without hidden events, other lines unchanged; absent file, no calendar

Evidence: scripts/calendar.ts, src/licenceGate.ts gateCalendar.

## WS-70 Calendar links `observed`
- Given a gated calendar with at least one event
- When home or an indicator page renders
- Then links to subscribe (webcal) and download the .ics show; with no events they are hidden

Evidence: src/components/SubscribeCalendar.tsx.

## WS-71 Citation line `observed`
- Given KPI name, source and access date
- When citation() is called
- Then it returns the PL or EN citation; no page shows it

Evidence: src/dataPages/citation.ts.

## Code paths

| Path | Requirements |
|---|---|
| `scripts/calendar.ts` | WS-69 |
| `scripts/rss.ts` | WS-68 |
| `src/components/SubscribeCalendar.tsx` | WS-70 |
| `src/dataPages/citation.ts` | WS-71 |
| `src/dataPages/sources.ts` | WS-66 |
| `src/growth/ChangesList.tsx` | WS-67 |
| `src/growth/rss.ts` | WS-68 |
| `src/routes/changes.tsx` | WS-67 |
| `src/routes/sources.tsx` | WS-66 |

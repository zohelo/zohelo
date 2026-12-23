# zohelo.com spec: Portfolio, design page and not-found

The remaining routes. Source: zohelo 4c47cfd. Ids are shared across the site spec files (prefix WS-).

## WS-72 Portfolio index `observed`
- Given the study files (none today)
- When /portfolio renders
- Then it lists studies if any, a "planned for Q1 2027" note and six planned themes

Evidence: src/routes/portfolio.tsx.

## WS-73 Case study pages `observed`
- Given content/portfolio/<slug>.<lang>.md
- When the build runs
- Then a route per language exists only when that language has a study; invalid frontmatter fails the build; the page shows dataset, licence, skills, dashboard link and text

Evidence: src/portfolio/studies.ts, src/routes/portfolio-study.tsx.

## WS-74 Design test page `observed`
- Given /design
- When it renders
- Then every token and component with light/dark switch, English sample texts; not in the navigation but in the sitemap

Evidence: src/routes/design.tsx.

## WS-75 Not-found page `observed`
- Given an unknown address
- When it is served
- Then a 404 text and home link in the address language, noindex, no canonical

Evidence: src/routes/not-found.tsx.

## WS-76 Illustrative badge `observed`
- Given a section with sample values
- When it uses the badge
- Then it reads "Illustrative values"; no page uses it today

Evidence: src/components/IllustrativeBadge.tsx.

## Code paths

| Path | Requirements |
|---|---|
| `src/components/IllustrativeBadge.tsx` | WS-76 |
| `src/components/SampleChart.client.tsx` | WS-74 |
| `src/portfolio/studies.ts` | WS-73 |
| `src/routes/design.tsx` | WS-74 |
| `src/routes/not-found.tsx` | WS-75 |
| `src/routes/portfolio-study.tsx` | WS-73 |
| `src/routes/portfolio.tsx` | WS-72 |

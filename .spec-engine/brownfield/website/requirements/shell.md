# zohelo.com spec: Shell, languages and page metadata

What every page has. Source: zohelo 4c47cfd. Ids are shared across the site spec files (prefix WS-).

## WS-30 One shell on every page `observed`
- Given any route
- When it renders
- Then it has a skip link to the content, header, content, footer and the sample banner when built from fixtures

Evidence: src/root.tsx.

## WS-31 Header navigation `observed`
- Given any page
- When the header renders
- Then the brand links home; Wskaźniki, Regiony, Zmiany, Źródła are linked and the current section has aria-current; under 768 px they sit behind a menu button

Evidence: src/components/Header.tsx.

## WS-32 Language by address `observed`
- Given a path
- When it is read
- Then /en and /en/... are English, all else Polish; the PL|EN switch links the same page in the other language; both dictionaries have the same keys

Evidence: src/i18n/index.ts, pl.ts, en.ts.

## WS-33 Footer `observed`
- Given any page
- When the footer renders
- Then it shows the brand, navigation, the founder line with the current year, a link to /sources followed by the names of the shown sources that feed a published KPI

Evidence: src/components/Footer.tsx, src/root.tsx, src/licenceGate.ts feedingSources.

## WS-34 Data date on every page `observed`
- Given the catalog generated_at
- When any page renders
- Then the footer shows it as "Dane z dd.mm.yyyy hh:mm" (EN "Data as of d Mon yyyy, hh:mm") in Warsaw time; an unreadable stamp shows nothing

Evidence: src/dataAsOf.ts, #470.

## WS-35 One page width `observed`
- Given header, footer and every main block
- When they render
- Then they use one container (max 1280 px, 16 px gutters on a phone)

Evidence: src/components/container.ts.

## WS-36 Page metadata `observed`
- Given a page with title and description
- When its head is built
- Then title is "<title> · zohelo" with description, canonical, hreflang pl, en, x-default, Open Graph and a summary Twitter card; there is no og:image and no favicon

Evidence: src/seo.ts.

## WS-37 Unexpected errors `observed`
- Given a render or load error
- When the error boundary catches it
- Then the page says "Something went wrong" with the message and a link home, in English for both languages

Evidence: src/root.tsx ErrorBoundary.

## WS-38 Light theme and tokens `observed`
- Given any page
- When it is styled
- Then data-theme is light; tokens come from @zohelo/design; several components still use literal colours

Evidence: src/root.tsx, src/index.css, docs/decisions.md D21.

## Code paths

| Path | Requirements |
|---|---|
| `src/App.tsx` | WS-30 |
| `src/components/Footer.tsx` | WS-33 |
| `src/components/Header.tsx` | WS-31 |
| `src/components/container.ts` | WS-35 |
| `src/dataAsOf.ts` | WS-34 |
| `src/i18n/en.ts` | WS-32 |
| `src/i18n/index.ts` | WS-32 |
| `src/i18n/pl.ts` | WS-32 |
| `src/index.css` | WS-38 |
| `src/licenceGate.ts` | WS-33 |
| `src/root.tsx` | WS-30, WS-33, WS-37, WS-38 |
| `src/seo.ts` | WS-36 |
| `src/site.config.ts` | WS-36 |

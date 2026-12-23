# zohelo.com spec: Build and pre-render

How source and published files become build/client. Source: zohelo 4c47cfd. Ids are shared across the site spec files (prefix WS-).

## WS-01 A static site in two languages `observed`
- Given any page
- When the site is built
- Then it is pre-rendered in Polish (/...) and in English (/en/...), with no server code at request time

Evidence: src/routes.ts, react-router.config.ts. Enforced by: build.

## WS-06 Build steps run in a fixed order `observed`
- Given a checkout with dependencies installed
- When `bun run build` runs
- Then it runs in order: design package build, fetch-published, react-router build, not-found, sitemap, rss, calendar, licence-check; a failing step stops the build

Evidence: package.json scripts.build.

## WS-07 Which pages are pre-rendered `observed`
- Given the pages list, the gated catalog and the study files
- When the pre-render path list is made
- Then it holds every entry of site.config pages in both languages, one page per published KPI of the gated catalog, the 16 voivodeship pages, one page per case study file, and /404 and /en/404

Evidence: react-router.config.ts, src/site.config.ts.

## WS-08 Unknown addresses answer 404 `observed`
- Given the pre-rendered /404 and /en/404
- When the build finishes
- Then they are moved to 404.html and en/404.html, and the build fails when either is missing

Evidence: scripts/not-found.ts.

## WS-09 Sitemap and robots `observed`
- Given the gated catalog
- When the build finishes
- Then sitemap.xml lists every page, KPI page and voivodeship page in PL and EN with trailing slash, hreflang pl, en and x-default; KPI entries carry lastmod from loaded_at; robots.txt allows all and names the sitemap. Case-study pages are not listed

Evidence: scripts/sitemap.ts.

## WS-10 Calendar is served as a calendar `observed`
- Given a built calendar.ics
- When a client requests /calendar.ics
- Then the response has Content-Type text/calendar; charset=utf-8

Evidence: public/_headers.

## WS-11 Dependencies are locked `observed`
- Given package.json and bun.lock
- When CI or deploy installs
- Then it uses bun 1.4.2 with --frozen-lockfile; weekly Dependabot PRs cover actions and bun (no major bumps)

Evidence: .github/workflows/check.yml, .github/dependabot.yml.

## Code paths

| Path | Requirements |
|---|---|
| `.github/dependabot.yml` | WS-11 |
| `.gitignore` | WS-11 |
| `bun.lock` | WS-11 |
| `package.json` | WS-06 |
| `public/_headers` | WS-10 |
| `react-router.config.ts` | WS-01, WS-07 |
| `scripts/not-found.ts` | WS-08 |
| `scripts/sitemap.ts` | WS-09 |
| `src/App.tsx` | WS-01 |
| `src/routes.ts` | WS-01 |
| `src/site.config.ts` | WS-07 |
| `tsconfig.json` | WS-06 |
| `vite.config.ts` | WS-06 |

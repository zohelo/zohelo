## Goal
zohelo.com has terms, privacy and imprint pages in Polish and English with licence lines generated from the catalogue and a content security policy.

## Requirements
- WS-101
- WS-102

## Files to change
- src/routes.ts
- src/site.config.ts
- src/components/Footer.tsx
- src/i18n/pl.ts
- src/i18n/en.ts
- public/_headers
- scripts/a11y.config.mjs

## New files
- src/routes/terms.tsx
- src/routes/privacy.tsx
- src/routes/imprint.tsx
- src/legal/config.ts
- tests/legalRoutes.test.tsx

## Scenarios
- S-WS-101-1 | Given a build from fixtures | When /terms is pre-rendered | Then its licence table has one row per shown source with the licence name, its url and attribution_text from the catalogue, and nothing hand-typed
- S-WS-101-2 | Given empty imprint fields | When the site is built | Then there is no /imprint page and no footer link to it
- S-WS-101-3 | Given filled imprint fields | When the site is built | Then /imprint and /en/imprint exist, are linked in the footer and listed in the sitemap
- S-WS-101-4 | Given /privacy | When it is opened | Then it states no accounts, forms, cookies or advertising, Cloudflare as processor, cookieless analytics, GDPR rights and UODO
- S-WS-102-1 | Given the deployed preview | When an indicator page loads in a browser | Then the CSP header is present, the chart draws and the console has no violation

## Severity
blocked-task

## Blocked by
- none

## Context
Hold: zohelo-data decision O39 (12 Nov 2026) stops development of zohelo.com. Do not start until the owner answers Q1 in questions.md. Absorbs #132 and #81; #134 becomes a section of /imprint. Licence of own texts and charts is one config value, default "all rights reserved; quoting with the source named" (stated in the issue; owner choice is Q3). The privacy and imprint need a controller name and contact: until given, the imprint stays off and privacy names no invented contact. Technical constraint the issue does not mention: React Router writes inline scripts and vega evaluates code, so a strict script-src breaks the page; use script hashes or inline allowance and vega's interpreter.

## Steps
1. Add the config object and the three routes, both languages.
2. Add them to site.config pages (imprint only when filled) and to the footer.
3. Add the CSP line to public/_headers.
4. Add the pages to a11y.config.mjs.

## Verify
- `bun install --frozen-lockfile && bun run lint && bun test && bun run build` exits 0
- tests/legalRoutes.test.tsx passes
- CSP checked on a branch preview

## Out of scope
- Cookie banner
- Legal advice wording

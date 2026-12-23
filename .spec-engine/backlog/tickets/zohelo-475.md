## Goal
Readers see one rule-written dated sentence for each new official figure on /briefs, in RSS and on the indicator page.

## Requirements
- WS-106
- WS-03

## Files to change
- src/routes.ts
- src/site.config.ts
- src/routes/indicator.tsx
- scripts/rss.ts
- src/growth/rss.ts
- scripts/licence-check.ts
- scripts/a11y.config.mjs

## New files
- src/briefs/sentence.ts
- src/routes/briefs.tsx
- tests/briefSentence.test.ts
- tests/briefsRoute.test.ts

## Scenarios
- S-WS-106-1 | Given a HICP brief of 3.1 for October, down 0.3 pp, lowest since March 2025 | When the Polish sentence is written | Then it reads "Inflacja HICP w październiku: 3,1% r/r, o 0,3 p.p. mniej niż we wrześniu; najniżej od marca 2025."
- S-WS-106-2 | Given a brief with flag p | When a sentence is written | Then it says "dane wstępne" / "preliminary"
- S-WS-106-3 | Given a brief without a previous value | When a sentence is written | Then it states the value only, with no change
- S-WS-106-4 | Given briefs.json | When the build runs | Then /briefs lists newest released_at first, Poland before EU-27, each linking to its indicator and naming the source as automatic text; /briefs.xml is valid RSS 2.0 in PL and EN
- S-WS-106-5 | Given no briefs.json | When the build runs | Then /briefs says briefs start with the next release and the build passes
- S-WS-03-1 | Given a brief of a hidden source | When the build runs | Then it is not shown

## Severity
blocked-task

## Blocked by
- #472

## Context
Hold: zohelo-data decision O39 (12 Nov 2026) stops development of zohelo.com. Do not start until the owner answers Q1 in questions.md. Change units pp, diff and % and the extreme rules are defined in zohelo-data docs/published.md "briefs.json". That document says zohelo BI writes the sentences; the site writes its own here.

## Steps
1. Write sentence.ts with a test per rule in both languages.
2. Add the route, the feed and the indicator line.

## Verify
- `bun install --frozen-lockfile && bun run lint && bun test && bun run build` exits 0

## Out of scope
- Any language model
- E-mail delivery

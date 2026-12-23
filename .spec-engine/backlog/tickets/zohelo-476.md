## Goal
Topic pages show what is being said beside what the data says, only when topics.json exists.

## Requirements
- WS-107
- WS-03

## Files to change
- src/routes.ts
- src/site.config.ts
- react-router.config.ts
- scripts/sitemap.ts
- src/components/Header.tsx
- scripts/a11y.config.mjs

## New files
- src/routes/topics.tsx
- src/routes/topic.tsx
- tests/topics.test.tsx

## Scenarios
- S-WS-107-1 | Given the topics fixture | When the build runs | Then /topics lists each period with rank, name and trend and /topics/<key> exists for every listed topic in PL and EN
- S-WS-107-2 | Given a topic page | When it renders | Then up to 5 headlines show as direct links with outlet, time and language and no other outlet text
- S-WS-107-3 | Given a topic whose KPIs are absent or all hidden | When it renders | Then headlines show with "Nie mamy jeszcze wskaźnika dla tego tematu" and no figure
- S-WS-107-4 | Given no topics.json | When the build runs | Then there are no topic routes or navigation entry and the build passes
- S-WS-03-1 | Given a topic whose KPI source has an unresolved licence | When the build runs | Then no value of that source appears on the topic page

## Severity
blocked-task

## Blocked by
- #472
- #474

## Context
Hold: zohelo-data decision O39 (12 Nov 2026) stops development of zohelo.com. Do not start until the owner answers Q1 in questions.md. Live only after the owner sets topics.publish in zohelo-data (O32). The issue's "why hot" line has no defined wording rule: left out (Q5).

## Steps
1. Add the two routes, registered only when the file exists.
2. Add the navigation entry.

## Verify
- `bun install --frozen-lockfile && bun run lint && bun test && bun run build` exits 0

## Out of scope
- The "why hot" line
- Ranking logic

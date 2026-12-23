## Goal
The brand reads "zohelo" everywhere on the site.

## Requirements
- WS-93

## Files to change
- src/i18n/pl.ts
- src/i18n/en.ts
- tests/shellNav.test.tsx
- tests/shellModules.test.tsx

## New files
- none

## Scenarios
- S-WS-93-1 | Given any page in PL or EN | When header and footer render | Then they read "zohelo" and "zohelo.com", never "Zohelo"

## Severity
cosmetic

## Blocked by
- none

## Context
Hold: zohelo-data decision O39 (12 Nov 2026) stops development of zohelo.com. Do not start until the owner answers Q1 in questions.md. This gap has no issue. The `check` workflow requires every PR to close an open Task or Bug, so an issue must exist first (O45 limits new issues; see questions.md Q2). D31 binding rule; the dictionaries still say "Zohelo". D31 predates O27, which changes only zohelo BI.

## Steps
1. Change brand and site strings.

## Verify
- `bun install --frozen-lockfile && bun run lint && bun test && bun run build` exits 0

## Out of scope
- Logo drawing

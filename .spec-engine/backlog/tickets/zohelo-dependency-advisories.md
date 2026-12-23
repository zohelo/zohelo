## Goal
bun audit reports no high or critical advisory.

## Requirements
- WS-96

## Files to change
- package.json
- bun.lock
- packages/design/package.json

## New files
- none

## Scenarios
- S-WS-96-1 | Given the lockfile | When `bun audit` runs | Then no high or critical advisory is listed
- S-WS-96-2 | Given the updated versions | When check runs | Then it passes

## Severity
none

## Blocked by
- none

## Context
Hold: zohelo-data decision O39 (12 Nov 2026) stops development of zohelo.com. Do not start until the owner answers Q1 in questions.md. On 23 Dec 2026: vite 6.4.5 (critical, dev server exposed on 0.0.0.0 by `bun run dev`), ws 8.21.0 (high, via wrangler). Open Dependabot PR #490 already moves vite to 6.4.6 and wrangler to 4.173.1: review and merge it first, then re-run the audit. #490 is a Dependabot PR, so it needs no linked issue.

## Steps
1. Merge or redo #490.
2. Run bun audit.

## Verify
- `bun install --frozen-lockfile && bun run lint && bun test && bun run build` exits 0
- `bun audit` shows no high or critical

## Out of scope
- Major upgrades

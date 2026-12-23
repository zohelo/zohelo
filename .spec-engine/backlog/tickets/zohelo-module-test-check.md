## Goal
The Y2 count reports modules that no test imports, and the design page has a test.

## Requirements
- WS-95

## Files to change
- .spec-engine/audit/site_facts.py
- .spec-engine/brownfield/website/gaps.md

## New files
- tests/designRoute.test.ts

## Scenarios
- S-WS-95-1 | Given a test importing only "@zohelo/design" | When site_facts.py runs | Then src/routes/design.tsx is still reported as untested
- S-WS-95-2 | Given the new design route test | When the script runs | Then Y2 missing is 0

## Severity
none

## Blocked by
- none

## Context
Hold: zohelo-data decision O39 (12 Nov 2026) stops development of zohelo.com. Do not start until the owner answers Q1 in questions.md. This gap has no issue. The `check` workflow requires every PR to close an open Task or Bug, so an issue must exist first (O45 limits new issues; see questions.md Q2). Mandatory element Y2 is confirmed, and the current check reports 0 missing wrongly. If /design is removed by #473 the test goes with it.

## Steps
1. Resolve relative import paths instead of matching file names.
2. Add the test.
3. Regenerate gaps.md.

## Verify
- `python3 .spec-engine/audit/site_facts.py . .spec-engine/brownfield/website` reports Y2 0

## Out of scope
- Coverage percentages

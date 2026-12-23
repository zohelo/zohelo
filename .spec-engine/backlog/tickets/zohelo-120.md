## Goal
A pull request cannot be merged into main while the check fails.

## Requirements
- WS-99

## Files to change
- none

## New files
- none

## Scenarios
- S-WS-99-1 | Given a ruleset on main requiring "check" | When a PR with a failed check is merged | Then GitHub refuses
- S-WS-99-2 | Given the ruleset | When `gh api repos/zohelo/zohelo/rules/branches/main` runs | Then it lists required_status_checks

## Severity
blocked-task

## Blocked by
- none

## Context
Hold: zohelo-data decision O39 (12 Nov 2026) stops development of zohelo.com. Do not start until the owner answers Q1 in questions.md. On 23 Dec 2026 the rules list is empty and main is unprotected. An automated build line needs this gate. Owner or an admin step; the Finnhub secret removal in the issue cannot be checked from a session.

## Steps
1. Create the ruleset.
2. Remove the old secret if listed.

## Verify
- The rules call lists required_status_checks

## Out of scope
- Required reviews

## Goal
The owner's three public-window choices are recorded as decisions.

## Requirements
- WS-110

## Files to change
- docs/decisions.md

## New files
- none

## Scenarios
- S-WS-110-1 | Given the owner answered Q3, Q4 and Q7 | When the answers are recorded | Then docs/decisions.md has one row for each with date and "owner", and #471, #474 and #131 reflect them

## Severity
none

## Blocked by
- none

## Context
Hold: zohelo-data decision O39 (12 Nov 2026) stops development of zohelo.com. Do not start until the owner answers Q1 in questions.md. Owner step: the answers are Q3, Q4 and Q7 in questions.md. Absorbs #131.

## Steps
1. Add the rows.
2. Update the affected issues.

## Verify
- The three rows exist

## Out of scope
- Code changes

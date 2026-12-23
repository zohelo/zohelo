## Goal
Release design-v1.0.0 exists with its tarball.

## Requirements
- WS-98

## Files to change
- none

## New files
- none

## Scenarios
- S-WS-98-1 | Given main with version 1.0.0 | When design-release runs with version 1.0.0 | Then https://github.com/zohelo/zohelo/releases/download/design-v1.0.0/zohelo-design-1.0.0.tgz answers 200

## Severity
none

## Blocked by
- none

## Context
Hold: zohelo-data decision O39 (12 Nov 2026) stops development of zohelo.com. Do not start until the owner answers Q1 in questions.md. No release exists. No repo depends on the package today (zohelo BI uses its own template), so this unblocks nothing until one does. The changelog has an Unreleased section that this build includes: note it in the release.

## Steps
1. Run the Design release workflow on main.
2. Check the asset URL.

## Verify
- `curl -sIL -o /dev/null -w "%{http_code}" <asset url>` prints 200

## Out of scope
- Adoption in other repos

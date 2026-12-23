## Goal
Cloudflare Web Analytics counts visits to zohelo.com.

## Requirements
- WS-100

## Files to change
- none

## New files
- none

## Scenarios
- S-WS-100-1 | Given Web Analytics enabled on the Pages project | When a browser opens https://zohelo.com/ | Then a request to static.cloudflareinsights.com is made

## Severity
annoyance

## Blocked by
- none

## Context
Hold: zohelo-data decision O39 (12 Nov 2026) stops development of zohelo.com. Do not start until the owner answers Q1 in questions.md. Owner click: Cloudflare dashboard, Workers & Pages, zohelo, Metrics, Web Analytics, Enable. A plain curl on 23 Dec 2026 showed no beacon; confirm in a browser before closing.

## Steps
1. Owner enables it.
2. Agent checks in a browser.

## Verify
- The beacon request is seen

## Out of scope
- Custom events

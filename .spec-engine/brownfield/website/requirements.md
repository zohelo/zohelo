# zohelo.com: baseline requirements (draft)

Module: the whole brand website. Setup and structure are in `README.md` and `docs/`, and are not repeated here.
Tags: `observed` (seen in code or files), `inferred`, `confirmed` (owner). Counts are in `inventory.md` and
`gaps.md`. The site was not opened for this audit.

## WS-01 A static site in two languages `observed`
- Given any page
- When the site is built
- Then it is pre-rendered in Polish and in English

Evidence: `src/routes.ts`, `react-router.config.ts`. Enforced by: build.

## WS-02 Only published data `observed`
- Given the data platform's published files
- When the site is built for production
- Then it uses them, shows a page only for a KPI whose status is `published`, and fails without them

Evidence: `scripts/fetch-published.ts` (`--require`), `react-router.config.ts`. Enforced by: deploy. When the data
platform derives KPI status by script (zohelo-data decision of 22 Dec 2026), the number of KPI pages will grow.

## WS-03 No licence, no number `observed`
- Given a source whose licence is unresolved or missing
- When the site is built
- Then none of its numbers is on it

Evidence: `src/licenceGate.ts`, `scripts/licence-check.ts`. Enforced by: build.

## WS-04 Rebuilt on a timetable `observed`
- Given published data that changed
- When the next scheduled deploy runs (four times a day)
- Then the site shows it

Evidence: `.github/workflows/deploy.yml`. A failed or cancelled scheduled deploy opens or comments on an `alert` issue (Y3). Before that alert
existed, 21 of the scheduled runs in the last 100 deploy runs failed, up to 21 Dec (`observed` through the GitHub API).

## WS-05 Every change is checked before merge `observed`
- Given a pull request
- When it is checked
- Then workflow lint, type check, unit tests, build and the accessibility check run

Evidence: `.github/workflows/check.yml`. Enforced by: workflow.

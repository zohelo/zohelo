# zohelo.com spec: Deploy, checks and repository rules

Workflows, deploy, alerts, accessibility gate, repository policy. Source: zohelo 4c47cfd. Ids are shared across the site spec files (prefix WS-).

## WS-04 Rebuilt on a timetable `observed`
- Given published data that changed
- When the next scheduled deploy runs (05:40, 09:40, 13:40, 18:40 UTC)
- Then the site shows it

Evidence: .github/workflows/deploy.yml. Enforced by: workflow.

## WS-05 Every change is checked before merge `observed`
- Given a pull request
- When the check workflow runs
- Then action pins, workflow lint, linked task (the PR must close an open Task or Bug that is not verify-only), backlog files, type check, unit tests, build and the accessibility check run. The check is not required by any branch rule

Evidence: .github/workflows/check.yml; zohelo-data ops/backlog_sync.py pr-check; GitHub rules of main are empty.

## WS-19 Deploy on merge, preview by hand `observed`
- Given a push to main, a schedule or a manual run
- When Deploy zohelo.com runs
- Then it type-checks, fetches (with --require on main), builds, sets up Cloudflare and deploys build/client to project zohelo; a manual run on a branch gives a preview; runs of one branch do not overlap

Evidence: .github/workflows/deploy.yml.

## WS-20 Cloudflare setup is code `observed`
- Given a deploy
- When cloudflare-setup runs
- Then it creates the Pages project if absent and sets the compatibility date; on main it attaches zohelo.com and www and points their records at the project, printing old values; mail records are not touched

Evidence: scripts/cloudflare-setup.ts.

## WS-21 Smoke check and release `observed`
- Given a finished deploy
- When the check step runs
- Then it fails unless the deployment answers 200 with the text "Polska w danych"; it runs after the build is already live; a push to main also creates a site-<date> GitHub release

Evidence: .github/workflows/deploy.yml.

## WS-22 A failed scheduled rebuild raises an alert `observed`
- Given a scheduled run that failed or was cancelled
- When it ends
- Then an issue "Scheduled rebuild failed: zohelo.com" (label alert) is opened, or commented on while open

Evidence: .github/workflows/deploy.yml job alert; mandatory element Y3.

## WS-23 Actions are pinned `observed`
- Given a workflow using an action by tag
- When the check runs
- Then it fails; every action is a 40-character SHA with a version comment

Evidence: scripts/check-pins.sh.

## WS-24 Accessibility gate `observed`
- Given the built pages listed in a11y.config.mjs (every route PL and EN, the 404s, case studies, the mobile menu)
- When a11y.mjs runs at 1440 and 390 px with WCAG 2.0-2.2 A and AA rules
- Then it fails on a serious or critical element not in the baseline, on a page that did not load, or on a baseline entry without a bug

Evidence: scripts/a11y.mjs, scripts/a11y.config.mjs.

## WS-25 Known violations are listed `observed`
- Given scripts/a11y-baseline.json
- When the check runs
- Then listed elements pass; fixed ones are only reported as a notice. At 4c47cfd the file still lists elements that no longer fail (all target-size entries) and cites bugs closed as duplicates of #435

Evidence: scripts/a11y-baseline.json; local run of a11y.mjs on 23 Dec 2026.

## WS-26 Merged branches are deleted `observed`
- Given a merged pull request, or Monday
- When branch cleanup runs
- Then branches that are the head of a merged PR with no newer commit and no open PR are deleted; main is never touched

Evidence: .github/workflows/branch-cleanup.yml.

## WS-27 Design package release `observed`
- Given a manual run on main with a version
- When design-release runs
- Then it fails unless the version equals packages/design/package.json, then attaches the packed tarball to release design-v<version>. No such release exists at 23 Dec 2026

Evidence: .github/workflows/design-release.yml; GitHub releases list.

## WS-28 Spec facts are generated `observed`
- Given a zohelo checkout
- When site_facts.py runs
- Then it writes the inventory and the Y1-Y4 gap table. Its Y2 test matches by file name, so `@zohelo/design` counts as a test of src/routes/design.tsx, which no test imports

Evidence: .spec-engine/audit/site_facts.py, .spec-engine/brownfield/website/gaps.md.

## WS-29 Ownership and reporting rules `observed`
- Given the repository
- When someone reuses it or reports a flaw
- Then code is all rights reserved, data stays under source terms, and vulnerabilities go through GitHub private reporting with a 7-day acknowledgement

Evidence: COPYRIGHT, .github/SECURITY.md.

## Code paths

| Path | Requirements |
|---|---|
| `.github/SECURITY.md` | WS-29 |
| `.github/backlog/areas.yaml` | WS-05 |
| `.github/workflows/branch-cleanup.yml` | WS-26 |
| `.github/workflows/check.yml` | WS-05 |
| `.github/workflows/deploy.yml` | WS-04, WS-19, WS-21, WS-22 |
| `.github/workflows/design-release.yml` | WS-27 |
| `.spec-engine/audit/site_facts.py` | WS-28 |
| `COPYRIGHT` | WS-29 |
| `README.md` | WS-29 |
| `scripts/a11y-baseline.json` | WS-25 |
| `scripts/a11y.config.mjs` | WS-24 |
| `scripts/a11y.mjs` | WS-24 |
| `scripts/check-pins.sh` | WS-23 |
| `scripts/cloudflare-setup.ts` | WS-20 |

# Input: review of zohelo.com

Reviewed 27 Dec 2026 at commit 08a0a6b. Step 1 of `LIFECYCLE.md` for an existing product: this review takes the place of the brief. It says what
the product is for, what it holds, what it does today, what was wished for, decided, rejected and found broken. It writes no requirement and
proposes nothing. zohelo.com is described on its own; the published files it reads are described as an outside source.

**What was read.** All files by script, and all 11 areas of the behaviour record ([brownfield](../../brownfield/)). The text of all 87 open issues.
Of the 228 closed issues the titles, the text of the closed epics and of the issues of the last weeks of work, and by script every line that states a word of
the owner. The titles of the pull requests. All documents in `docs/` and the text of the two design prototypes. The specification "public window" of 11 Nov 2026, whose
content is in the issues #469 to #479 (named below as "window"), and the owner's direction paper of the same day ("direction"); both are kept outside the repository.
Nine pages of the live site were opened on 27 Dec 2026, on a wide screen.

## 1. The product in one paragraph

zohelo.com is the public website of zohelo, "Polska w danych". Anyone can read there, without signing in, what official public data say about Poland: one page per
indicator, one per voivodeship, a list of sources, in Polish and English. It is a set of ready pages without a server part, built again from the published files four times a
day. The window of 11 Nov 2026 wants more: the site should say every day what the newest figures show and what people talk about, in sentences written by rules, with nobody on duty.

## 2. Who it is for and which problem it solves

| Who | What they need | Where it is said |
| :--- | :--- | :--- |
| Journalists and commentators | a correct figure with its source and a sentence they can quote, fast | window; `docs/design/research.md` 1 |
| Curious readers, who come from a search or a shared link, often on a phone | one topic in plain words | window; `docs/portfolio/zohelo-growth.md` |
| Business readers | context for decisions; from here into the BI portal | window |
| Readers on the day of a release | the new number, against last month and last year, and the date of the next one | `docs/design/research.md` 1 |
| People in regions and local government | how a voivodeship stands against Poland and its neighbours | `docs/design/research.md` 1, #35 |
| The owner | a site that runs without him, and a place for his own research when a piece is ready | direction, #478 |

It is not for analysts who want to cut data in many ways; they are sent to the BI portal (window).

The problem: GUS, NBP and Eurostat publish numbers, but not in a form people find by search, understand at a glance and pass on (`docs/portfolio/zohelo-growth.md`).

## 3. What the repository holds

- .github/SECURITY.md | how to report a security problem
- .github/backlog | the generated backlog: areas and 22 epics
- .github/dependabot.yml | weekly update proposals for packages
- .github/workflows | four workflows: check, deploy, release of the design package, branch cleanup
- .gitignore | files kept out of the repository
- .spec-engine/audit | script that counts pages, tests and links for the behaviour record
- .spec-engine/backlog | verdict on every open issue, open questions, 21 draft tickets of 23 Dec
- .spec-engine/brownfield | what each area does today (WS-01 to WS-88), what issues ask for (WS-89 to WS-110), and the mandatory elements the owner confirmed
- COPYRIGHT | all rights reserved
- README.md | the site on half a page
- bun.lock | exact versions of all packages
- design/prototypes/editorial | direction A of the design round of Nov 2026, never shipped
- design/prototypes/instrument | direction B of the same round, never shipped
- docs/README.md | list of the documents shared by all products
- docs/architecture | the architecture of this site: today, target, gap, checks
- docs/architecture.md | the products and platforms together
- docs/credentials.md | names and meaning of the organisation's variables and secrets, no values
- docs/decisions.md | three decisions that concern only this site
- docs/design | research for the design of the three products, 2 Nov 2026
- docs/infrastructure.md | hosting, addresses, sign-in, costs
- docs/portfolio | four briefs on possible products: growth, journal, reports, research
- docs/runbooks.md | step by step: deploy, roll back, change a credential
- fixtures/published | made-up published files for local work and checks
- package.json | commands and packages
- packages/design | colours, type, formats, components and chart styles; used only by this site
- public/_headers | headers of the calendar file
- react-router.config.ts | list of the pages that are built ahead
- scripts/a11y-baseline.json | accessibility faults that are known and let through
- scripts/a11y.config.mjs | pages the accessibility check opens
- scripts/a11y.mjs | the accessibility check
- scripts/calendar.ts | writes the calendar file
- scripts/check-pins.sh | refuses actions without a fixed version
- scripts/cloudflare-setup.ts | sets up the site's project and addresses at Cloudflare
- scripts/fetch-published.ts | brings the published files before a build
- scripts/licence-check.ts | refuses a build that holds anything of a source without terms
- scripts/not-found.ts | puts the not-found pages in their place
- scripts/rss.ts | writes the news feed
- scripts/series-fixture.ts | writes made-up series
- scripts/sitemap.ts | writes the list of pages for search engines
- src/App.tsx | order of the blocks of the home page
- src/components | header, footer, charts, map, list of products, calendar links, banner for made-up data
- src/content | text of the list of products
- src/dataAsOf.ts | date of the data in the footer
- src/dataPages | model of the page on sources, text of a citation
- src/growth | chart of the day, list of changes, news feed
- src/i18n | words of the frame in Polish and English
- src/index.css | styles
- src/indicators | tiles, series, units, definitions and sources of indicator pages
- src/licenceGate.ts | the rule that hides sources without terms of use
- src/portfolio | reader of case studies; there are none
- src/published.ts | reader of the published files, old form (v1)
- src/regions | ranking, profile, map and spotlight of voivodeships
- src/root.tsx | frame of every page, error page
- src/routes | the 11 pages
- src/routes.ts | addresses of the pages
- src/seo.ts | title, description and data for search engines
- src/site.config.ts | name of the site and list of pages
- src/types.ts | forms of the data
- tests | 51 files of tests and their made-up data
- tsconfig.json | compiler settings
- vite.config.ts | build settings

## 4. What it does today

| Area | Today | Record |
| :--- | :--- | :--- |
| Build and data | ready pages in two languages, 5 indicators in the made-up set and 6 on the live site, from published files of the old form; a build without them fails | WS-01, WS-02, WS-06 to WS-18 |
| Licence gate | nothing of a source without settled terms is shown; checked after each build | WS-03, WS-15, WS-16 |
| Frame | header with four links, two languages, footer with the date of the data, titles and descriptions; no picture for shared links, no icon | WS-30 to WS-38 |
| Home | four figures, what changed, voivodeships, chart of the day, list of products | WS-39 to WS-48 |
| Indicators | list by subject; per indicator value, chart, table, ranking of voivodeships, source line; a definition only for inflation | WS-49 to WS-58 |
| Regions | map and ranking, 16 profiles with neighbours | WS-59 to WS-65 |
| Sources, changes, feeds | list of sources with licence, list of changes, RSS, calendar file | WS-66 to WS-71 |
| Other pages | portfolio without a piece, test page of the design, not-found page | WS-72 to WS-76 |
| Design package | colours, type, number formats, five components, six chart kinds | WS-77 to WS-88 |
| Deploy and checks | on each merge and four times a day; alert when a planned run fails; pages checked for accessibility | WS-04, WS-05, WS-19 to WS-29 |

**Seen on the live site on 27 Dec 2026:**

- The chart of the day has the headline "bez zmian, 3,7 % (lis 2026)" and draws yearly values since the 1970s that reach almost 600 %. Its source line says Eurostat.
- The page on inflation draws the same series under a figure of Eurostat and names the World Bank.
- The profile of Mazowieckie gives Poland 37 332 510 people; the home page gives 36,5 mln.
- That profile holds two figures; #35 wanted at least six.
- "Co się zmieniło" says that nothing changed in 30 days, on the home page and on its own page. The feed and the calendar file are empty.
- Names of voivodeships stand in capital letters. The name of the site is written "Zohelo"; the rule of the design is "zohelo" (D31).
- The home page has no visible title and lists products "Koncepcja" that do not exist.
- There are no terms, no privacy page and no imprint: `/terms` answers 404. No link leads to the BI portal.
- Code and styles sent with a page: 462 to 465 kB packed on pages with a chart, 162 kB on a page without. The chart part alone is 296 kB.

## 5. Goals, ideas and wishes found

**The public window** (window, 11 Nov 2026; owner's direction of 10 and 11 Nov). A returning reader sees first, each with a date:

1. "Na czasie": three to five topics people talk about, each with its main figure, one sentence from the data and two or three headlines as links (#476, O32, O33).
2. "Nowe dane": the newest figures, one sentence each, written by rules (#475).
3. "Kluczowe liczby": six figures (#477).
4. "Co dalej": the next five releases (#477).
5. The newest piece of the owner's research, only when there is one (#478).

Also asked for there: reading the new form of the published files with 63 instead of 7 indicators (#472, #473); the chart as a picture in the page itself, with table, source, licence
and a link into the BI portal (#474); terms, privacy and imprint (#471); old addresses lead to new ones (#473). Every page must be complete when topics, sentences or research are missing.

**Older wishes, not built:**

- Indicators: 20 headline indicators with definition, regions, dataset and download (#30); one indicator page per search query, with value and period in the title (`docs/portfolio/zohelo-growth.md`).
- Regions: at least six indicators per voivodeship with source (#35); counties and communes later (list of products).
- A picture per indicator and region for shared links, with value, source and date (#95); a page of cards the owner posts by hand (`docs/portfolio/zohelo-growth.md`).
- A page with the calendar of releases, filters by source and subject, and one entry to take into one's own calendar (#23, #48, #49).
- A newsletter on Mondays, made by rules, with sign-up (#31, #70 to #72).
- Counting visits without cookies (#26, #60, #112).
- Downloads with licence and citation (#24, #50, #418 to #420, #422). Given up on 11 Nov: data export belongs to the BI portal (#469).
- A page about the owner and case studies (#37, #38, #87, #90, #134). Replaced in the window by research pieces (#478).
- One header and one design for the three products, a logo and an icon (#25, #93, #105 to #107, #140, #350).
- Stories per release (journal), reports per place, research data sets, earning money (`docs/portfolio/`; #227 to #230, #268, #270 to #284, #363 to #365). Each waits for a decision of the owner.
- Dark appearance, once the components use the shared colours (D21).
- Site fresh within one cycle after the data change; every page readable without scripts; a limit on the weight of a page (`docs/architecture/zohelo-com.md`).

## 6. Rules and limits already decided

| Decision | Where |
| :--- | :--- |
| zohelo.com stays a site of its own | owner, O27 |
| Headlines only as links with outlet and time, never text of an article; topics ranked by rules; shown only after at least two weeks of internal ranking | owner, O32, O33 |
| Nothing of a source without settled terms of use; NBP figures wait for the answer of NBP | owner, 14 Oct 2026; #469, O37 |
| Every indicator from every source that publishes it; none swapped for another | owner, O31 |
| Old form of the published files: only indicators with status "published" | O37 |
| Rules write what is published, not AI | owner's direction, 11 Nov 2026 |
| Nothing has a rhythm that needs the owner; his name stands only on his own research | owner's direction, 11 Nov 2026 |
| Owner's name for the analyst portfolio | owner, O5 |
| Code all rights reserved | owner, #125 |
| No cookies, no advertising, no accounts | #26, #471 |
| Data export belongs to the BI portal | #469 |
| Design "editorial instrument": serif titles, one accent colour, colour by meaning, a table behind every chart, no smoothing | D31; for zohelo-bi replaced by its own design (O27) |
| Rules for numbers: name the kind of change, percentage points for rates, period and release date apart, first estimates marked, no "because" | `docs/design/research.md` 4 |
| Light appearance only, for now; charts drawn after the page has loaded | D21, D25; D31 asks for charts as ready pictures |
| Mandatory elements Y1 to Y6: every page in the accessibility check, every module with a test, an alert for a failed rebuild, working links in documents, licence rules in the build, checks before a merge | owner, 22 Dec 2026, `.spec-engine/brownfield/mandatory-elements.md` |
| Each repository documents itself | owner, O42 |
| Development of zohelo.com stopped since 12 Nov 2026 | owner, O39. On 26 Dec 2026 the owner asked for the full specification and backlog of all three products; building again was not decided |

## 7. Tried, replaced or rejected

- The first site was one page of samples: a market ticker, invented articles with invented authors, a contact form that sent nothing, downloads that did not exist. All removed between 28 Oct and 3 Nov (#128, #212, #341, #339, #421, #451).
- A source of stock prices was removed because its terms do not allow public use (#33, #122).
- Two design directions were built as prototypes and scored; a third, made of both, was chosen (#346 to #349, #398, D31).
- The chart of the day first took the largest change; it showed old yearly values, so the newest release leads since 10 Nov (#410).
- Files to download were built and removed (#366, #469).
- Display advertising was advised against (`docs/portfolio/zohelo-growth.md`).
- Stories written by AI: the brief exists, the window makes them unnecessary for now (#268, #475).
- The shared design package was meant for three products; only this site uses it (WS-88).

## 8. What broke, and what keeps breaking

| What | Evidence |
| :--- | :--- |
| Made-up values shown as real under the name of Eurostat | #302 |
| A figure from one source above a chart from another | #412, repaired on 10 Nov for inflation; seen again on 27 Dec, WS-55 |
| Two different totals for Poland on two pages | §4, WS-60 |
| Names and signs from the data shown raw: codes, capital letters, dates as 2026-11, units as keys | #357, #388, #404, #411, #448, WS-52, WS-65 |
| Blocks that stay empty: what changed, calendar | #305, #481, §4 |
| Deploys stopped by one missing file | #267, #288, #298 |
| Pages wider than a phone | #357, #404, #406 |
| Contrast and names for screen readers; the same faults on every page, let through by a list | #332, #433, #435 to #445, WS-25 |
| Page and tests use a copy of the published form that falls behind | #461, WS-18 |
| A bad build is seen only after it is live | WS-21, `docs/architecture/zohelo-com.md` G1 |
| Package faults: one critical, one high on 23 Dec | WS-96 |

## 9. Open issues

All 87, with what each one still holds. The verdict of 23 Dec is in `.spec-engine/backlog/issue-audit.tsv`.

- #19 | container of the area site and content
- #20 | container of the area design system
- #21 | container of the area growth
- #22 | container of the area platform
- #23 | calendar of releases as a page with filters; only the calendar file exists
- #24 | page on sources exists; the page with downloads was given up (#469)
- #25 | shared design package, first version; components exist, no release
- #26 | counting visits without cookies; waits for one click of the owner
- #28 | chart of the day; exists, to be replaced by sentences on new figures (#475, #477)
- #29 | list of changes and news feed; exist, but the list is empty
- #30 | 20 headline indicators; the live site has 6
- #31 | newsletter on Mondays; nothing built
- #33 | safer repository; only the protection of main is open
- #34 | true content and legal pages; the legal pages are missing
- #37 | page about the owner; replaced in the window by #478 and #471
- #38 | case studies; replaced in the window by research pieces (#478)
- #39 | many pages, two languages, search engines; built except the shared header and the pictures for links
- #42 | Eurostat on the site; generic, comes with the new form of the files
- #43 | World Bank on the site; same as #42
- #44 | NBP on the site; waits for the terms of NBP
- #45 | GUS BDL on the site; same as #42
- #46 | GUS DBW on the site; same as #42
- #48 | the page of #23
- #49 | one entry to take into one's own calendar; not built
- #50 | downloads; given up (#469)
- #55 | core components of the design package; exist
- #56 | logo and icon; not built
- #58 | release of the design package; not done
- #59 | use of the design package by the other products; out of date, zohelo-bi has its own design
- #60 | same as #26
- #68 | list and page template of indicators; exist, to be rebuilt on the new form (#473)
- #70 | provider and sender of the newsletter; not decided
- #71 | sign-up for the newsletter; not built
- #72 | the Monday letter; not built
- #76 | checks before a merge; only the protection of main is missing
- #80 | no false claims; done
- #81 | legal pages; not built, same as #471
- #87 | pages about the owner and portfolio; portfolio is an empty page
- #90 | three case studies; none written
- #93 | shared header and footer; not built
- #95 | pictures for shared links; not built
- #105 | shared header with a switch between the products; not built
- #106 | choice of a logo; the design has a word mark since D31
- #107 | logo files and icon; not built
- #111 | first release of the design package; not done
- #112 | the click that turns on counting of visits; the owner's
- #120 | protection of main; a setting only the owner can change
- #129 | real contact link instead of the form; the form is gone, no contact stands on the site
- #131 | name for the imprint and licence of own data; waits for the owner, asked again in #479
- #132 | legal pages in an older plan; same as #471
- #134 | page about the owner; in the window a part of the imprint
- #140 | change to the shared header and footer; not built
- #227 | container for ideas of new products
- #228 | journal, brief; written
- #230 | journal, decision of the owner; open
- #268 | journal, the questions to the owner; open
- #270 | research data sets, brief; written
- #273 | research data sets, state of the brief; done
- #274 | research data sets, decision of the owner; open
- #282 | reports per place, brief; written
- #283 | reports per place, state of the brief; reviews missing
- #284 | reports per place, decision of the owner; open
- #346 | design process for the three products; finished except the page descriptions
- #347 | design research; done
- #348 | design prototypes; done
- #349 | design round and decision; done (D31)
- #350 | design system and page descriptions after the decision; not built
- #363 | growth and earning money, brief; written
- #364 | growth, state of the brief; reviews missing
- #365 | growth, decision of the owner; open
- #416 | critique of the design of 2 Nov; answered by D31 and later repairs
- #418 | list of files to download; given up (#469)
- #419 | page with downloads; given up (#469)
- #420 | download links on indicator pages; given up (#469)
- #422 | link to the page with downloads; given up (#469)
- #435 | accessibility faults that are let through; contrast and names remain
- #448 | table and tooltip show raw periods, a space before % and a bare % as label
- #461 | copy of the made-up files behind the original; replaced by #472
- #471 | terms, privacy, imprint, and a rule for the browser on what may load; not built
- #472 | reading the new form of the published files; not built
- #473 | pages on the new form, old addresses lead on; not built
- #474 | one figure for every chart, as a picture in the page, with a link into the BI portal; not built
- #475 | one sentence per new figure, written by rules, with page and feed; not built
- #476 | topics and their pages; not built, waits for the owner's switch in the data platform
- #477 | new home page; not built
- #478 | pieces of the owner's research as text files; not built
- #479 | three choices of the owner: imprint and licence, links into the BI portal, target of NBP; open

Two pull requests with package updates are open (#466, #490).

## 10. Questions the input leaves open

- Whether building on zohelo.com starts again, or only its specification and backlog are written now.
- Whether topics with headlines are shown to everybody.
- Which name and address stand in the imprint, and under which licence others may use texts and charts of the site.
- Whether links into the BI portal are shown while it is open only to invited people.
- Whether the inflation target of NBP may stand beside the figure.
- Whether a newsletter is wanted, which would mean keeping addresses of readers.
- Whether journal, reports, research data sets and earning money belong to this product, are products of their own, or are dropped.
- Whether the pages on the owner and on case studies are replaced by research pieces for good.
- Whether the site keeps its own design or takes over that of the BI portal.

## 11. Limits of this review

- Of the closed issues most were read by title only; the texts of the epics and of the last weeks were read.
- Statements on today's behaviour come from the behaviour record of 23 Dec. Nothing in the product code changed since. Not every statement was compared with the code again.
- The live site was opened on a wide screen and not tried with a phone, a keyboard or a screen reader.
- How many readers the site has is not known: nothing counts visits.

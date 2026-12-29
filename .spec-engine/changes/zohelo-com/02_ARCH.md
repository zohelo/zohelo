# Design: zohelo.com

Step 6 of the design order. It says how the [specification](01_SRS.md) is built: parts, screens, data, decisions with their reasons. Section names are those of arc42, the levels of the
diagrams those of C4. What a script can check is in [design.json](design.json): which files belong to which part, what each part may use, and which files a program makes.

## 0. Weak points, first

1. **The site stays thin until more indicators are released.** It shows only released figures of the new form (DAT-03). The design works with 6 and with 600 indicators; the pictures show 8.
2. **A lawyer has not read the legal pages.** Their words in the pictures are a draft.
3. **What was not tried:** undoing a deploy by script, pages that are told their own list of allowed scripts, counting which files a check really ran, whether deploys by script count toward the 500 deploys a month of the free plan (ADR-16). The first issue of each proves it.
4. **Two sites next to each other for a while.** Old pages go on working on the old form of the files until the issues of release 1 have moved each of them. During that time both readers of files exist.
5. **15 imports in 7 files cross the borders between parts** (5.4). The first issue that touches such a file repairs it.
6. **The pictures are drawings.** Figures are real and come from Eurostat, but dates of coming releases, topics, headlines and marks such as "revised" are examples. They are in English; every page exists in Polish as well, and longer Polish words were not drawn.

## 1. Introduction and Goals

### 1.1 Requirements overview
16 parts and 124 requirements in [01_SRS.md](01_SRS.md): 21 are built, 50 change, 53 are new. For each feature [feasibility.md](feasibility.md) says whether it is built, reused from another product of ours or taken from others. The way the site is made stays: ready pages, built from published files.

### 1.2 Quality goals, ranked

| Rank | Goal | What it means here | Requirements |
| :--- | :--- | :--- | :--- |
| 1 | Correct | figure, chart, table and sentence say the same; no figure rather than a doubtful one | DAT, TRU, NEW-02 |
| 2 | Allowed | nothing without settled terms, every publisher named | DAT-05, TRU-02, LEG |
| 3 | Read at once | the sentence first; readable without scripts, on a phone, by everybody | CHA-01, LOO, BLD-07, SPD-01 |
| 4 | Runs by itself | no rhythm that needs the owner; a broken build never goes live | BLD, REL |
| 5 | Easy to change | a change stays inside one part | MNT-01, FLX-01 |

When two goals conflict, the higher one wins.

### 1.3 Stakeholders
See 1.5 of the specification.

## 2. Architecture Constraints

| Constraint | Consequence |
| :--- | :--- |
| Ready pages without a server part, on the free plan of Cloudflare: 20,000 files, 2,000 fixed redirects | what a page needs is made in the build; 600 indicators in two languages with a picture each stay under 5,000 files |
| Figures arrive as files in a written form that this product does not own | one part knows the form; what the files lack is not guessed |
| Public repository | no secret, no personal data, no description of an open weakness |
| No small tests are asked for (owner, 26 Dec 2026) | a change is proven on the finished pages, see 8.6 |
| One environment, production | proof before the merge, check before and after the deploy, undo |
| No language model in the build or on the site (owner, 11 Nov 2026) | sentences by written rules |

## 3. System Scope and Context

### 3.1 Business context
A reader comes from a search engine, a shared link or a feed, reads one sentence with its figure, looks at the chart and quotes it. Nobody signs in and nobody types anything that is kept.

### 3.2 Technical context

| Neighbour | Direction | How |
| :--- | :--- | :--- |
| Published files in Cloudflare R2 | in | S3 interface with a key that only reads, during the build |
| The live site itself | in | during the build: the list of pages it had, with the day each last changed (ADR-6) |
| Cloudflare Pages | out | finished files |
| Cloudflare Web Analytics | out | count of visits, without cookies |
| GitHub | both | code, checks, deploys, alerts as issues |
| Browser, feed reader, calendar, search engine | out | pages, `feed.xml`, `calendar.ics`, `sitemap.xml` |

### 3.3 C4 Level 1: system context

```mermaid
C4Context
  title zohelo.com and its neighbours
  Person(reader, "Reader", "citizen, journalist, student, analyst")
  Person(owner, "Owner", "decides, enters name and contact")
  Person_Ext(dev, "Maintainer", "person or AI that changes the repository")
  System(site, "zohelo.com", "tells and shows new public figures")
  System_Ext(files, "Published files", "figures in a written form")
  System_Ext(cf, "Cloudflare", "pages, storage, count of visits")
  System_Ext(gh, "GitHub", "code, checks, deploys, alerts")
  System_Ext(tools, "Search engines, feed readers, calendars", "bring readers")
  Rel(reader, site, "reads and quotes", "browser")
  Rel(reader, tools, "uses")
  Rel(tools, site, "read", "HTTPS")
  Rel(site, files, "read once for each build", "key that only reads")
  Rel(gh, site, "builds, checks, deploys, watches")
  Rel(site, cf, "is served by")
  Rel(dev, gh, "pull requests")
  Rel(owner, gh, "approves, enters words")
```

## 4. Solution Strategy

1. **Keep the way the site is made.** Ready pages in two languages, React Router, Cloudflare Pages, four builds a day.
2. **Correct before new.** Release 1 moves the pages to the new form, one source per figure and chart, and puts the checks in front of the deploy.
3. **Charts are drawn in the build** (ADR-1), not by the reader's device. This takes away about two thirds of what a page with a chart loads today.
4. **Every part brings its own pages, words, checks and files** (ADR-3). A new part changes no shared file.
5. **The finished pages are checked, not only the program** (ADR-5): same figure everywhere, no figure without terms, no empty block, no dead link.
6. **The site remembers its own pages** (ADR-6), so that addresses, dates for search engines and withdrawn indicators work without a database.

| Quality goal | Reached by |
| :--- | :--- |
| Correct | one function gives the figure to page, table, chart, sentence and picture |
| Allowed | the gate in the one reader of files, and a search through all finished files |
| Read at once | charts in the page, 200 kB, one look with contrast checked |
| Runs by itself | build, check, deploy, look again, undo, alert |
| Easy to change | 16 parts with their own folders, borders checked by script |

## 5. Building Block View

### 5.1 C4 Level 2: containers

```mermaid
C4Container
  title Parts that run or store
  Person(reader, "Reader")
  System_Ext(r2, "Published files", "R2")
  System_Boundary(gh, "GitHub Actions") {
    Container(chk, "Check", "Bun, Playwright", "proof of a pull request with stored files, no key")
    Container(bld, "Build", "Bun, React Router", "reads files, makes pages, feed, calendar, pictures")
    Container(dep, "Deploy", "Wrangler", "checks finished pages, deploys, looks again, undoes")
    Container(wat, "Watch", "Bun", "every hour, opens alerts")
  }
  System_Boundary(cf, "Cloudflare") {
    Container(web, "Pages", "static files", "finished pages, feed, calendar, pictures, list of known pages")
    Container(cnt, "Count of visits", "Web Analytics", "pages and numbers, no persons")
  }
  Rel(bld, r2, "reads", "key that only reads")
  Rel(bld, web, "reads the list of known pages")
  Rel(bld, dep, "hands over finished pages")
  Rel(dep, web, "deploys, undoes")
  Rel(wat, web, "opens pages")
  Rel(reader, web, "reads")
  Rel(web, cnt, "counts")
```

### 5.2 C4 Level 3: core

Core parts depend only on core parts. The full list of files is in `design.json`. New places for checks are in 5.6.

| Part | Does | Today | New places |
| :--- | :--- | :--- | :--- |
| Published data | reads the files, compares them with the form, keeps out what has no terms, gives one figure for indicator, area and period | `src/published.ts`, `src/licenceGate.ts`, `scripts/fetch-published.ts` | `src/data`, `content/known-pages.json` |
| Trust in a number | names, periods, units, changes in words; line of the source; marks | `packages/design/src/format.ts`, `SourceFooter.tsx` | `src/trust` |
| Charts | lines, bars, small line, map, table behind each | `packages/design/src/visuals`, `src/components/*Chart*` | `src/charts`, `scripts/borders.ts`, `content/bi.yaml` |
| Frame and finding | header, path, footer, languages, addresses, marks for search engines, finding by typing, list of products | `src/root.tsx`, `src/seo.ts`, `src/i18n`, `src/site.config.ts` | `src/frame`, `content/old-addresses.yaml`, `content/products.yaml` |
| Look and accessibility | one list of colours, letters and sizes; accessibility checks; trials with screen readers | `packages/design`, `scripts/a11y*` | `src/look`, `public/icon.svg`, `checks/listen` |
| Legal and privacy | terms, privacy, who runs it, mistakes, rules for the browser | `COPYRIGHT`, `public/_headers` | `src/legal`, `content/owner.yaml`, `content/mistakes.yaml`, `docs/first-release.md` |
| Build, checks and delivery | build, checks, deploy, undo, watch | `.github/workflows`, `scripts` | `checks/run.ts`, `checks/parts`, `checks/live`, `checks/files`, `content/visits.yaml`, `content/end.yaml` |

**Old files.** A file of autumn that goes belongs in `design.json` to the part that uses it last and is removed there: the old charts, the small components of `packages/design` and the old helpers to Indicators, the reader of the old form with its stored files to Release calendar. So no core part waits for a module.

### 5.3 C4 Level 3: modules

A module may use every core part and the modules named here. No core part may use a module.

| Module | Today | New places | May also use |
| :--- | :--- | :--- | :--- |
| Home | `src/App.tsx`, `src/routes/home.tsx`, parts of `src/growth` | `src/home` | New figures, Topics, Indicators, Regions, Release calendar, Research pieces |
| New figures in words | `src/routes/changes.tsx`, `src/growth/rss.ts` | `src/new` | Sharing |
| Topics | none | `src/topics`, `content/topics.yaml` | New figures, Indicators, Release calendar |
| Indicators | `src/indicators`, `src/routes/indicator*.tsx` | `src/indicators/parts` | New figures, Regions, Release calendar, Sharing |
| Regions | `src/regions`, `src/routes/region*.tsx` | `src/regions/parts` | New figures, Sharing |
| Release calendar | `scripts/calendar.ts`, `SubscribeCalendar.tsx` | `src/calendar` | New figures |
| Sources and method | `src/routes/sources.tsx`, `src/dataPages/sources.ts` | `src/sources` | |
| Research pieces | `src/portfolio`, `src/routes/portfolio*.tsx` | `src/pieces`, `content/pieces`, `content/README.md` | Sharing |
| Sharing and quoting | `src/dataPages/citation.ts` | `src/share` | |

```mermaid
flowchart TB
  subgraph core["Core"]
    DAT[Published data] --> TRU[Trust in a number] --> CHA[Charts]
    LOO[Look and accessibility] --> CHA
    FRA[Frame and finding] --- LEG[Legal and privacy]
    BLD[Build, checks and delivery]
  end
  CHA --> NEW[New figures in words]
  NEW --> REG[Regions] --> IND[Indicators]
  SHR[Sharing and quoting] --> IND
  SHR --> REG
  SHR --> PIE[Research pieces]
  NEW --> CAL[Release calendar] --> IND
  IND --> TOP[Topics] --> HOM[Home]
  IND --> HOM
  CAL --> HOM
  PIE --> HOM
  FRA --> SRC[Sources and method]
```

### 5.4 Borders that today's code crosses

Counted by a script over all tracked files, 27 Dec 2026.

| Where | What is wrong | Repair | Release |
| :--- | :--- | :--- | :--- |
| `react-router.config.ts`, `src/routes.ts` (2) | the frame asks the case studies for their pages | each part has its own list of pages (ADR-3) | 1 |
| `src/site.config.ts`, `scripts/sitemap.ts` (2) | the frame knows the codes of voivodeships | the same | 1 |
| `src/routes/indicator.tsx`, `src/routes/indicators.tsx` (3) | indicator pages take their tile from the home page | the tile moves to Trust in a number and Charts | 1 |
| `tests/licenceGate.test.ts` (8) | a check of the gate opens pages of all modules | the search through finished pages takes its place (DAT-05) | 1 |

### 5.5 Files over 500 lines
Only `scripts/a11y-baseline.json` (1,450 lines), a list of allowed accessibility faults. It is emptied and removed (LOO-03).

### 5.6 Places for new things

A part adds something by a file in its own folder. Nothing central has to be changed. `<part>` is the folder name of the part, for example `calendar`.

| What is added | Where | Who finds it |
| :--- | :--- | :--- |
| a page | `src/<part>/pages.ts`: address, titles in both languages, place in the menu, footer or none, whether search engines should list it, and for a kind of page the list of its members. An empty list means: no page, no menu entry | the frame, in the build |
| a picture for a link | `src/<part>/share.ts`: name, value, period, publisher for each page | the maker of pictures |
| a file made after the pages | `scripts/after-build/<part>/<name>.ts` with a function `write` that gets the folder of finished pages | the build |
| a rule for the repository | `checks/repo/<part>/<name>.ts` with a function `check` that returns faults | the check of a pull request |
| a rule for finished pages | `checks/site/<part>/<name>.ts` with a function `check` that gets the folder of finished pages and returns faults | the check of a pull request, and every build before it goes live |
| a proof of one issue | `checks/proof/<part>/<name>.mjs`, a program of its own, started with `node`; it takes `build` and `open` from `checks/parts` and prints one line for each case, `ok` or `FAILED` with the number of the scenario (ADR-19) | the check of a pull request |
| what several proofs share | `checks/proof/worlds/<name>.mjs` | the proofs |
| a daily comparison | `checks/daily/<part>/<name>.ts` | Watch |
| stored published files, good or broken | `checks/files/<name>/files.json`, one file from path to content, at most 1 MB | the proofs |
| a mistake of ours | a line in `content/mistakes.yaml` | the page of mistakes |
| a piece | `content/pieces/<name>.pl.md`, `<name>.en.md`, `<name>.json` with the figures of its charts, `<name>/` with its pictures | the page of pieces |
| an old address | a line in `content/old-addresses.yaml` | the file of redirects |

`checks/run.ts <kind>` finds and starts all files of a kind and prints every fault with file and line. The files in `checks/proof` are written by the architect before the issue is built, all others with the issue that needs them.

## 6. Runtime View

### 6.1 A planned build

```mermaid
sequenceDiagram
  autonumber
  participant T as Clock, four times a day
  participant B as Build
  participant F as Published files
  participant L as Live site
  participant C as Check of finished pages
  participant P as Cloudflare Pages
  T->>B: starts, unless an issue stops deploys
  B->>F: read all files
  B->>B: compare with the written form
  B->>L: read the list of known pages
  B->>B: make pages, feed, calendar, pictures, new list
  B->>C: finished pages
  alt a fault
    C-->>T: the last good site stays, one alert names file and place
  else no fault
    C->>P: deploy
    P->>P: main pages are opened on the live address
    Note over P: a fault puts the version before back and stops planned builds
  end
```

### 6.2 One figure through the site
`src/data` gives a figure once: indicator, area, period, value, unit, source, day it was taken, marks. The page, the table, the chart, the sentence, the feed and the picture get this one thing and never the file. The program that searches finished pages reads the figure back from each page
(every shown figure carries its indicator, area and period in the page) and compares all of them (DAT-07).

### 6.3 A figure and its chart
The series of a chart is asked for with the source of the figure. If the source has no series for this indicator and area, the answer is "none" and the page has no place for a chart. There is no way to ask for "any source" (DAT-06).

### 6.4 Values of voivodeships
The newest values of voivodeships often have another rhythm than those of Poland, for example yearly beside monthly. The function `byVoivodeship(indicator)` takes the newest period in which one source has all 16; Poland in the same line is of the same source and period. When no period has all 16,
the indicator has no ranking.

### 6.5 A new figure becomes a sentence

```mermaid
flowchart LR
  A[Facts of the published file] --> B{kind of change: points, own unit or percent?}
  B --> C{reaches the last shown decimal?}
  C -- no --> D[the same as before]
  C -- yes --> E[more or less than before]
  D --> F{year ago, or highest or lowest since?}
  E --> F
  F --> G[sentence in Polish and in English, publisher, date]
```

Names that bend in Polish stand in the word list of the part with the forms the sentences need. An indicator without its forms gets the short sentence "name: value, period", never a wrong form. The check of a pull request fills all rules with stored facts.

### 6.6 An indicator is withdrawn
Its address is in the list of known pages, but no longer in the published files. The build makes a page "no longer published" with the name from that list and a link to its subject. An address with a line in `content/old-addresses.yaml` gets a redirect instead. An indicator that is still in the files but may not be shown gets no page with its name: its address leads to the list of indicators. Other pages that are gone (a ranking by indicator, a topic, a piece) lead to the list above them.

### 6.7 A merge
A pull request is checked without any key, on stored files. After the merge the same road as in 6.1 is taken, with a release note at the end.

## 7. Deployment View

| Place | What runs there | How it gets there |
| :--- | :--- | :--- |
| Own computer or cloud session | the site from stored files, marked as made-up | from the repository |
| GitHub Actions: Check | proof of a pull request, **no key** | the pull request |
| GitHub Actions: Deploy | build, check of finished pages, deploy, look again, undo | a merge to `main`, or the clock four times a day; one at a time |
| GitHub Actions: Watch | every hour the main pages; every day the comparison of the form, the age of the last build and known faults in packages | the newest `main` |
| Cloudflare Pages | `zohelo.com`, `www.zohelo.com` | Deploy |

**What needs the owner's hand, once each:** switching the topics on (TOP-05); the name and email in `content/owner.yaml` (LEG-04); the rule for `main` in the settings of GitHub (BLD-03); switching on the count of visits at Cloudflare (BLD-09). Nothing else waits for these.
All allowed names of keys are in `design.json`; a new one is the owner's decision.

## 8. Crosscutting Concepts

### 8.1 Screens and their states

Pictures: [`screens/`](screens).

| Screen | Address (Polish; English under `/en`) | Shows and does | When something is missing |
| :--- | :--- | :--- | :--- |
| [Home](screens/home.png), [on a phone](screens/home-phone.png) | `/` | topics when there are any, eight newest sentences, next five releases, six key figures, one line to the regions | a block without content is not there |
| [New figures](screens/new.png), [on a phone](screens/new-phone.png) | `/nowe-dane` | sentences of 45 days, newest first, each with a ready post to open: text, picture, address; feed and calendar file | says so and names the next release |
| [Indicators](screens/indicators.png), [on a phone](screens/indicators-phone.png) | `/indicators` | all by subject with newest value; typing shortens the list | [no name fits: subjects](screens/states.png) |
| [Indicator](screens/indicator.png), [on a phone](screens/indicator-phone.png) | `/indicators/<name>` | sentence, value, chart with the EU, table, definition, publisher, dates, line to quote, other publishers; below them ranking and map where 16 values exist | each part without data is left out; [withdrawn](screens/states.png) |
| [Regions](screens/regions.png), [on a phone](screens/regions-phone.png) | `/regions`, `/regions/wskaznik/<name>` | sentence, choice of indicator, map beside ranking | a count has the ranking only |
| [Voivodeship](screens/profile.png), [on a phone](screens/profile-phone.png) | `/regions/<name>`, until release 6 `/regions/<number>` | all figures with rank, Poland and neighbours; one chart; sentences | below six figures the page shows what it has |
| [Release dates](screens/calendar.png), [on a phone](screens/calendar-phone.png) | `/kalendarz` | by date, narrowed by publisher and subject; each date to take along; below, what came out | the reason, and the released figures |
| [Sources and method](screens/sources.png), [on a phone](screens/sources-phone.png) | `/sources` | publishers with licence and dates; how figures and sentences are made | |
| [Terms](screens/terms.png), [on a phone](screens/terms-phone.png), privacy, who runs it, accessibility, mistakes | `/zasady`, `/prywatnosc`, `/kontakt`, `/dostepnosc`, `/pomylki` | short texts; tables come from the files | |
| [Topic](screens/topic.png), [on a phone](screens/topic-phone.png), [list of topics](screens/topics.png), [on a phone](screens/topics-phone.png) | `/tematy`, `/tematy/<name>` | what the data say, apart from what is being said | not on the site until switched on |
| [Piece](screens/piece.png), [on a phone](screens/piece-phone.png), list of pieces | `/badania`, `/badania/<name>` | text with charts of its day and pictures; a ready post at its end; a draft only on a preview address | not on the site without a piece |
| [All products](screens/products.png), [on a phone](screens/products-phone.png) | `/produkty` | every product of zohelo, grouped by what it is for, one line each; one that asks to sign in is marked and has no link | a product that ended is taken out of the list |
| [Picture for a link](screens/share.png) | `/share/…png` | name, value, period, publisher | |

Addresses that exist today stay as they are, also where they are English words: changing them would cost what search engines know. The one exception are the 16 voivodeships, whose numbers say nothing to a reader (ADR-15). New ones are Polish at the root and English under `/en` (`/en/new`, `/en/calendar`, …). `/changes`, `/portfolio` and `/design` lead to their successors.

Behaviour that holds everywhere: a state has a word and never only a colour; nothing moves while loading; everything that can be pressed is at least 24 pixels high and wide, in the menu and lists 44; the page can be read with scripts switched off, then only typing, copying and the values at the pointer are missing,
and the table has the same values.

### 8.2 Data model

**Read for each build:** list of indicators with sources and licences, newest values, series, facts on new figures, calendar, topics and state of the sources, all in the published form v2.

**Kept in the repository:** `content/` (owner, mistakes, old addresses, pieces with their figures, code for the count of visits), the word lists of sentences, borders of the voivodeships as drawn lines (ADR-8), copies of the written form with the commit they come from.

**Kept by the live site about itself** (ADR-6), `/known-pages.json`:

| Field | Meaning |
| :--- | :--- |
| `address` | address in Polish and in English |
| `name` | both names, for the page of a withdrawn indicator |
| `kind`, `subject` | kind of page, subject of an indicator |
| `print` | short sum over the content of the page without its frame and without the day of the build |
| `changed` | the day `print` last changed; this is the date for search engines |

**Kept in the reader's browser:** nothing.

**Calendar entry:** its mark is made of publisher, indicator and period of the figure; when the period is not known, of publisher, indicator and month of the release. A moved date or text changes the entry and adds none.

### 8.3 Errors and alerts

| Kind | Example | What happens | Who acts |
| :--- | :--- | :--- | :--- |
| passes by itself | storage does not answer for a moment | three tries | nobody |
| files break the form | a field is missing | build stops, last good site stays, alert names file and place | maintainer |
| finished page has a fault | two values for one figure | the same, alert names both pages | maintainer |
| live page has a fault after a deploy | a page does not open | version before comes back, planned builds stop, one alert | maintainer |
| a limit of the free plan comes near | 16,000 of 20,000 files | one alert from 80 percent; above the limit the build stops | maintainer |
| the private way to report a weakness is closed | switched off in the settings | one alert with the steps | owner |
| nothing went live for 24 hours | clock was switched off | one alert, closes by itself after the next good build | maintainer |
| a page breaks in the browser | a script fails | the page stays readable; [the fault page](screens/states.png) leads on | reader writes to us |

One alert per cause; a repeated fault adds a line to the same issue. Every alert ends with a link to its step in `docs/runbooks.md` (ADR-17).

### 8.4 Security and privacy
- No input, no accounts, no server part. The key only reads and exists only in Deploy.
- **Rules for the browser:** each page says itself which scripts belong to it, by their sums (ADR-7); from outside only the count of visits is allowed. The file `_headers` adds: no framing, no plug-ins, no guessing of file types, short referrer.
- **Texts from files** (names, headlines) are shown as text, never as page code; links to others only with `https`.
- **Connections** are encrypted; an address asked without encryption is led to the encrypted one by Cloudflare.
- **Licences** of everything that reaches the reader stand in `/licences.txt`, made in every build by `scripts/after-build/legal/licences.ts`.
- **Packages** are fixed to a version; a pull request with a known high or critical fault is refused.
- **Name and contact of the owner** stand only in `content/owner.yaml`, entered by the owner.

### 8.5 Look, language and accessibility
**Look.** The newspaper look, drawn in all pictures: sentences in Newsreader, text in Plus Jakarta Sans, figures in Inter with equal widths; white, thin lines, one teal for what can be pressed. Lines of charts: teal `#007F9C`, second line burnt orange `#B4501E`, broken; the pair was checked by script for readers
who see colours differently and for contrast. Map: four steps of one colour. Colours, sizes and letters stand in `packages/design/tokens.json` only. Dark appearance gets its own values, checked in the same way, in release 4.

**Language.** Words of a page stand in both languages side by side in its part. Names of indicators and areas come from the files.

**Accessibility.** WCAG 2.2 AA is checked by script on every kind of page at 320, 390 and 1440 pixels. What screen readers say is tried by script with NVDA on Windows and VoiceOver on macOS when pages or charts change (ADR-20). What neither sees (order, meaning) is tried by hand once per release. The results stand on the page about accessibility.

### 8.6 How a part is proven
Three kinds, all in `checks/proof` and started by `checks/run.ts`:
1. **Finished pages:** the site is built from stored files (`checks/files/base/files.json`) and read by a program: exact figures, words, links, no empty block. This is the usual proof, because the page is the product.
2. **Browser:** only for what happens in a browser: values at the pointer, typing, copying, width, accessibility, speed.
3. **Broken files:** a build from a broken copy has to stop with the right message.

Existing small tests stay until the program they try is removed. New ones are not asked for.

## 9. Architecture Decisions (ADRs)

The architect decided these; the owner can overrule any of them. Accepted ones are entered in `docs/decisions.md` by the issue that builds them.

### ADR-1 Charts are drawn in the build, by our own small program
- **Decision.** `src/charts` draws lines, bars, the small line and the map as SVG inside the page. A small script adds the values at the pointer, finger and keyboard. Vega and its three packages are removed. This ends D25.
- **Why.** Measured on 27 Dec 2026 in a build from the repository: a page with a chart loads about 460 kB of packed code and styles, one without about 165 kB; the chart library alone is 293 kB. The limit is 200 kB (BLD-07). A chart made in the browser is also missing without scripts (CHA-01).
- **Other ways looked at.** Vega drawing in the build: keeps a large library for four simple forms, and its output is hard to label as wanted. The chart library of the BI portal: made for 48 types and for work in a browser.

### ADR-2 The site moves to the new form of the files, page by page
- **Decision.** `src/data` reads the form v2 only. The old reader stays until the last page has moved, then it goes with its packages for Parquet.
- **Why.** Only the new form has definitions, the EU, facts on new figures and good directions. Moving all pages in one change would be too large to check.
- **Consequence.** Until the end of release 1 the same figure may differ between an old and a moved page; the comparison of all pages (DAT-07) is therefore switched on with the last page.

### ADR-3 Parts register themselves
- **Decision.** The frame collects `src/*/pages.ts` when the site is built. `routes.ts`, the list of ready pages, the menu, the footer and the list for search engines come from it.
- **Why.** The core must not name modules, and topics or pieces have to appear and vanish without a change of program (TOP-05, PIE-01).

### ADR-4 React Router stays
- **Decision.** React, React Router with ready pages, Tailwind, Bun, Cloudflare Pages. No second framework.
- **Why.** Without the chart library the pages are under the limit. A change of the framework would touch every file and give the reader nothing.
- **When to look again.** When a page without a chart comes above 200 kB.

### ADR-5 The finished pages are the thing that is checked
- **Decision.** After every build, for a pull request and before every deploy, `checks/site` reads all finished files.
- **Why.** The worst faults of the live site (another source in the chart, raw codes, texts of a tile) were right in each program and wrong on the page.

### ADR-6 The site keeps the list of its own pages
- **Decision.** Each build reads `/known-pages.json` of the live site, adds and compares, and publishes it again. For the very first build, and if the file was lost, `content/known-pages.json` in the repository is the start. When the live site answers with anything but the file or "not found", the build stops.
- **Why.** Dates for search engines, withdrawn indicators and old addresses need a memory. A database or a robot that writes into the repository would be more to run and to guard.
- **Consequence.** After an undo the list of the version before is back as well, which is right: it belongs to the pages that are live.

### ADR-7 Each page carries its own list of allowed scripts
- **Decision.** A step after the build writes into each page the sums of the scripts inside it. What concerns all pages stands in `_headers`.
- **Why.** The framework puts the data of a page into a script inside it, so the sums differ from page to page, and `_headers` allows 100 rules.
- **Not proven.** The first issue tries it on every kind of page in three browsers.

### ADR-8 Borders of the voivodeships are stored as drawn lines
- **Decision.** `scripts/borders.ts` makes `src/charts/borders.ts` once from the published borders; both stand in the repository. The real borders are laid there once by the architect, because the stored file of autumn holds one made-up rectangle.
- **Why.** Borders hardly ever change, and the build need not read a large file of the old form four times a day.

### ADR-9 Pictures for links are photographed from a page
- **Decision.** The build opens one page of 1200 by 630 pixels in the browser that the checks use anyway, fills in each figure and takes a picture. Pictures whose content did not change are made again as well.
- **Why.** Same letters and colours as the site, no further package. Measured: 17 milliseconds and 70 kB for one picture, so 1,200 pictures take less than half a minute.

### ADR-10 Ranking by indicator has an address of its own
- **Decision.** Each indicator with 16 values gets a ready page under the regions; the choice is a row of links.
- **Why.** It works without scripts, can be shared, and has its own sentence as title. The page of the indicator shows the same ranking lower down and is named as the main one for search engines.

### ADR-11 A deploy is undone by version
- **Decision.** When a main page fails after a deploy, the script asks Cloudflare for the version before, opens the pages again and opens an issue with the label `stops the deploy`. Planned builds wait while such an issue is open; a merge that repairs the fault may deploy.
- **Not proven.** The call was not tried on this project; the first issue tries it on purpose with two equal versions.

### ADR-12 Mistakes, owner and pieces are text files
- **Decision.** They stand in `content/`. A build with an empty `content/owner.yaml` works, shows no contact page and says so in `docs/first-release.md`, the list of what is missing before the first official release.
- **Why.** The owner can change them in the browser at GitHub, without a program.

### ADR-13 "Revised" comes from the files only
- **Decision.** As in the specification (TRU-07): the mark is shown when a published series carries it. We compare nothing by ourselves.
- **Why.** A figure can change for many reasons; guessing would be a wrong statement about a publisher.

### ADR-14 The shared design package becomes a part of the site
- **Decision.** `packages/design` stays where it is, but is no longer released for others, and `design-release.yml` goes. Its unused components and the page `/design` go as well.
- **Why.** The BI portal has its own (specification, "Decided by the architect").

### ADR-15 A voivodeship has its name in its address
- **Decision.** `/regions/mazowieckie` and `/en/regions/mazowieckie` take the place of `/regions/14`. The name is the official Polish one in small letters without accents, in both languages. One function of Regions gives the address; the map of the charts gets it from the page that shows it. The 16 old addresses are lines in `content/old-addresses.yaml`, laid there before the change.
- **Why.** A number says nothing in a search result or a shared link. The redirects keep what search engines know.
- **When.** In the last release, in one step for all 16, so that no page is half moved.

### ADR-16 The limits of the free plan are measured in every deploy
- **Decision.** `checks/live/limits.ts` counts files, the largest file, redirects, header rules and the good deploys of the month before each deploy to production. From 80 percent it opens one alert, above 100 percent of a limit on files it stops.
- **Facts.** Free plan of Cloudflare Pages: 20,000 files, 25 MiB for a file, 2,000 fixed redirects, 100 header rules (its page on limits, read 28 December 2026).
- **Not proven.** Its overview names 500 deploys a month on the free plan; whether deploys by script count was not tried. So this number only warns.

### ADR-17 The running of the site is written down once
- **Decision.** `docs/runbooks.md` stays the one place and gets a chapter with one heading per case of the site. `checks/live/alert.ts` puts the link to the heading into every alert, and a rule refuses an alert without a heading.
- **Why.** Steps that nobody finds at the right moment do not help.

### ADR-18 A draft lives on a preview address, pictures are made small by the browser
- **Decision.** The line `draft: yes` in the head of a piece keeps it out of every build of main; a build of another branch shows it, marked. Pictures of a piece are written in two widths, 640 and 1280 pixels, as WebP by the browser that photographs the pictures for links.
- **Why.** The deploy of a branch exists already and Cloudflare tells search engines not to list previews. No further package.

### ADR-19 A proof is a program of its own, started with node
- **Decision.** The proofs in `checks/proof` end in `.mjs` and run alone with `node`. `checks/run.ts proof` starts each one and passes its lines on.
- **Why.** The line that builds the issues runs the proof of one issue before and after the code is written, and it knows only programs for `node` and `python3`. With `.ts` it took every proof for a file that the coder writes.
- **Consequence.** `build` and `open` stay in TypeScript; Node 24 reads them as they are, so they use no TypeScript that needs translating.

### ADR-20 Screen readers are tried as in the BI portal
- **Decision.** `checks/listen` holds the trials and is not part of the packages of the site. A workflow of its own starts it with Guidepup on Windows (NVDA) and macOS (VoiceOver) when pages or charts change, and keeps the spoken words. A fault makes that run red, but does not hold back a merge until the trials have been steady for two weeks.
- **Why.** The BI portal does the same and the way is known. Machines of GitHub for Windows and macOS are free for a public repository.

### ADR-21 Topics are switched on by one line, posts are only made ready
- **Decision.** `content/topics.yaml` says `show: no`. The parts appear only when it says `yes` and the published files hold topics. Ready posts are made from the sentence, its address and the picture for links. No program of the site posts anything and there is no key for a network.
- **Why.** The owner switches the topics on (TOP-05) and has no account at a network connected (SHR-03).

## 10. Quality Requirements

| Quality | Scenario | Measure | How it is proven |
| :--- | :--- | :--- | :--- |
| Correct | one page shows 3.7 and another 3.6 for the same figure | no deploy, both pages named | finished pages, broken copy |
| Correct | source A has the newest value, only source B has a series | figure without a chart | finished pages |
| Allowed | a source loses its terms | none of its names or figures in any finished file | finished pages |
| Read at once | scripts are switched off | sentence, chart, table and links are there | browser |
| Read at once | page with a chart on a phone | 200 kB, 2.5 s, moves by at most 0.1 | build check, browser |
| Runs by itself | a field is missing in a file | last good site stays, alert within the same run | broken files |
| Runs by itself | a page is broken after a deploy | version before back within 10 minutes | tried once on purpose |
| Easy to change | a new indicator | no change of program | finished pages with one more indicator in the stored files |

## 11. Risks and Technical Debt

| Risk or debt | What we do |
| :--- | :--- |
| Few released indicators | the pages stay right with few; the release of more is decided outside this product |
| Names in Polish sentences need word forms | word list per indicator, short sentence when a form is missing |
| The published form changes | daily comparison with an alert that names the fields |
| Cloudflare changes its free plan | finished pages can be served by any host; only deploy, undo and redirects have to be written again |
| Today's accessibility faults are hidden in a list | the list is emptied page by page and removed |
| Pages of links to other media may count as press | the topics stay off; a lawyer is asked before the first official release |

## 12. Glossary
See 1.9 of the specification. In addition: **finished pages**, the folder of files that goes live; **known pages**, the list of all addresses the site ever had; **registered**, found by its file name when the site is built; **sum**, a short number that changes when the content changes.

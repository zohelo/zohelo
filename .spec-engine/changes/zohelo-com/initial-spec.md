# Initial specification: zohelo.com

Step 2 of the design order. The skeleton is that of the framework's specification (`01_SRS_ISO29148.md`, after ISO/IEC/IEEE 29148): introduction, overall
description, then the product split into a **core** and **modules**, each with its **features**. The requirements come in the full specification, after the research.

Rules of this text: written only from the [input](input.md); every feature names where in the input it comes from; what the input does not say is marked `[UNRESOLVED]`.
Nothing is filled in from general knowledge. WS numbers are statements of the behaviour record (`.spec-engine/brownfield/`), Y numbers its mandatory elements, O and D numbers
decisions, § numbers sections of the input. States are those of 27 Dec 2026. Nobody approves this text: it names the parts to be researched.

Closed again on 29 December 2026, because one named file was gone: the accessibility check now comes from the lab, and the site keeps only its settings.

## 1. Introduction

### 1.1 Purpose
zohelo.com tells anyone, without sign-in and without skill, what official public data say about Poland now, so that they can trust it and quote it.

### 1.2 Scope
In: the newest figures in words, one page per indicator and per voivodeship, topics people talk about, the calendar of releases, sources and method, the owner's research pieces; Polish and English.
Out: collecting and calculating the figures (they arrive as published files), cutting data in many ways and data export (the BI portal, §6), text written by AI (§6), text of articles (O33), accounts and advertising (§6).
Not decided: a newsletter, and the ideas for further products (journal, reports, research data sets, earning money, §10).
Goals, from the input: a correct figure with a sentence to quote (§2); something new and dated for the returning reader (§5); a site that runs without a person (§5).

### 1.3 Words
Indicator: one published measure with its definition. Series: its values for one area and source. Headline value: the newest value for Poland. Release: the day a publisher makes a new value public.
Topic: a subject people talk about, ranked by rules. Piece: a text of the owner. Core: a part without which no page is correct or may be shown. Module: a part that uses the core and could be left out without making another page wrong.

### 1.4 References
[input.md](input.md), the behaviour record, `docs/architecture/zohelo-com.md`, `docs/design/research.md`, `docs/decisions.md`, `LIFECYCLE.md` of the framework.

## 2. Overall description

### 2.1 Product perspective
A running product, described on its own. It reads files published by another system through a written contract; that contract is an outside fact, not a part of this product.

### 2.2 Users
Journalists and commentators. Curious readers from a search or a shared link, often on a phone. Business readers. Readers on the day of a release. People in regions and local government. The owner.
How many readers there are: `[UNRESOLVED]`, nothing counts visits.

### 2.3 Operating environment
Ready pages at a public address on Cloudflare, no server part. Widths 1440 and 390 are checked. Which browsers: `[UNRESOLVED]`.

### 2.4 Constraints
Only published figures of sources with settled terms (Y5). Rules write, not AI. No cookies. Headlines only as links. WCAG 2.2 AA. Behaviour is approved first, then built.

### 2.5 Dependencies
The published files, Cloudflare, GitHub. When the files cannot be read, the last good site stays (WS-02). Topics may be missing for a long time (§5).

## 3. Core and modules

| Core: needed on every page | Modules: use the core |
| :--- | :--- |
| Published data | Home |
| Trust in a number | New figures in words |
| Charts | Topics |
| Frame and finding | Indicators |
| Look and accessibility | Regions |
| Legal and privacy | Release calendar |
| Build, checks and delivery | Sources and method |
|  | Research pieces |
|  | Sharing and quoting |

## Module: Published data
Kind: core. Purpose: bring the published figures to every page, and nothing that may not be shown.

| No. | Feature | Today | From the input |
| :--- | :--- | :--- | :--- |
| 1.1 | Read the published files before a build; without them no build goes live | built | WS-02, WS-12, WS-13 |
| 1.2 | Read the new form of the files, with all indicators that may be shown | not built | §5, #472 |
| 1.3 | Check the files against their written form | part: a few fields, not the form | WS-14, §5 |
| 1.4 | Show nothing of a source without settled terms, checked after each build | built | Y5, WS-03, WS-15, WS-16 |
| 1.5 | One rule for which source and series stands behind a figure, the same on every page | part: figure and chart may differ, two totals for Poland | §4, §8, WS-50, WS-55, WS-60 |
| 1.6 | Made-up values never look real | built | WS-13, §8 |

Source: existing src/published.ts, existing src/licenceGate.ts, existing scripts/fetch-published.ts, existing scripts/licence-check.ts, existing fixtures/published, issue #472, issue #461, issue #42, issue #43, issue #44, issue #45, issue #46

## Module: Trust in a number
Kind: core. Purpose: a reader knows what a number means, how fresh it is and where it comes from.

| No. | Feature | Today | From the input |
| :--- | :--- | :--- | :--- |
| 2.1 | Name, kind of change, unit and period in words beside every figure | part: tiles yes; pages, tables and tooltips show raw codes | WS-41, WS-52, §8, #448 |
| 2.2 | Every figure, chart and table names its own source and licence | part | WS-43, WS-58, WS-59, WS-63 |
| 2.3 | Definition of every indicator | part: only inflation | WS-53, §5 |
| 2.4 | Period, day of release and next release apart from each other | not built | §6, §5 |
| 2.5 | First estimates are marked | built | WS-41 |
| 2.6 | Colour by meaning and said in words | built | WS-41, WS-82, D31 |
| 2.7 | Numbers and dates in the language of the page | part | WS-79 to WS-81, #448 |

Source: existing src/indicators, existing packages/design/src/format.ts, existing packages/design/src/components, issue #448

## Module: Charts
Kind: core. Purpose: one way to draw a chart that is right, light and readable without scripts.

| No. | Feature | Today | From the input |
| :--- | :--- | :--- | :--- |
| 3.1 | The chart is part of the page itself, also without scripts | not built | D31, #474, WS-56 |
| 3.2 | A table behind every chart | built, except the map | WS-57, §6 |
| 3.3 | Straight lines, direct labels, axis that fits the values | part | D31, §4 |
| 3.4 | Map of voivodeships | built | WS-62 |
| 3.5 | Target or reference band | built for inflation; whether it stays: `[UNRESOLVED]` | WS-53, §10 |
| 3.6 | Every chart leads into the BI portal | not built; while it is closed: `[UNRESOLVED]` | #474, §10 |

Source: existing src/components/SeriesChart.client.tsx, existing src/components/MapChoropleth.client.tsx, existing packages/design/src/visuals, issue #474, issue #479

## Module: Frame and finding
Kind: core. Purpose: the reader knows where they are, and search engines and shared links lead to the right page.

| No. | Feature | Today | From the input |
| :--- | :--- | :--- | :--- |
| 4.1 | Header, footer, not-found page, error page | built; error page only in English | WS-30, WS-31, WS-33, WS-37, WS-75 |
| 4.2 | Polish and English at their own addresses | built | WS-01, WS-32 |
| 4.3 | Date of the data on every page | built | WS-34 |
| 4.4 | Title, description and data for search engines, list of pages | part: title without value and period | WS-09, WS-36, WS-54, §5 |
| 4.5 | Old addresses lead to the new ones | not built | #473 |
| 4.6 | Finding an indicator by typing | `[UNRESOLVED]`: the shared header had a search, the window has none | D31, #140 |

Source: existing src/root.tsx, existing src/components, existing src/seo.ts, existing src/i18n, existing scripts/sitemap.ts, issue #93, issue #140, issue #39, issue #473

## Module: Look and accessibility
Kind: core. Purpose: one calm look that everybody can use, on a phone first.

| No. | Feature | Today | From the input |
| :--- | :--- | :--- | :--- |
| 5.1 | One list of colours, type and components | part: some parts of the site use their own colours | WS-77, WS-38 |
| 5.2 | WCAG 2.2 AA on every page | part: known faults are let through | Y1, WS-24, WS-25, #435 |
| 5.3 | Readable at 390 pixels | built | §8 |
| 5.4 | Name in small letters, word mark, icon | part: written with a capital, no icon | D31, #107, §4 |
| 5.5 | Dark appearance | not built | D21 |
| 5.6 | Own design or that of the BI portal | `[UNRESOLVED]` | §10 |

Source: existing packages/design, existing src/index.css, existing scripts/a11y.config.mjs, issue #435, issue #107, issue #25, issue #350

## Module: Legal and privacy
Kind: core. Purpose: the site may stand in public, and readers know who runs it and what they may use.

| No. | Feature | Today | From the input |
| :--- | :--- | :--- | :--- |
| 6.1 | Terms of use with a table of licences made from the list of sources | not built | #471, §4 |
| 6.2 | Privacy page | not built | #471 |
| 6.3 | Imprint with name and contact | not built; the values: `[UNRESOLVED]` | #471, #479, #131 |
| 6.4 | Licence of own texts and charts | `[UNRESOLVED]` | #479 |
| 6.5 | The browser loads nothing from others, except the count of visits | not built | #471 |
| 6.6 | A way to report an error | not built | #471, #129 |

Source: existing COPYRIGHT, existing .github/SECURITY.md, issue #471, issue #479, issue #131, issue #129

## Module: Build, checks and delivery
Kind: core. Purpose: new figures reach the site by themselves, and a bad change does not.

| No. | Feature | Today | From the input |
| :--- | :--- | :--- | :--- |
| 7.1 | Site built again without a person after new data | part: four times a day | WS-04, §5 |
| 7.2 | Every change is checked before it is merged, and main refuses the rest | part: main does not refuse | Y6, WS-05, #120 |
| 7.3 | A bad build does not go live, or is taken back | part: checked only after it is live | WS-21, §8 |
| 7.4 | Alert when a planned build fails | built | Y3, WS-22 |
| 7.5 | Every program file has a test | built, counted by file name | Y2, WS-28 |
| 7.6 | A limit on the weight of a page | not built | §5, §4 |
| 7.7 | Packages without known serious faults | part | §8, WS-11 |
| 7.8 | Count of visits without cookies | not built; one click of the owner | #112 |

Source: existing .github/workflows, existing scripts, existing tests, issue #120, issue #112, issue #33, issue #60

## Module: Home
Kind: module. Purpose: the returning reader sees at once what is new, each with a date.

| No. | Feature | Today | From the input |
| :--- | :--- | :--- | :--- |
| 8.1 | Newest figures first, or topics when there are any | not built | §5, #477 |
| 8.2 | Key figures | built, four; the sixth: `[UNRESOLVED]` | WS-40, #477 |
| 8.3 | Next releases | not built | #477 |
| 8.4 | Regional view | built | WS-43 |
| 8.5 | Chart of the day | built; the window drops it | WS-44 to WS-46, #477 |
| 8.6 | List of products | built; the window drops it | WS-47, #477 |
| 8.7 | No empty block, whatever is missing | part | §4, WS-39 |

Source: existing src/App.tsx, existing src/routes/home.tsx, existing src/growth, issue #477, issue #28

## Module: New figures in words
Kind: module. Purpose: one dated sentence for every new official figure, ready to quote.

| No. | Feature | Today | From the input |
| :--- | :--- | :--- | :--- |
| 9.1 | Sentence written by rules in Polish and English | not built | #475 |
| 9.2 | Page with the newest sentences | part: a list of changes that is empty | #475, WS-67 |
| 9.3 | Feed for news readers | part: built for the list of changes | WS-68, #475 |
| 9.4 | The sentence stands on the page of its indicator | not built | #475 |
| 9.5 | Text made by rules says so | not built | #475 |
| 9.6 | Newsletter | `[UNRESOLVED]` | #31, §10 |

Source: existing src/growth/rss.ts, existing src/routes/changes.tsx, issue #475, issue #29, issue #31

## Module: Topics
Kind: module. Purpose: what people talk about, beside what the data say about it.

| No. | Feature | Today | From the input |
| :--- | :--- | :--- | :--- |
| 10.1 | List of topics per day, week, month, quarter and year | not built | #476, O32 |
| 10.2 | Page per topic: headlines as links, figures of its indicators, next release | not built | #476, O33 |
| 10.3 | Why a topic is high on the list | `[UNRESOLVED]`: a line by rule was asked for, the rule was not written | #476 |
| 10.4 | Nothing of topics is visible while they are switched off | not built | #476 |
| 10.5 | Shown to everybody | `[UNRESOLVED]` | §10, O32 |

Source: issue #476

## Module: Indicators
Kind: module. Purpose: one page per indicator that answers a search query.

| No. | Feature | Today | From the input |
| :--- | :--- | :--- | :--- |
| 11.1 | List by subject with newest values | built | WS-49 |
| 11.2 | Page with value, change, chart, definition, source | part | WS-52, §5 |
| 11.3 | Poland beside the EU | not built | #473 |
| 11.4 | Same indicator from other sources | not built on the site | O31 |
| 11.5 | Ranking of voivodeships | built | WS-52, WS-61 |

Source: existing src/indicators, existing src/routes/indicator.tsx, existing src/routes/indicators.tsx, issue #473, issue #68, issue #30

## Module: Regions
Kind: module. Purpose: how a voivodeship stands against Poland and its neighbours.

| No. | Feature | Today | From the input |
| :--- | :--- | :--- | :--- |
| 12.1 | Map and ranking for a chosen indicator | built | WS-59 to WS-62 |
| 12.2 | Profile of each voivodeship | part: two figures, six were wanted | WS-63, §4 |
| 12.3 | Official names in normal letters | part | WS-65, §8 |
| 12.4 | Counties and communes | not built; whether here: `[UNRESOLVED]` | §5 |

Source: existing src/regions, existing src/routes/regions.tsx, existing src/routes/region.tsx, issue #473

## Module: Release calendar
Kind: module. Purpose: the reader knows when the next number comes, and is reminded.

| No. | Feature | Today | From the input |
| :--- | :--- | :--- | :--- |
| 13.1 | Calendar file to subscribe to | built; empty today | WS-69, WS-70, §4 |
| 13.2 | Page with coming and past releases, by source and subject | not built | #23, #48 |
| 13.3 | One release into one's own calendar | not built | #49 |

Source: existing scripts/calendar.ts, existing src/components/SubscribeCalendar.tsx, issue #23, issue #48, issue #49

## Module: Sources and method
Kind: module. Purpose: where every number comes from and how sentences and rankings are made.

| No. | Feature | Today | From the input |
| :--- | :--- | :--- | :--- |
| 14.1 | List of the sources shown, with licence, last load and indicators | built; sources without an indicator are listed too | WS-66 |
| 14.2 | How sentences and the ranking of topics are made | not built | #471, #476 |

Source: existing src/routes/sources.tsx, existing src/dataPages/sources.ts, issue #24, issue #473

## Module: Research pieces
Kind: module. Purpose: the owner's own work, published by adding one text file.

| No. | Feature | Today | From the input |
| :--- | :--- | :--- | :--- |
| 15.1 | A text file becomes a page; without a file nothing is visible | part: same way for case studies, none exist | WS-72, WS-73, #478 |
| 15.2 | Charts of the site inside a text | not built | #478 |
| 15.3 | Page about the owner, case studies | replaced by pieces for good: `[UNRESOLVED]` | §10, #37, #38 |

Source: existing src/portfolio/studies.ts, existing src/routes/portfolio.tsx, issue #478, issue #37, issue #38

## Module: Sharing and quoting
Kind: module. Purpose: a figure travels with its source.

| No. | Feature | Today | From the input |
| :--- | :--- | :--- | :--- |
| 16.1 | Picture for a shared link, with value, period and source | not built | #95, WS-36 |
| 16.2 | Ready line to quote | part: written, not shown | WS-71 |
| 16.3 | Cards the owner posts by hand | not built | §5, #363 |

Source: existing src/dataPages/citation.ts, existing src/seo.ts, issue #95, issue #363

## 4. Not known yet

- Speed, number of readers and availability the site must bear: `[UNRESOLVED]`.
- Which quality characteristics matter most, with a number for each: `[UNRESOLVED]`; the research looks at them.
- Where the input is silent: what happens to a sentence when a value is revised or a source withdraws it; how a mistake on the site is corrected and shown; how long old sentences stay; what
  readers do when they use a browser translation or print a page; how the site is found in search engines and by AI assistants. That comparable sites have something is not alone a reason for a requirement.
- The nine questions of section 10 of the input: `[UNRESOLVED]`; first research, then the owner.

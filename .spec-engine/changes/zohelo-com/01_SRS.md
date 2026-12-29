# Software requirements specification: zohelo.com

Step 5 of the design order. It says what the whole product does and how well, not how it is built. Section names follow the framework's skeleton
(clause 9.6 of ISO/IEC/IEEE 29148:2018); core, modules and features are those of the [initial specification](initial-spec.md).

How to read a requirement. **built**: the product does it today, the record is in `.spec-engine/brownfield/`. **change**: it exists, but not like this.
**new**: it does not exist. Sources: R-n is a finding of the [research](research.md); "issue" is an issue of this repository; "existing" is something in this
repository or a number of the behaviour record; "owner" is a decision of the owner; "proposal" is the architect's own idea, or a number the architect chose.

## 1. Introduction

### 1.1 Purpose
zohelo.com tells anyone, without sign-in and without skill, what official public data say about Poland now, so that they can trust it and quote it. The problem it solves: offices
publish numbers, but not in a form people find by search, understand at a glance and pass on.

### 1.2 Scope
In: the newest figures in words, one page per indicator and per voivodeship, topics people talk about, the calendar of releases, sources and method, the owner's research pieces; Polish and English.
Out: collecting and calculating the figures (they arrive as published files), cutting data in many ways and data export (the BI portal), text written by AI, text of articles, accounts, advertising,
a newsletter, stories for every release, reports about one place, research data sets, paid offers.
Goals: every figure on the site is right and names its source; a reader has a figure and a line to quote within one minute; a returning reader sees at the top what is new, with its date; the site
runs without a person.

### 1.3 Product perspective
A running product that is being completed. It reads files that another system publishes through a written form; that form is an outside fact. The site is a set of ready pages at Cloudflare without
a server part. There is one environment; production is also the place to test, until the first official release.

### 1.4 Product functions
Core, needed on every page:
1. Published data: brings the figures to every page, and nothing that may not be shown.
2. Trust in a number: says what a figure means, how fresh it is and where it comes from.
3. Charts: draws every chart the same way, correct, light and readable.
4. Frame and finding: the reader knows where they are; search engines and links lead to the right page.
5. Look and accessibility: one calm look, usable by everybody, on a phone first.
6. Legal and privacy: the site may stand in public.
7. Build, checks and delivery: new figures arrive by themselves, broken pages do not.

Modules, which use the core:
8. Home: what is new.
9. New figures in words: one dated sentence for every new figure.
10. Topics: what people talk about beside what the data say.
11. Indicators: one page per indicator.
12. Regions: a voivodeship against Poland and its neighbours.
13. Release calendar: when the next number comes.
14. Sources and method: where every number comes from.
15. Research pieces: the owner's own work.
16. Sharing and quoting: a figure travels with its source.

### 1.5 User characteristics

| User | What they want | What they may do |
| :--- | :--- | :--- |
| Journalist or commentator | a correct figure, its source and a sentence to quote, fast | read and quote everything |
| Curious reader, often on a phone, from a search or a link | one subject in plain words | the same |
| Business reader | context for a decision, and the way into the BI portal | the same |
| Reader on the day of a release | the new number, against the last one and a year ago, and the next date | the same, and subscribe to feed and calendar |
| Reader in a region or local government | the voivodeship against Poland and its neighbours | the same |
| Reader with a keyboard, a screen reader or large letters | the same content | the same |
| The owner | a site that runs alone, a place for own research | add a text file |

How many readers there are is not known until visits are counted (BLD-09).

### 1.6 Limitations
- Only published figures of sources with settled terms. What is not published is not shown and not guessed.
- Sentences are written by rules, never by a language model (owner, 11 Nov 2026).
- Headlines of others only as a link with outlet and time (owner, O33).
- No cookies, no accounts, no advertising.
- Nothing on the site has a rhythm that needs the owner.
- Free services first; anything paid is the owner's decision.

### 1.7 Assumptions and dependencies
Confirmed by the owner: production is also the test place for now; no set of small tests; made-up data never in production.
Needed from outside: the published files in their new form, Cloudflare, GitHub. When the files cannot be read, the last good site stays (DAT-02). Topics may be missing for a long time.
Not decided: whether building on zohelo.com starts again (owner, O39). This text and the backlog can be finished without that answer.

### 1.8 Apportioning of requirements
Nothing is dropped, only ordered. Inside every release the core comes first. The backlog fixes the exact content.

| Release | What the reader gets | Mostly from |
| :--- | :--- | :--- |
| 1. Right | one source per figure and chart, all indicators that may be shown, no raw codes, a broken site does not go live | Published data, Trust in a number, Build, checks and delivery |
| 2. In public | legal pages, a page that works without scripts and is light, no known accessibility faults | Legal and privacy, Charts, Look and accessibility |
| 3. New every day | sentences on new figures, new home page, calendar, feed | New figures in words, Home, Release calendar |
| 4. Found and passed on | pictures for links, a line to quote, regions with more figures, the finding of an indicator | Sharing and quoting, Regions, Indicators, Frame and finding |
| 5. When switched on | topics, research pieces, links into the BI portal | Topics, Research pieces |
| 6. Complete | what the comparisons with the standard elements of a website ([elements.md](elements.md)) and with the words of the owner ([owner-check.md](owner-check.md)) showed to be missing | Legal and privacy, Build, checks and delivery, Regions, Research pieces |

### 1.9 Definitions

| Word | Meaning |
| :--- | :--- |
| Indicator | one published measure with its definition |
| Series | its values for one area and source, over time |
| Headline value | the newest value for Poland |
| Release | the day a publisher makes a new value public |
| Sentence | the text made by rules for one new figure |
| Topic | a subject people talk about, ranked outside this product |
| Piece | a text of the owner |
| Published form | the written description of the published files |
| Licence gate | the rule that lets only figures with settled terms onto the site |
| Page kind | all pages made the same way, such as all indicator pages |

## 2. References
- [input.md](input.md): review of the repository and all issues. [initial-spec.md](initial-spec.md). [research.md](research.md): 185 findings. [questions.md](questions.md): answers of the owner.
- `.spec-engine/brownfield/website/`: record of today's behaviour. `docs/design/research.md` (rules for numbers), `docs/architecture/zohelo-com.md`, `docs/decisions.md`.
- Rules that apply are listed in 3.7.

## 3. Specified requirements

### 3.1 External interfaces
- **Persons.** One public web address, in Polish at the root and in English under `/en`. Pictures of the main pages come with the design.
- **Published files.** Read once for every build, never by the reader's browser.
- **Programs of readers.** A news feed, a calendar file, a list of pages and marks for search engines, pictures for shared links.
- **Alerts to the maker.** Issues in this repository.
- **Hardware.** Not applicable: a browser is enough.

### 3.2 Functions

#### Core: Published data

##### Feature: Read before every build

- DAT-01 Every figure on the site comes from the published files that were read for that build. Without them no build goes live.
  Status: built
  Source: existing WS-02, existing WS-12, existing WS-13
- DAT-02 When a file is missing, cannot be read or breaks the form, the last good site stays as it is, and the message names the file and the place in it.
  Status: built
  Source: R-1, existing WS-14, existing WS-17, existing WS-22

##### Feature: The new form of the files

- DAT-03 The site reads only the new form of the published files and shows every indicator in it that is released for the public and passes the licence gate. Drafts are not shown.
  Status: change
  Source: issue #472, issue #473, issue #42, issue #43, issue #45, issue #46, existing WS-103

##### Feature: The form is checked

- DAT-04 Before a build the files are compared with the written form. A missing, renamed or wrongly typed field stops the build. A new field does not.
  Status: change
  Source: R-5, R-8, issue #461, existing WS-14, existing WS-18

##### Feature: No terms, no figure

- DAT-05 No figure, name or title from a source without settled terms is in any file of the site. A script looks through all finished files after every build and stops the deploy when it finds one.
  Status: built
  Source: R-9, R-10, R-11, issue #44, existing WS-03, existing WS-15, existing WS-16

##### Feature: One source per figure and chart

- DAT-06 A chart, table or ranking under a figure shows the series of the same source and measure as the figure. If that source has no series, no chart is drawn; no other source takes its place.
  Status: change
  Source: R-2, R-3, R-4, existing WS-50, existing WS-55, existing WS-89, existing .spec-engine/backlog/tickets/zohelo-chart-headline-source.md
- DAT-07 The same indicator, area and period has the same value on every page. A script compares all pages after every build; a difference stops the deploy.
  Status: new
  Source: R-2, existing WS-60, proposal

##### Feature: Made-up values look made-up

- DAT-08 A build from made-up files says so on every page and cannot go to production.
  Status: built
  Source: existing WS-13, existing WS-76

#### Core: Trust in a number

##### Feature: What the number is

- TRU-01 Beside every figure stand its name, the kind of change, unit and period in words. No key, code or raw date of the files is ever visible, also not in tables and in the box at the pointer.
  Status: change
  Source: R-23, issue #448, existing WS-41, existing WS-51, existing WS-52, existing WS-97

##### Feature: Whose number it is

- TRU-02 Every figure, chart, table and sentence has a line with its own publisher, licence and the day the value was taken.
  Status: change
  Source: R-12, R-22, R-6, existing WS-58, existing WS-84, existing WS-90, existing WS-91, existing .spec-engine/backlog/tickets/zohelo-source-line-per-block.md
- TRU-03 Where the site calculates (a change, a rank, a comparison), the line says "obliczenia zohelo" or "calculated by zohelo". For data of Eurostat it adds that Eurostat is not responsible for the result.
  Status: new
  Source: R-19, R-20, issue #471

##### Feature: Definition

- TRU-04 Every indicator has a definition in the language of the page, taken from the published files.
  Status: change
  Source: R-137, issue #473, existing WS-53

##### Feature: Three dates apart

- TRU-05 The period, the day of release and the day of the next release stand apart, each with its name. A date that is not known is left out, never replaced by another.
  Status: new
  Source: R-7, issue #475, existing docs/design/research.md

##### Feature: First estimates

- TRU-06 A value the publisher calls a first estimate or uncertain carries that word wherever the value stands.
  Status: built
  Source: R-14, existing WS-41, existing docs/design/research.md
- TRU-07 A value that changed after we first showed it is marked "revised" once the published files say so. Until then the site claims nothing about revisions.
  Status: new
  Source: R-17, R-18, R-119

##### Feature: Good and bad

- TRU-08 Green and red stand only where the good direction is agreed, and always with a sign and a word.
  Status: built
  Source: R-21, existing WS-41, existing WS-82

##### Feature: Numbers in the reader's language

- TRU-09 Numbers and dates follow the language of the page: decimal comma and hard space in Polish, changes of rates in percentage points, others in percent; one number of decimals per table. No change is said as "no change".
  Status: change
  Source: R-13, R-15, R-16, issue #448, existing WS-79, existing WS-80, existing WS-81, existing WS-97

#### Core: Charts

##### Feature: Part of the page

- CHA-01 Every chart is in the page when it arrives and can be read without scripts. This holds for the map too.
  Status: change
  Source: R-32, R-90, issue #474, existing WS-56, existing WS-86, existing WS-104
- CHA-02 With a pointer, a finger or the keyboard the reader can read each value of a chart.
  Status: change
  Source: R-24, issue #474, existing WS-56

##### Feature: Table behind it

- CHA-03 Every chart, the map included, has a table of the same numbers with real header cells, one step away.
  Status: change
  Source: R-33, R-34, R-38, existing WS-57, existing WS-83

##### Feature: Drawn right

- CHA-04 Lines are straight and stop where a period is missing. Bars start at zero; the axis of lines fits the values.
  Status: change
  Source: R-26, R-27, R-28, existing WS-56, existing WS-87
- CHA-05 Names stand at the lines. Below 600 pixels they stand above the chart, in the order of the lines. Marks have a contrast of at least 3 to 1 and differ in more than colour.
  Status: change
  Source: R-35, R-39, existing WS-56, proposal
- CHA-06 Every chart has two titles: what it shows with value and period, and what, where and when.
  Status: change
  Source: R-36, R-37, R-142, existing WS-52, existing WS-45

##### Feature: Map of voivodeships

- CHA-07 The map shows only shares, rates and values per person, always beside the ranking with the exact values. For a count only the ranking is shown.
  Status: change
  Source: R-30, R-31, R-149, R-154, R-151, existing WS-62

##### Feature: Line to compare with

- CHA-08 A target or reference line is shown only when its source has settled terms, and is named at the line. The inflation target of NBP waits for the answer of NBP.
  Status: change
  Source: R-29, issue #479, existing WS-53

##### Feature: Way into the BI portal

- CHA-09 Once the BI portal is open without sign-in, every chart has a link that opens the same indicator there. Until then no such link is shown.
  Status: new
  Source: issue #474, issue #479, proposal

#### Core: Frame and finding

##### Feature: Same frame everywhere

- FRA-01 Every page has a header with the main parts and the language, a visible path to where the reader is, a title, and a footer with the date of the data and the legal pages.
  Status: change
  Source: R-42, R-53, R-54, R-43, issue #39, existing WS-30, existing WS-31, existing WS-33, existing WS-34, issue #105
- FRA-02 The page for a wrong address and the page for a fault are in both languages and lead on to the indicators and the home page.
  Status: change
  Source: existing WS-08, existing WS-37, existing WS-75

##### Feature: Two languages

- FRA-03 Every page exists in Polish and English at its own address; the switch leads to the same page in the other language.
  Status: built
  Source: R-48, R-51, R-55, existing WS-01, existing WS-32

##### Feature: Found by search engines

- FRA-04 Every page has its own title and description; those of an indicator hold the newest value and its period.
  Status: change
  Source: R-47, R-49, R-139, issue #30, existing WS-36, existing WS-54
- FRA-05 The list of pages for search engines holds every page that readers should find and no other. Its dates are the days the content last changed, not the days it was checked.
  Status: change
  Source: R-50, existing WS-09, existing WS-74
- FRA-06 Indicator pages are marked for search engines as a set of data with name, period, publisher and licence.
  Status: built
  Source: R-52, R-141, existing WS-54, existing WS-48

##### Feature: Old addresses

- FRA-07 Every address the site ever gave to an indicator, a region or a list leads to its page of today or to the nearest list. The rules stay for good.
  Status: new
  Source: R-45, R-46, issue #473, existing WS-105
- FRA-09 The site stands at the owner's own address, zohelo.com. The same pages under www.zohelo.com name zohelo.com as the main one.
  Status: built
  Source: owner https://claude.ai/code/project/chan_01EeepAbybjno9DsptJWdutu?thread=cmsg_01EeepAbybjno9DsptJWdutuAfQtRSENqu2QiQN8J6HPtB, existing scripts/cloudflare-setup.ts
- FRA-10 Every page names one main address for itself. Where the same content has a second address, both name the same main one.
  Status: built
  Source: owner https://claude.ai/code/project/chan_01EeepAbybjno9DsptJWdutu?thread=cmsg_01EeepAbybjno9DsptJWdutuAfQtRSENqu2QiQN8J6HPtB, existing src/seo.ts

##### Feature: Find by typing

- FRA-08 On the list of indicators and regions a reader can type part of a name, with or without Polish accents, and the list gets shorter. When nothing fits, the page says so and shows the subjects.
  Status: new
  Source: R-40, R-41, R-44, issue #140, proposal

##### Feature: The other products of zohelo

- FRA-11 One page, linked from the footer of every page, shows all products of zohelo grouped by what they are for, each with one line on what a reader gets there. One that asks to sign in is marked so and has no link that leads to a locked door.
  Status: new
  Source: owner https://claude.ai/chat/c38112b0-0988-4720-a580-fb829719977b, proposal

#### Core: Look and accessibility

##### Feature: One look

- LOO-01 Colours, type and components come from one list. A colour written elsewhere in the code is refused by the check.
  Status: change
  Source: R-56, R-57, R-60, R-67, issue #350, existing WS-38, existing WS-77, existing WS-78, existing WS-85, existing WS-27
- LOO-02 The look is the newspaper look that the owner picked on pictures on 27 December 2026, drawn for this site and not that of the BI portal, and it is the only one on the site.
  Status: change
  Source: owner https://claude.ai/code/project/chan_01EeepAbybjno9DsptJWdutu?thread=cmsg_01EeepAbybjno9DsptJWdutuQd8gX1mDLCGSnarC5nHb57, issue #350, issue #93, existing WS-88

##### Feature: Usable by everybody

- LOO-03 Every page kind meets WCAG 2.2 AA. The check knows no list of allowed faults.
  Status: change
  Source: R-61, R-63, R-64, issue #435, existing WS-24, existing WS-25, existing WS-94
- LOO-04 The page about the site says how accessible it is, what does not work yet and whom to write to.
  Status: new
  Source: R-65, proposal
- LOO-08 Menu, headings and charts are tried by script with two screen readers when pages or charts change: NVDA and VoiceOver.
  Status: new
  Source: owner https://claude.ai/chat/c38112b0-0988-4720-a580-fb829719977b

##### Feature: On every screen

- LOO-05 Every page kind can be read from a width of 320 pixels without moving it sideways; wide tables move inside their own frame. A script measures this at 320, 390 and 1440 pixels before every merge.
  Status: change
  Source: R-62, R-66, existing WS-24, existing WS-35

##### Feature: Name and mark

- LOO-06 The name is written "zohelo" everywhere; the site has a word mark and an icon.
  Status: change
  Source: issue #56, issue #106, issue #107, existing WS-93, existing .spec-engine/backlog/tickets/zohelo-lowercase-name.md

##### Feature: Dark appearance

- LOO-07 A reader whose device asks for a dark appearance gets one, with the same contrast rules. It comes after all repairs.
  Status: new
  Source: R-58, R-59, existing docs/decisions.md, proposal

#### Core: Legal and privacy

##### Feature: Terms of use

- LEG-01 One page, linked from every footer, says that the site informs and does not advise, that figures belong to their publishers, that zohelo is no official statistical office and no publisher stands behind it, and that sentences and rankings are made by fixed rules.
  Status: new
  Source: R-82, issue #471, issue #81, issue #132, issue #34, existing WS-101
- LEG-02 The same page holds a table of all sources shown, each with the name of its licence, a link to it and the credit line. It is made from the published files, not typed.
  Status: new
  Source: R-169, R-9, issue #471

##### Feature: Privacy

- LEG-03 One page, linked from every footer, says who is responsible, that Cloudflare handles the visits, how visits are counted, that nothing is kept in the browser, and which rights a reader has.
  Status: new
  Source: R-68, R-73, R-77, R-74, issue #471

##### Feature: Who runs the site

- LEG-04 One page, linked from every footer, gives the name of the owner and an email address, with exactly the words the owner enters in one place. While that place is empty the site does not count as ready for the first official release.
  Status: new
  Source: R-75, R-76, R-84, R-175, issue #471, issue #479, issue #131, issue #134, owner https://claude.ai/code/project/chan_01EeepAbybjno9DsptJWdutu?thread=cmsg_01EeepAbybjno9DsptJWdutuQd8gX1mDLCGSnarC5nHb57

##### Feature: Licence of own work

- LEG-05 Texts and charts made by the site may be reused by anybody who names zohelo and the publisher; the page of terms says so and names the licence CC BY 4.0. The figures keep the licence of their publishers. The code stays all rights reserved.
  Status: new
  Source: R-69, R-81, R-83, issue #479, issue #131, owner https://claude.ai/code/project/chan_01EeepAbybjno9DsptJWdutu?thread=cmsg_01EeepAbybjno9DsptJWdutuQd8gX1mDLCGSnarC5nHb57
- LEG-10 One list names every library, letter, picture and map border of others that reaches the reader, with its version and licence. A script makes it, and the check refuses a part whose licence is unknown or not allowed. The page of terms links to it.
  Status: new
  Source: owner https://claude.ai/code/project/chan_01EeepAbybjno9DsptJWdutu?thread=cmsg_01EeepAbybjno9DsptJWdutuAfQtRSENqu2QiQN8J6HPtB, proposal

##### Feature: Nothing from strangers

- LEG-06 The reader's browser loads nothing from other companies except the count of visits. The browser is told this rule and enforces it on every page.
  Status: new
  Source: R-98, R-95, R-94, issue #471, issue #33, existing WS-102, existing WS-78
- LEG-09 Every connection to the site is encrypted. An address asked without encryption leads to the encrypted one.
  Status: built
  Source: owner https://claude.ai/code/project/chan_01EeepAbybjno9DsptJWdutu?thread=cmsg_01EeepAbybjno9DsptJWdutuAfQtRSENqu2QiQN8J6HPtB, existing scripts/cloudflare-setup.ts

##### Feature: Report an error

- LEG-07 Every page has a link to write to us about an error; the message already holds the address of the page. No form and no account is needed.
  Status: new
  Source: R-70, issue #129, issue #471
- LEG-08 Our own mistakes that readers could see stand in one public list with date, page, what was wrong and what is right. An entry is a line in a text file.
  Status: new
  Source: R-71, R-72, proposal
- LEG-11 Whoever finds a weakness of the site can report it so that only the owner reads it. The way is written down in the repository and open; a script looks once a day whether it still is and opens one alert when not.
  Status: change
  Source: owner https://claude.ai/code/project/chan_01EeepAbybjno9DsptJWdutu?thread=cmsg_01EeepAbybjno9DsptJWdutuAfQtRSENqu2QiQN8J6HPtB, existing .github/SECURITY.md, proposal

#### Core: Build, checks and delivery

##### Feature: Built by itself

- BLD-01 The site is built again after new data without a person, at least four times a day.
  Status: built
  Source: existing WS-04, existing WS-06
- BLD-02 When no new build went live for 24 hours, or a planned build failed, one alert is opened; it closes by itself after the next good build.
  Status: change
  Source: R-85, R-86, existing WS-22

##### Feature: Nothing unchecked

- BLD-03 Main takes only changes whose check is green.
  Status: change
  Source: R-93, issue #33, issue #76, issue #120, existing WS-05, existing WS-99

##### Feature: Documents without dead links

- BLD-10 Every link in the documents of the repository leads somewhere. A script checks it before a merge.
  Status: new
  Source: owner https://claude.ai/code/project/chan_01EeepAbybjno9DsptJWdutu?thread=cmsg_01EeepAbybjno9DsptJWdutuQd8gX1mDLCGSnarC5nHb57

##### Feature: No broken site

- BLD-04 The finished pages are opened by a script before they go live: every page kind, both languages, figures present, no empty block, all links inside the site lead somewhere. A fault stops the deploy.
  Status: change
  Source: R-87, R-92, R-88, existing WS-21, existing docs/architecture/zohelo-com.md, existing WS-19
- BLD-05 After a deploy the live site is asked for the same main pages. When one fails, the version before comes back by itself and planned builds wait until the fault is repaired.
  Status: change
  Source: R-87, existing WS-21, proposal

##### Feature: Tests of every part

- BLD-06 Every program file is run by at least one check, shown by what the checks really run, not by file names.
  Status: change
  Source: existing WS-28, existing WS-95, existing .spec-engine/backlog/tickets/zohelo-module-test-check.md

##### Feature: Light pages

- BLD-07 No page sends more than 200 kB of code and styles, packed. The check measures every page kind and refuses more.
  Status: new
  Source: R-89, R-90, existing docs/architecture/zohelo-com.md

##### Feature: Safe parts

- BLD-08 A change that brings a part of others with a known high or critical fault is refused; a new fault in a part we use opens one issue.
  Status: change
  Source: existing WS-11, existing WS-96, existing .spec-engine/backlog/tickets/zohelo-dependency-advisories.md

##### Feature: Count of visits

- BLD-09 Visits per page are counted without cookies and without telling readers apart.
  Status: new
  Source: R-73, R-94, issue #26, issue #60, issue #112, existing WS-100

#### Module: Home

##### Feature: What is new

- HOM-01 The page has one title that says what the site is. Below it stand first the topics when there are any, then the eight newest sentences, each with its date.
  Status: new
  Source: R-103, R-104, R-105, R-108, issue #477, existing WS-108

##### Feature: Key figures

- HOM-02 Six key figures, each with value, change, period and a small chart, lead to their indicator pages: inflation, unemployment, growth of the economy, wages, population and the interest rate; an indicator that may not be shown is replaced by the next one of a written list.
  Status: change
  Source: R-100, R-102, issue #477, existing WS-40, proposal

##### Feature: Next releases

- HOM-03 The next five releases stand with date, publisher and indicator, and a link to subscribe.
  Status: new
  Source: R-101, issue #477

##### Feature: Regions on the home page

- HOM-04 One line leads to the 16 voivodeships; the ranking of today moves to the page of regions.
  Status: change
  Source: R-109, existing WS-43, issue #477, proposal

##### Feature: What goes

- HOM-05 The chart of the day is not on the site any more, and the list of products is not on the home page any more (it gets its own page, FRA-11).
  Status: change
  Source: issue #477, issue #28, issue #80, existing WS-44, existing WS-46, existing WS-47

##### Feature: Nothing empty

- HOM-06 On every page a block without content is left out. A page without content says why and when it will have some. A script tries the home page with every combination of missing topics, sentences and pieces.
  Status: change
  Source: R-107, issue #477, existing WS-39, existing WS-42

#### Module: New figures in words

##### Feature: Sentence by rules

- NEW-01 For every new figure in the published facts there is one sentence in Polish and one in English: indicator, period, value, change against the period before, and a year ago or the highest or lowest since, when the facts hold it. The figure comes first.
  Status: new
  Source: R-110, R-111, R-113, R-114, R-116, R-122, issue #475, existing WS-106
- NEW-02 Every sentence is literally true: rose, fell and unchanged follow written limits, points and percent are never mixed, no cause is named. A script tries the rules on stored facts with the expected text for each case.
  Status: new
  Source: R-115, R-117, issue #475, existing docs/design/research.md

##### Feature: Page of the newest

- NEW-03 One page lists the sentences of the last 45 days, newest first, Poland before the EU, each with its date and a link to its indicator. It replaces the page of changes. No sentence has a page of its own.
  Status: change
  Source: R-112, R-118, issue #475, issue #29, existing WS-67

##### Feature: News feed

- NEW-04 A feed in each language holds the same sentences. The mark of an entry is made of indicator, area and period, so that a changed text is not a new entry.
  Status: change
  Source: R-120, issue #475, existing WS-68

##### Feature: Sentence at the indicator

- NEW-05 Every indicator page begins with its sentence, made by the same rules from the newest value, also when the release is older than 45 days.
  Status: new
  Source: R-122, issue #475

##### Feature: Made by rules, and says so

- NEW-06 Where sentences stand, one line says that they are made automatically by fixed rules from the data of the named publisher.
  Status: new
  Source: R-121, issue #475

##### Feature: Newsletter

- NEW-07 There is no newsletter and no address of a reader is kept. The feed and the calendar file are the ways to be told about something new.
  Status: built
  Source: R-123, issue #31, issue #70, issue #71, issue #72, existing WS-68, owner https://claude.ai/code/project/chan_01EeepAbybjno9DsptJWdutu?thread=cmsg_01EeepAbybjno9DsptJWdutuQd8gX1mDLCGSnarC5nHb57

#### Module: Topics

##### Feature: List of topics

- TOP-01 One page lists the topics of the last day, week, month, quarter and year, each with rank, direction and the dates the list covers.
  Status: new
  Source: R-124, R-127, issue #476

##### Feature: Page of a topic

- TOP-02 The page of a topic shows what the data say (each linked indicator with figure, sentence and chart, and the next release) and, apart from it, what is being said: at most five headlines, each only a link with outlet, time and language.
  Status: new
  Source: R-125, R-126, R-129, R-130, R-131, R-132, R-133, issue #476, existing WS-107
- TOP-03 A topic without an indicator of ours says so and is kept out of the list for search engines.
  Status: new
  Source: R-128, R-118, issue #476, proposal

##### Feature: Why it is high

- TOP-04 One line per topic says which of the three signals (news, volume, attention) stands out most, in plain words made by rules.
  Status: new
  Source: issue #476, proposal

##### Feature: Off until switched on

- TOP-05 While the published files hold no topics, nothing on the site mentions them: no page, no menu entry, no block. When they come, the parts still stay off until the owner switches the topics on: one line in a file of the repository, which says no until then.
  Status: new
  Source: owner https://claude.ai/code/project/chan_01EeepAbybjno9DsptJWdutu?thread=cmsg_01EeepAbybjno9DsptJWdutuQd8gX1mDLCGSnarC5nHb57, issue #476, existing docs/decisions.md

#### Module: Indicators

##### Feature: List by subject

- IND-01 All indicators stand on one page by subject, each with newest value, period and change.
  Status: built
  Source: R-136, R-144, existing WS-49, issue #68

##### Feature: Page of an indicator

- IND-02 The page answers in this order: sentence, value with change and a year ago, chart, table of the last 12 values, definition, publisher with licence, last and next release.
  Status: change
  Source: R-134, R-135, R-143, issue #473, issue #30, issue #68, existing WS-52

##### Feature: Beside the EU

- IND-03 Where the same source has a value for the EU, it stands as a second line in the chart and as a sentence with the difference.
  Status: new
  Source: R-140, R-29, issue #473

##### Feature: Other sources

- IND-04 Where other sources publish the same indicator, their newest values stand in one small table with publisher, period and what they define differently. None replaces the headline value.
  Status: new
  Source: R-138, R-2, existing docs/decisions.md

##### Feature: Voivodeships in order

- IND-05 Where values for voivodeships exist, the page has their ranking and the map.
  Status: built
  Source: existing WS-52, existing WS-61

#### Module: Regions

##### Feature: Map and ranking

- REG-01 For an indicator the reader picks, the ranking of the 16 voivodeships stands with value, rank, difference to Poland and period, beside the map where CHA-07 allows one.
  Status: built
  Source: R-150, R-153, R-154, existing WS-59, existing WS-60, existing WS-61, existing WS-62

##### Feature: Profile

- REG-02 The profile of a voivodeship shows every indicator that has values for all 16, at least six once six are published: value, rank, Poland, neighbours, period and publisher, and one sentence for each.
  Status: change
  Source: R-145, R-146, R-148, issue #473, existing WS-63, existing WS-64
- REG-05 The address of a voivodeship holds its name, not its number: /regions/mazowieckie. The old addresses with numbers lead on.
  Status: change
  Source: owner https://claude.ai/code/project/chan_01EeepAbybjno9DsptJWdutu?thread=cmsg_01EeepAbybjno9DsptJWdutuAfQtRSENqu2QiQN8J6HPtB, proposal

##### Feature: Names

- REG-03 Voivodeships are written with their official names in normal letters, in every place.
  Status: change
  Source: existing WS-65, existing WS-92, existing .spec-engine/backlog/tickets/zohelo-voivodeship-names.md

##### Feature: Level of the site

- REG-04 The site stops at the voivodeship. Counties and communes are not on it.
  Status: built
  Source: R-146, R-152, existing WS-59, proposal

#### Module: Release calendar

##### Feature: File to subscribe

- CAL-01 The calendar file holds every release the published list names for an indicator on the site, as a whole-day entry that does not block time. A changed text or a date moved within the month changes the entry and adds none.
  Status: change
  Source: R-156, R-161, R-162, issue #23, existing WS-10, existing WS-69, existing WS-70

##### Feature: Page of releases

- CAL-02 One page lists the coming releases by date, with publisher and indicator, and can be narrowed by publisher and subject. Below stand the releases of the last 45 days with their sentences.
  Status: new
  Source: R-157, R-158, R-160, R-163, issue #23, issue #48
- CAL-03 The hour of a release and the time zone are shown once the published list holds them.
  Status: new
  Source: R-155, R-159

##### Feature: One entry

- CAL-04 Each release can be taken alone into the reader's own calendar.
  Status: new
  Source: R-156, issue #49

#### Module: Sources and method

##### Feature: List of sources

- SRC-01 One page lists only the sources that stand behind something shown: publisher, licence with link, credit line, the indicators, the day of the newest data and, apart from it, the day we last looked.
  Status: change
  Source: R-164, R-168, R-169, issue #24, issue #473, existing WS-66

##### Feature: How it is made

- SRC-02 One page explains in plain words how figures are chosen, how sentences and ranks are made, and topics once they are switched on (TOP-05), what the site calculates itself, and what the figures cannot say.
  Status: new
  Source: R-165, R-166, R-167, R-170, issue #471, issue #476

#### Module: Research pieces

##### Feature: A text file becomes a page

- PIE-01 One text file per language with title, date and summary becomes a page with day of publication and of the last change. Without a file there is no page, no menu entry and no block.
  Status: change
  Source: R-171, R-172, R-174, R-177, issue #478, issue #37, issue #38, issue #87, issue #90, existing WS-72, existing WS-73, existing WS-109
- PIE-03 A piece can be marked as a draft. A draft can be looked at on a preview address, where it says that it is one; it is never on zohelo.com and never offered to search engines.
  Status: new
  Source: owner https://claude.ai/code/project/chan_01EeepAbybjno9DsptJWdutu?thread=cmsg_01EeepAbybjno9DsptJWdutuAfQtRSENqu2QiQN8J6HPtB, proposal

##### Feature: Charts inside a text

- PIE-02 A piece can hold charts of the site. Their numbers stay those of the day of publication, stored beside the text; each chart says so and links to the page of today.
  Status: new
  Source: R-173, R-176, issue #478, proposal
- PIE-04 A piece can hold pictures. The build makes them small and sends each in the size the screen needs. A picture without a description for those who can't see it stops the build.
  Status: new
  Source: owner https://claude.ai/code/project/chan_01EeepAbybjno9DsptJWdutu?thread=cmsg_01EeepAbybjno9DsptJWdutuAfQtRSENqu2QiQN8J6HPtB, proposal

#### Module: Sharing and quoting

##### Feature: Picture for a link

- SHR-01 A shared link of an indicator, a voivodeship or a piece shows a picture of 1200 by 630 pixels with name, value, period and publisher near the number, and a text for those who can't see it. It is renewed with the figure.
  Status: new
  Source: R-178, R-181, R-182, R-183, R-185, issue #95, issue #363, existing WS-36

##### Feature: Line to quote

- SHR-02 Every indicator page has a ready line to copy: publisher, indicator, period, value, the day it was read and the address.
  Status: change
  Source: R-179, R-184, existing WS-71

##### Feature: Ready posts

- SHR-03 Every new sentence and every piece has a ready post in both languages: a text of at most 280 characters, the picture for links and the address. Nothing is posted by itself until the owner has connected an account at a network.
  Status: new
  Source: owner https://claude.ai/chat/c38112b0-0988-4720-a580-fb829719977b, proposal

### 3.3 Usability requirements
- USE-01 A new reader finds the newest inflation figure, says what it means and copies the line to quote within 1 minute on a phone, in 4 of 5 trials.
  Status: new
  Source: R-105, proposal
- USE-02 The site works in the newest versions of Chrome, Edge, Firefox and Safari, on a computer and a phone. Printed pages keep text, charts and source lines.
  Status: change
  Source: R-32, existing WS-24, proposal
- USE-03 Texts are written for people outside statistics; a term that has to be used is explained where it stands.
  Status: change
  Source: R-167, existing WS-53, existing docs/design/research.md

### 3.4 Performance requirements
Measured by a script on one page of every kind with the settings of a middle phone on a slow mobile line, for three of four openings.
- SPD-01 The main content appears within 2.5 seconds, a reaction to a touch within 200 milliseconds, and the page moves by no more than 0.1 while loading.
  Status: new
  Source: R-96, R-97, R-99
- SPD-02 A build with all indicators, both languages and all pictures is finished and live within 20 minutes.
  Status: new
  Source: R-91, proposal

### 3.5 Logical database requirements
The site has no database and keeps nothing about readers, also not in their browser. For each build it reads: list of indicators with sources and licences, newest values, series, facts on new figures,
calendar, topics, outlines of the voivodeships, state of the sources. In the repository it keeps: texts of pieces with their numbers, the list of our mistakes, the rules for sentences, old addresses.

### 3.6 Design constraints
- Ready pages without a server part, at Cloudflare as long as it is free for this use.
- The form of the published files is decided outside this product; the site follows it.
- No language model runs in the build or on the site.
- Rules for numbers: `docs/design/research.md` 4. Behaviour is approved before it is built.

### 3.7 Standards compliance

| Rule | What it asks here | Requirements |
| :--- | :--- | :--- |
| WCAG 2.2 AA | pages for everyone | LOO-03, LOO-05, CHA-03, CHA-05 |
| Terms of the publishers | publisher, licence and credit with every figure; own calculations named | DAT-05, TRU-02, TRU-03, LEG-02 |
| GDPR | who is responsible, what is handled, which rights | LEG-03, BLD-09 |
| Act on services by electronic means | contact data; whether it applies is open | LEG-04 |
| Copyright act, right of press publishers | headlines only as links | TOP-02 |
| Press law | whether the site has to be registered is a question for a lawyer | 5 |
| Data on the Web Best Practices (W3C) | origin, version, how often renewed | TRU-02, TRU-05, DAT-04 |
| RSS 2.0, iCalendar (RFC 5545) | form of feed and calendar | NEW-04, CAL-01 |
| ISO/IEC 25010 | used as a list to check that nothing is forgotten; no conformance is claimed | 3.3 to 3.8 |

### 3.8 Software system attributes

#### Compatibility
- COM-01 The feed opens in two common feed readers and the calendar file in Google Calendar, Outlook and Apple Calendar.
  Status: change
  Source: R-120, R-162, existing WS-68, existing WS-69, proposal

#### Reliability
- REL-01 The site answers in at least 99.5 percent of the hourly checks of a month.
  Status: new
  Source: proposal
- REL-02 A missing or broken file of one indicator stops the build and keeps the last good site; it never leads to a page with a hole.
  Status: built
  Source: existing WS-14, existing WS-17

#### Security
- SEC-01 The site takes no input from readers and holds no key. The key for the published files can only read and exists only where the site is built.
  Status: built
  Source: existing WS-12, existing WS-20, existing WS-23
- SEC-02 Every account that can change the site, its address or its keys asks for a second step at sign-in. This stands on the list before the first official release.
  Status: new
  Source: owner https://claude.ai/code/project/chan_01EeepAbybjno9DsptJWdutu?thread=cmsg_01EeepAbybjno9DsptJWdutuAfQtRSENqu2QiQN8J6HPtB, proposal

#### Maintainability
- MNT-01 A new indicator, source or topic needs no change of program. No program file is longer than 500 lines; longer ones are divided before they are changed.
  Status: change
  Source: existing WS-07, existing WS-51, proposal

#### Flexibility
- FLX-01 Only one part of the program knows where the published files lie and what their form is.
  Status: built
  Source: existing WS-15, existing src/published.ts

#### Safety
Not applicable: nobody and nothing depends on the site at the moment of use. Wrong figures are handled in Published data and Trust in a number.

### 3.9 Operation, maintenance and retirement
- RUN-01 Parts of others are renewed once a week by a proposal that the checks confirm.
  Status: built
  Source: existing WS-11, existing WS-23
- RUN-02 When an indicator is withdrawn, its address leads to a page that says so and names the nearest one; it does not vanish.
  Status: new
  Source: R-45, proposal
- RUN-03 If the site ends, its last state stays readable as ready pages, with the date it stopped.
  Status: new
  Source: proposal
- RUN-04 The steps for running and repairing the site are written down: deploy, undo, a build that fails, a site that does not answer, a changed key, the end of the site. Each says where to look, what to do and how to see that it worked. Every alert names its step.
  Status: change
  Source: owner https://claude.ai/code/project/chan_01EeepAbybjno9DsptJWdutu?thread=cmsg_01EeepAbybjno9DsptJWdutuAfQtRSENqu2QiQN8J6HPtB, existing docs/runbooks.md, proposal
- RUN-05 The site runs on free plans. A script measures after every build how much of their limits it uses, warns from 80 percent, and stops a build that is above a limit.
  Status: new
  Source: owner https://claude.ai/code/project/chan_01EeepAbybjno9DsptJWdutu?thread=cmsg_01EeepAbybjno9DsptJWdutuAfQtRSENqu2QiQN8J6HPtB, proposal

## 4. Verification

| Requirements | How they are proven |
| :--- | :--- |
| built | the record in `brownfield/` names the evidence; the checks of a pull request keep them true |
| Published data | a script gives the build stored files, good, broken, missing and forbidden, and reads the finished pages |
| Trust in a number, New figures in words | exact values: stored facts go in, the text on the page is compared |
| Pages of all modules | a script opens them in a browser: normal, empty, at 320, 390 and 1440 pixels, with and without scripts; comparison with approved pictures; accessibility check |
| Light pages, speed | measured in the check and once a week on the live site |
| Feed and calendar | a second program reads the files; once by a person in the named programs |
| Screen readers (LOO-08) | a script moves through the pages with NVDA and VoiceOver and compares what they say with the expected words |
| Usability | the trial with five people (USE-01) |
| Legal pages | read by the owner before the first official release |

Small tests of single functions are not asked for (owner, 26 Dec 2026); those that exist stay.

## 5. Supporting information

### Weak points of this specification
- Nobody knows how many people read the site or what they look for. Which parts matter most is a judgement until visits are counted (BLD-09).
- About one requirement in five rests partly or only on a proposal of the architect, above all the numbers: 200 kB, 24 hours, 20 minutes, 1 minute for a task.
- Sentences and pieces may bring the site under the press law, and it is open whether the act on electronic services asks for a home address. Both need a lawyer before the first official release; this text can't settle them.
- Much of the value comes from outside: how many indicators are released, official release dates, topics, marks for revised values. Without them the site is right, but thin.
- "built" means that the behaviour record shows it. It was not tested again for this text; the live site was opened on 27 December.

### Decided by the architect, with the reason

| Question | Decision | Reason |
| :--- | :--- | :--- |
| Figure and chart from different sources | no chart rather than another source (DAT-06) | that mixture was the worst fault of the live site |
| Drafts of the new form | not shown (DAT-03) | the rule for a public site is released figures only |
| List of products (HOM-05) | goes from the home page to a page of its own (FRA-11) | the owner wants the site to bring the products together; the home page is for what is new, and today both others ask to sign in |
| Posts in social media (SHR-03) | the post is ready, nothing is posted by itself | the owner wished for it on 11 November 2026; posting needs accounts at the networks, which only the owner can open |
| List of the indicators before they are public | none; the rule of DAT-03 decides | the owner asked for the list on 23 December 2026, got it the same day and has not answered it; on 29 December the owner said that they do not review before a release and judge the live products |
| Links into the BI portal | only once it is open without sign-in (CHA-09) | a public reader would meet a locked door |
| Inflation target of NBP | taken off until NBP answers (CHA-08) | the same rule as for all figures of NBP |
| Counties and communes | not here (REG-04) | the BI portal has them planned, a Polish site does it already |
| Pages about the owner and case studies | replaced by pieces and the legal pages (PIE-01, LEG-04) | the window of 11 November decided it |
| Ideas to embed charts or download files | not in the product | export belongs to the BI portal (#469) |
| Files to download on the site (#50, #416, #418, #419, #420, #422) | not in the product | the same decision (#469) |
| Shared design package for other products (#20, #25, #55, #58, #59, #111) | no release; the parts stay inside this site | zohelo-bi has its own design, so nobody would use the package |
| Containers and finished design rounds (#19, #21, #22, #346, #347, #348, #349) | ask for nothing by themselves | their open parts have issues of their own |
| Newsletter, journal, reports, research data sets, growth (#227, #228, #230, #268, #270, #273, #274, #282, #283, #284, #364, #365) | see 1.2 and [questions.md](questions.md) | the owner's answer |
| Topic without a figure of ours | shown, but not offered to search engines (TOP-03) | a page of links only is seen as poor content |
| Cards to post by hand | no picture of their own (SHR-01, SHR-03) | the picture for links is the same card |
| Publishing at a set time | not in the product | the site is built four times a day by the clock; a piece appears with the merge that takes its draft mark away |
| One store of pictures | not in the product | one owner and few pictures: each stands beside the text that uses it |
| Addresses of voivodeships | names in place of numbers (REG-05) | a reader and a search engine can read them; the old ones lead on, so nothing is lost |
| Sixth key figure | the interest rate, or the next of a written list (HOM-02) | the rate waits for NBP, so the list decides until then |

### Not checked
- At which networks the owner wants to post. Nothing is posted until an account is connected (SHR-03).
- Whether the accounts at GitHub, Cloudflare and the seller of the address ask for a second step today (SEC-02). Only the owner can see that.
- On 28 December 2026 the private way to report a weakness was switched off in this repository (LEG-11), although SECURITY.md names it. Only the owner can switch it on.
- The clauses of the ISO standards were not read; only their section names are used.
- Today's speed on a phone was not measured; the numbers in 3.4 are targets.
- Whether the press law, the act on electronic services and the Polish act on open data apply, and how.
- How many indicators will be released in the new form by the time the site moves to it.

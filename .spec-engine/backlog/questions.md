# Open questions from the issue audit

## site


### Q1 Does the stop on zohelo.com development (decision O39, 12 Nov 2026) still stand?
- A) Keep the stop; fix nothing.
- B) Lift it for correctness, legal and safety fixes only.
- C) Lift it fully, including the public window (#469 work).

Blocks: Every ticket for this repo.
Recommendation: B. The live site shows wrong chart data and wrong source names today.

### Q2 May gap tickets get new issues although O45 says no new issues?
- A) Yes, one issue per gap ticket.
- B) Put all gaps into one bug issue per severity.
- C) No; keep them as files only.

Blocks: Tickets chart-headline-source, source-line-per-block, regional-source-lines, voivodeship-names, lowercase-name, module-test-check, dependency-advisories.
Recommendation: A. A PR cannot pass `check` without its own open Task or Bug.

### Q3 What licence do the site's own texts and charts carry?
- A) All rights reserved; quoting with the source named is allowed.
- B) CC BY 4.0.
- C) CC BY-NC 4.0.

Blocks: #471, #479.
Recommendation: A, as #471 proposes; it can be opened later.

### Q4 How is the link into zohelo BI labelled for the public?
- A) "Open in zohelo BI (access by invitation)".
- B) Show no link until access is open.
- C) "Open in zohelo BI" with no note.

Blocks: #474, #477, #479.
Recommendation: A. It is the issue's default and does not surprise the reader.

### Q5 What rule writes the "why hot" line on a topic?
- A) No line; show rank and trend only.
- B) A fixed sentence from trend and number of outlets.
- C) The owner writes it per topic.

Blocks: Part of #476.
Recommendation: A for the first version.

### Q6 What is the sixth home tile?
- A) Show five tiles.
- B) GDP per capita.
- C) EUR/PLN exchange rate.

Blocks: Part of #477.
Recommendation: A. Add a sixth only when there is a reason.

### Q7 Which inflation target is drawn as the reference line?
- A) NBP target 2.5% with its ±1 pp band, as today.
- B) The 2.5% line only.
- C) No target line.

Blocks: #479 and the chart work in #474.
Recommendation: A.

### Q8 How should the data platform code the national total of Eurostat inflation, unemployment and population series (inferred cause of the missing Eurostat charts)?
- A) Fix in zohelo-data so totals are published as `_T`.
- B) Teach the site the other total codes.
- C) Wait for published v2 (#473) and leave the three charts out.

Blocks: Getting the three live charts back after chart-headline-source.
Recommendation: A if the cause is confirmed, else C. It is one rule in one place.

### Q9 Should zohelo.com publish topics once they exist?
- A) Yes, after the owner reviews a few weeks of output.
- B) Yes, at once.
- C) No.

Blocks: Going live with #476.
Recommendation: A.

### Q10 Who writes the release sentence shown on zohelo.com?
- A) The site writes it from the numbers, as #475 says.
- B) zohelo BI writes it and the site shows it, as docs/published.md says.
- C) Both show their own.

Blocks: #475.
Recommendation: A, then correct docs/published.md.

### Q11 Does the portfolio section go?
- A) Yes, delete it; research pieces replace it (#473, #478).
- B) Keep it until the first research piece.
- C) Keep it.

Blocks: Part of #473 and #478.
Recommendation: A.

### Q12 Should readers be able to get release news by e-mail?
- A) No; RSS and calendar only.
- B) Later, after the public window is live.
- C) Now.

Blocks: #268.
Recommendation: A for now; it would add personal data handling.

### Q13 Which header does the public site get: the D31 shell (switcher, search, serif wordmark) or a simple public navigation?
- A) Simple navigation only; drop switcher and search for zohelo.com.
- B) Full D31 shell.
- C) D31 wordmark and height, no switcher or search.

Blocks: #140.
Recommendation: C.

### Q14 Is a favicon and logo mark wanted, and which?
- A) The letter z from the wordmark font.
- B) The owner supplies a drawing.
- C) No mark.

Blocks: #107.
Recommendation: A.

### Q15 Should zohelo-journal be opened as a product discovery now?
- A) No; keep it queued until the public window is live.
- B) Start the discovery brief now.
- C) Drop it and close #268.

Blocks: #268, #228, #230.
Recommendation: A.

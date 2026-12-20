# Fact audit round 1: HISTORY 2026-12-20, 1900 "Scarcer than hen's teeth"
Independent auditor (fresh general-purpose agent; own crops and transcription of the page images; web pages read with WebFetch). **VERDICT: APPROVED. 15 of 15 claims pass, no must-fix.** C1-C6 were checked on the local scans and saved metadata, and C15 on the site generator, not on live pages (see "Not opened").

Auditor's reading of p. 7, col. 1 matches the package's quoted paragraphs. The number of new residences is smudged ("15?"); the package rightly doesn't use it.

| # | Verdict | What the source says |
|---|---|---|
| C1 | PASS | p. 1: "The Weekly Herald", "Calgary, Alberta, Thursday, December 20, 1900", "Eighteenth Year", "Whole Number 988". p. 7 running head: "THE WEEKLY HERALD, CALGARY" / "THURSDAY....DECEMBER 20, 1900". Saved metadata: `date: 1900-12-20`, `coverage: Canada;Alberta;Calgary`. Weekday calculated: Thursday |
| C2 | PASS | "vacant houses in Calgary these times are scarcer than hen's teeth"; also "The demand for residences is still greater than the supply". "Almost no" is a fair plain reading of a figure of speech; the next line attributes it |
| C3 | PASS | same sentence; the stamp words are the paper's |
| C4 | PASS | 2026 − 1900 = 126; same calendar day |
| C5 | PASS | "Nearly every day people are arriving and their search for houses is generally in vain." |
| C6 | PASS | "there is no better investment anywhere just now than building $800 cottages and renting them at $10 a month." |
| C7 | PASS | Calgary Heritage Initiative: "Between 1901 and 1911, there was a tenfold increase in population, from 4398 Calgarians to 43,706." 43,706 / 4,398 = 9.94. Statistics Canada (1947 Year Book table): 43,704 in 1911. The Canadian Encyclopedia: "increased its population by more than 1,000 per cent from 1901 to 1911", which is looser (the counts give about +894%), so it supports the scale, not the exact multiple. "About tenfold" is right |
| C8 | PASS | CMHC 2026 Rental Market Report, "Date Published: December 8, 2026": Calgary purpose-built vacancy 6.6%, "the highest among key markets". Culture Alberta, Dec 17, 2026: 6.6%, highest of any major Canadian city. Nearest on the CMHC page: Gatineau 6.5%, London 6.1%, Windsor 5.8% (all lower) |
| C9 | PASS | CMHC Figure 1, 2026, by CMA: Vancouver 3.6, Edmonton 5.1, Calgary 6.6, Toronto 3.6, Ottawa 3.8, Montréal 5.0, Halifax 2.5. All seven match. (The same report's Greater Toronto section says 3.5%; Figure 1 says 3.6%) |
| C10 | PASS | 100 / 6.6 = 15.2. Applies to purpose-built rental apartments, Calgary CMA, fall 2026 (not rented condos, 4.3% vacant) |
| C11 | PASS | CMHC Calgary: average 2-bedroom rent $1,913, "Down by 1.6%"; Culture Alberta: $1,913. "About nineteen hundred" is right |
| C12 | PASS | open, neutral, answerable either way; the script gives both high vacancy and the current rent |
| C13 | PASS | as C2; the next caption line attributes it |
| C14 | PASS | as C3 and C8 |
| C15 | PASS (code only) | origin/main web/seo_pages.py line 319 writes communities/index.html; title "Calgary communities: population, 311 requests and crime for every neighbourhood". Not opened live |

## Rules
- **Date and year:** really Dec 20, 1900; inside 1900-1969. Dec 13-19 used 1904, 1909, 1906, 1910, 1903, 1907, 1901. 1900 was last used Dec 7 (13 days ago).
- **No repeat:** no earlier post on vacancy, empty houses or this issue. Dec 13 (1904) was the value of construction; Nov 9 PM was one-bedroom rent 2020 vs 2025; Nov 29 and Dec 7 used other 1900 issues and stories.
- **Claims missing from the table:** none found. "1900 cottage $10 a month" in scene 7 is covered by C6.
- **Mismatched comparison (1900 houses vs 2026 rental apartments; city vs CMA; not inflation-adjusted):** disclosed through "purpose-built rental apartments, metro areas (CMAs)" (C9) and the small note in C11. These labels must appear in the render (advisory 1).
- **Hook:** paid off by the scan. **Question, caption CTA, follow line, site link:** present. **Partisan content:** none. **Crime, death, tragedy:** none in the script or in the three crops (the p. 1 war headline is outside the masthead crop). **Hassan's name:** not present.

## Advisories (optional)
1. Section 3's on-screen text leaves out two labels the claims table promises: "purpose-built rental apartments, metro areas (CMAs)" in scene 5 and the full note in scene 7 (only "not adjusted for inflation" is listed). Check both are readable in the render.
2. Scene 6: add a small "purpose-built rentals, Calgary area, fall 2026". Rented condos are 4.3% vacant, so 1 in 15 isn't true of every rental apartment.
3. Line 2: "generally searched in vain" doesn't say for what; "generally searched for houses in vain" is closer to the paper.
4. Section 10 wants the first spoken line under 3 s; the storyboard has line 0 running past 3.0 s. Check the measured length.
5. C7: don't rest "tenfold" on The Canadian Encyclopedia alone; its "more than 1,000 per cent" would be over elevenfold.

## Not opened
- https://archive.org/metadata/CAH_1900122001: permission prompt unanswered, not retried. The other archive.org links were not tried. Local scans and saved metadata used.
- https://en.wikipedia.org/wiki/Demographics_of_Calgary (extra check on the 1901 count): same block, not retried. The 1901 count therefore rests on the Calgary Heritage Initiative page.
- https://calgaryinsight.ca/communities/: not openable in this run; code checked instead.

## Also read
- https://www.cmhc-schl.gc.ca/media-newsroom/news-releases/2026/national-vacancy-rate-reaches-highest-level-since-1997 (Dec 8, 2026; no city rates)
- https://bnnbloomberg.ca/business/real-estate/2026/12/08/rent-growth-slows-in-2026-as-national-vacancy-rate-hits-42-cmhc (Dec 8, 2026; no city rates)
- https://www65.statcan.gc.ca/acyb02/1947/acyb02_19470103004b-eng.htm (1911 count)

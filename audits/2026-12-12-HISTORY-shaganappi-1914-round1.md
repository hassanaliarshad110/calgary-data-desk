# Fact audit, round 1: Calgary, On This Day, Dec 12, 2026 (1914, Shaganappi streetcar extension)

Package: `packages/2026-12-12-HISTORY-1914-shaganappi-streetcar.md`
Auditor: independent subagent (did not draft the package). Audit date: 2026-12-12.

## Sources checked
- **Primary scan.** I read the local copies `assets/item.jpg`, `assets/masthead.jpg`, `evidence/page1_small.jpg`, `evidence/page4_small.jpg` and `evidence/CEO_1914121201_metadata.json`, and fetched the online originals today:
  - archive.org metadata returned 200: `date: 1914-12-12`, `title: The Calgary eye opener (1914-12-12)`, `coverage: Canada;Alberta;Calgary`, `imagecount: 4`, collections peel and university_of_alberta_libraries.
  - `page/n0.jpg` returned 200 and shows the page-1 nameplate.
  - `page/n3.jpg` returned 200. It is the same page as `page4_small.jpg`: "PAGE FOUR", the S. J. Blair ad and the MAIL CONTRACT notice next to the paragraph.
  - `_djvu.txt` returned 200. The OCR has "Why all this pother @ver that Shag- ganapie street car extension? That bylaw, we firmly believe, would have passed had the people properly…".
  - The package's transcription of the paragraph matches `item.jpg` word for word.
  - The masthead reads "CALGARY EYE OPENER" over "CALGARY, ALBERTA DECEMBER 12, 1914". The masthead crop leaves out the volume number, the price and the cartoons.
- **City of Calgary newsroom (28 Jul 2015):** "Built in 1915, Shaganappi Point began as a bare-bones 18-hole golf course"; "Shaganappi Point was Calgary's first public municipal golf course and is the second oldest course in Calgary."
- **CTV Calgary:** "Calgary's first public golf course celebrated 100 years in operation on Tuesday"; "Shaganappi Point Golf Course opened in 1915"; "Shaganappi is the second oldest golf course in the city." The page shows no publication date.
- **Shaganappi Community Association, history page:** "In 1915, Shaganappi Point became a golf course"; "…the addition of the Shaganappi LRT station across from the golf course". The page dates that LRT extension to 2013. It also says: "The course was originally built to increase city park space and to grow streetcar revenue."
- **Wikipedia, Shaganappi Point station:** "opened for revenue service on December 10, 2012"; "The 27-hole Shaganappi Point Golf Course is located near the station."
- **First-comment link:** `https://calgaryinsight.ca/city-stories/?utm_…` returned 200 today, with the title "YYC City Stories · Calgary Insight". The page's meta description reads: "a free game on the real map of Calgary … learn City services, from 311 and transit to recycling and Fair Entry".
- **log.json:** 123 entries, searched for streetcar, street car, street railway, tram, Shaganappi, golf, C-Train, CTrain, LRT, Hadfield, Sprucecliffe and Eye Opener.

## Claims
| # | Verdict | Notes / correct wording |
|---|---|---|
| C1 | PASS | Paper, date and city are confirmed by the metadata (`date: 1914-12-12`, coverage Calgary) and by the page-1 date line "CALGARY, ALBERTA DECEMBER 12, 1914". The credit is accurate (Peel / U of A Libraries / Internet Archive). |
| C2 | PASS (advisory) | Line 0 and the hook are supported: "the promoter, Cecil Hadfield, owner of the Sprucecliffe subdivision. Mr. Hadfield offered to build the extension out of his own pocket". "Developer" is a fair word for "promoter … owner of the … subdivision". Line 0 attributes the story to the paper ("Calgary's Eye Opener said"), and the screen hook carries the kicker "IN THE NEWS:". Advisory: the paper says *extension*, not a whole line. "Pay for a streetcar extension" is more exact, but "line" is acceptable. |
| C3 | PASS | 2026 − 1914 = 112, and "a hundred and twelve" equals 112. Paper: "This extension would have reached the beautiful Shagganapie Park". The paragraph is on page 4 (n3 = "PAGE FOUR"). |
| C4 | **FAIL (on-screen counter)** | The narration is right. "Out of his own pocket … cover any losses for four years" matches "build the extension out of his own pocket and meet any deficit that might be incurred for a period of four years", and four = 4. The counter "4 YEARS OF LOSSES COVERED", read alone, says losses were in fact covered for four years. The paper reports only an offer, against a deficit that "might be incurred". **Correct wording:** "OFFERED: ANY LOSSES COVERED FOR 4 YEARS" (or "OFFER: COVER ANY LOSSES FOR 4 YEARS"). |
| C5 | PASS | This is the paper's opinion, presented as its opinion: "That bylaw, we firmly believe, would have passed had the people been properly posted as to terms of the proposition". "Properly told the terms" is faithful. The label THE PAPER'S VIEW and the empty ballot box state no result. |
| C6 | PASS | 1915 = "the next year" after 1914. City: "Built in 1915" and "Calgary's first public municipal golf course". CTV: "opened in 1915" and "Calgary's first public golf course". |
| C7 | PASS (advisory) | Community association: the LRT station is "across from the golf course". Wikipedia: revenue service from December 10, 2012, so SINCE 2012 is correct. Advisory: the community page dates the LRT extension to 2013. Wikipedia and the opening date it gives make 2012 correct; the community page is cited only for "across from". |
| C8 | PASS | "Would you have voted yes on his streetcar deal? Yes or no?" is hypothetical, two-sided and not leading. It names no candidate or party. |
| C9 | PASS | The drawings are generic and labelled "drawn illustration". The track ending in the hook is a visual, not a claim. |
| C10 | **FAIL** | Caption line 1, "On this day in Calgary, 1914: a developer offered to pay for a streetcar line himself 🚋", drops the "in the news" framing. It dates the offer to Dec 12, 1914. The paper reports an offer made earlier: the bylaw "would have passed" and the paper "always approved of this proposition". The same fix was required on Dec 5, Dec 6 and in the Dec 12 oil draft; Dec 7-11 all use "the news was" or "a paper reported". **Correct wording:** "On this day in Calgary, 1914: the news was that a developer had offered to pay for a streetcar line himself 🚋" |
| C11 | PASS (advisory) | The caption's facts are supported, and its only figure is 1914. Two advisories: (a) "if people had understood the deal" shifts the paper's "properly posted as to terms" (informed) toward comprehension; "if people had been properly told the terms" matches the paper and line 3. (b) "for years" is vague for "four years"; "for several years" is closer and still has no figure. |
| C12 | PASS (link works) / advisory | The link returns 200 with the title "YYC City Stories · Calgary Insight". The link text "More Calgary stories from the past" does not describe the page, which is a game about City services. A matching link exists: `https://calgaryinsight.ca/communities/shaganappi/` returns 200 ("Shaganappi, Calgary: population, 311 requests and crime"). Suggested: "🔗 See Shaganappi today: https://calgaryinsight.ca/communities/shaganappi/?utm_source=social&utm_medium=reel&utm_campaign=calgary_on_this_day". |

## Checks
- **Date and year:** the article is from Dec 12, 1914 (inside 1900-1969). PASS.
- **Year repeat:** HISTORY entries dated Dec 5-11 in log.json used 1901, 1907, 1900, 1903, 1911, 1913 and 1902. 1914 is not among them. PASS.
- **Line 0:** "On this day in nineteen fourteen, Calgary's Eye Opener said a developer offered to pay for a streetcar line." It starts with the required pattern ("Calgary…") and says what happened. PASS. Advisory: at about 18 words, it will run well over the section-10 target of under 3 s.
- **Frame 0:** "ON THIS DAY IN CALGARY", "DEC 12, 1914", "IN THE NEWS:" and a concrete hook (a claim, not a riddle) all appear at frame 0. The date chip is on every scene from frame 0. PASS.
- **No crime, death or tragedy:** PASS. The item crop is the paragraph only. The page-1 crop is the nameplate and date line only. The page-4 neighbours (candidate ads "S. J. Blair, Candidate for Alderman" and "C. J. Bryan, To the Electors") must stay out of frame: the left edge of `item.jpg` shows only a column rule and stray letter fragments, which is acceptable.
- **Partisanship:** neutral. The vote is told as the paper's opinion, and no candidate, party or election material is shown or named. Hadfield is not named in the narration. PASS.
- **Closing question:** two-sided. PASS.
- **Caption figures:** only "1914". PASS.
- **Hassan:** not in the package, narration, screen text, caption or first comment. PASS. The link-check evidence file contains a github.io host, but that file is not published.
- **Claims-table coverage:** every narration line, screen chip, counter, label, caption line and the first comment is in C1-C12. PASS.
- **Overstatement:** nothing states that the bylaw was defeated or that the offer was certain, apart from the C4 counter. Nothing states that Shaganappi Park is the golf course. See flag A2 on the juxtaposition.

## Flags
**Blocking**
- **B1: Facebook topic repeat (PLAYBOOK 0d rule 3).** The 2026-11-19 FLAGSHIP "Calgary's Forgotten Streetcars: How Rail Vanished and Came Back as the CTrain" was PUBLISHED on Facebook twice: post 434513228 at 2026-11-19 17:30 and Reel 434924238 at 20:00. That is 23 days ago, inside the 30-day window. Its subject is Calgary's streetcars and their return as the CTrain. Its line L6 is the same story beat as today's: "Out west, a developer offered the city two islands for a park, if it ran streetcars over his bridge." Today's reel tells a developer's offer to fund a streetcar extension to a park, and ends on the C-Train today. The package's no-repeat note is wrong: it lists only December flagships and says there was no recent flagship about streetcars. This reel cannot go to Facebook before about Dec 19.
- **B2 (C10):** caption line 1 dates the offer to this day. Use the correct wording given in the C10 row.
- **B3 (C4):** the on-screen counter "4 YEARS OF LOSSES COVERED" presents the offer as something that happened. Use the correct wording given in the C4 row.

**Advisory (non-blocking)**
- A1 (C11): change "if people had understood the deal" to "if people had been properly told the terms", and "for years" to "for several years".
- A2: the narration moves from "Shaganappi Park" (line 1) to "Shaganappi Point … golf course" (line 4) and "across from it" (line 5). It never says they are the same place, which is correct; the "Not claimed" list also records this. Even so, viewers may infer it. Keep "SHAGANAPPI PARK" as the paper's words on screen in scene 1, and don't draw the golf flag at the hook's "SHAGANAPPI →" sign.
- A3: Calgary Transit's own spelling is "CTrain". The burned-in captions and line 5 text say "C-Train", while the Nov 19 flagship used "CTrain". Keep "see train" for the voice only.
- A4 (C12): the link text does not match the page (a City-services game). Use the Shaganappi community link given in the C12 row.
- A5: line 0 is long for the "under 3 s" target.
- A6: the CTV page has no visible date. The City release (28 Jul 2015) carries C6 on its own, and CTV agrees with it.

## Fixes required
1. **B1:** use one of these options:
   - (a) Post this reel to **Instagram only** today, removing Facebook from the Metricool post and the log providers.
   - (b) Switch the Facebook (or the whole) slot to backup 1, after its own full audit and a repeat check of log.json: Edmonton Daily Bulletin, Dec 12, 1914, Calgary curlers' provincial bonspiel on a river rink. The 2026-12-02 HISTORY entry mentions a bonspiel, so check it.
   In either case, rewrite the package's no-repeat note to disclose the Nov 19 streetcar flagship (on Facebook Nov 19 at 17:30 and 20:00), including its developer-streetcar-park beat.
2. **C10:** change caption line 1 to "On this day in Calgary, 1914: the news was that a developer had offered to pay for a streetcar line himself 🚋".
3. **C4:** change the counter to "OFFERED: ANY LOSSES COVERED FOR 4 YEARS" (or "OFFER: COVER ANY LOSSES FOR 4 YEARS").
4. Optional: apply advisories A1, A3 and A4.

Then send the package to a new auditor (round 2).

VERDICT: NOT APPROVED

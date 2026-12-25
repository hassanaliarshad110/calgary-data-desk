# Audit round 2: 2026-12-25 HISTORY, 1913 power plants (Calgary, On This Day)

Auditor: independent (did not write the package or the round 1 audit). Package: `packages/2026-12-25-HISTORY-1913-power-plants.md` (sections 1, 2-3, 6, 7; section 8 for the no-repeat and year rules only).

## What I opened myself
- **Scans:** `assets/item.jpg`, `assets/date.jpg` and `evidence/WKT_1913122501_p8_item_context.jpg`. I also downloaded the full-resolution p. 8 (`https://archive.org/download/WKT_1913122501/page/n7.jpg`, 4780x7258) and cropped two areas:
  - the running head, which reads "The Wetaskiwin Times ... Thursday December 25 1913";
  - the foot of the page, where the item sits in the centre column under the "Heroic." joke. The Red Deer obituary is in the column to its left and the P. Burns & Co. ad is to its right.
- **OCR:** `evidence/WKT_1913122501.txt`, lines 7492-7503. It agrees with the scan.
- **Metadata:** local `evidence/WKT_1913122501_metadata.json` and the live https://archive.org/metadata/WKT_1913122501 (curl, today). Both give `date: 1913-12-25`, `title: The Wetaskiwin times (1913-12-25)` and 8 images, in collections peel_newspapers and university_of_alberta_libraries.
- **Python checks:** 25 Dec 1913 was a Thursday; 2026 - 1913 = 113; 50 x 1.609344 = 80.47 km.
- **Web (opened today):**
  - Alberta Energy Heritage, "Early Alberta Hydro History" and "Horseshoe Dam Hydroelectric Plant" (WebFetch, plus curl for the full sentences);
  - Wikipedia, Seebe, Alberta and Enmax;
  - ENMAX, Shareholder Relationship;
  - CBC, Enmax financial report.
- **Files:** `log.json` (206 entries) and `motion/geo/calgary_base.json` meta.
- **Not available:** the production folder holds only `assets/` and `evidence/`. There is no scene.js, cues.json or rendered MP4 in it or on any local branch. I therefore audited the on-screen text as written in package sections 2-3. The render must match that text.

## The item, read from the scan (item.jpg = context crop = full p. 8)
"Calgary, Dec. 20.—The feasibility of developing 40,000 continuous horse power within fifty miles of Calgary was reported on at the annual meeting of the industrial bureau last night. The government engineers have passed upon the power possibilities favorably and the municipal authorities contemplate the acquisition of the power rights and the construction of four generating plants within the next 18 months."

The package transcription matches the scan word for word. The printed typos "ribhts" and "p lants" are rendered correctly as "rights" and "plants".

## Round 1 fixes
| Round 1 request | Status |
|---|---|
| Caption "printed on Christmas Day" changed to "dated Christmas Day" | **Done.** The caption reads "An Alberta paper dated Christmas Day reported ...", and the C4 wording matches. (Housekeeping: section 8 of the package still says "an issue printed on Christmas Day". It is internal and not published, but should be aligned.) |
| Closing question premise | **Done.** The voice (line 7), the screen and the caption now all read "Should a city own its own power company, (?) yes or no?". The question has no factual premise and is two-sided. |

## Claims
| # | Claim (as worded) | Verdict | Evidence / note |
|---|---|---|---|
| C1 | *The Wetaskiwin Times*, Wetaskiwin, Alta., Thursday, Dec 25, 1913, p. 8; "ON THIS DAY · DEC 25, 1913"; "PAGE 1 · CHRISTMAS DAY"; "The Wetaskiwin Times · Alberta · Dec 25, 1913"; scan credits | PASS | Three independent date checks: live IA metadata 1913-12-25, the p. 1 date line ("VOL. XIII No. 40 · WETASKIWIN, ALTA., THURSDAY, DECEMBER 25th, 1913"), and the p. 8 running head ("Thursday December 25 1913"). The item is at the foot of p. 8 (leaf n7). The issue is dated Dec 25, and 1913 is within 1900-1969. The credit "Peel's Prairie Provinces, U of A / Internet Archive" is supported by the collections peel_newspapers and university_of_alberta_libraries. |
| C2 | Voice: "On this day in nineteen thirteen, Calgary eyed four power plants of its own." Screen: "THE PAPER REPORTED: Calgary eyed four power plants of its own", "4 PLANTS?". Caption line 1. | PASS | "the municipal authorities contemplate ... the construction of four generating plants" (dateline Calgary) supports this. "Eyed" = contemplate, and "of its own" = municipal. Advisory, as in round 1: the meeting was on Dec 19 and the paper is dated Dec 25. "On this day ... eyed" follows the series convention, the screen says "THE PAPER REPORTED", and line 1 attributes the claim straight away. "Contemplate" is in the present tense, so the plan was still under consideration when the paper reported it. |
| C3 | "A hundred and thirteen years ago today" / "113 YEARS AGO TODAY" | PASS | 2026 - 1913 = 113, and the issue date is Dec 25. Today is 2026-12-25. |
| C4 | "a Christmas Day paper in Alberta carried the news" / "CHRISTMAS DAY" / caption "An Alberta paper dated Christmas Day" | PASS | The issue is dated Thu Dec 25, 1913, Wetaskiwin, Alta. The p. 1 banner reads "Merry Christmas and a Joyous and Prosperous New Year to All / Is the Sincere Wish of The Times". The item is on p. 8 of the same issue. |
| C5 | "Calgary's industrial bureau heard a report on developing forty thousand horsepower within about eighty kilometres." / "40,000 HORSEPOWER" / "≈80 KM" / "'fifty miles' as printed · converted: 1 mile = 1.609 km" / "CALGARY'S INDUSTRIAL BUREAU" | PASS | "The feasibility of developing 40,000 continuous horse power within fifty miles of Calgary was reported on at the annual meeting of the industrial bureau". "Heard a report on developing" is faithful; it is now weaker than round 1's "could be developed" and no longer overstates. Dropping "feasibility" and "continuous" is harmless. 50 mi = 80.47 km, so "about eighty" and "≈80" are correct. "Calgary's" is an inference from the Calgary dateline and the "last night" meeting, and it is acceptable. |
| C6 | "Government engineers gave it a favourable report." / "'FAVORABLY' (as printed)" | PASS | "The government engineers have passed upon the power possibilities favorably". "Gave it a favourable report" fairly renders "passed upon ... favorably". "FAVORABLY" is spelled as printed. |
| C7 | "City officials were weighing **buying** the power rights and building four plants within eighteen months." / "4 PLANTS · 18 MONTHS · POWER RIGHTS". Caption: "city officials were weighing **buying** power rights and building four generating plants" | **FAIL (paraphrase narrower than the source)** | The paper says "contemplate the **acquisition** of the power rights". Acquisition means obtaining by any means. "Buying" adds a mechanism, a purchase, that the item does not state. In 1913 water-power rights could also be obtained by application or licence from the Dominion government, so "buying" is not a safe gloss. The rest is faithful: "municipal authorities" = city officials, "contemplate" = were weighing, "four generating plants" = four plants, "within the next 18 months" = within eighteen months. **Fix:** change "buying" to "acquiring" in narration line 4 ("City officials were weighing acquiring the power rights ..." or "... were weighing getting the power rights ...") and in the caption ("weighing acquiring power rights and building four generating plants"). Update the C7 "Exact" note. The on-screen chip "POWER RIGHTS" is fine. |
| C8 | "By then, a dam at Horseshoe Falls, up the Bow River, was already making power for Calgary." / "ALREADY RUNNING · HORSESHOE FALLS · 1911" / caption "A dam at Horseshoe Falls on the Bow was already making power for Calgary." | PASS | Alberta Energy Heritage, Early Alberta Hydro History: "In 1911, Calgary Power ... completed the province's first major hydroelectric plant in order to provide Calgary with badly needed electricity. This plant was constructed at Horseshoe Falls on the Bow River, about fifty miles upstream from Calgary." The Horseshoe page says it was "finally finished on May 21, 1911", "provided the city's budding industry ... a plentiful and cheap source of power" and would "continue to provide reliable power for a century (and still counting)". Wikipedia Seebe: "In 1911, a hydro-electric dam was built at Horseshoe Falls." So it was running by Dec 1913. The video does not link it to the City's plan. |
| C9 | "Built by Calgary Power (now TransAlta)" | PASS | Horseshoe page: Aitken "purchased the company ..., which he renamed Calgary Power (now TransAlta)", and "Owned and operated by Calgary Power, the Horseshoe Falls Dam ...". |
| C10 | "Today, the City of Calgary is the sole owner of the power company ENMAX." / "ENMAX · THE CITY OF CALGARY IS ITS SOLE SHAREHOLDER" / caption | PASS | ENMAX: "... whose sole shareholder is The City of Calgary". CBC: "Enmax's sole shareholder, the City of Calgary". Wikipedia: "The City of Calgary is its sole shareholder" and "wholly owned subsidiary of The City of Calgary". Wikipedia also says ENMAX "owns and operates power generation facilities" and delivers electricity, so "power company" is fair. No descent from the 1913 plan is claimed. |
| C11 | "Should a city own its own power company, yes or no?" (voice, screen, caption) | PASS | Neutral and two-sided, with no factual premise. It is nonpartisan: it names no party, politician or current proposal and takes no side. |
| C12 | Today map geography credit | PASS | The `calgary_base.json` meta gives credit_on_screen as "Map data © OpenStreetMap contributors · City of Calgary Open Data" (ODbL / City OGL). |
| C13 | "drawn illustration" / "drawn map · not to scale" | PASS | The invented valley, powerhouses and town are labelled. On the Horseshoe map the Bow runs east from the mountains to Calgary, which is geographically right, and it is labelled not to scale. |

## Factual sentences missing from the claims table
None. Every narration line (0-7), every on-screen chip in sections 2-3 and every caption sentence maps to C1-C13. The follow line, the website, "Drop your thoughts below" and the first-comment link text are promotional, not factual claims.

Caption advisory, not blocking: "... reported that city officials were weighing buying power rights ... **after** engineers gave the power possibilities a favourable report". The paper joins the two with "and". The present perfect "have passed" followed by the present "contemplate" does support the order, so "after" is defensible. If the caption is being edited anyway for C7, a safer form is "... and that engineers had given the power possibilities a favourable report."

## No-repeat and year rules (log.json)
- **HISTORY years, Dec 18-24** (`year` field): 1907, 1901, 1900, 1912, 1909, 1911, 1910. 1913 is not among them; it was last used Dec 10 (15 days ago). **PASS.**
- **Last 30 days, all slots:** I searched for ENMAX, Horseshoe, Calgary Power, TransAlta, hydro, power plant/company, electric, Kananaskis, horsepower and industrial bureau. ENMAX appears only as a sponsor (Dec 7 CIVIC, Teddy Bear Toss) and in a passed-over note (Dec 16 CIVIC). Kananaskis Falls power is a side note in Dec 20 HISTORY research. Dec 12 PM (CTrain wind power) is a different subject, and the Dec 23 ORIGINS "town power company" (Forest Lawn) is a passing mention. No post has a City power-plant plan, ENMAX ownership or the Horseshoe dam as its subject. **PASS.**

## Tone and format
- **item.jpg:** only the item, from "Calgary, Dec. 20." to "months.". The left edge shows only the item's own line starts. Nothing from the Red Deer obituary, the "Heroic." joke or the P. Burns ad is in it. **PASS.**
- **date.jpg:** the masthead, date line and Christmas banner, with two Jno. Bleiler real-estate boxes. No p. 1 headlines show. **PASS.**
- **Content:** no crime, death or tragedy on screen, in the voice or in the caption. **PASS.**
- **Hook:** concrete, and starts "On this day in nineteen thirteen, Calgary". **PASS.**
- **Closing question:** neutral, two-sided, no unsourced premise; nonpartisan overall. **PASS.**
- **Caption line 1:** "On this day in Calgary, 1913: the city eyed four power plants of its own ⚡" is in the right format. #CalgaryOnThisDay is present. **PASS.**
- **Figures in the caption:** the only digits are 1913 ("four" is a word). **PASS.**
- **Metric:** distance is spoken and shown in km. "fifty miles" appears only as the printed quote next to its conversion. **PASS.** Advisory, as in round 1: horsepower is kept as printed (40,000 hp ≈ 30 MW, if wanted).

## Final verdict: NOT APPROVED (one required fix)
1. **C7 "buying" → "acquiring".** The paper says "acquisition of the power rights", not purchase. Change narration line 4 to "City officials were weighing acquiring the power rights and building four plants within eighteen months." (or "getting"). In the caption, change "weighing buying power rights" to "weighing acquiring power rights". Update the C7 "Exact" note. The narration audio must be re-rendered for line 4 (check timing and captions).

Optional, not blocking:
- caption "after engineers gave ..." → "and that engineers had given ...";
- align section 8 "an issue printed on Christmas Day" → "dated";
- horsepower conversion.

Every other claim (C1-C6, C8-C13), the year rule, the no-repeat rule, tone and format pass. Both round 1 fixes are correctly applied. Once the one-word C7 fix is made in the voice and the caption, and the render matches the package text, this package can be approved.

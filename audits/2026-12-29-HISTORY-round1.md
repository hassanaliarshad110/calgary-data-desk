# Fact audit · 2026-12-29 HISTORY · round 1

Package: packages/2026-12-29-HISTORY-1906-calgary-land-prices.md (Calgary, On This Day, Dec 29, 1906: Calgary land item in *The Saturday News*, Edmonton).
Auditor: independent subagent (did not write the package). I judged the package only against the sources below, all of which I opened myself on 2026-12-29.

## Sources opened
- IA metadata https://archive.org/metadata/SDN_1906122901: `title: Saturday news (1906-12-29)`, `date: 1906-12-29`, `notes: [public]: Weekly. Imprint varies.`, `coverage: Canada;Alberta;Edmonton`.
- Page 1 image https://archive.org/download/SDN_1906122901/page/n0.jpg (3860x5987): nameplate "The Saturday News"; date line "Vol. 2. EDMONTON, ALBERTA, SATURDAY. DECEMBER 29, 1906 NO. 2". (Dec 29, 1906 was a Saturday.)
- Page 4 image https://archive.org/download/SDN_1906122901/page/n3.jpg (3908x5949): running head "4 THE SATURDAY NEWS"; column head "With the Investor"; the Calgary item is in column 1, lower half, as stated.
- OCR https://archive.org/download/SDN_1906122901/SDN_1906122901_djvu.txt, lines 1087-1117 (reads "$140"; also "Kdmonton", "reat" for "great", etc.).
- Local crops: assets/item.jpg, date.jpg, head4.jpg, col.jpg, and evidence/second_price_zoom.jpg. All four are real crops of these two pages and match the originals. item.jpg runs from "There is no question" to "tary to it." with nothing from the next column or other items.
- Wikipedia raw wikitext (Demographics of Calgary): `|[[Canada 1906 Census|1906]]|11967`, ref "1906census" = Census of the Northwest Provinces, 1906, Table IX, p. 100.
- Census OCR https://archive.org/download/1906981906f11907engfra/1906981906f11907engfra_djvu.txt: under "19. Calgary — con.", the rows "Calgary, c / Didsbury / High River / Olds / Okotoks / Bowden / Carstairs / Cochrane / Gleichen / Riverside / Rouleauville" line up one-to-one with the totals "11,967 / 477 / 1,018 / 554 / 508 / 171 / 297 / 158 / 199 / 826 / 780" (district total 40,071). That gives Calgary city 11,967 in 1906. (This OCR hit is in Table 1, "Population by sexes in 1906 and 1901". It is the only 11,967 in the OCR. Same figure as Table IX.)
- City of Calgary Spring 2026 outlook PDF (downloaded by curl, HTTP 200). Page 19, "Table 4 - City of Calgary Population Projection", FORECAST COMPLETED January 2026: Total Population (as of April) 2025* = 1,558.7 thousand, marked "* Estimate (no Civic Census)". The City's population-outlook web page says the population outlook "is updated in January 2026 and published in our Spring 2026 ... Outlook", and gives the same Table 4. I also checked the Fall 2026 outlook: it has no City population table. So 1,558.7k (April 2025) is the City's latest official estimate.
- log.json: every slot from 2026-11-29 to 2026-12-28; PLAYBOOK section 10 (series rules).

## The printed words (checked by eye on the full-resolution scan)
"There is no question regarding the increase of real estate activity in Calgary. Suburban property is being paid particular attention to. A good deal of capital from the eastern states is coming in. Some property to the southwest of the city which was bought some months ago for $17 an acre has been disposed of by the senior member of the firm of Rutter and Young for $1?0 an acre. That there should be a general advance was inevitable. That it has been lacking in sensational features up to the present is remarkable in view of the substantial growth which the city has been undergoing and the future as a business centre which it must have in store for it. Those who are dealing in property have long since ceased to consider Calgary and Edmonton as rivals. They will both undoubtedly become great cities, as each has an immense and fertile territory tributary to it."
The package's transcription (section header, line 6) matches the scan word for word.

**The damaged digit.** I compared the broken middle digit with other digits of the same type on the same page. It matches the "5" in "$5,000,000" (col. 1, Charles May item), which shows the same damage: a thin flat top bar, a ball terminal low on the left, an open lower bowl on the right, and no left stem. It does not match the "3" in "13 feet" (col. 1, Morinville coal item), which has a heavy upper bowl. No diagonal of a "4" shows. So the price reads **$150**. The OCR's "$140" is a misread. "More than eight times" holds either way: $150 ÷ $17 = 8.82 and $140 ÷ $17 = 8.24. ($130 would give 7.65 and fail, but the glyph comparison rules out a 3.) The script and on-screen text never state the second price, which is the right call.

## Claims table
| # | Claim (as worded) | Verdict | Notes / correct wording |
|---|---|---|---|
| C1 | Issue: *The Saturday News*, Edmonton, Sat Dec 29, 1906; chips "ON THIS DAY · DEC 29, 1906", "PAGE 1 · DEC 29, 1906", "The Saturday News · Edmonton weekly · p. 4"; credits | PASS | Two date sources agree: the IA metadata date 1906-12-29 and the printed p. 1 date line. Page 4 running head and column head confirmed. Year 1906 is inside 1900-1969. |
| C2 | "On this day in nineteen oh six, Calgary's land boom made the news." | **FAIL (wording)** | The item reports an *increase* in real estate activity and one resale at more than eight times the price. But it says outright that the general advance "has been lacking in sensational features up to the present". Calling it a "land boom" goes against the article's own description. Suggested: "On this day in nineteen oh six, Calgary land prices made the news." (Also shorter, which helps the under-3-second first-line rule; see advisory A1.) |
| C3 | "A hundred and twenty years ago today" / "120 YEARS AGO TODAY" | PASS | 2026 − 1906 = 120; Dec 29 = Dec 29. |
| C4 | "an Edmonton weekly, the Saturday News, reported it." | PASS | Nameplate plus "EDMONTON, ALBERTA"; metadata "Weekly". |
| C5 | Narration "It said real estate activity in Calgary was rising, with money coming in from the eastern states." / pill "CALGARY REAL ESTATE, 1906" | PASS | "increase of real estate activity in Calgary" plus "A good deal of capital from the eastern states is coming in." A fair paraphrase that keeps "eastern states" verbatim. |
| C5-cap | Caption: "reported Calgary's real estate boom, with money coming in from the eastern states" | **FAIL (wording)** | Same "boom" problem as C2. Suggested: "reported rising real estate activity in Calgary, with money coming in from the eastern states." |
| C6 | Narration "Land southwest of the city sold for more than eight times what it cost some months before." / "SOUTHWEST OF THE CITY" / "OVER 8×" / "THE PRICE, MONTHS LATER" | PASS | "property to the southwest of the city which was bought some months ago for $17 an acre has been disposed of ... for $150 an acre". 8.8× (8.2× if read $140). The ratio is per acre, as printed. |
| C6-hook | Hook "Land southwest of Calgary sold for over 8× its price" + stamp "MONTHS LATER" | PASS with advisory | Acceptable because the "MONTHS LATER" stamp gives the time. "8× its price" is loose wording, though: a thing cannot sell for eight times its own price. Recommended: "sold for over 8× what it cost" + "MONTHS LATER". |
| C6-cap | Caption line 1: "land southwest of the city sold for more than eight times its price" | **FAIL (wording)** | No time reference, and "eight times its price" makes no sense as written (a reader may take "its price" as its value). Suggested: "On this day in Calgary, 1906: land southwest of the city sold for more than eight times what it cost a few months before 📰" |
| C7 | "It added that property dealers no longer saw Calgary and Edmonton as rivals. Both would become great cities." / stamp "NOT RIVALS?" / caption "It also said property dealers no longer saw Calgary and Edmonton as rivals." | PASS | "Those who are dealing in property have long since ceased to consider Calgary and Edmonton as rivals. They will both undoubtedly become great cities". "Would" keeps the second sentence as the paper's prediction. Keep it inside the "It added that..." line. |
| C8 | "That year, about twelve thousand people lived in Calgary." / pill "1906 CENSUS: 11,967" | PASS | 11,967 (1906 census) is confirmed in both the Wikipedia wikitext and the census OCR. "About twelve thousand" is correct rounding. Nit: the census OCR hit is in Table 1 (population by sexes). Table IX p. 100 is the Wikipedia citation. Either is fine; cite what you checked. |
| C9 | "Today, more than one and a half million do." / counter "1,558,700" / "CITY OF CALGARY ESTIMATE, 2025" | PASS | PDF p. 19, Table 4: 2025* (as of April) 1,558.7 thousand, an estimate. It is the City's latest population estimate (the Fall 2026 outlook has no population table). |
| C10 | Map of today's city limits (OSM + City of Calgary), no claim about where the 1906 land was | PASS | No location claim is made. Keep it free of any pin. |
| C11 | Drawn prairie scenes, labelled "drawn illustration" | PASS | Generic, labelled, no people. |
| C12 | "Are Calgary and Edmonton still rivals? Yes or no?" | PASS | Neutral, two-sided, opinion only. |
| C13 | First-comment link calgaryinsight.ca/?view=growth | not re-checked | Not a factual claim. The package reports HTTP 200. |

## Date and year (check 2)
PASS. The Saturday News is dated Saturday, December 29, 1906. This is confirmed by (1) the printed p. 1 date line on the scan and (2) the Internet Archive / Peel metadata `date: 1906-12-29`. The item is on p. 4 of that same issue. Today is 2026-12-29, so the dates match. 1906 is inside 1900-1969.

## No-repeat (check 3)
- HISTORY years Dec 22-28, 2026 in log.json: 1909 (Dec 22), 1911 (Dec 23), 1910 (Dec 24), 1913 (Dec 25), 1907 (Dec 26), 1901 (Dec 27), 1900 (Dec 28). **1906 is not among them: PASS.** 1906 was last used Dec 15 (14 days ago).
- Topic, all slots Nov 29-Dec 28: no Calgary land-price, real-estate or "Calgary vs Edmonton rivals" episode. The nearest are Dec 13 HISTORY (1904 building record), Dec 20 HISTORY (1900 almost no empty houses), Dec 27 HISTORY (1901 ranch land lease, a size story, not a price story), Dec 17 HISTORY (1903 phone line to Edmonton) and Dec 4 CIVIC (Calgary-Edmonton high-speed rail). None is the same story. **PASS.**
- Note only, not a block: on Dec 14 and Dec 15 the researcher dropped candidate items as "city-rivalry topics". PLAYBOOK section 10 has no rule against them (its only content bar is crime, death or tragedy). The rivalry here is the paper's statement that the cities are *not* rivals, and the question is friendly.

## Unlisted facts, numbers, sources (check 4)
- All spoken and on-screen facts are in the claims table. The numbers in words match: nineteen oh six = 1906; a hundred and twenty = 120; eight times = 8×; about twelve thousand ≈ 11,967; more than one and a half million < 1,558,700.
- The only fact beyond the article is "land boom" / "real estate boom" (C2, C5-cap), which the article contradicts (see above).
- The scene 3 highlight quotes the scan with an ellipsis and shows "$1?0 an acre" only as the printed image. There is no retyped price on screen. Fine.

## Tone, format, units (check 5)
- No crime, death or tragedy in the item or the crop: PASS. item.jpg stops at "tary to it." and leaves out the next item (George H. Shaw, coal) and column 2.
- There is an opening hook (frame-0 text plus line 0) and a closing yes/no question that is neutral and two-sided: PASS.
- Caption format: first line starts "On this day in Calgary, 1906: ..."; then the question, link and follow lines; #CalgaryOnThisDay #Calgary #yyc #CalgaryHistory plus one topic tag (#yycrealestate): PASS, subject to the wording fix in C6-cap.
- No "Hassan" in the narration, on-screen text or caption: PASS.
- Units: no acres or miles spoken or shown as text. "Acre" appears only inside the scan image (and in the package's own quotations): PASS.

## Advisories (not fact failures)
- A1. PLAYBOOK section 10 says the first spoken line must be under 3 s. Line 0 is estimated at 3.9 s. The suggested C2 wording does not lengthen it. Measure it after the voice is made.
- A2. Hook text: "over 8× what it cost" reads better than "over 8× its price" (C6-hook).

## Verdict
VERDICT: CHANGES NEEDED
1. Narration line 0 (C2): "Calgary's land boom made the news" goes against the article, which says the advance "has been lacking in sensational features up to the present". Change it to "On this day in nineteen oh six, Calgary land prices made the news." (or similar, without "boom").
2. Caption line 2 (C5-cap): change "reported Calgary's real estate boom, with money coming in from the eastern states" to "reported rising real estate activity in Calgary, with money coming in from the eastern states".
3. Caption line 1 (C6-cap): change "sold for more than eight times its price" to "sold for more than eight times what it cost a few months before". As written it has no time reference and makes no sense.
4. Recommended with the same edit: hook text "sold for over 8× its price" to "sold for over 8× what it cost" (keep the "MONTHS LATER" stamp). Also update the package title/slug wording "land boom" if it appears anywhere public.
Everything else passes: the printed words, the $150 reading (with "more than eight times" holding at $140 or $150), the date from two sources, 120 years, 11,967, the 1,558.7k City estimate, no-repeat, tone and units. A round 2 needs only to confirm these wording edits.

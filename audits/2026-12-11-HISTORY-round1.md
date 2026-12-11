# Audit round 1: 2026-12-11 HISTORY (Calgary, On This Day: Dec 11, 1902, American silver dollars)
Independent auditor subagent (did not draft the script). Verdict: **NOT APPROVED** (two small required fixes; every claim is supported by its source).

Evidence opened: assets/item.jpg, assets/masthead.jpg, evidence/page1_small.jpg, evidence/WKT_1902121101_metadata.json, /home/claude/spo/ocr/WKT_1902121101.txt (archive.org not reachable; local copies used). Web sources fetched: coinweek.com, mint.ca (2010 proof dollar product page), proddep.mint.ca (1-dollar), en.wikipedia.org (Canadian_silver_dollar, Loonie), amp.cbc.ca, corporatefinanceinstitute.com, definitions.lsd.law.

| # | Verdict | Note |
|---|---|---|
| C1 | PASS | Masthead image: "The Wetaskiwin Times." / "WETASKIWIN, ALBERTA, THURSDAY, DECEMBER, 11, 1902."; page 1 image shows "VOL. II. NO. 38."; metadata `date: 1902-12-11`, title "The Wetaskiwin times (1902-12-11)", collections include peel and university_of_alberta_libraries (credit fine). Dec 11, 1902 = Thursday (computed). Item is on page 1, column 2, under "Town Topics". |
| C2 | PASS (advisory) | Item image: "Calgary has taken steps to get rid of the American silver dollars." "was getting rid of" is a fair progressive paraphrase of "has taken steps to get rid of" as of Dec 11; the screen kicker "IN THE NEWS:" and line 1 frame it as reported. Advisory: spoken line 0 itself has no "in the news" framing (series pattern since the Dec 8/9 audits); acceptable here because the action was ongoing on the date. |
| C3 | PASS | 2026 − 1902 = 124. Weekly: the paper prints "Published every Thursday morning at The Times Printing Office, Wetaskiwin" (OCR line ~1261; stronger than the "last week's issue" line the package cites; suggest adding it to C3). Small town: page 1 "Town Topics", toast to "The Wetaskiwin Town Council". "Town Topics" label confirmed on the page image. |
| C4 | PASS | Item image: "It is stated that after New Year they will not be taken at par in any offices in the city." Line 2 "It said that…" keeps it as the paper's report, words unchanged. Advisory: "they" sits two lines after its noun (line 1 intervenes); "those coins" or "the silver dollars" would be clearer. |
| C5 | PASS in substance, FIX wording | CFI: "The term “at par” means “at face value.”"; LSD.Law: "there is no premium (selling above face value) or discount (selling below face value) applied to its price." So "not taken at par" = not accepted at full face value: line 3's reading is fair and is signposted "In other words". But "an American dollar" widens the item from American *silver dollars* (coins) to US dollars in general (notes included), which the paper does not say. Required: "In other words, an American silver dollar would no longer count as a full dollar." (optionally "…there."). No discount amount claimed: good. |
| C6 | PASS | CoinWeek: "And while two 1911-dated specimen patterns are known, Canada did not have its first circulating silver dollars until the Silver Jubilee of King George V in 1935." Mint: "Canada's first circulating silver dollar was introduced in 1935 to mark the Silver Jubilee celebrations for King George V." Wikipedia: 1911 pieces "not intended for circulation, they have been classified as pattern coins." In 1902 not even patterns existed, so the key line "No Canadian silver dollar yet" is also true. |
| C7 | PASS | Mint (above); Wikipedia: "first issued by the Royal Canadian Mint in 1935 to commemorate the Silver Jubilee of King George V"; CoinWeek (above). Two+ sources. |
| C8 | PASS | Wikipedia Loonie: "a gold-coloured Canadian coin introduced in 1987"; "The loonie entered circulation on June 30, 1987…"; "The coin's outline is an 11-sided Reuleaux polygon." Mint: "The 1-dollar circulation coin was introduced in 1987 as a cost-saving measure to replace the one-dollar bill." CBC: "Canada's $1 coin quickly became known as the loonie almost as soon as it entered circulation in June 1987." |
| C9 | PASS | Neutral yes/no question, both answers easy. |
| C10 | FIX (table + picture) | Scene 3 balance, scene 4 outline, scene 5 "1935", scene 6 "1 DOLLAR" 11-sided coin (no loon, no effigy) are generic and fine. But the hook/thumbnail coin reads "ONE DOLLAR" + "1902" with no country, and "1902" is not listed in C10. In the frame most viewers see (and only see, given the series' skip rate) it can read as a 1902 Canadian dollar, which line 4 says did not exist. Required: mark it as American on the coin ("US · ONE DOLLAR · 1902" or "U.S. ONE DOLLAR") or drop "1902" from the coin; list its exact text in C10. |
| C11 | PASS | "On this day in Calgary, 1902: the news was that Calgary was getting rid of American silver dollars 🪙": required format, reported framing. |
| C12 | PASS | Matches C4/C5 ("a dollar for a dollar" = at par) and C6/C7 ("until the 1930s"). |
| C13 | lane-checked | Checked separately by the producer (studio-probe lane); not failed. |

## Date, year and arithmetic
- Paper dated Thursday, December 11, 1902 (page-1 date line + IA/Peel metadata) = today's calendar date (Dec 11). 1902 is within 1900-1969. 2026 − 1902 = 124. Dec 11, 1902 was a Thursday.

## No-repeat and years
- Years Dec 4-10 in log.json: 1905, 1901, 1907, 1900, 1903, 1911, 1913. 1902 not used (nor in any earlier HISTORY post: 1900, 1883, 1910, 1909, 1908).
- log.json grep (coin, money, dollar, loonie, currency, silver, exchange, par): no earlier post about coins, dollars, the loonie or American currency. Hits are only: Dec 2 CIVIC police/fire budget ("more money"), Nov 18 Origins "Montreal money", a "two million dollars" budget figure, the Grain Exchange/telephone exchange, and this same item listed as a backup/dropped story in the Dec 8 and Dec 9 entries (not posted).

## Tone and rules
- Item crop is the item only (image checked: "Calgary has taken steps…" to "…in the city."). Masthead crop is nameplate + date line only. The page-1 "Deaths" notice (column 4) is not in either crop. No crime, death or tragedy in the story.
- Opening line starts "On this day in nineteen oh two, Calgary…" and says what happened. Visual hook named (0a: drawn coin spins and settles, B&W, ticks; projector flash at 3.0 s).
- Caption first line format and #CalgaryOnThisDay present (+ #Calgary #yyc #CalgaryHistory + one topic tag). No "Today in Calgary History"; no Hassan name; nothing photoreal; no real coin design.

## Flags
1. REQUIRED: line 3 "an American dollar" → "an American silver dollar" (captions follow the line word for word). The interpretation itself is a fair reading of "not taken at par".
2. REQUIRED: hook/thumbnail coin "ONE DOLLAR" + "1902" must be marked American (e.g. "US · ONE DOLLAR · 1902") or lose the date; add its exact text to C10.
3. Advisory: line 0 is 15 words; at am_michael 0.9 that is an estimated ~5-5.5 s (Dec 6's 16-word line 0 measured 5.57 s), over the playbook's "under 3 s" and at the top of ~3-5 s. Same as approved precedent; measure after voicing.
4. Advisory: line 2 "they" → "those coins" for clarity.
5. Advisory: cite "Published every Thursday morning" in C3 as the weekly evidence.

## Verdict
NOT APPROVED. Make fixes 1 and 2 (re-voice line 3 only), then send to round 2.

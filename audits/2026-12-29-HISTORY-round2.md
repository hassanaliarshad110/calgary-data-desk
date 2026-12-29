# Fact audit · 2026-12-29 HISTORY · round 2

Package: packages/2026-12-29-HISTORY-1906-calgary-land-prices.md (narration section 1, on-screen text section 3, caption section 7, claims table section 6).
Auditor: new, independent (did not write the package). Every source below was fetched fresh on 2026-12-29. The round 1 report was not used.

## Sources opened
| Source | What it shows |
|---|---|
| https://archive.org/metadata/SDN_1906122901 | `title: Saturday news (1906-12-29)`, `date: 1906-12-29`, `notes: Weekly. Imprint varies.`, `coverage: Canada;Alberta;Edmonton`, description "Page 4: With the Investor" |
| https://archive.org/download/SDN_1906122901/page/n0.jpg (3860x5987) | Nameplate "The Saturday News"; date line "VOL. 2. · EDMONTON, ALBERTA, SATURDAY, DECEMBER 29, 1906 · NO. 2" |
| https://archive.org/download/SDN_1906122901/page/n3.jpg (3908x5949) | Running head "4 THE SATURDAY NEWS"; column 1 head "With the Investor"; the Calgary item in column 1, lower half, between the A. W. Toll farm item and the George H. Shaw item |
| https://archive.org/download/SDN_1906122901/SDN_1906122901_djvu.txt | OCR of the item (lines 1087-1115) matches the scan, except the OCR reads "$140" for the damaged price |
| assets/item.jpg, date.jpg, head4.jpg, col.jpg; evidence/second_price_zoom.jpg | Real crops of the same page images; item.jpg runs from "There is no question" to "tary to it." with nothing from the next items or column; date.jpg is the nameplate and date line only |
| https://en.wikipedia.org/w/index.php?title=Demographics_of_Calgary&action=raw | Historical population row `1906 | 11967`, ref "1906census" (Census of the Northwest Provinces, 1906, Table IX, p. 100) |
| https://archive.org/download/1906981906f11907engfra/1906981906f11907engfra_djvu.txt | "11,967" appears once in the whole OCR text, in Table I (Population by sexes in 1906 and 1901, p. 66), Alberta district 19 Calgary, in the block that starts with "Calgary, c" (city). The Table IX page could not be found in the OCR, but the figure matches |
| City of Calgary, Calgary and Region Economic Outlook 2026 Spring (PDF, pdftotext) | p. 19: "Table 4 - City of Calgary Population Projection", forecast completed January 2026; "Total Population (as of April)" 2025* = 1,558.7 (thousands), under "Estimate (no Civic Census)"; 2026 forecast 1,583.2 |
| /home/claude/studio/log.json | HISTORY years used Dec 22-28: 1909, 1911, 1910, 1913, 1907, 1901, 1900 (no 1906). 1906 last used Dec 15. No HISTORY entry yet for Dec 29 |

## The damaged second price
The middle digit of "$1?0" is broken in the print. I set it beside the "5" in "$5,000,000" (same column) and the "3" in "13 feet" (same column). The broken digit has a short flat stroke at the top right and a lower bowl ending in a ball. That matches the damaged "5", and it does not match the curved upper bowl of the "3". The OCR's "4" would leave no such lower bowl. So the digit is a 5 (OCR says 4), and the price is $150 (OCR $140).
- $150 / $17 = 8.82; $140 / $17 = 8.24. "More than eight times" needs at least $136, so it holds for either reading.
- The only reading that would break it is $130 (7.65×). The digit's shape rules that out.
- The script never states the second price, and the scan is shown as printed. This is the cautious way to handle it.

## Date and year
- Two date sources agree on Saturday, December 29, 1906: the IA/Peel metadata `date: 1906-12-29` and the paper's own page 1 date line. Today is 2026-12-29. **PASS**
- 1906 is within 1900-1969. **PASS**
- 1906 was not used Dec 22-28 (last used Dec 15, 14 days ago). **PASS**

## Claims table
| # | Claim as worded | Checked against | Verdict |
|---|---|---|---|
| C1 | The Saturday News, Edmonton, Saturday Dec 29, 1906; chip "ON THIS DAY · DEC 29, 1906"; "PAGE 1 · DEC 29, 1906"; "The Saturday News · Edmonton weekly · p. 4"; scan credits | Metadata; p. 1 nameplate and date line; p. 4 running head "4 THE SATURDAY NEWS"; metadata "Weekly" | PASS |
| C2 | "On this day in nineteen oh six, Calgary land prices made the news." | p. 4 item: "the increase of real estate activity in Calgary" and the land bought at $17 an acre, sold at $1?0 an acre, printed in the Dec 29 issue | PASS |
| C3 | "A hundred and twenty years ago today" / "120 YEARS AGO TODAY" | 2026 − 1906 = 120; issue dated Dec 29; today Dec 29 | PASS |
| C4 | "an Edmonton weekly, the Saturday News, reported it." | Nameplate; "EDMONTON, ALBERTA"; metadata "Weekly" | PASS |
| C5 | "It said real estate activity in Calgary was rising, with money coming in from the eastern states." / "CALGARY REAL ESTATE, 1906" / caption "reported rising real estate activity in Calgary, with money coming in from the eastern states" | "There is no question regarding the increase of real estate activity in Calgary." "A good deal of capital from the eastern states is coming in." | PASS |
| C6a | Narration: "Land southwest of the city sold for more than eight times what it cost some months before." | "Some property to the southwest of the city which was bought some months ago for $17 an acre has been disposed of … for $1?0 an acre." 8.2× or 8.8× | PASS |
| C6b | On screen: hook "Land southwest of Calgary" / "sold for over 8× what it cost" / stamp "MONTHS LATER" (under chip "THE PAPER REPORTED:"); "SOUTHWEST OF THE CITY"; "OVER 8×"; "THE PRICE, MONTHS LATER" | Same | PASS |
| C6c | Caption first line: "On this day in Calgary, 1906: land southwest of the city sold for more than eight times what it cost a few months before" | Same | **FAIL (wording).** (1) The paper does not say when the land was sold. It says only that it "has been disposed of", so the date of the sale is unknown. With no attribution, this line presents the sale as a Dec 29, 1906 event. The narration ("made the news") and the hook (chip "THE PAPER REPORTED:") both credit the paper; the caption does not. Earlier captions in the series used "a paper reported" for the same reason (Dec 3, 5, 6, 23). (2) "a few months" is narrower than the paper's "some months", and it differs from the narration's "some months before". Correct wording is in fix 1 |
| C7 | "It added that property dealers no longer saw Calgary and Edmonton as rivals. Both would become great cities." / stamp "NOT RIVALS?" / caption "It also said property dealers no longer saw Calgary and Edmonton as rivals." | "Those who are dealing in property have long since ceased to consider Calgary and Edmonton as rivals. They will both undoubtedly become great cities…" "would" keeps the second sentence as the paper's forecast | PASS |
| C8 | "That year, about twelve thousand people lived in Calgary." / "1906 CENSUS: 11,967" | Wikipedia 1906 row 11967 (ref: 1906 census); census OCR "Calgary, c" block, 11,967. 11,967 ≈ twelve thousand | PASS (citation note, fix 3) |
| C9 | "Today, more than one and a half million do." / counter "1,558,700" / "CITY OF CALGARY ESTIMATE, 2025" | PDF p. 19 Table 4: 2025 total population (as of April) 1,558.7 thousand, an estimate (no Civic Census). Labelled as an estimate on screen; 2026 forecast 1,583.2 also > 1.5 million | PASS |
| C10 | Map of today's city limits; credit "© OpenStreetMap contributors · City of Calgary Open Data" | Map only; no claim about where the 1906 land was | PASS |
| C11 | Drawn prairie scenes labelled "drawn illustration" | Generic illustration, labelled | PASS (not a fact) |
| C12 | "Are Calgary and Edmonton still rivals? Yes or no?" | Opinion question; neutral, two-sided, not partisan | PASS |
| C13 | First comment "How Calgary is growing today" + link | https://calgaryinsight.ca/?view=growth&utm_…&utm_campaign=calgary_on_this_day returned HTTP 200 in this audit | PASS |

## Other checks
- **Facts missing from the claims table:** none. Every sentence in the narration, on-screen text and caption maps to C1-C13. The follow line, link line, "Drop your thoughts below 👇" and the credits are not facts.
- **Numbers in words vs figures:** nineteen oh six = 1906; a hundred and twenty = 120; eight times = 8×; about twelve thousand = 11,967; more than one and a half million = 1,558,700. All match. **PASS**
- **Estimates stated as facts:** the 2025 population is labelled "CITY OF CALGARY ESTIMATE, 2025" on screen, and the narration rounds it down ("more than"). **PASS**
- **Hook paid off:** the hook ("sold for over 8× what it cost … months later") is paid off in scene 3 with the highlighted scan. **PASS**
- **"Boom" removed:** the word is gone from the narration, on-screen text and caption. That fits the article, which says the rise "has been lacking in sensational features". **PASS**
- **"What it cost" in the hook:** present. **PASS**
- **Tone:** light business/growth story. No crime, death or tragedy, in the text or at the crop edges: item.jpg holds only the Calgary item, and date.jpg holds only the nameplate and date line. **PASS**
- **Opening hook:** frame 0 has "ON THIS DAY IN CALGARY" + "DEC 29, 1906" + a concrete claim, over a moving visual hook. The first spoken line starts "On this day in nineteen oh six, Calgary…". **PASS**
- **Closing question:** spoken and on screen, neutral, yes/no. **PASS**
- **End CTA:** comment prompt, follow pill and calgaryinsight.ca are on screen; the caption has the comment prompt, follow line and site line. **PASS**
- **Caption format:** first line starts "On this day in Calgary, 1906: …". Hashtags are #CalgaryOnThisDay #Calgary #yyc #CalgaryHistory + one topic tag (#yycrealestate). **PASS** on format. The first line's wording fails (C6c).
- **Metric only:** "acre" appears only inside the scan image, in the printed words that are highlighted. No retyped acres, miles or feet in the narration, on-screen text or caption. **PASS**
- **No mention of Hassan:** the package has none. **PASS**
- **Repeat check (log.json):** no Calgary land-price or real-estate story in any slot in the last 30 days. The nearest entries are Dec 27 HISTORY (a 1901 ranch lease), Dec 24 HISTORY (land given for an athletic ground), and Dec 13/Dec 20 HISTORY (building and housing). These are different topics. Note: the keyword "rival" in the log only matches "arrival". **PASS**

## Notes (not part of the verdict)
- Line 0 is estimated at 3.4 s, but section 10 wants the first spoken line under 3 s. The package already marks it for measurement in section 9. This is a production check, not a fact check.
- Section 8 of the Dec 14 and Dec 15 HISTORY packages dropped "city-rivalry topics" as an editorial choice. No written rule forbids them, and today's question is neutral, so this is not flagged.

## Fixes required
1. **Caption, first line:** replace
   `On this day in Calgary, 1906: land southwest of the city sold for more than eight times what it cost a few months before 📰`
   with
   `On this day in Calgary, 1906: a paper reported land southwest of the city had sold for more than eight times what it cost some months before 📰`
   (credits the paper, so the sale is not dated Dec 29; "some months", as the paper and the narration say). Change nothing else in the caption.
2. **Claims table C6, caption wording:** update the caption text in C6 to match fix 1.
3. **Claims table, citations (no script change):** in C2 the figure column says "sold at $150 an acre". Change it to "sold at $1?0 an acre (middle digit damaged; read as $150, OCR $140)" to match C6. In C8 "where in the source", add that in the census OCR the figure appears in Table I (Population by sexes in 1906 and 1901), p. 66, district 19 Calgary, "Calgary, c", 11,967. The Table IX p. 100 citation comes from Wikipedia's reference and could not be found in the OCR.

Fix 1 changes published text, so the revised caption needs a new audit round (section 3b.3).

VERDICT: CHANGES NEEDED

# Audit round 1: 2026-12-25 HISTORY, 1913 power plants (Calgary, On This Day)

Auditor: independent (did not write the package). Package: `packages/2026-12-25-HISTORY-1913-power-plants.md`.

## What I opened myself
- `assets/item.jpg`, `evidence/WKT_1913122501_p8_item_context.jpg`, `assets/date.jpg`, `evidence/WKT_1913122501_p8_small.jpg`. I also enlarged the left 60 px of item.jpg 4x.
- Live metadata https://archive.org/metadata/WKT_1913122501 (curl): `date 1913-12-25`, `title The Wetaskiwin times (1913-12-25)`. The local JSON matches.
- I downloaded the full-res p. 8 (`page/n7.jpg`, 4780x7258) and cropped the running head. It reads "The Wetaskiwin Times ... Thursday December 25 1913". The p. 1 date line in date.jpg reads "VOL. XIII No. 40 · WETASKIWIN, ALTA., THURSDAY, DECEMBER 25th, 1913". The banner reads "Merry Christmas and a Joyous and Prosperous New Year to All / Is the Sincere Wish of The Times". Python confirms 25 Dec 1913 was a Thursday.
- The item text, read from the scan, matches the package transcription word for word: "Calgary, Dec. 20.—The feasibility of developing 40,000 continuous horse power within fifty miles of Calgary was reported on at the annual meeting of the industrial bureau last night. The government engineers have passed upon the power possibilities favorably and the municipal authorities contemplate the acquisition of the power rights and the construction of four generating plants within the next 18 months." The local OCR agrees.
- Web: Alberta Energy Heritage, "Early Alberta Hydro History" and "Horseshoe Dam Hydroelectric Plant"; Wikipedia Seebe and Enmax; ENMAX Shareholder Relationship; CBC Enmax article.
- `log.json` (206 entries) and `motion/geo/calgary_base.json` meta.

## Claims
| Claim | Verdict | Note |
|---|---|---|
| C1 paper, date, page, credit | PASS | Three independent date checks: IA metadata 1913-12-25, the p. 1 date line, and the p. 8 running head. The item is at the foot of p. 8, centre column. 1913 is within 1900-1969. |
| C2 hook "On this day in nineteen thirteen, Calgary eyed four power plants of its own" / "THE PAPER REPORTED:" / "4 PLANTS?" / caption line 1 | PASS | "municipal authorities contemplate ... construction of four generating plants" supports "eyed ... of its own". On screen the claim is attributed. Line 1 of the voice attributes it within about 3 s. Advisory: the spoken hook is in our own voice, but this is a plain news fact, not a superlative, so it does not block (unlike the Dec 23 "record" case). |
| C3 "A hundred and thirteen years ago today" / "113 YEARS AGO TODAY" | PASS | 2026 - 1913 = 113. The issue is dated Dec 25. |
| C4 "a Christmas Day paper in Alberta carried the news" / "CHRISTMAS DAY" | PASS | The issue is dated Thursday, Dec 25, 1913, Wetaskiwin, Alta., and carries the Christmas banner. |
| C4 (caption) "An Alberta paper printed on Christmas Day" | UNSUPPORTED | The sources show only the issue date. When the paper was physically printed is not shown, and weeklies were often printed the day before their date. Fix: "An Alberta paper dated Christmas Day reported ..." or "A Christmas Day paper in Alberta reported ...". Change the C4 wording to match. |
| C5 "Calgary's industrial bureau heard that forty thousand horsepower could be developed within about eighty kilometres" / "40,000 HORSEPOWER" / "≈80 KM" / conversion note / "CALGARY'S INDUSTRIAL BUREAU" | PASS | 50 x 1.609344 = 80.47 km, so "about eighty" and "≈80 KM" are correct. "Calgary's" is a fair inference from the Calgary dateline. "Heard that ... could be developed" is slightly stronger than "the feasibility ... was reported on". The next sentence (the engineers' favourable verdict) carries it, so it is acceptable. "Continuous" was dropped harmlessly. |
| C6 "Government engineers gave it a favourable report" / "FAVORABLY" (as printed) | PASS | "have passed upon the power possibilities favorably". "It" means the power possibilities, so the paraphrase is faithful. |
| C7 "City officials were weighing buying the power rights and building four plants within eighteen months" / "4 PLANTS · 18 MONTHS · POWER RIGHTS" | PASS | "municipal authorities" = city officials. "contemplate" = were weighing. "within the next 18 months" is correct. |
| C8 "By then, a dam at Horseshoe Falls, up the Bow River, was already making power for Calgary" / "ALREADY RUNNING · HORSESHOE FALLS · 1911" / caption sentence | PASS | Alberta Energy Heritage: Calgary Power completed the plant at Horseshoe Falls on the Bow, about fifty miles upstream from Calgary, to supply the city. It was finished May 21, 1911, built under a contract to provide Calgary with electricity. Wikipedia Seebe: "In 1911, a hydro-electric dam was built at Horseshoe Falls." So it was supplying Calgary by Dec 1913. The video does not present the dam as the City's plan: it says "By then ... already", the screen names the builder as Calgary Power (a company), and the map pin is a separate scene. |
| C9 "Built by Calgary Power (now TransAlta)" | PASS | Horseshoe page: Aitken bought the company in 1909 and "renamed Calgary Power (now TransAlta)"; the dam was "Owned and operated by Calgary Power". |
| C10 "Today, the City of Calgary is the sole owner of the power company ENMAX" / "THE CITY OF CALGARY IS ITS SOLE SHAREHOLDER" / caption | PASS | ENMAX: "sole shareholder is The City of Calgary". Wikipedia: "sole shareholder", "wholly owned subsidiary of The City of Calgary". CBC: City is the sole shareholder. "Sole owner" and "sole shareholder" are equivalent here. The video does not claim ENMAX descends from the 1913 plan. |
| C11 closing question "Should Calgary make more of its own power, yes or no?" | FLAG (premise) | Neutral and two-sided, so it passes as a question. But "more of its own power" assumes Calgary already makes some of its own power. That premise is true only through ENMAX's generating plants, and it is not in the claims table or sourced. Fix, option A: add a C14 row with a source for ENMAX owning or operating generation. Option B: reword to a question with no premise, such as "Should a city own its own power company, yes or no?", in the voice, on screen and in the caption. |
| C12 map credit | PASS | The `calgary_base.json` meta gives credit_on_screen as "Map data © OpenStreetMap contributors · City of Calgary Open Data". |
| C13 "drawn illustration" / "drawn map · not to scale" labels | PASS | The invented valley, plants and town are labelled. |

## Factual sentences missing from the claims table
- The premise in the closing question (see C11): add a row, or reword so there is no premise.
- Nothing else. Every narration line, chip and caption sentence maps to C1-C13.

## No-repeat and year rules
- HISTORY years Dec 18-24 (log.json): 1907, 1901, 1900, 1912, 1909, 1911, 1910. 1913 was last used Dec 10 (15 days ago). PASS.
- Last 30 days, all slots: no entry has a City power-plant plan, ENMAX ownership or the Horseshoe Falls dam as its subject. ENMAX appears only as a sponsor (Dec 7 CIVIC Teddy Bear Toss) and in a passed-over note (Dec 16 CIVIC). Kananaskis Falls power was a side note in Dec 20 HISTORY research. "Cheap power" letters were dropped candidates (Dec 15 and 17 HISTORY research). The Dec 12 PM CTrain wind story is a different subject. PASS.

## Tone and rules
- Obituary column: PASS. In item.jpg, enlarged at the left edge, only the item's own line starts are visible ("deve", "pow", "was", ...). Nothing from the Red Deer obituary (left column), the "Heroic" joke (above) or the P. Burns ad (right) is in the crop. date.jpg stops at the banner, so no p. 1 headlines show.
- No crime, death or tragedy on screen: PASS.
- Hook: present, concrete, and starts "On this day in nineteen thirteen, Calgary". PASS.
- Closing question: neutral and two-sided. Nonpartisan. PASS (premise flagged under C11).
- No one named Hassan in the narration, screen text or caption. PASS.
- Caption first line: "On this day in Calgary, 1913: the city eyed four power plants of its own ⚡" is in the right format. #CalgaryOnThisDay is present. PASS.
- Numbers in the caption: the only figure is 1913. "four" is a word, which matches past practice (Dec 24 audit: "only figure 1910"). PASS.
- Metric: distance is spoken and shown in km, with "fifty miles" shown only as the printed quote next to its conversion. PASS. Advisory, not blocking: horsepower is kept as printed. If the series rule covers all units, add "≈30 MW" (40,000 x 0.7457 kW = 29.8 MW).

## Final verdict: NOT APPROVED (two small fixes; every story fact checks out)
1. Caption: "An Alberta paper printed on Christmas Day" is unsupported. Change it to "An Alberta paper dated Christmas Day" (or "A Christmas Day paper in Alberta") and update the C4 wording.
2. Closing question premise: "make more of its own power" assumes Calgary already makes power. Either add a sourced claims row for ENMAX's generating plants, or reword the voice, screen and caption to a question with no premise (for example "Should a city own its own power company, yes or no?").

Advisories (not blocking): the spoken hook is in our own voice (attributed on screen and in line 1); "heard that ... could be developed" is slightly firmer than "feasibility ... reported on"; horsepower is not converted.

# Audit round 1: 2026-12-12 HISTORY (Calgary, On This Day: Dec 12, 1912, "A Flier In Oil")
Independent auditor subagent (did not draft the script). Verdict: **NOT APPROVED** (2 blocking caption fixes; C14 not opened by the auditor).

Evidence opened: assets/item.jpg, assets/masthead.jpg, evidence/page1_small.jpg, evidence/page7_small.jpg, evidence/WKT_1912121201_metadata.json, /home/claude/studio/log.json, packages/2026-11-25-FLAGSHIP-turner-valley-1914.md and packages/2026-11-25-ORIGINS-boom-and-bust.md (for overlap). Web sources fetched: thecanadianencyclopedia.ca (Okotoks; Calgary), alsa.ab.ca (Alberta's Township System), calgaryeconomicdevelopment.com (FactSheet-CalgaryHeadOffices-2021.pdf). **Not reachable (fetch blocked, permission request not answered):** archive.org/metadata/WKT_1912121201, archive.org/download/WKT_1912121201/WKT_1912121201_djvu.txt, calgaryinsight.ca/city-stories/. The archive.org claims were checked against the local copies instead; the page images were read directly.

## Primary source as read from the scan (item.jpg)
"A Flier In Oil. / The Dominion land office at Calgary the other day was the scene of a lively gamble By the payment of as small a sum as five dollars a half hundred people booked for the big fortune event. Applications for claims were made on the petroleum and natural gas rights underlying territory near Okotoks, where oil drilling operations will be begun as soon as machinery arrives. / There were in all over 100 sections of land filed on by the applicants, who in most cases filed blindly."
The package transcription in the header matches the scan word for word. The page7_small image shows the item at the foot of column 4, below "Essex Has Invasion" (credited to the Globe), "His Own Medicine" and "He Saw Him Coming". These are probably syndicated "boilerplate" items, so "the other day" may be well before Dec 12. The narration's "in the news" framing handles this correctly.

## Claims
| # | Verdict | Note |
|---|---|---|
| C1 | PASS | masthead.jpg: "The Wetaskiwin Times" / "WETASKIWIN, ALTA., THURSDAY, DECEMBER 12th, 1912". Local metadata: title "The Wetaskiwin times (1912-12-12)", date 1912-12-12, coverage "Canada;Alberta;Wetaskiwin", collections peel / university_of_alberta_libraries. Dec 12, 1912 = Thursday (computed). Page 7: the metadata description lists "Page 7: … A Flier in Oil", and the article is on the 7th leaf (n6). The online archive.org copy was not reachable, so the local copy was used. |
| C2 | PASS | Line 0 starts "On this day in nineteen twelve, Calgary's land office…" and says what happened. "Was in the news" correctly reflects "the other day". Hook "IN THE NEWS: Calgary's land office became an oil gamble" is a concrete claim and is kicker-framed. The paper: the office "was the scene of a lively gamble" over "petroleum and natural gas rights". "Became an oil gamble" is a figurative compression (advisory A1). |
| C3 | PASS | 2026 − 1912 = 114 ("a hundred and fourteen" = chip 114). "lively gamble" is verbatim. Wetaskiwin, Alta. = an Alberta paper. Page 7 label OK. |
| C4 | PASS | "as small a sum as five dollars a half hundred people booked" → "For as little as five dollars, about fifty people signed up". "Half hundred" = about fifty, and "about" is appropriate. ≈ 50 PEOPLE / $5 OK. |
| C5 | PASS | "Applications for claims were made on the petroleum and natural gas rights underlying territory near Okotoks, where oil drilling operations will be begun as soon as machinery arrives." The narration's paraphrase is faithful (reported future → "would start once machinery arrived"). |
| C6 | PASS | Canadian Encyclopedia: "The town of Okotoks is located 20 km south of Calgary." Direction and distance match "20 KM SOUTH". |
| C7 | PASS | "over 100 sections of land filed on by the applicants, who in most cases filed blindly" → "Over a hundred sections of land were filed on, and most people filed blindly." "Most people" here means most of the applicants. |
| C8 | PASS | ALSA: "Each section is one mile on a side, or 80 Chains square (approximately), containing 640 acres." 1 sq mi = 2.589988 km² (1.609344²). 100 × 2.589988 = 258.9988 km², and 640 ac × 0.4046856 ha = the same. "Over 100" sections > 259 km², so "more than two hundred and fifty square kilometres" is true and conservative. Words match the figure (250). Small attribution nuance: ALSA gives "one mile on a side". The 2.59 km² is arithmetic, not ALSA's (advisory A3). |
| C9 | PASS | Canadian Encyclopedia (Calgary, "Economy and Labour Force"): "Most of the nation's oil and natural gas producers and many of the nation's coal companies are headquartered in Calgary." CED 2021 fact sheet: "72 of Calgary's 102 head offices (70.6 per cent) are categorized as oil & gas or oil & gas field services companies" (supports; the national "most" comes from the Encyclopedia). The Encyclopedia article was last edited Feb 20, 2020. That is acceptable for "today" with CED 2021 support (advisory A4). |
| C10 | PASS | "Would you have paid five dollars for a shot at oil? Yes or no?" is two-sided and neutral, and both answers are easy. The caption variant has no figure. |
| C11 | PASS | Generic drawn items, labelled "drawn illustration"; no real form, logo, company or building. See advisory A2 on the slip's "FEE $5". |
| C12 | **FAIL** | Caption line 1 "On this day in Calgary, 1912: the land office turned into an oil gamble 🛢️" drops the "in the news" framing. It states that the gamble happened on Dec 12, but the paper says "the other day" (the exact day is unknown, as the package's own "Not claimed" list says). **Correct wording:** "On this day in Calgary, 1912: the news was that the land office had turned into an oil gamble 🛢️" (the same reported framing approved on Dec 11). |
| C13 | **FAIL (rule)** | Facts are correct: "small fee", "about fifty people", "oil and gas rights near Okotoks", "most of them blindly", and "before drilling had even begun" (drilling "will be begun as soon as machinery arrives"). It breaks the caption rule, though: "about fifty people" is a count, and only the year may appear. **Correct wording:** "An Alberta paper reported that for a small fee, dozens of people filed for oil and gas rights near Okotoks, most of them blindly, before drilling had even begun." (or "a crowd of people"). |
| C14 | UNSUPPORTED (not opened by the auditor) | The fetch of calgaryinsight.ca/city-stories/ was blocked (permission request unanswered). The package reports a studio-probe lane check today (HTTP 200, "YYC City Stories · Calgary Insight"). Lane-checked only. Re-confirm via the lane before posting. |

## Date, year and arithmetic
- The paper is dated Thursday, December 12, 1912 (page-1 date line + metadata) = today's calendar date (2026-12-12). 1912 is within 1900-1969.
- 2026 − 1912 = 114. 100 sections × 2.589988 = 258.9988 km² > 250. All numbers in words match their figures (nineteen twelve, a hundred and fourteen, five dollars, fifty, a hundred, two hundred and fifty).

## Frame 0 and line 0
- Line 0 starts "On this day in nineteen twelve, Calgary's…" and states the event. PASS.
- "ON THIS DAY IN CALGARY", "DEC 12, 1912", "IN THE NEWS:" and the hook are all present from frame 0 (section 1 note, section 2 frame 0, storyboard 0a). The date chip "ON THIS DAY · DEC 12, 1912" is on every scene from frame 0. The hook is a concrete claim, not a riddle. PASS.

## No-repeat and years
- log.json HISTORY years Dec 5-11: 1901, 1907, 1900, 1903, 1911, 1913, 1902. 1912 is not used. Earlier HISTORY years were 1900, 1883, 1910, 1909, 1908, 1905. PASS.
- No earlier HISTORY episode is about oil, gas, land claims or Okotoks. PASS.
- Turner Valley (Nov 25 flagship): this is a distinct story (a Dec 1912 oil-rights filing rush at the Dominion land office, before any drilling). The narration, screen text and caption never mention Turner Valley, Dingman, 1914, the strike or the boom. The "DRILLING SOON" rig icon near Okotoks does not retell it. PASS. Note (A5): the today beat (line 6) is close to the Nov 25 flagship's closing line (C19, "head offices of almost every major company in the energy business"). It is not a retelling of the boom, so it is not blocking.

## Uncovered sentences / overstatement
- Every factual sentence in the narration (lines 0-7), on-screen text and caption maps to C1-C14. No sentence is missing from the claims table.
- "The other day" is kept as "in the news" in the narration and hook, but not in caption line 1 (C12). The paper's "half hundred people" is rendered as "about fifty people", not "Calgarians" (correct: the paper does not say who the applicants were).

## Tone and rules
- No crime, death or tragedy in the story or either crop. item.jpg ends at "filed blindly." and contains no neighbouring text. masthead.jpg shows only the nameplate and date line. Page 1 contains an accident item and births/marriage notices, but neither crop shows them. Nothing is partisan.
- The closing question is neutral and two-sided. The name Hassan does not appear anywhere in the package.
- Units: speech and screen are metric (20 KM, km²). The "converted: 1 section = 1 sq mi …" note is the allowed exception. "100+ SECTIONS" is a count of land parcels, not a unit conversion.
- Caption figures: the year is fine. "fifty" is a count, so this rule FAILS (C13). There is no dollar amount in the caption ("a small fee"; the question has no "$5"). PASS on dollars.

## Flags
Blocking:
1. **F1 (C12):** caption line 1 states the event as happening on this day. Change it to "On this day in Calgary, 1912: the news was that the land office had turned into an oil gamble 🛢️".
2. **F2 (C13):** caption line 2 contains a count ("about fifty people"). Change it to "…for a small fee, dozens of people filed for oil and gas rights near Okotoks, most of them blindly, before drilling had even begun."
3. **F3 (C14):** the auditor could not open the link because the fetch was blocked. Re-confirm via the studio-probe lane before posting (non-blocking if lane-checked per prior practice).

Advisory (non-blocking):
- A1: The hook "Calgary's land office became an oil gamble" is figurative. The paper says the office "was the scene of a lively gamble". The paper also says "Dominion land office" (a federal office in Calgary, not a City office). The kicker "IN THE NEWS:" makes this acceptable. An optional tighter version: "Calgary's land office turned into an oil gamble".
- A2: The drawn claim slip "OIL & GAS CLAIM · FEE $5" implies a set fee. The paper says "as small a sum as five dollars" (a minimum), and the package itself lists "the exact fee per section" as not claimed. Consider "FROM $5" or "$5".
- A3: The scene 5 note attributes the whole conversion to ALSA. Suggested wording: "converted: 1 section = 1 sq mi (ALSA) ≈ 2.59 km²".
- A4: The C9 Encyclopedia source was last edited in 2020. The claim is supported by CED 2021. Acceptable.
- A5: The today beat echoes the Nov 25 Turner Valley flagship's closing fact (Calgary as energy head-office city). It does not retell 1914. The producer may vary it.
- A6: Package line 11 says the masthead crop includes "the two C.P.R. land-office boxes at its edges", but assets/masthead.jpg shows only the nameplate and date line, without the boxes. Fix the description (the crop itself is fine).

## Verdict
VERDICT: NOT APPROVED. Fix caption line 1 (F1) and caption line 2 (F2) as worded above, and re-confirm the C14 link via the lane (F3). The narration and on-screen text pass as written.

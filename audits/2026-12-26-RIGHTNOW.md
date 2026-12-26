# Audit round 2: 2026-12-26 RIGHTNOW, outdoor rinks

- Auditor: independent fact auditor, round 2 (did not write the package)
- Package: packages/2026-12-26-RIGHTNOW-outdoor-rinks.md (Narration, On-screen text, Instagram caption, YouTube, First comment, Thumbnail, Claims table)
- Frames checked by eye: final_sheet.jpg (18 frames), hook_sheet.jpg (0 / 0.5 / 1 / 1.5 s plus the thumbnail), outdoor-rinks-thumb.jpg, and source-line crops pulled from the final MP4 (scratchpad render/outdoor-rinks.mp4, 24.5 s) at 1.5 s, 5 s and 7.5 s
- Sources re-fetched by curl at **2026-12-26 21:35:55 UTC = 14:35 Calgary time (MST)**. All returned HTTP 200: City rinks page, City Bowness page, CTV, Herald Dec 10 (Yahoo), Herald Dec 21 (Yahoo), and calgaryinsight.ca/visit/explore/ (also 200 with the UTM string).

## Same-day status re-count (City rinks page, live)
The page text is the same as evidence/outdoor-skating-rinks.txt (saved 21:23 UTC). Nothing has changed.

| Location | Feature | Status | City "Updated" |
|---|---|---|---|
| Big Marlborough Park | Outdoor Skating Rink | Closed | 2 days ago |
| Bowness Park | Outdoor Skating Rink | **Open** | 3 days ago |
| Bowness Park | Ice Trail | Closed | 3 days ago |
| Bowness Park | Ice Bikes | Open | 3 days ago |
| Carburn Park | Outdoor Skating Rink | Closed | 2 days ago |
| North Glenmore Park | Shinny Hockey Rink | Closed | 3 days ago |
| North Glenmore Park | Ice Trail | **Open** | 2 days ago |
| Prairie Winds Park | Outdoor Skating Rink (north of the cricket pitch) | Closed | 3 days ago |
| Prince's Island Park | Outdoor Skating Rink | **Partially Open** | 2 days ago |
| Thomson Family Park | Outdoor Skating Rink | Closed | 2 days ago |
| West Confederation Park | Outdoor Skating Rink | Closed | 3 days ago |

Eight rink rows: **6 Closed, 1 Open (Bowness), 1 Partially Open (Prince's Island)**. The North Glenmore Ice Trail is **still Open**. This matches the package.
Bowness page, live: "Outdoor Skating Rink Open", "Ice Trail Closed", "Ice Bikes Open". The page also says "Outdoor skating on the lagoon ... Enjoy free outdoor skating on the lagoon".

## Claims
| # | Claim (as worded) | Result | Quote checked |
|---|---|---|---|
| C1 | "Six of eight City rinks are still closed." / "6 OF 8" / "CITY RINKS STILL CLOSED" / title "6 of 8 City Rinks Still Closed" / caption "Most City outdoor rinks are still closed." / six coral pins | PASS | City list "City of Calgary outdoor skating rinks — Outdoor skating rink locations:" names 8 parks. Status table: 6 rink rows Closed (above). Herald Dec 21: "eight outdoor skating locations, including rinks at Bowness Park, Carburn Park and Prince's Island Park". Frames: 6 coral X pins, 1 mint, 1 amber (8 pins) in the hook, the thumbnail and S5. |
| C2 | "Water restrictions ended more than two weeks ago." / "WATER RESTRICTIONS LIFTED" / "DEC 10" / caption "The water restrictions are over" | PASS | CTV (Published "December 10, 2026 at 10:20a.m. EST"): "Water restrictions are officially lifted in Calgary as crews finish work on the Bearspaw South feeder main." Herald Dec 10 (Yahoo, Calgary Herald/Postmedia, dated 2026-12-10): "Outdoor water restrictions are no longer in effect" and "communities can begin preparing to flood their outdoor skating rinks". Herald Dec 21: "The restrictions, which began Nov. 4 and were lifted Dec. 10, prohibited outdoor water use, including flooding skating rinks." City: "water restrictions now lifted". Dec 10 to Dec 26 = 16 days, so "more than two weeks" is correct. |
| C3 | "But mild weather has made it hard to build the ice." / "MILD WEATHER" / "ICE IS HARD TO BUILD" / caption "mild weather has made the ice hard to build" | PASS | City: "Unusually mild weather and water restrictions have delayed openings across Calgary." Herald Dec 21: "Despite the water restrictions being lifted, Calgary's recent warm weather has made it difficult for most outdoor rinks to build up enough ice to open for the season." |
| C4 | "Right now, Bowness Park is open for skating." / "BOWNESS PARK" / "✓ OPEN" / mint pin / caption "The Bowness Park rink is open" | PASS (fair) | Rinks page: "Bowness Park / Outdoor Skating Rink / Open". Bowness page: "Outdoor Skating Rink Open"; "Outdoor skating on the lagoon". The line says skating is available at the park, which is true. It does not say the ice trail is open, and the caption names "the rink" exactly. See flag F2. |
| C5 | "Prince's Island is partly open" / "PRINCE'S ISLAND" / "◐ PARTLY OPEN" / amber pin / caption | PASS | "Prince's Island Park / Outdoor Skating Rink / Partially Open" |
| C6 | "the North Glenmore ice trail is open too." / "NORTH GLENMORE" / "✓ ICE TRAIL OPEN" / caption | PASS | "North Glenmore Park / Ice Trail / Open". The shinny rink is "Closed" and is drawn as a coral pin beside the mint ring (frames 11-12). |
| C7 | "Check the City's rink page before you go." / "CHECK BEFORE YOU GO" / "CITY OF CALGARY RINK PAGE" | PASS | City: "Check the rink statuses below for the latest information." |
| C8 | 8 map pin positions | PASS | Live City map links: Bowness ll=51.097405,-114.220819; Carburn ll=50.974629,-114.024653; Big Marlborough @51.0595333,-113.9412581; North Glenmore @50.9893359,-114.1246369; West Confederation 3d51.081432 4d-114.109507; Thomson Family @51.0386173,-114.0920816 (the package gives -114.09042: about 100 m apart, which cannot be seen at map scale). Prairie Winds and Prince's Island come from OSM, as declared. Rendered pins are in the right quadrants (Bowness NW, Prince's Island downtown, Prairie Winds and Big Marlborough NE, West Confederation north-central, Thomson just SW of downtown, North Glenmore SW, Carburn SE). rinks.js statuses match the live table. |
| C9 | "Bowness or Prince's Island? Drop your thoughts below." | PASS | A neutral two-option preference question. It leads nowhere and makes no claim. |
| C10 | First comment "Plan a day out in Calgary" → calgaryinsight.ca/visit/explore/ (UTM) | PASS | HTTP 200 with and without the UTM. Title: "Explore Calgary: trip planner, map and ideas · Calgary Insight" |
| A1 | S0b chip "CITY OUTDOOR RINKS · STATUS DEC 26" + legend "✓ OPEN / ◐ PARTLY OPEN / ✕ CLOSED" | PASS | Statuses as published on the City page and read Dec 26. The source line says "read Dec 26, 2026". See note F4. |
| A2 | Hook "SKATING OUTSIDE THIS WEEK?" | PASS | A question, not a claim. |
| A3 | Source lines | PASS | Read from the MP4 crops: "Rink status: City of Calgary, Outdoor skating rinks page, read Dec 26, 2026 · Map data © OpenStreetMap contributors · City of Calgary Open Data"; "Sources: CTV News, Calgary Herald (Dec 10, 2026); City of Calgary"; "Sources: City of Calgary; Calgary Herald (Dec 21, 2026)". These match the package and the sources. |
| A4 | YouTube title, description and tags | PASS | The title is C1. The description is the caption (C1-C6). Tags are descriptive names, with no claims. |

## Frames compared with the on-screen list and narration
- Every word and figure seen in final_sheet, hook_sheet and the thumbnail is in the package's on-screen list: SKATING OUTSIDE THIS WEEK? / 6 OF 8 / CITY RINKS STILL CLOSED / N ↑ / CITY OUTDOOR RINKS · STATUS DEC 26 / ✓ OPEN / ◐ PARTLY OPEN / ✕ CLOSED / WATER RESTRICTIONS / LIFTED / DEC 10 / MILD WEATHER / ICE IS HARD TO BUILD / BOWNESS PARK / ✓ OPEN / PRINCE'S ISLAND / ◐ PARTLY OPEN / NORTH GLENMORE / ✓ ICE TRAIL OPEN / CHECK BEFORE / YOU GO / CITY OF CALGARY RINK PAGE / BOWNESS / OR PRINCE'S ISLAND? / Drop your thoughts below 👇 / calgaryinsight.ca / "Calgary Insight" header / source lines. There is no unlisted text.
- The thermometer has no numbers. No temperatures appear anywhere.
- The burned-in captions for lines 0-5 match the narration word for word (including the new line 3, "Right now, Bowness Park is open for skating."). tts_lines.json and the ASR "said" text match the narration (Bowness is spelled "Boness" only as a phonetic respelling for the voice).
- The thumbnail matches frame 0: map, 8 pins, hook, coral 6 OF 8, chip, logo.

## Rule checks
- Numbers: the narration uses words ("Six of eight", "two weeks"). The screen and title use figures ("6 OF 8", "DEC 10", "DEC 26", "6 of 8"). PASS.
- Caption has no numbers (no digits and no number words): PASS.
- No a.m./p.m. in the narration, screen text, caption or title. The Bowness page's skating hours are not used. PASS.
- "Hassan" appears 0 times in the package and in no frame: PASS.
- No crime, tragedy or politics. The storm pond and reservoir safety line on the City page is not used: PASS.
- Tone is fair and practical. It tells viewers what is open and where to check: PASS.
- Every factual statement is in the claims table (C1-C10). The header and hook question are not claims: PASS.

## Flags
- **F1 (timing, act on it before posting):** this re-check ran at 14:35 Calgary time, not 19:45. The City's statuses were last changed 2-3 days ago, and the page says "With colder temperatures expected ... Parks crews are preparing rinks to open as soon as conditions allow." So a status could change before 19:45. Re-read the status table just before posting. If any of the 8 rink rows, or the North Glenmore Ice Trail, has changed, hold the post: "6 OF 8", "Six of eight", "Most ... still closed", the pins and the closer would no longer hold.
- **F2 (optional, wording is fair):** the Bowness Ice Trail (the 1.6 km track) is Closed, but the lagoon rink is Open. "Bowness Park is open for skating" is accurate, and the caption says "The Bowness Park rink is open". No change is required. If you want it airtight, the caption could add "(its ice trail is still closed)". That is optional.
- **F3 (QC wording only):** the closer (line 6) has no burned-in caption box. scene.js leaves it out on the last shot by design. The same words are on screen as the closer text ("BOWNESS / OR PRINCE'S ISLAND? / Drop your thoughts below 👇"), so viewers still read them. The QC line "captions = narration word for word" applies to lines 0-5. This is not a fact issue.
- **F4 (note):** "STATUS DEC 26" means the statuses as published and read on Dec 26. The City's own "Updated" stamps are 2-3 days old. The source line makes "read Dec 26" clear, so this is acceptable.

## Changes since round 1, checked
- Line 3, "Right now, Bowness Park is open for skating.": PASS (C4, F2).
- S5 chip "CITY OF CALGARY RINK PAGE": PASS (C7).
- Legend symbols ✓ ◐ ✕: PASS (A1). They match the status colours and the City's statuses.

VERDICT: APPROVED (every claim passes against sources read at 14:35 MST. Condition F1: re-read the City status table just before the 19:45 post and hold if anything has changed.)

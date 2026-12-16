# Audit: 2026-12-16 HISTORY, round 2 ("A railway to Chestermere, never finished")

Auditor: independent fact audit (did not write the package). Package: packages/2026-12-16-HISTORY-1910-chestermere-railway.md. Date of audit: 2026-12-16. Round 1: audits/2026-12-16-HISTORY-round1.md (NOT APPROVED: C3 count of 57 stated as fact; C6/C12 "meant to bring picnickers" unattributed).

## What I checked (all re-done, not carried over from round 1)
- Scan crops assets/masthead.jpg (2780x420), head.jpg (586x692), bill.jpg (586x212), and evidence/page1_small.jpg, each looked at. I downloaded the full page image (https://archive.org/download/EDH_1910121601/page/n0.jpg, 4540x5696) and template-matched every crop to find its real box, then looked at the area around each box.
- Live IA metadata: EDH_1910121601 gives "The Edmonton daily bulletin (1910-12-16)", date 1910-12-16, collections peel / university_of_alberta_libraries. EDC_1910121601 gives "The Edmonton capital (1910-12-16)". EDC_1910121701 gives "The Edmonton capital (1910-12-17)".
- Edmonton Capital OCR, Dec 16, 1910: "The Lieut-Governor prorogued the house at 2 o'clock this afternoon"; "fifty-three bills. Two bills have already been assented to, making the total of fifty-five". Dec 17, 1910: "FIFTY FIVE BILLS RECEIVE ASSENT ... the legislature that prorogued yesterday, only 55 were passed", and the list has "Bill No, 61.—An act to incorporate Chestermere and Calgary suburban railway company."
- Bill 61 (1910) PDF from docs.assembly.ab.ca, rendered and read. Section 4 says the company may build a railway "from a point at or within the limits of the corporation of the said City of Calgary; thence extending easterly to a point at or near Chestermere Lake". Note that this is the bill as introduced.
- Web sources, opened for this audit: Airdrie City View (McElroy, Chestermere Historical Foundation); the Wyatt paper-railways list; City of Chestermere history; The Anchor 2012; Wikipedia Chestermere; Wikipedia Chestermere Lake; Airdrie Today; the Kay Clarke talk notes PDF (downloaded and read in full).
- log.json HISTORY entries for Dec 9-15, the 2026-11-19 FLAGSHIP and the 2026-12-01 HISTORY (full entries), and a search for "Chestermere".
- calgaryinsight.ca/visit/explore/ with the UTM string: HTTP 200 (curl, 2026-12-16).

## Round 1 fixes
- C3: done. Narration line 1 now says "an Edmonton paper listed the bills that had just become law" and gives no count. The chip is now THE NEW LAWS. The printed deck "Fifty-Seven Bills Are Assented to" is highlighted only as the paper's own words on the scan. That is acceptable.
- C6/C12: done by cutting. "Picnickers" is gone from the narration, the screen and the caption.
- Claims table: done. C2 now cites Bill 61 s. 4 and the Edmonton Capital for Dec 16 and Dec 17.
- Crops: NOT done as stated. Section 6b says "crops re-cut so no half lines show at the edges", but both re-cut crops still cut a line of type in half (see Flags 2 and 3). This is cosmetic, but the package record is wrong.

## Claims table
| # | Claim (as worded) | Verdict | Source checked | Note |
|---|---|---|---|---|
| C1 | Edmonton Daily Bulletin, Friday, Dec 16, 1910; tag, key line "Friday, Dec 16, 1910", date chip, credit | PASS | masthead.jpg date line "EDMONTON, ALBERTA, FRIDAY, DECEMBER 16, 1910."; live IA metadata date 1910-12-16; calendar check (Dec 16, 1910 was a Friday) | Two sources for the date. The credit matches the IA collections. |
| C2 | Line 0 "On this day in nineteen ten, Alberta approved a railway company to link Calgary and Chestermere Lake." / frame-0 "Approved by Alberta on this day in 1910" | PASS | head.jpg (prorogued "this afternoon", "assented to"); bill.jpg (Bill No. 61); Edmonton Capital Dec 16 ("this afternoon") and Dec 17 ("yesterday", Bill 61 listed); Bill 61 s. 4; Wyatt ("Calgary, Chestermere Lake"); Airdrie City View ("incorporated by the provincial government in 1910") | Assent on Dec 16, 1910 is confirmed by two papers. The route is in s. 4 of the bill as introduced, and Wyatt's list of chartered locations confirms it for the Act as passed. |
| C3 | Line 1 "A hundred and sixteen years ago today, an Edmonton paper listed the bills that had just become law." / chips 116 YEARS AGO TODAY, THE NEW LAWS; deck highlighted | PASS | 2026 − 1910 = 116; head.jpg ("formally prorogued this afternoon", "The following were assented to:") | No count is given, so the 57/55 conflict no longer touches the claim. |
| C4 | Line 2 "Bill sixty-one created the Chestermere and Calgary Suburban Railway Company." / BILL No. 61 | PASS | bill.jpg ("Bill No. 61—An Act to incorporate Chestermere and Calgary Suburban Railway Company."); Edmonton Capital Dec 17 | The number in words matches the number on screen. |
| C5 | Line 3 "Chestermere Lake was an irrigation reservoir just east of the city." / chip IRRIGATION RESERVOIR; arrow "just east of the city" | **FAIL ("just")** | City of Chestermere ("balancing pool for the Western Irrigation Block"; "By 1907, a dam and canal system had been built"); Airdrie City View ("irrigation reservoir in 1906"); Wikipedia Chestermere Lake ("man-made reservoir", irrigation); Wikipedia Chestermere (Calgary's eastern limits came within about one section of Chestermere only after a 2007 annexation); The Anchor 2012 ("the little lake just east of the city of Calgary") | "Irrigation reservoir" and "east of the city" both PASS (Bill 61: "extending easterly"). "Just east" in the past tense puts the lake right beside Calgary in 1910, and that is more than the sources say. The lake is about 16 km east of downtown. Calgary's limits reached it only after 2007. Today's ORIGINS package says that in 1913 the Ogden site, about 7 km out and well short of the lake, was "practically on the open prairie". The only source for "just" is an unbylined community submission. That is the same kind of source that round 1 found too thin for C6, and it describes the lake from 2012. **Fix: "Chestermere Lake was an irrigation reservoir east of the city."** The arrow label should read "east of the city". |
| C7 | Line 4 "Local historians say part of the rail bed was built, but the line was never finished." / stamp NEVER FINISHED; chip PART OF THE RAIL BED BUILT + LOCAL HISTORIANS; hook "A railway to Chestermere, never finished" | PASS | Airdrie City View, McElroy ("A portion of the grade was eventually constructed..."; "It never was finished."); Kay Clarke notes (slide 25 "The line to Chestermere was started."; slide 33 "The streetcar rail line to Chestermere was never finished."); The Anchor 2012 (station "never built!") | Two named local historians support it, and the line is properly attributed. "Never finished" in the hook is backed by every source. |
| C8 | Line 5 "Today, Chestermere is a city of its own, right next to Calgary." / TODAY: A CITY OF ITS OWN; "city since 2015"; shared edge on the map | PASS | City of Chestermere ("On January 1, 2015, the community officially became the City of Chestermere."); Wikipedia ("Alberta's 18th city on January 1, 2015"; "adjacent to Calgary to the west"); Airdrie Today (Jan. 1, 18th city); City of Calgary interface page (Range Road 284 "shared boundary", cited in the Nov 24 package C17) | |
| C9 | "Would you take a train to Chestermere Lake? Yes or no?" | PASS | n/a | The question is light, hypothetical and two-sided. |
| C10 | Drawn map, rail car (boats) labelled "drawn map, not to scale" / "drawn illustration" | PASS (note) | Bill 61 s. 4 | The schematic is labelled. Note: in scene 4 a rail car "glides along" the planned line from Calgary toward the lake. Keep it on the dashed or ghosted planned line, and fade it before the lake, so the picture never shows a finished trip. Sections 2 and C10 still list "boats", which were tied to the cut "yachters" claim. They are harmless on a lake, but drop them from the record if the boats are no longer drawn. |
| C11 | Caption line 1 "On this day in Calgary, 1910: Alberta approved a railway to Chestermere Lake. It was never finished 🚂" | PASS | As C2 and C7 | "Never finished" is attributed in caption line 2. |
| C12 | Caption line 2 "The Edmonton paper's list of new laws included the Chestermere and Calgary Suburban Railway Company. Local historians say part of the rail bed was built, but the line was never finished. Today Chestermere is a city of its own, next door to Calgary." | PASS (nit) | As C3, C4, C7, C8 | Nit: strictly, the list included the Act (Bill 61), not the company. Optional rewording: "The Edmonton paper's list of new laws included Bill 61, which created the Chestermere and Calgary Suburban Railway Company." |
| C13 | First comment link calgaryinsight.ca/visit/explore/?utm... | PASS | curl HTTP 200, 2026-12-16 | |

## Scan crops and on-screen safety (crop edges checked)
Real crop boxes on the 4540x5696 page, found by template match:
- masthead x 780-3560, y 190-610, as recorded.
- head x 2486-**3072**, y 1170-1862. The package records x 2486-3062.
- bill x 2486-**3072**, y **4626**-4838. The package records x 2486-3062, y 4598-4838.

The right edge at x 3072 stops at the column rule. The Winnipeg street railway story starts after x 3080, so it stays out.

- masthead.jpg: nameplate, "Forecast: Fair and Mild", the date line and "FOURTEEN PAGES". The price and "VOL VIII, NUMBER 137" are outside the crop. PASS.
- head.jpg: headline, deck, first paragraph and "Bill No. 1—An Act to amend chapter". The left edge (column 0) holds at most a sub-pixel sliver of the column to the left, which is the Puffer/closing-hours politics item, not crime, and it cannot be read. The right edge is the column rule. Nothing sensitive. PASS on safety. Cosmetic: the bottom edge cuts "53 of the Statutes of Alberta, 1906," through the letters, and the thin diagonal scan streak is still there.
- bill.jpg: Bills 60, 61 and 62 ("...Game Act."). PASS on safety. Cosmetic: the top edge cuts "Strathcona charter." (the end of Bill 59) through the letters. This is the same problem round 1 raised, moved down one line.
- Whole page: "TEN MINERS ARE STILL IMPRISONED", "A STRANGE ACCIDENT" (homesteader wounded), the Winnipeg strike and the Puffer item are all outside every crop. No crime, death or tragedy on screen. PASS.

## Date and year rules
- Issue dated Dec 16, 1910 (today is Dec 16, 2026). Two sources: the scan date line and the IA metadata. 1910 is within 1900-1969. PASS.
- HISTORY years for Dec 9-15, 2026 in log.json: 1911, 1913, 1902, 1916, 1904, 1909, 1906. No 1910. PASS.

## No-repeat
- 2026-11-19 FLAGSHIP "Calgary's Forgotten Streetcars": the City's municipal street railway (1909-1950), Bowness Park, the CTrain. No Chestermere and no suburban railway company. This package tells no streetcar or CTrain history. Distinct. PASS.
- 2026-12-01 HISTORY "Calgary's lost college name?" (Mount Royal College): its topic_used includes "follow-up: Dec 16, 1910 charter", which is the same assent day. Today's story shows only Bills 60-62 and names no college. Distinct topic. PASS. Context only: regular viewers will see the Dec 16, 1910 prorogation a second time.
- The only other log mention of Chestermere is the Nov 24 FLAGSHIP-EXTRA closing question (annexation). Distinct.

## Tone and format
- Frame-0 hook "A RAILWAY TO CHESTERMERE, NEVER FINISHED" is a concrete claim and does not open on the paper's name or price. PASS.
- Visual hook is in the storyboard: scene 0a, map push-in, dashed line stops short, NEVER FINISHED stamp at 1.6 s. PASS.
- Closing frame (scene 6) has the light, two-sided question, "Drop your thoughts below 👇" and calgaryinsight.ca. The caption has both as well. PASS.
- No "Hassan", no a.m./p.m., no imperial units (no units at all). Spoken numbers (nineteen ten, a hundred and sixteen, sixty-one) match the screen (1910, 116, No. 61). PASS.

## Facts missing from the claims table
- None of substance. Every narrated sentence and every on-screen text item maps to C1-C13. The scene 3 arrow "just east of the city" is covered under C5 and changes with it.

## Flags
1. **C5 (blocking):** "just east of the city" overstates 1910 geography. Use "east of the city" in narration line 3, on the scene 3 arrow and in the caption, which does not currently use it.
2. Record (non-factual, must be corrected): the visual-safety line in the package header has the wrong crop boxes for head.jpg and bill.jpg (see the real boxes above). Section 6b says "no half lines show at the edges", and that is false.
3. Cosmetic (not a fact issue): head.jpg's bottom edge and bill.jpg's top edge each cut a line of type in half. Fix by re-cutting: head.jpg bottom to y ≈ 1830, just under the "Bill No. 1—An Act to amend chapter" line; bill.jpg top to y ≈ 4640-4645, just below "Strathcona charter." and above "Bill No. 60"; check that the bottom keeps the whole of "Game Act.". Or keep the crops and fix the record.
4. Minor visual note (C10): keep the scene 4 rail car on the planned, dashed line and fade it out before the lake, so the picture never shows a completed run.

## Exact fixes
- Narration line 3 → "Chestermere Lake was an irrigation reservoir east of the city." Re-voice the line and re-time scene 3.
- Scene 3 arrow label → "east of the city".
- C5 in the claims table: change the "as worded" text to match. Cite Bill 61 s. 4 ("extending easterly") for "east". Drop The Anchor's "just east" as a support for 1910.
- Package header visual-safety line: head.jpg x 2486-3072, y 1170-1862; bill.jpg x 2486-3072, y 4626-4838 (or the new boxes after a re-cut). Correct section 6b so it matches what was actually done.
- Optional: caption line 2 "...included Bill 61, which created the Chestermere and Calgary Suburban Railway Company."; re-cut the crops as in Flag 3; scene 4 rail-car change as in Flag 4.

VERDICT: NOT APPROVED. Change "just east of the city" to "east of the city" (narration line 3, the scene 3 arrow, C5) and correct the crop boxes and the 6b note in the package record. Everything else passes.

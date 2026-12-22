# Fact audit round 2: HISTORY 2026-12-22, 1909 "Calgary let City Hall's architect go"
Independent auditor (did not write the package or the round 1 audit). Sources I read for this round:
- The scans: assets/item.jpg (the article), assets/date.jpg (the running head) and evidence/EDH_1909122201_p2_small.jpg (the full page). The article is at the foot of column 1 of a page marked "PAGE TWO". The package's transcription matches the printed words exactly.
- The local metadata and a fresh fetch of https://archive.org/metadata/EDH_1909122201 (HTTP 200). Both give `date: 1909-12-22` and the title "The Edmonton daily bulletin (1909-12-22, 5 P.M. EDITION)".
- The OCR of the Dec 21, 1909 Bulletin (EDH_1909122101). It has no Dodd or City Hall item.
- These web pages, all fetched with curl and all HTTP 200: City of Calgary "Architect William M. Dodd", "The Making of Historic City Hall", "Heritage rehabilitation of Historic City Hall" and "City Hall stories"; Wikipedia "Calgary City Hall" (raw wikitext); Parks Canada DFHD id 12; Canada's Historic Places id 7562; and calgaryinsight.ca/visit/downtown/, with and without the UTM tags.
- The studio's own files: log.json, PLAYBOOK §10 and motion/geo/calgary_base.json.

**VERDICT: NOT APPROVED.** 15 of 17 claims pass and 2 fail (C2, C16). There is 1 must-fix item, about wording only: one word, used twice. Round 1's must-fix is mostly done. The frame-0 kicker, the thumbnail, line 1 and the C2 note are all correct. But the new wording "news broke" in line 0 and caption line 1 makes a fresh date claim that the article itself contradicts.

## Round 1 must-fix: status
| Place | Now reads | Status |
|---|---|---|
| Frame 0 + thumbnail | "ON THIS DAY IN CALGARY · DEC 22, 1909 · IN THE NEWS: · Calgary let City Hall's architect go · before it was even finished." | FIXED |
| Line 1 | "…the Edmonton Bulletin reported council's vote to dispense with Architect Dodd." | FIXED |
| Line 0 | "On this day in nineteen oh nine, **news broke**: Calgary had let its City Hall architect go." | **NOT FULLY FIXED.** "Had let" correctly puts the vote before the day. But "news broke" says the news first came out on Dec 22, and the evidence says it did not (see C2) |
| Caption line 1 | "On this day in Calgary, 1909: **news broke** that council had let City Hall's architect go before the sandstone hall was finished 🏛️" | **NOT FULLY FIXED** (same word) |
| C2 / C16 notes | Explain that the vote was Dec 20 and reported Dec 22 | Notes are correct, but they do not support "broke" |

## Claim table
| # | Verdict | What I checked |
|---|---|---|
| C1 | PASS | The running head reads "EDMONTON DAILY BULLETIN, WEDNESDAY, DECEMBER 22, 1909." and the page is marked "PAGE TWO" (full-page scan). The metadata gives `date: 1909-12-22` (local file and live fetch). Dec 22, 1909 was a Wednesday (calculated). The article is at the bottom of column 1. 1909 is within 1900-1969. Two sources for the date |
| C2 | **FAIL** (one word) | Article: "Calgary, Dec. 21—The city council last night voted to dispense with the services of Architect Dodd". So the vote was Monday, Dec 20, and the dispatch was already written on Dec 21. The news was therefore out by Dec 21 (Calgary's own papers would have had it that day). The Bulletin carried it on Dec 22; its Dec 21 OCR has no such item. "In the news" on Dec 22 is supported, but "news broke" on Dec 22 is contradicted by the dateline. "Had let … go" is fair: City architect page, "its members agreed the time had come to let him go"; formal replacement Jan 20, 1910. **Correct wording:** see must-fix 1 |
| C3 | PASS | 2026 − 1909 = 117; "a hundred and seventeen" = 117 YEARS AGO TODAY, said once |
| C4 | PASS | "voted to dispense with the services of Architect Dodd", attributed to the paper. "Edmonton Bulletin" is the accepted short name |
| C5 | PASS | The article says "to finish the building" and the subhead says "Finish City Hall". Wikipedia: "the Paskapoo Sandstone exterior"; Historic Places: "a four-storey sandstone building with central clock tower"; City architect page: "the sandstone structure". City rehabilitation page photo caption: "Historic City Hall under construction in December 1909". Round 1 advisory 3 was applied |
| C6 | PASS | City architect page: "in the spring of 1909, cost over-runs and a major dispute with the contractor, the Alberta Building Company"; "Dodd held back payment owed to the Alberta Building Company, who walked off the job in protest." City construction page: "In 1909, this overrun in expenses – and a major dispute with the contractor – cost William Dodd the job." The past perfect is right, because the walk-off was in spring 1909 |
| C7 | PASS | City: "In April 1909, the City put a bylaw before ratepayers for additional funds to complete City Hall, but the bylaw was voted down." Wikipedia: "in April 1909 residents rejected a plebiscite for a bylaw providing additional funds for construction." Two sources |
| C8 | PASS | Subhead: "Will Again Submit Money Bylaw to Finish City Hall"; text: "A bylaw will be submitted to the ratepayers authorizing more debentures to finish the building." "Would ask" correctly presents it as a plan |
| C9 | PASS | City: "officially opened for business by Sir Robert L. Borden on June 26, 1911". Wikipedia: "opened by … Robert Borden on June 26, 1911." Two sources |
| C10 | PASS | City: "it cost $300,000 – approximately double the original budget." Wikipedia: "a total of $300,000 by the time it was completed in 1911, approximately double the initial budget." The half-height bar has no dollar figure, which is fine |
| C11 | PASS | Parks Canada: "Designation Date: 1984-11-23". City construction page: "a National Historic Site of Canada in 1984". Two sources |
| C12 | PASS | Wikipedia ("Current use"): "still used as an active office space for the office of the Mayor, members of City Council, and the municipal Clerk." Parks Canada / Historic Places: "Currently used as the office of the mayor and alderman". In support, the City rehabilitation page says the exterior rehabilitation ran 2016-2020 and the building "has been Calgary's seat of civic government for more than a century". The newsroom quote is now only context (round 1 advisory 4 applied) |
| C13 | PASS | motion/geo/calgary_base.json has `buildings_downtown` item "Calgary City Hall", the footprint just west of "City Hall Administration Building". The meta credits OSM (ODbL) and City of Calgary Open Data |
| C14 | PASS | Historic Places: "central clock tower". The hall is drawn and labelled "drawn illustration" (see advisory 3) |
| C15 | PASS | "Was it worth double, yes or no?" is open, two-sided and about the building, not the man. Its premise is sourced in C10 |
| C16 | **FAIL** (one word) | Caption line 1 has the same "news broke" problem as C2. Line 2 is correct: it attributes the report to the Bulletin, says council would ask the ratepayers again, and gives 1911 and "about double" (C8, C9, C10). **Correct wording:** see must-fix 1 |
| C17 | PASS | https://calgaryinsight.ca/visit/downtown/ returns HTTP 200 with the title "Downtown Calgary: a visitor's guide · Calgary Insight", and the UTM URL also returns 200. The new first-comment wording ("Our downtown Calgary guide") makes no claim about City Hall (round 1 advisory 5 applied) |

## MUST-FIX
1. **Replace "news broke" (C2 line 0 and C16 caption line 1).** The dispatch is dated "Calgary, Dec. 21" and reports a vote taken "last night" (Dec 20), so the news was already out before Dec 22. Dec 22 is the day it was in the news in this paper, not the day it broke. Suggested wording:
   - **Line 0:** "On this day in nineteen oh nine, Calgary was in the news: it had let its City Hall architect go." This fits PLAYBOOK §10's "On this day in <year>, Calgary…" form most closely. A shorter option: "On this day in nineteen oh nine, the news: Calgary had let its City Hall architect go."
   - **Caption line 1:** "On this day in Calgary, 1909: the news was that council had let City Hall's architect go before the sandstone hall was finished 🏛️"
   - Update the C2 and C16 wording in the claims table to match, and check the burned-in captions, because they follow the narration word for word.

## ADVISORY
1. **Line 0 length:** the line is about 17 spoken words at speed 0.9, so roughly 5 s against the "under 3 s" rule. Earlier episodes ran about 5 s and were accepted with a note only. Check the measured length after the rewording.
2. **Line 2 nuance (no change needed):** after the contractor walked off, the City took over the site and "construction resumed with architect Dodd as superintendent" (City architect page). "Had walked off" is accurate as background. Do not add anything that suggests work stopped until Dodd left.
3. **Clock in the 1909 drawing:** the City says the clock was installed in 1910. In frame 0 and scene 2 (the unfinished hall, 1909), draw the tower without a working or lit clock face. Scene 4 (1911, "clock lit") is fine.
4. **Keep out (as in round 1):** the City page lists Ald. Hornby on the special committee, while the paper says he voted against the dismissal. Also keep out the City page's remarks about Dodd's conduct and the result of the spring 1910 money vote. None of these is claimed now.
5. **Crops only:** use only assets/item.jpg and assets/date.jpg. The full page has "VICTIMS OF LONDON FIRE" (top of column 3) and "VERDICT AGAINST DR. COOK" (column 2). Both crops are clean.

## Rules
- **Date and year:** the issue is Wednesday, Dec 22, 1909 (scan plus metadata). 1909 is within 1900-1969. PASS.
- **No year from Dec 15-21:** log.json HISTORY entries for Dec 15-21 are 1906, 1910, 1903, 1907, 1901, 1900 and 1912. 1909 was last used on Dec 14. PASS.
- **No repeat:** log.json and calendar.csv have no City Hall or Dodd entry. PASS.
- **Opening:** line 0 starts "On this day in nineteen oh nine," and names Calgary (PASS on form; must-fix 1 on wording). Frame 0 shows ON THIS DAY IN CALGARY, DEC 22, 1909 and a concrete hook. It does not open on the paper's name or price; the running head appears only from 3.0 s. PASS.
- **Date chip on every scene; "years ago today" said once; one clear story; today beat** (line 5 plus the map pin); **neutral yes/no closing question.** PASS.
- **Caption:** the first line has the required format "On this day in Calgary, 1909: …" (wording, must-fix 1). Tags: #CalgaryOnThisDay #Calgary #yyc #CalgaryHistory plus one topic tag (#YYCCityHall). The first comment has utm_campaign=calgary_on_this_day. PASS.
- **Spoken numbers match the screen:** nineteen oh nine = 1909; a hundred and seventeen = 117; "that April" = APRIL 1909; nineteen eleven = 1911; "about double" = ABOUT DOUBLE. $300,000 and 1984 appear on screen only and are sourced. No digits in the narration. PASS.
- **Every factual sentence is in the claims table; dates have two sources:** Dec 22, 1909 (scan plus metadata); April 1909, 1911 and 1984 (two web sources each). PASS.
- **No crime, death or tragedy** in the narration, on-screen text, caption or crops. PASS.
- **No "Hassan" and no "Today in Calgary History"** in the package. PASS.
- **Tone toward William M. Dodd:** fair and neutral. The video reports the council vote in the paper's words and the City's own account of the overruns and the contractor dispute, and assigns no blame. PASS.

VERDICT: NOT APPROVED

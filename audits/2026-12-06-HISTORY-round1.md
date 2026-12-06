# Fact audit (round 1, independent): 2026-12-06 HISTORY

Package: packages/2026-12-06-HISTORY-1907-phones.md · "Calgary, On This Day" · Dec 6, 1907 ("TELEPHONES FOR CALGARY", Edmonton Daily Bulletin, p. 1, col. 3; Internet Archive EDH_1907120601). I did not write this package.

## What I checked myself
- **Article scan (assets/item.jpg, 590×2350):** I cut it into four pieces and read every line. It matches the package's quote word for word, from the headline "TELEPHONES FOR CALGARY" and the subhead "Minister of Public Works Arranging for a Government Exchange in Southern City." through "Bulletin Special. Calgary, Dec. 6.—A very satisfactory conference was held **yesterday** between the fire department and the minister of public works, Hon. W. H. Cushing … it has been learned that an agreement has been arrived at and **will be submitted to the council at an early date**. By it the city permits the province to use the streets for the purpose of putting in a telephone system." It goes on to the rates sentence, "…he was very much adverse to that system and would have all the lines underground in the central portion of the city at least", and ends "…It is probable that the Lorimer system, of Peterboro, will be installed here." The section the package marks […] reads: "At the end of that time the city can take the line over at cost, less depreciation … as soon as the agreement passed the city council he would have plans prepared … long distance lines …". None of it is narrated.
- **"$30" vs "$50":** I zoomed in on the full-resolution page (sp_out2 p00_full.jpg, 4544×5814) at the same coordinates. It reads "$30". The OCR (EDH_1907120601.txt.gz, line 130) also reads "$30 for business houses and $15 for house tele-phones".
- **Date:** in masthead.jpg I read "VOL. V. NUMBER 286 · EDMONTON, ALBERTA FRIDAY, DECEMBER 6, 1907. · PRICE FIVE CENTS". The local metadata JSON has `date: 1907-12-06` and the title "The Edmonton daily bulletin (1907-12-06)". Python confirms 1907-12-06 was a Friday. Today is 2026-12-06, so the calendar date matches. 1907 is within 1900-1969. 2026 − 1907 = 119.
- **Crops:** page1_small.jpg confirms the item is page 1, column 3. "AWFUL TRAGEDY IN SOUTHERN MINE" is column 5. masthead.jpg (4200×448) shows only the nameplate, the weather boxes and the date line, with no headline. item.jpg runs from the headline to "…will be installed here." Only a few single letters of column 2 show at its left edge and none can be read. The "GRAND TRUNK PACIFIC" headline below is outside the crop. No crime, death or tragedy is visible in either crop.
- **Background sources:** I read the local copies of all five evidence pages, plus wikipedia_Telus.txt. I also checked live with WebFetch:
  - HeRMIS: 1311 - 9 Avenue SE; built 1909; Provincial Historic Resource, 2009/04/02; current function a club; "In 1908 Alberta Government Telephones purchased the system for Bell…".
  - historicplaces.ca: the 1908 purchase of Bell's infrastructure, the 1909 "automated sub-station", and the facade "centred doorway surmounted by a brick arch and flanked by two windows".
  - Calgary Journal, Nov 24, 2025 (found by search; https://calgaryjournal.ca/2025/11/24/inglewoods-hitoric-businesses/): "The East Calgary Telephone Exchange building was built in 1909 … Now a provincial historic resource, it serves as home to the Inglewood Silver Threads Drop-In Centre". This is a recent independent source for "still stands".
  - **Blocked:** https://archive.org/details/EDH_1907120601. WebFetch returned PROVENANCE_REQUIRED (the permission request was not answered), so I used the local metadata JSON and the page images instead.
- **Rules:** I checked log.json, calendar.json/csv and PLAYBOOK §10.
  - No earlier post covers telephones, AGT or Telus. The "phone" hits in log.json are only "homophone" and "phonemes". Cushing appears in the Dec 4 log entry.
  - HISTORY years Nov 29 to Dec 5: 1900, 1883, 1910, 1909, 1908, 1905, 1901. 1907 is not among them.
  - I grepped the package for "Hassan", "YouTube" and "youtu.be". The only hit is the series descriptor "no YouTube" in the package header, which is not published copy.

| Claim # | Result | Note |
|---|---|---|
| C1 | PASS | Paper name, Friday Dec 6, 1907, page 1 and the masthead date line are all confirmed on the scan and in the metadata. The scan credit is accurate. |
| C2 | FAIL | Line 0, the hook and the thumbnail date the offer to Dec 6. The paper says the conference was held "yesterday" (Dec 5) and that the agreement had only "been learned" and still had to go to council. Earlier audits flagged the same thing: Dec 3 ("reported banned"), Dec 4 ("got word of"), Dec 5 ("printed"). "Offered" is also looser than the printed "an agreement has been arrived at" between the city side and the minister. The hook "$15 for a house" can be read as the price of a house. **Corrected:** line 0 "On this day in nineteen oh seven, Calgary got word of a deal for government phones." Hook and thumbnail: "Calgary's government phone deal: $15 for a house phone". Change the package title line to match. |
| C3 | PASS | 119 = 2026 − 1907. "Reported the deal from Calgary" matches the "Bulletin Special … Calgary, Dec. 6" dateline. "Deal" is a fair word for "agreement". |
| C4 | PASS | Fair paraphrase of "the city permits the province to use the streets for the purpose of putting in a telephone system" plus the subhead "Government Exchange". "Would" keeps it in the future. |
| C5 | PASS | "$30 for business houses and $15 for house telephones", checked at full resolution and in the OCR. No billing period is stated, correctly. |
| C6 | FAIL (on-screen only; narration passes) | Line 4 is a fair paraphrase: "downtown" = "central portion of the city", "wanted" = "would have", and "not on poles" = "very much adverse to that system". The scene-4 key line "WIRES UNDERGROUND, NOT ON POLES" drops both "downtown" and "the minister wanted". The animation shows the poles toppling and the wires going into a conduit. With the sound off, this says citywide burial happened, but the paper printed only a wish ("at least" downtown; the agreement allowed poles). **Corrected:** key line "MINISTER WANTED DOWNTOWN WIRES UNDERGROUND". Label the cross-section "HIS PLAN" (or show the conduit as a dashed proposal) and do not show the poles being removed as an outcome. |
| C7 | PASS | historicplaces.ca/HeRMIS: "In 1908, the government purchased Bell's infrastructure…". HeRMIS context: "In 1908 Alberta Government Telephones purchased the system for Bell…". Wikipedia AGT: "In 1908, AGT acquired the Bell Telephone Company's Alberta operations". |
| C8 | PASS | Built 1909 by the government (historicplaces "In 1909, the government built an automated sub-station in the Inglewood neighbourhood"; HeRMIS "Built: 1909"; blog "opened in 1909", "AGT decided to install an automated one"). "Its" refers back to the province in line 5. |
| C9 | PASS | 1311 - 9 Avenue SE (historicplaces, HeRMIS). Provincial Historic Resource, 2009/04/02 (both). Standing and in use: HeRMIS current function (© 1995-2026) and Calgary Journal, Nov 2025 ("serves as home to the Inglewood Silver Threads Drop-In Centre"). |
| C10 | FAIL | Caption line 1 "the city was offered government phones, with the wires underground downtown" states buried wires as fact. The paper printed only the minister's wish. It also dates the offer to Dec 6. **Corrected:** "On this day in Calgary, 1907: a paper reported a deal for government phones, and the minister wanted the downtown wires underground ☎️". The only number in it is the year. |
| C11 | PASS (advisory) | Attributed ("A paper reported…", "the minister wanted…"). In "Its old Inglewood exchange still stands", "Its" has no clear antecedent after "the minister". Suggest "The province's old Inglewood exchange still stands." |
| C12 | PASS (advisory) | Two-sided yes/no; neutral. The $15 was a rate with no printed period, not the price of buying a phone. "Fifteen dollars for a house phone" would follow the printed "$15 for house telephones" more closely. |
| C13 | PASS (subject to the C6 animation fix) | Generic drawings with labels. The facade (one storey, gable, arched centred door, two windows) matches the historicplaces description of the building as it is today. Advisory: the original 1909 building had no windows ("windows were not included in the original building"), so tie the windowed facade to the today pin, not to the "BUILT 1909" chip. |

## Flags
1. **Required: date the report, not the event (C2, C10).** The conference was Dec 5 and the agreement was still to go to council. Line 0, the hook, the thumbnail and caption line 1 must say the deal was reported, or that Calgary got word of it, on Dec 6. Fixed wording is in C2 and C10.
2. **Required: the minister's wish is shown as an outcome (C6, C10).** The scene-4 key line, the cross-section animation and caption line 1 present underground wiring as done. It must be attributed and limited to downtown. Fixed wording is in C6 and C10.
3. **Claims table additions (minor).** Add these to the table; all are supported:
   - the timeline label "1907 DEAL REPORTED" (C3);
   - the first-comment line "Explore Inglewood, home of the old telephone exchange" (C9);
   - the caption question "Would you have paid for a phone back then? Yes or no?" (C12);
   - the drawn Bow/Elbow map with the Inglewood pin (C13).
4. **Advisory: adjacent-day overlap.** calendar.csv line 89 has the Dec 7 FLAGSHIP as "Inglewood: Calgary's oldest neighbourhood…". Today's "today" beat, the #Inglewood tag and the Inglewood first-comment link come the day before it. The topics differ, so this is not a repeat under log.json, but the package's no-repeat note leaves it out. The producer may want the flagship to avoid reusing the telephone exchange, or may keep today's link as is.
5. **Advisory:** the 1907 → 1908 → 1909 timeline must not be animated or labelled as if this Calgary agreement caused the 1908 Bell purchase. No source says so.

Series rules that passed:
- Frame 0 has "ON THIS DAY IN CALGARY", "DEC 6, 1907" and a claim hook (after fix 1).
- Line 0 opens "On this day in nineteen oh seven, Calgary…".
- The date chip is on every scene from frame 0. There is one Calgary story, a today beat (map pin, address, facade) and a neutral yes/no close.
- The crops are clean: no mine-tragedy or other headline is visible.
- The caption's first line starts "On this day in Calgary, 1907:", its only number is 1907, and it has #CalgaryOnThisDay plus one topic tag.
- There are no YouTube links, and the name Hassan does not appear in published copy. 1907 has not been used in the last 7 days, and the topic is new in log.json.
- Tone is neutral and nonpartisan. Cushing is not named in narration, and the political part of the article (Bell subscribers' costs) is not used.

VERDICT: NOT APPROVED
Fixes needed:
1. Line 0: "On this day in nineteen oh seven, Calgary got word of a deal for government phones."
2. Frame-0 hook and thumbnail (and the package title line): "Calgary's government phone deal: $15 for a house phone".
3. Scene-4 key line: "MINISTER WANTED DOWNTOWN WIRES UNDERGROUND". Label the cross-section "HIS PLAN" or show it as a proposal, not an outcome.
4. Caption line 1: "On this day in Calgary, 1907: a paper reported a deal for government phones, and the minister wanted the downtown wires underground ☎️"
5. Add the minor claims-table rows listed in flag 3.
6. Optional: "Its" → "The province's" in caption line 2; "fifteen dollars for a house phone" in the closing question.

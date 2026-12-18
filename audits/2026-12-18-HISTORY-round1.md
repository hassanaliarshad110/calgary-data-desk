# Fact audit, round 1: Calgary, On This Day, December 18, 1907 (Dominion Fair by-law vote)

- **Package:** packages/2026-12-18-HISTORY-1907-dominion-fair-vote.md
- **Auditor:** independent subagent; did not draft the script. Judged: narration, section 3 on-screen text, section 6 claims, section 7 caption and first comment.
- **Read directly (images):** assets/masthead.jpg, assets/item.jpg, evidence/p3_item.jpg, and my own crops of the full p. 1 and p. 3 scans (EDH_1907121801_n0.jpg, _n2.jpg).
- **Opened live (WebFetch, which returns a paraphrase and sometimes a stored copy):** Wikipedia Calgary Stampede, Wikipedia Guy Weadick (copy of 2026-09-04), SAM Centre chapter 1, Canadian Stamp News.
- **Not opened live:** archive.org metadata and calgaryinsight.ca/visit/stampede/ (permission request timed out). The Foran PDF and Wikipedia Dominion Exhibition were not attempted live. For all four I used the copies saved today (metadata JSON, ci_stampede.txt with status 200 at 13:08 UTC, foran text, wiki_dom.txt).

## Claims
| # | Claim | Verdict | Checked against |
|---|---|---|---|
| C1 | Edmonton Daily Bulletin, Wednesday, Dec 18, 1907, p. 1 | PASS | p. 1 scan: nameplate, "EDMONTON, ALBERTA, WEDNESDAY, DECEMBER 18, 1907.", "NUMBER 296."; saved metadata `date: 1907-12-18`; computed weekday = Wednesday; year within 1900-1969 |
| C2 | Line 0 "Calgary's vote for a big fair made the news"; hook "Calgary voted on a big fair."; "Reported on this day in 1907" | PASS, on condition that "Reported on this day in 1907" is readable with the hook at frame 0 and on the thumbnail (see F2) | p. 1 headline "DOMINION FAIR BY-LAW / Voted on in Calgary—Passed by Large Majority."; Foran p. 4 "biggest and best exhibition in western Canada" |
| C3 | "Only eleven votes were against it." / "Only 11 said no." / 11 VOTES AGAINST / eleven NO ballots | PASS | p. 1 "There were only 11 votes against the by-law"; p. 3 "11 against" |
| C4 | Stamp PASSED | PASS | p. 1 subheadline |
| C5 | Line 2: 119 years ago today, the Edmonton Bulletin said ratepayers had agreed to raise thirty-five thousand dollars; chips | PASS | p. 1 "the ratepayers of the city yesterday decided to raise thirty-five thousand dollars"; 2026 - 1907 = 119. Keep the attribution to the paper (see A3) |
| C6 | Line 3: more buildings for the Dominion Fair, a national fair due the next summer; A NATIONAL FAIR · SUMMER 1908 | PASS | p. 1 "to add to the buildings which are already erected ... June 29 to July 9 next"; Wikipedia Dominion Exhibition (host awarded yearly by the federal government; 1908 Calgary); Canadian Stamp News "a national event", June 29-July 9 |
| C7 | Line 4a: drew more than a hundred thousand people; 100,000+ PEOPLE | PASS | Foran p. 4 "over one hundred thousand people"; Stamp News "upwards of 100,000"; Wikipedia "100,000" |
| C8 | Line 4b: an airship flew over the grounds; AN AIRSHIP | PASS | Foran p. 4 caption "five successful flights over Victoria Park"; SAM Centre "Daily flights by Strobel's Airship" |
| C9 | Line 5: a Wild West show and a trick roper named Guy Weadick; MILLER BROTHERS 101 RANCH SHOW | PASS | Foran p. 5; Wikipedia Calgary Stampede; SAM Centre |
| C10 | Line 6: four years later he came back and staged the first Calgary Stampede; 1908 / 1912 / 4 YEARS LATER | PASS | Wikipedia Calgary Stampede "returned to Calgary in 1912"; Wikipedia Guy Weadick (Sept 2-7, 1912); Foran p. 5 "inaugural Stampede held in September 1912"; 1912 - 1908 = 4. Sequence only, no cause claimed |
| C11 | Line 7: the Stampede still calls those grounds home; STAMPEDE PARK, TODAY | PASS | Stamp News "Victoria Park, home of the 1908 Dominion Exhibition and subsequent Calgary Stampedes"; Wikipedia "The park remains at its original location" |
| C12 | Map labels and pin | PASS | motion/geo/calgary_base.json: Stampede Park 51.0357, -114.0519 (OSM way/308090725), south-east of the Calgary Tower point |
| C13 | "Would you have voted yes or no?" | PASS (opinion; open and neutral) | n/a |
| C14 | Caption line 1: "On this day in Calgary, 1907: the city voted on a big fair, and hardly anyone said no" | **FAIL** | Dates the vote itself to Dec 18. The p. 1 item (dateline Dec. 18) says ratepayers decided "yesterday"; p. 3 (dateline Dec. 17) also says "yesterday". The vote was Dec 16 or 17, and the package itself says the day is "not stated anywhere in the video or caption". Right wording: **"On this day in Calgary, 1907: the news was that the city had voted on a big fair, and hardly anyone said no 🗳️"** |
| C15 | Caption line 2 | PASS on facts | C5, C6, C9, C10. "The paper" has no antecedent in the caption; see A1 |
| C16 | First comment: guide link | PASS on the saved copy (200, "The Calgary Stampede: a visitor's guide"); not opened live by me | evidence/ci_stampede.txt, o3/status.txt |

15 of 16 pass; 1 FAIL; 0 unsupported.

## Flags
- **F1 (blocking): caption line 1 dates the vote to Dec 18** (C14). The same fault was fixed in the Dec 6 episode (round 1), and the Dec 12 vote caption used "the news was that Calgary had voted down...".
- **F2 (not blocking): frame 0.** "DEC 18, 1907" sits beside "Calgary voted on a big fair." Only "Reported on this day in 1907" stops it reading as the vote date. That line must be there from frame 0, legible, and on the thumbnail. If it is dropped or shrunk, C2 fails.
- **Date, year, arithmetic:** correct (Wednesday; 119; 4).
- **Missing from the claims table:** no factual sentence missing.
- **Hook:** paid off by lines 1-3. The vote was on raising money for buildings, not on whether to hold the fair; lines 2-3 say so. Nothing says the vote caused the Stampede.
- **Crime, death, tragedy:** none in script or crops. The masthead crop ends above the "Lord Kelvin, scientist, dead" headline. item.jpg ends above the house-fire note; only unreadable letter tops of its first line show at the bottom edge.
- **First Nations:** no claim made in narration, screen text or caption, so no Nation line is needed.
- **Repeats, last 7 days:** years used Dec 11-17 are 1902, 1916, 1904, 1909, 1906, 1910, 1903; 1907 was last used Dec 6. No other slot Dec 11-17 covers the fair, the vote or Weadick. The Dec 15 Saddledome flagship shares the area, not the story.
- **Dec 7 episode (on Facebook, 11 days ago), PLAYBOOK 0d rule 3 (30 days):** judged a distinct story. Dec 7 told a 1900 decision to move the fair to midsummer, through A. E. Cross. This tells a 1907 by-law vote for the 1908 Dominion Fair, with the airship and Weadick. The endings do overlap: both go to the first Stampede in 1912, then a Stampede Park map pin, with the same hashtag and guide link. Not blocking, but it is the nearest thing to a repeat here, and the package checks only the 7-day window.
- **PLAYBOOK:** narration numbers are in words; caption has no figures other than years; no imperial units; neutral; no name of Hassan; no YouTube link; five hashtags; closing question, no end card. All fine.

## VERDICT: NOT APPROVED

**Must fix (1):**
1. Caption line 1 (section 7) and the matching C14 row: change to "On this day in Calgary, 1907: the news was that the city had voted on a big fair, and hardly anyone said no 🗳️".

**Optional advisories:**
- A1. Caption line 2: "The paper said" -> "An Edmonton paper said", so the reader knows which paper.
- A2. No-repeat note: add the 30-day Facebook rule (0d rule 3) and why Dec 7 is a different story. Draw the map scene differently from Dec 7's.
- A3. Note under C5 that Foran p. 4 lists a $25,000 city donation and a $35,000 provincial grant, while the paper says ratepayers raised $35,000. The script is safe because it attributes the figure to the paper; never state it as the city's final contribution.
- A4. On the scan, p. 3 reads 167 for (the OCR's 267 looks wrong), so only about 178 people voted. Not needed on screen; useful if commenters ask about turnout.
- A5. Line 0 is 15 words, likely about 5-6 s, against the section 10 target of under 3 s for the first line. The approved Dec 7 episode opened with a longer line (17 words).
- A6. Trim about 10 px off the bottom of item.jpg to remove the letter tops of the fire note.
- A7. The live Guy Weadick page (stored copy) does not mention 1908. Keep citing it only for the 1912 dates, as the table does now.

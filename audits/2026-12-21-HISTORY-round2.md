# Fact audit round 2: HISTORY 2026-12-21, 1912 "Off to walk the world in a suit of newspapers"
Independent auditor (did not write the package). Both page images were re-downloaded from archive.org and are byte-identical (SHA-256) to the local copies. Both articles were read from the scans.

**VERDICT: APPROVED. 16 of 16 claims pass (C12 no longer exists; it was merged into C10). No must-fix items.**

| # | Verdict | Source checked and what it says |
|---|---|---|
| C1 | PASS | Live metadata EDH_1912122101 `date: 1912-12-21`. Nameplate: "EDMONTON, ALBERTA, SATURDAY MORNING, DECEMBER 21, 1912", Vol. III, No. 200. Article is on p. 1, col. 4 |
| C2 | PASS | "will leave Calgary Sunday noon dressed in a suit of newspapers on an undertaking to walk 25,000 miles"; heading "Leaves on Unique Trip Around World". Worded as a plan |
| C3 | PASS | 2026 − 1912 = 114, same calendar day |
| C4 | PASS | As C2. Nameplate says "Edmonton Daily Bulletin"; the 1913 running head says "Edmonton Bulletin" |
| C5 | PASS | "walk 25,000 miles on foot without a dollar". 25,000 × 1.609344 = 40,233.6 km, "about 40,000" |
| C6 | PASS | "He must neither beg, borrow nor steal on the trip." |
| C7 | PASS | "for a wager of a section of land in the north of this province" (advisory 2 on wording) |
| C8 | PASS | ALSA: "Each section is one mile on a side ... containing 640 acres" (stored copy through the fetch tool; direct request returned 403). Alberta PDF (opened): "each section measuring one-by-one mile". 1 sq mi = 2.59 km² |
| C9 | PASS | Ottawa, Europe, India, Australia, "Calleo, Peru", Mexico, Calgary are all printed, in that order; the other map stops are printed too |
| C10 | PASS | Live metadata EDH_1913121101 `date: 1913-12-11`; running head "THURSDAY, DECEMBER 11, 1913 / EDMONTON BULLETIN / PAGE NINE". 355 days later. "started last spring on a honeymoon tramp around the world"; "temporary abandonment of the trip"; will resume when his wife is well. "On hold" is fair |
| C11 | PASS | "Have Walked 7,000 Miles"; 7,000 × 1.609344 = 11,265 km, "about 11,000". Now attributed to the paper and tied to the honeymoon walk, not to the 1912 plan. Round 1 failure is fixed |
| C13 | PASS | Search repeated: 17 results for 1912-1922. None says he finished |
| C14 | PASS | City page (opened): "The City maintains approximately 1000 km of regional pathways and 96 km of trails." 40,234 ÷ 1,000 = about 40 |
| C15 | PASS | Open, neutral question |
| C16 | PASS | As C2, C5-C7. "Was set to leave" is a plan; attributed to the Bulletin |
| C17 | PASS | HTTP 200, "River & pathways: a visitor's guide · Calgary Insight" |

## MUST-FIX
None. Both round 1 items are fixed.

## ADVISORY
1. **Hassan should see the 1915 reports before this posts.** The Editorial note is accurate but brief. In machine-read text: Atlanta Constitution, Feb 21, 1915, a "globe-trotter" named Norman Grantham was "being sought by the police for bigamy", with a wife and child in Ohio; Feb 24, 1915, he was "recently nabbed in Jacksonville" and a Detroit officer had come for him. Not proven to be the same man, and no court outcome found. Leaving it out follows the no-crime rule. The film does not praise him or say he finished, so I do not find it materially misleading. But line 5 does mention his honeymoon, and viewers can look him up.
2. Line 3, "The prize was a wager: a section of land", mixes the bet and the prize. Cleaner: "The wager? A section of land in northern Alberta."
3. The surname still shows in the follow-up crop ("Mr. and Mrs. Grenthen", the paper's misspelling). The 1912 heading crop file also holds the full name, but the scene code cuts it off above that line.
4. Length: 120 words. Line 0 is 15 words and may pass the 3 s limit in section 10. Check the measured total against 50 s.
5. Bring the package into line with scene.js. The code adds labels the package does not list: "PAGE 1, SATURDAY MORNING", "1 square mile, converted", "route line is schematic · land: Natural Earth", "dots follow the rivers; not a pathway map". All are accurate, and the "1 square mile, converted" note is needed by the metric rule, so keep it. "Minneapolis" in the narration-names list is out of date.
6. Use only the crops in assets/. The full pages and evidence images show crime and fire items beside the story.

## Rules
- **Date and year:** Dec 21, 1912 was a Saturday (calculated and printed); inside 1900-1969. The planned departure was Sunday, Dec 22; no line says he left on the 21st.
- **Year not used in 7 days:** Dec 14-20 used 1909, 1906, 1910, 1903, 1907, 1901, 1900. No HISTORY entry in log.json has used 1912.
- **No repeat:** no Grantham, wager, newspaper-suit or world-walk story in log.json.
- **Factual sentences missing from the claims table:** none in the package. **Plan told as fact:** none.
- **Crime, death or tragedy in the lines or the four crops:** none.
- **Hassan's name in narration, on-screen text or caption:** none. **Leading question:** no.
- **Metric:** kilometres lead everywhere; miles appear only in the scans and in small "converted" notes.
- **Narration digits or abbreviations:** none. **Caption figures:** the year only.

## Limits
- No web-fetch sub-agent was available; pages were opened with curl and WebFetch.
- scene.js was read, not rendered. No finished frames were checked.

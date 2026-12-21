# Fact audit round 1: HISTORY 2026-12-21, 1912 "He'd walk the world in a suit of newspapers"
Independent auditor (did not write the package). Both page images were re-downloaded from archive.org: byte-identical (SHA-256) to the local copies. Both articles were read from the page images. City, ALSA, Alberta and calgaryinsight.ca pages were opened.

**VERDICT: NOT APPROVED. 16 of 17 claims pass, 1 fails (C11). 2 must-fix items.** The story is genuine and usable; both fixes are wording only.

| # | Verdict | Source checked and what it says |
|---|---|---|
| C1 | PASS | Live metadata `date: 1912-12-21`, "Morning Edition". Nameplate: "EDMONTON, ALBERTA, SATURDAY MORNING, DECEMBER 21, 1912", Vol. III, No. 200. Article is on p. 1, col. 4 |
| C2 | PASS | "will leave Calgary Sunday noon dressed in a suit of newspapers on an undertaking to walk 25,000 miles"; heading "Leaves on Unique Trip Around World". Told as a plan. See advisory 3 on the hook |
| C3 | PASS | 2026 − 1912 = 114, same calendar day |
| C4 | PASS | As C2. "Edmonton Bulletin" is the 1913 running head; the 1912 nameplate says "Edmonton Daily Bulletin" |
| C5 | PASS on fact; breaks the metric rule (must-fix 2) | "walk 25,000 miles on foot without a dollar". 25,000 × 1.609344 = 40,233.6 km |
| C6 | PASS | "He must neither beg, borrow nor steal on the trip." |
| C7 | PASS | "for a wager of a section of land in the north of this province". A later paper gives a different stake (advisory 2) |
| C8 | PASS | ALSA: "Each section is one mile on a side, or 80 Chains square (approximately), containing 640 acres." Alberta PDF: "each section measuring one-by-one mile". 1 sq mi = 2.59 km² |
| C9 | PASS | All named stops are printed, in that order: Ottawa, British Isles, Europe, India, New Guinea and Borneo, Australia, New Zealand, the Cape, Montevideo, Valparaiso, "Calleo, Peru", Panama, Mexico, United States, Vancouver, Calgary |
| C10 | PASS | Live metadata `date: 1913-12-11`; running head "THURSDAY, DECEMBER 11, 1913 / EDMONTON BULLETIN / PAGE NINE". 355 days later. "Norman Grantham, of Calgary, Alta., ... is at the Vendome Hotel" |
| C11 | **FAIL** | "Have Walked 7,000 Miles" is printed, and 7,000 × 1.609344 = 11,265 km is right. But the article says he "**started last spring** on a honeymoon tramp around the world" with his bride. It does not count those miles from December 1912, or against the 25,000. "11,000 OF 40,000 KM" and the progress road are the package's own construction, shown as fact. Correct wording: must-fix 1 |
| C12 | PASS | "forcing the temporary abandonment of the trip. Mr. Grantham will resume the journey at once as soon as his wife's health is restored." "The trip" must be the one begun in spring (must-fix 1) |
| C13 | PASS | Search repeated: 190 full-text results in all, 17 dated 1912-1922. None says he finished. One relevant result is not in the package (advisory 2) |
| C14 | PASS | City page: "The City maintains approximately 1000 km of regional pathways and 96 km of trails." 40,234 ÷ 1,000 = about 40 |
| C15 | PASS | Open, neutral, answerable either way |
| C16 | PASS | As C2, C5-C7; attributed to the Bulletin. No figures except the year |
| C17 | PASS | HTTP 200, "River & pathways: a visitor's guide · Calgary Insight" |

## MUST-FIX
1. **Line 5 and scene 5 (C11): do not present the 7,000 miles as progress on the December 1912 wager.** The 1913 article dates that walk from "last spring". The package quotes this but does not flag it, so viewers would believe he covered 11,000 km of the 40,000 between Dec 1912 and Dec 1913.
   - Suggested line 5: "Almost a year later, the same paper had him in Minneapolis. A world walk begun that spring was on hold, after a reported total of about eleven thousand kilometres."
   - On screen: "DEC 11, 1913 · REPORTED: ABOUT 11,000 KM · 7,000 miles, converted · STARTED THAT SPRING · TRIP ON HOLD". Drop "OF 40,000 KM" and the road that stops part-way to 40,000.
   - Update C11, C12 and the storyboard to match.
2. **Metric rule (PLAYBOOK section 0).**
   - The frame-0 stamp and thumbnail "25,000 MILES. NO MONEY." shows miles as the headline unit. It is our graphic, not the scan. Use "40,000 KM. NO MONEY." with "about" and a small "25,000 miles, converted". Miles inside the real clippings are fine.
   - Converted, rounded figures need "about" or "more than". Line 2 ("Forty thousand kilometres") and line 5 ("eleven thousand kilometres") have neither. Say "About forty thousand kilometres".

## ADVISORY
1. **Tell Hassan plainly about 1915; the Editorial note understates it.** It says the allegation is "not proven to have led anywhere".
   - Atlanta Constitution, Feb 21, 1915: a globe-trotter named Norman Grantham was "being sought by the police for bigamy" after leaving a Savannah bride.
   - Feb 24, 1915: he was "recently nabbed in Jacksonville", and a Detroit officer had arrived to take him back. It also says he had "continued his walk around the globe".
   - Not proven to be the same man, and I found no court outcome. Leaving it off screen follows the no-crime rule, and nothing in the script praises him or says he finished. His name is still large in the heading crop, so viewers can look him up. Hassan should know before it posts.
2. **Third source missing from the package.** Red Lake Falls (Minnesota) Gazette, reprinting the Thief River Times: "Walking Around World. Norman Grantham, a young man from Calgary, Alberta, Canada, who is walking around the world on a wager that involves over $100,000, arrived in Thief River Falls last night". He had married at Winnipeg "while enroute".
   - Item https://archive.org/details/Red_Lake_Falls_MN_Gazette_-_1913-01_-_1913-12 , image n107. The issue is March 20, 1913, going by the nameplate four images earlier; the page itself carries no date.
   - It shows he did set out and was in Minnesota on a wager in March 1913, so it supports a link between the two trips. It does not support counting the 7,000 miles against the 25,000.
   - It gives a different stake from the section of land. Keep the prize attributed to the Bulletin and record this in the package.
3. The hook and caption say "walk the world in a suit of newspapers"; the paper says he would *leave* dressed in one. Line 1 clears it up. "He'd set off to walk the world in a suit of newspapers" is closer.
4. The follow-up crop shows "Honeymoon Tramp" and "Mr. and Mrs. Grenthen" (a different spelling), which the voice never explains. Expect questions; crop to the Minneapolis lines or add a small note.
5. Line 0 is 15 words and will probably run past the 3 s limit in section 10. Check the measured length.
6. "The same paper found him" suggests the Bulletin tracked him down; it is a Minneapolis dispatch. "Had him in" or "reported him in" is safer.
7. Use only the four crops in assets/. The evidence images and full pages show crime and fire items next to the story (for example "Police Capture", "is being detained", "Damage is $300,000").

## Rules
- **Date and year:** really Dec 21, 1912, a Saturday (calculated and printed); inside 1900-1969. The departure was planned for Sunday, Dec 22; the script does not say he left on the 21st.
- **Year not used in 7 days:** Dec 14-20 used 1909, 1906, 1910, 1903, 1907, 1901, 1900 (log.json). No HISTORY entry has used a 1912 article; Dec 12 dropped a 1912 candidate.
- **No repeat:** log.json has no Grantham, wager, newspaper-suit or world-walk story. The river page has been linked before, as a link only.
- **Factual sentences missing from the claims table:** none.
- **Plan told as fact:** none, apart from the scene 5 progress framing (must-fix 1).
- **Crime, death or tragedy in the lines or the four crops:** none. **Indigenous content:** none. **Hassan's name in narration, on-screen text or caption:** none.
- **Closing question:** neutral. **Narration digits or abbreviations:** none. **Hook paid off:** yes, by the scan in scenes 0b-1. **Caption figures:** the year only.

## Limits
- ALSA and Alberta PDF text came from stored copies through the fetch tool.
- Some wider archive searches (Grantham with "globe trotter", "Mabel Ryan", "suit of newspapers") timed out, so other reports may exist.
- The 1915 Atlanta items were read as machine-read text, not from the page images.

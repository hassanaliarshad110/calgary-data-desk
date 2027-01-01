# Audit round 3: 2027-01-01 HISTORY · Jan 1, 1903: a Wetaskiwin paper dared Calgary's skaters to race

Independent auditor, round 3. Scope: only the change made after round 2 approved the package: "Mr." written out as "Mister" before "Bick" in the narration and the burned-in captions. I did not redo the source audit; round 2 (audits/2027-01-01-HISTORY-round2.md) stands for the sources.

Files checked:
- packages/2027-01-01-HISTORY-1903-calgary-skaters-dared.md: section 1 (narration), section 3 (storyboard), section 6 (claims)
- production/2027-01-01-HISTORY-1903-calgary-skaters-dared/tts_lines.json
- production/2027-01-01-HISTORY-1903-calgary-skaters-dared/scene.js: LINES, SEG, captionAt, hookText, abMap, oval, the scenes in window.BUILD, the overlay, and the thumbnail
- motion/engine/motion.js: M.header, which draws the text "Calgary Insight"

I compared the text with a script, string for string, not by eye.

## Results
| # | Check | Result | Detail |
|---|---|---|---|
| 1 | tts_lines.json vs package section 1 table | PASS | All 7 lines match exactly, and scene.js LINES matches too. No "Mr." and no non-ASCII characters are left in the voice input. "Mister" appears in lines 2, 3 and 6. |
| 2 | SEG fragments joined per line vs narration | PASS | Lines 0 to 5 match exactly, including "Wetaskiwin's Mister Bick for a championship." and "The reply: race Mister Bick at Wetaskiwin,". Line 6 is `[[0, ""]]` on purpose: captionAt and the overlay turn captions off on the closing scene, and the kinetic text shows the question instead. That text reads "Would Calgary's skaters / have beaten / Mr. Bick? / Yes or no?", the same words with the printed "Mr.", as the brief says. |
| 3a | Hook: "ON THIS DAY IN CALGARY", "JAN 1, 1903", "NEW YEAR'S DAY, 1903:", "Calgary's skaters were", "DARED TO RACE", "by a rival town's paper", stamp "CHALLENGE!", "drawn illustration" | PASS | Storyboard 0a, C1, C2, C14 |
| 3b | Date chip "ON THIS DAY · JAN 1, 1903"; "PAGE 1 · JAN 1, 1903"; p. 1 and p. 2 credit lines | PASS | Section 2, storyboard 0b, C1, scan credit |
| 3c | "124 YEARS AGO TODAY", "Wetaskiwin Times · p. 2", "The Albertan: a Calgary paper" | PASS | Storyboard 1, C3, C4 |
| 3d | Map: "EDMONTON SKATER", "WETASKIWIN'S M. E. BICK", "CALGARY" pin, "CHALLENGE", "simplified map"; chip "“CHAMPIONSHIP OF THE TERRITORIES”" / "Alberta was still part of the" / "North-West Territories" | PASS (layout) | Storyboard 2, C5, C7, C13. The chip uses curly double quotes and sentence case where the package has single quotes and capitals. These are layout differences only. The "CALGARY" pin is covered by section 2 and C13 ("pins on Edmonton, Wetaskiwin and Calgary"). |
| 3e | Note "The Albertan, as quoted by the Wetaskiwin Times" | PASS | Storyboard 2, C6 |
| 3f | Stamp "ANY TIME"; quote "“...the bombastic editor / accompany his sprinters”" | PASS (layout) | Storyboard 3, C8, C9. The card leaves out the opening words "it is very desirable that" and marks the cut with an ellipsis. The words shown are verbatim from the print, and the meaning is unchanged. |
| 3g | Quote "“trot along your men / or crawfish”"; card "crawfish", "(verb)", "to back out", "Merriam-Webster" | PASS | Storyboard 4, C10, C11 |
| 3h | "TODAY", "OLYMPIC OVAL", "University of Calgary", "“The Fastest Ice in the World”", "the Oval's own slogan", "drawn illustration" | PASS | Storyboard 5, C12, C14 |
| 3i | Closing: "Would Calgary's skaters", "have beaten", "Mr. Bick?", "Yes or no?", "Drop your thoughts below 👇", "calgaryinsight.ca", "drawn illustration" | PASS | Storyboard 6, C15 |
| 3j | Overlay: header "Calgary Insight" (M.header); follow pill "🔔 Follow @calgaryinsight for a new Calgary, On This Day story every day"; thumbnail: the hook text plus "Calgary Insight" | PASS | Section 3 note below the table (header logo, follow pill). These are branding and calls to action, not facts. |
| 3k | New or uncovered on-screen strings | NONE | No on-screen string says anything the package does not, and none changes a fact. The code comments in scene.js (line 1 "race Mister Bick", line 222) never appear on screen. |
| 4 | Does "Mister" change the meaning? | PASS | "Mister" is the spoken form of the printed "Mr.". It refers to the same person (M. E. Bick of Wetaskiwin), and the claims and quotes are unchanged. On screen, the scan crops and the closing text still show the printed "Mr. Bick", and the caption keeps it too. |

## Non-blocking notes (package wording only; the video does not change)
1. The narration wording in the claims table still says "Mr. Bick" in C5 ("Wetaskiwin's Mr. Bick") and C8 ("race Mr. Bick at Wetaskiwin"). C15 also says "Mr. Bick" and lists it for "(narration, on screen, caption)". For the record, change C5 and C8 to "Mister Bick", and add to C15: "narration says 'Mister Bick'; on screen and caption keep 'Mr. Bick'". Section 1 already explains the change.
2. If you like, add a round 3 line to section 6b.

## Flags
None.

VERDICT: APPROVED

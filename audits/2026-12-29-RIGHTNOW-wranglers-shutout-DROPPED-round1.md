# Audit: 2026-12-29 RIGHTNOW "A shutout at the Saddledome last night, and it wasn't the Flames" — Round 1

Package: packages/2026-12-29-RIGHTNOW-wranglers-shutout.md · evidence: production/2026-12-29-RIGHTNOW-wranglers-shutout/evidence/sources.md
Auditor: independent (did not write the package). Audit date: Tue Dec 29, 2026. Posting: Tue Dec 29, 2026, 19:45 Calgary time.
Method: every source URL in the claims table opened with WebFetch (calgaryinsight.ca checked with curl). One extra web search to confirm the Flames' last game before Dec 29 (Dec 26 vs Vancouver; no Flames game found on Dec 28).

## Claims

| # | Claim (as worded) | Verdict | Source text checked |
|---|---|---|---|
| C1 | "Four to nothing last night at the Saddledome" / 4–0 / WRANGLERS 4 · SILVER KNIGHTS 0 / HENDERSON 0 / LAST NIGHT · MON DEC 28 / SADDLEDOME / "against the Henderson Silver Knights" / caption "a shutout at the Saddledome last night", "blanked Henderson" / YT title "Did the Calgary Wranglers Win Last Night? A 4-0 Shutout" | PASS | calgarywranglers.com recap (Dec 29, 2026): "Monday night"; "defeating the Henderson Silver Knights 4-0 at the Scotiabank Saddledome." hockey.com (Dec 28, 2026, 10:21 PM ET): final Calgary Wranglers 4, Henderson Silver Knights 0, venue Scotiabank Saddledome. Team preview: "Monday, December 28, 2026 \| 6 PM ABT \| Scotiabank Saddledome", opponent Henderson Silver Knights. Mon Dec 28 = "last night" for a Tue Dec 29 post. |
| C2 | "And it wasn't the Flames." / "Not the Flames." / caption "and it wasn't the Flames" | PASS | Wranglers recap: the 4-0 shutout was the Wranglers'. Calgary Citizen Dec 29: "They beat Vancouver 2-1 on Saturday, and that ended a five-game losing streak." / "San Jose's here tonight at 7 p.m." / "Tue Dec 29 — Calgary Flames vs. San Jose, Scotiabank Saddledome, 7 p.m." Web search: Flames' most recent game Dec 26 vs Canucks (NHL.com "5 things flames vs canucks 26 12 26"); no Flames game Dec 28. |
| C3 | "the Calgary Wranglers, the Flames' farm team" / THE FLAMES' AHL FARM TEAM / caption "the Flames' farm team" | PASS | Wikipedia: "members of the Pacific Division in the Western Conference of the American Hockey League (AHL)"; infobox League "American Hockey League", Affiliates "Calgary Flames (NHL) Rapid City Rush (ECHL)"; lead notes the Saddledome is also home to the Calgary Flames, their NHL affiliate. |
| C4 | "Three goals in the first period." / 3 goals in the 1st period / NYLANDER 1:02 · BENNING 10:29 · PAVLYCHEV 16:29 | PASS | Wranglers recap and hockey.com scoring: Alex Nylander 1st 1:02 (unassisted); Mike Benning 1st 10:29; Nikita Pavlychev 1st 16:29. Second period scoreless. Spellings match. |
| C5 | "Goalie Owen Say stopped all twenty-four shots." / 0 → 24 SAVES / SHUTOUT / 24 SHOTS · 24 SAVES / caption "Owen Say stopped every shot" | PASS | Wranglers recap: "stopping all 24 shots faced to record his second shutout of the season"; shots Calgary 29, Henderson 24. hockey.com: "Owen Say stopped all 24 shots he faced." |
| C6 | "Sam Morton's goal in the third" / GOAL · 3RD PERIOD · 12:12 | PASS | Wranglers recap: Sam Morton, 3rd period, 12:12 (assists Brzustewicz, Hurtig). hockey.com: Morton 3rd 12:12. FlamesNation: Morton 12:12, 3rd. |
| C7 | "was his hundredth point in the American Hockey League" / AHL CAREER POINTS / 99 → 100 / caption "Sam Morton's goal was a career milestone" | PASS | hockey.com headline "Say stops 24, Morton gets 100th AHL point as Wranglers win 4-0"; "scored for his 100th AHL point"; entered with 46 goals and 53 assists (= 99) in 182 AHL games. FlamesNation: "This goal was also Morton's 100th AHL point." Wranglers Dec 19 "Merry Wranglerfest": "Sam Morton: 99 AHL points — 1 from 100". (The team recap itself does not mention the milestone; not cited for it.) |
| C8 | "They play Henderson again tomorrow, at the Saddledome." / AGAIN TOMORROW / VS HENDERSON / WED DEC 30 · SADDLEDOME / caption "They meet again tomorrow." | PASS | Wranglers preview: "Wednesday, December 30, 2026 \| 6 PM ABT", "Scotiabank Saddledome", "Henderson Silver Knights", "The Wranglers remain at home for a rematch against the Silver Knights." hockey.com scores/1029575: "Henderson Silver Knights at Calgary Wranglers, 2026-12-30", Scotiabank Saddledome. Wed Dec 30 = "tomorrow" for a Tue Dec 29 post. (Start time conflicts, 6 PM ABT vs 7:00 PM ET, but no time is used anywhere: correct.) |
| C9 | "Have you been to a Wranglers game? Yes or no?" | PASS | Neutral yes/no question; not leading. |
| C10 | First comment "Calgary news, every day" → https://calgaryinsight.ca/?view=citynews&utm_... | PASS | curl: HTTP 200 for the full UTM URL; page title "Calgary Insight: Calgary ward and community data, in plain words"; page source contains the citynews view. |

## Other checks

| Check | Result |
|---|---|
| Every factual sentence / on-screen figure in claims table | PASS. Figure-to-claim map covers every on-screen string; YT description line "Say stopped every shot" = C5; tags (Henderson Silver Knights, Owen Say, Sam Morton, Scotiabank Saddledome, AHL) covered by C1/C3/C5/C6. |
| Numbers in words vs figures | PASS. "Four to nothing" = 4–0; "Three" = 3; "twenty-four" = 24; "hundredth" = 100. |
| "last night" / "tomorrow" vs Dec 29 posting | PASS. Game Mon Dec 28 (last night); rematch Wed Dec 30 (tomorrow). Appears in narration, on-screen, caption, title; all consistent. |
| Opening hook present and paid off | PASS. Frame 0 "4–0" + "Shutout last night. Not the Flames."; L1 immediately pays it off (the Wranglers). |
| Closing question present, not leading | PASS. |
| Unfair / partisan / crime / tragedy | None. |
| League/team logos, jerseys, player photos/likenesses | None called for. Package explicitly bans them ("type, numbers and drawn shapes only"; rink "no logos"). Only the Calgary Insight house logo is used. |
| Any person named Hassan | None (grep of package and evidence: no match). |
| Caption contains no numbers/figures (outside hashtags) | PASS. No digits or number words in the caption text. |
| YouTube title and tags | PASS. Title question answered in first lines of description; 10 tags, all accurate. |
| Tone | PASS. Light, factual, local. |

## Non-blocking notes (no fix required)
- The on-screen source line names CalgaryWranglers.com · Hockey.com · FlamesNation; the context claims C2 (Calgary Citizen) and C3 (Wikipedia) are not credited there. Neither is a data-scene figure, so this is optional.
- Pronunciation: confirm "Owen Say" is read as the surname "Say" (rhymes with "day"), as already listed for ASR/phoneme check.

VERDICT: APPROVED

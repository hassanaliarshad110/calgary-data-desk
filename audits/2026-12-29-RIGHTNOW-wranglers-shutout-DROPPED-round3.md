# Audit: 2026-12-29 RIGHTNOW, Wranglers shutout (round 3, independent)

Auditor: independent fact check, Tue Dec 29, 2026. Post: Tue Dec 29, 2026, 19:45 Calgary time (Instagram Reel + YouTube Short).
Files checked: packages/2026-12-29-RIGHTNOW-wranglers-shutout.md; production/2026-12-29-RIGHTNOW-wranglers-shutout/scene.js, tts_lines.json, evidence/sources.md; motion/engine/motion.js (M.kinetic, M.closer).
Every source URL in the claims table was opened this run (WebFetch; calgaryinsight.ca by curl).

## Script and on-screen match (package vs scene.js)
- S.script lines 0-6 and tts_lines.json match package narration lines 0-6 word for word. Captions come from S.script, so they match too.
- M.kinetic uppercases its text (motion.js line 118), so 'Shutout last night. Not the Flames.', '3 goals in the 1st period', 'Owen Say', 'Sam Morton', 'Again tomorrow' render as the package's strings ("AGAIN TOMORROW" matches).
- M.closer draws the question plus 'Drop your thoughts below 👇' and 'calgaryinsight.ca' (motion.js lines 615-620), which matches the package S6.
- chipIn strings match: WRANGLERS 4 · SILVER KNIGHTS 0 / LAST NIGHT · MON DEC 28 / SADDLEDOME / THE FLAMES' AHL FARM TEAM / GOAL · 3RD PERIOD · 12:12 / VS HENDERSON / WED DEC 30 · SADDLEDOME. M.text: 4–0, SAVES, SHUTOUT, AHL CAREER POINTS, 99 → 100. M.counter 24 (0 → 24). Puck labels NYLANDER 1:02, BENNING 10:29, PAVLYCHEV 16:29, numbered 1-3. "Drawn rink, illustrative" is present.
- Mismatch: the package says the source line runs on "every data scene", but scene.js S0 (4–0, the score chip, the date chip) has no M.source call. See problem 2.

## Claims

| # | Claim (narration / screen / caption / title) | Source text checked (exact, from the page this run) | Result |
|---|---|---|---|
| C1 | "Four to nothing last night at the Saddledome." / 4–0 / WRANGLERS 4 · SILVER KNIGHTS 0 / HENDERSON 0 / LAST NIGHT · MON DEC 28 / SADDLEDOME / "against the Henderson Silver Knights" / caption "a shutout at the Saddledome last night", "blanked Henderson" / title "...Win Last Night? A 4-0 Shutout" | calgarywranglers.com recap (Dec 29, 2026): game "Monday night", "defeating the Henderson Silver Knights 4-0 at the Scotiabank Saddledome." hockey.com (Dec 28, 2026, 10:21 PM ET): Calgary Wranglers 4, Henderson Silver Knights 0, Scotiabank Saddledome. Preview: "Monday, December 28, 2026 \| 6 PM ABT \| Scotiabank Saddledome". "Last night" = Mon Dec 28 for a Tue Dec 29 post. | PASS |
| C2 | "And it wasn't the Flames." / "Not the Flames." / caption "and it wasn't the Flames" | Calgary Citizen Dec 29, 2026: "The Flames finally won one." Beat Vancouver 2-1 on Saturday; host San Jose tonight at 7 p.m.; calendar "Tue Dec 29 — Calgary Flames vs. San Jose, Scotiabank Saddledome, 7 p.m." So no Flames game Mon Dec 28. Wranglers recap credits the shutout to the Wranglers. | PASS |
| C3 | "the Calgary Wranglers, the Flames' farm team" / THE FLAMES' AHL FARM TEAM / caption "the Flames' farm team" | Wikipedia: "members of the Pacific Division in the Western Conference of the American Hockey League (AHL)"; "plays at the Scotiabank Saddledome, the home of their National Hockey League (NHL) affiliate team", the Calgary Flames. | PASS |
| C4 | "Three goals in the first period." / 3 goals in the 1st period / NYLANDER 1:02 · BENNING 10:29 · PAVLYCHEV 16:29 | Wranglers recap and hockey.com both list Alex Nylander 1st 1:02 (unassisted), Mike Benning 1st 10:29, Nikita Pavlychev 1st 16:29. FlamesNation gives the same times. | PASS |
| C5 | "Their goalie stopped all twenty-four shots." (screen: OWEN SAY, 0 → 24 SAVES, SHUTOUT) / caption "Owen Say stopped every shot" | Wranglers recap: Owen Say, 24 saves on 24 shots, "his second shutout of the season"; shots 29-24. hockey.com: "Owen Say stopped all 24 shots he faced. Carl Lindbom made 25 saves on 29 shots." | Figures PASS. Wording FLAGGED: "Their" is ambiguous (problem 1) |
| C6 | "Sam Morton's goal in the third" / GOAL · 3RD PERIOD · 12:12 | Wranglers recap: Sam Morton, 3rd period, 12:12 (Brzustewicz, Hurtig). hockey.com: same, 3rd period 12:12. FlamesNation: 12:12, 3rd. | PASS |
| C7 | "was his hundredth point in the American Hockey League" / AHL CAREER POINTS / 99 → 100 / caption "a career milestone" | hockey.com headline "Say stops 24, Morton gets 100th AHL point as Wranglers win 4-0"; came in with 46 goals, 53 assists in 182 AHL games and "needed one point". FlamesNation: "This goal was also Morton's 100th AHL point." Wranglers Dec 19: "Sam Morton: 99 AHL points — 1 from 100". (The Wranglers recap does not mention the milestone. The other two sources are enough.) | PASS |
| C8 | "They play Henderson again tomorrow, at the Saddledome." / AGAIN TOMORROW / VS HENDERSON / WED DEC 30 · SADDLEDOME / caption "They meet again tomorrow." | Wranglers preview: "Wednesday, December 30, 2026 \| 6 PM ABT", "Scotiabank Saddledome", "OPPONENT: Henderson Silver Knights", "Last Game: Wranglers 4 vs. Silver Knights 0". hockey.com scores/1029575: "Henderson Silver Knights at Calgary Wranglers", Wed Dec 30, Scotiabank Saddledome. "Tomorrow" = Wed Dec 30 for a Tue Dec 29 post. Start time not shown, which is correct: the team says 6 PM ABT, hockey.com says 7:00 PM ET. | PASS |
| C9 | "Have you been to a Wranglers game? Yes or no?" | Viewer question. It is neutral, yes/no, and not leading. | PASS |
| C10 | First comment "Calgary news, every day" → https://calgaryinsight.ca/?view=citynews&utm_... | curl this run: HTTP 200, title "Calgary Insight: Calgary ward and community data, in plain words"; the page has a tab data-view="citynews", title "Calgary News: the day's Calgary stories, each with its sources", and a section id="view-citynews". | PASS |

## Other checks
- Numbers in words vs figures: four/nothing = 4–0; three = 3; twenty-four = 24; hundredth = 100; third = 3RD. All consistent.
- "Last night" (Mon Dec 28) and "tomorrow" (Wed Dec 30) are both correct for a Tue Dec 29 post.
- Hook: "Four to nothing ... And it wasn't the Flames." Line 1 pays it off (the Wranglers). On screen "Shutout last night. Not the Flames." from frame 0.
- Closing question is present, neutral and not leading.
- Caption has no figures outside hashtags. It has no digits at all. Tone is light and factual.
- YouTube title and 10 tags are accurate. The description is the shared post text.
- No crime, tragedy, victims or politics. Nothing partisan or unfair to either team.
- No league or team logos, marks, jerseys or player images are called for. The only logo is Calgary Insight's own header.
- No mention of anyone named Hassan anywhere in the package or production folder.
- Facts sitting in the package but not on screen or in narration (21-10-2 record, Pacific lead, start time, attendance) are correctly left out.
- No factual sentence or on-screen figure is missing from the claims table. The puck numbers 1-3 are ordinal labels under C4.

## Problems

1. Ambiguous "Their" in line 3. Line 1 ends "...against the Henderson Silver Knights", and line 2 ("Three goals in the first period.") names no team. So the nearest team to "Their goalie" is Henderson. Henderson's goalie (Lindbom) let in 4 goals on 29 shots. The screen shows "OWEN SAY" with no team label, so neither the audio nor the screen settles it.
   Fix: change line 3 to "Wranglers goalie Owen Say stopped all twenty-four shots." Make the change in the package narration, scene.js S.script line 3, tts_lines.json, and the C5 "claim as worded". Then re-voice, re-measure durs.json, re-render, and run the pronunciation check for "Owen Say" (already on the package's names list). Optional, to make it clearer still: line 2 "The Wranglers scored three in the first period."
2. Source line doesn't match the package. The package says the source line runs on "every data scene", but S0 shows 4–0, "WRANGLERS 4 · SILVER KNIGHTS 0" and "LAST NIGHT · MON DEC 28" with no source line. Also, the source line names only CalgaryWranglers.com · Hockey.com · FlamesNation. On-screen claims C2 ("Not the Flames", Calgary Citizen) and C3 ("THE FLAMES' AHL FARM TEAM", Wikipedia) rest on sources it doesn't name.
   Fix: either add M.source(c, SRC, ...) to S0 (placed clear of the chips and captions), or change the package wording to "every data scene after the hook" so it matches scene.js. Also either add "Calgary Citizen · Wikipedia" to SRC, or note in the package that the source line lists only game-data sources.

VERDICT: NOT APPROVED

Every fact checks out against the sources. Problem 1 is the blocker. Problem 2 is a package/scene mismatch that needs either a one-line code fix or a wording fix.

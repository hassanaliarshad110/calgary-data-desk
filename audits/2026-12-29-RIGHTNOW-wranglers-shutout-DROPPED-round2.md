# Fact audit, round 2: 2026-12-29 RIGHTNOW "Wranglers shutout"

Independent auditor, Tue Dec 29, 2026. Post: Instagram Reel + YouTube Short, Tue Dec 29, 2026, 19:45 Calgary time.

What I read: packages/2026-12-29-RIGHTNOW-wranglers-shutout.md, production/2026-12-29-RIGHTNOW-wranglers-shutout/evidence/sources.md, scene.js, tts_lines.json, and M.closer in motion/engine/motion.js (it draws "Drop your thoughts below 👇" and "calgaryinsight.ca"). I opened all 10 source URLs myself. "Last night" means Mon Dec 28 and "tomorrow" means Wed Dec 30.

## Claims

| # | Claim (package wording) | Source text I checked | Result |
|---|---|---|---|
| C1 | "Four to nothing last night at the Saddledome" / 4–0 / WRANGLERS 4 · SILVER KNIGHTS 0 / HENDERSON 0 / LAST NIGHT · MON DEC 28 / SADDLEDOME / "against the Henderson Silver Knights" / caption "a shutout at the Saddledome last night", "blanked Henderson" / YT title "Did the Calgary Wranglers Win Last Night? A 4-0 Shutout" | calgarywranglers.com recap (Dec 29, 2026): "returned to the win column on Monday night", "defeating the Henderson Silver Knights 4-0", Scotiabank Saddledome. hockey.com (Dec 28, 2026, 10:21 PM ET): Monday, Dec. 28, 2026, Wranglers 4, Silver Knights 0, "at Scotiabank Saddledome". Team preview: "Monday, December 28, 2026 \| 6 PM ABT \| Scotiabank Saddledome", "OPPONENT: Henderson Silver Knights". | PASS |
| C2 | "And it wasn't the Flames." / "Not the Flames." / caption "and it wasn't the Flames" | Wranglers recap: the Wranglers played at the Saddledome on Monday night. Calgary Citizen Dec 29: "They beat Vancouver 2-1 on Saturday, and that ended a five-game losing streak." and "San Jose's here tonight at 7 p.m." The Flames' last game was Saturday and their next is tonight, so no Flames game Monday. | PASS |
| C3 | "the Calgary Wranglers, the Flames' farm team" / THE FLAMES' AHL FARM TEAM / caption "the Flames' farm team" | Wranglers recap: "The Calgary Wranglers are the American Hockey League affiliate of the Calgary Flames." Wikipedia: league "American Hockey League"; affiliate "Calgary Flames (NHL)". | PASS |
| C4 | "Three goals in the first period." / 3 goals in the 1st period / NYLANDER 1:02 · BENNING 10:29 · PAVLYCHEV 16:29 | Recap and hockey.com: Nylander 1st 1:02 (unassisted), Benning 1st 10:29, Pavlychev 1st 16:29, Morton 3rd 12:12. FlamesNation gives the same times. The second period was scoreless (4 goals total). | PASS |
| C5 | "In goal, Owen Say stopped all twenty-four shots." / Owen Say / 0 → 24 SAVES / SHUTOUT / caption "Owen Say stopped every shot" | Recap: Say "stopping all 24 shots faced" for his "second shutout of the season". hockey.com: "Owen Say (CGY) stopped all 24 shots he faced." Shots were 29-24. | PASS |
| C6 | "Sam Morton's goal in the third" / Sam Morton / GOAL · 3RD PERIOD · 12:12 | Recap: Morton, 3rd period, 12:12 (Brzustewicz, Hurtig). hockey.com: 3rd period, 12:12. FlamesNation: "at 12:12 of the third period". | PASS |
| C7 | "was his hundredth point in the American Hockey League" / AHL CAREER POINTS / 99 → 100 / caption "Sam Morton's goal was a career milestone" | hockey.com: his 12:12 third-period goal was his 100th AHL point; he came in with 46 goals and 53 assists (99 points) in 182 AHL games. FlamesNation: "This goal was also Morton's 100th AHL point." Wranglers Dec 19 page: "Sam Morton: 99 AHL points — 1 from 100". (The team recap itself does not mention the milestone.) | PASS |
| C8 | "They play Henderson again tomorrow, at the Saddledome." / AGAIN TOMORROW / VS HENDERSON / WED DEC 30 · SADDLEDOME / caption "They meet again tomorrow." | Team preview: "Wednesday, December 30, 2026", "6 PM ABT", "Scotiabank Saddledome", "OPPONENT: Henderson Silver Knights", "Last Game: Wranglers 4 vs. Silver Knights 0". hockey.com/ahl/scores/1029575: Dec 30, 2026, Henderson at Calgary, Scotiabank Saddledome. | PASS (no start time is shown; correct, because hockey.com's "7:00 PM ET" conflicts with the team's 6 PM MT) |
| C9 | "Have you been to a Wranglers game? Yes or no?" | Viewer question, no fact to check. It is neutral and not leading. | PASS |
| C10 | First comment "Calgary news, every day" → https://calgaryinsight.ca/?view=citynews&utm_… | curl: HTTP 200. Page title is "Calgary Insight: Calgary ward and community data, in plain words". Its nav includes `<a href="?view=citynews">Calgary News</a>`. | PASS |

## Other checks

- **scene.js matches the package.** All 7 S.script lines match the package narration and tts_lines.json word for word, and the burned-in captions come from S.script. On-screen strings match the package list: 4–0, "Shutout last night. Not the Flames.", both S0 chips, SADDLEDOME, the WRANGLERS 4 / HENDERSON 0 cards, THE FLAMES' AHL FARM TEAM, the three puck labels, "3 goals in the 1st period", "Drawn rink, illustrative", Owen Say, 24 / SAVES / SHUTOUT, Sam Morton, GOAL · 3RD PERIOD · 12:12, AHL CAREER POINTS, 99 → 100, VS HENDERSON, WED DEC 30 · SADDLEDOME, the closer question, "Drop your thoughts below 👇" (from M.closer), "calgaryinsight.ca" (from M.closer) and the source line. "Again tomorrow" is sentence case in scene.js but all caps in the package. The words are the same, so this is cosmetic only.
- **Numbers in words match the figures:** four to nothing = 4–0, three = 3, twenty-four = 24, hundredth = 100. No a.m./p.m.
- **"Last night" and "tomorrow"** are correct for a Tue Dec 29 post (Mon Dec 28 game, Wed Dec 30 rematch). This holds for the caption, the title and the YouTube description.
- **Hook:** "Four to nothing… it wasn't the Flames" is paid off at once in line 1 (the Wranglers).
- **Closing question:** present and neutral (yes/no).
- **Fairness and topic:** no partisan, crime or tragedy content. The tone is upbeat and factual.
- **Logos and images:** no league or team logos, team marks, jerseys or player images. The rink is drawn and the only logo is the Calgary Insight header.
- **Hassan:** not mentioned anywhere.
- **Caption:** no digits outside the hashtags, and the hashtags have none either.
- **YouTube:** the title is accurate and the description answers it. All 10 tags are accurate.
- **Claims-table coverage:** every factual sentence and on-screen figure maps to C1–C8.

## Notes (do not block approval)

1. C5 in the claims table and the figure-to-claim map still list "24 SHOTS · 24 SAVES", a chip that has been removed from the screen. This is harmless, but it could be deleted to keep the table tidy.
2. C7 rests on hockey.com, FlamesNation and the team's Dec 19 page. The team's Dec 29 recap does not mention the 100th point. Three sources agree, so this is enough.

VERDICT: APPROVED

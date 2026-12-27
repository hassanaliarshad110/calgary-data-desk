# Audit round 1: 2026-12-27 RIGHTNOW, Flames defence goals (Flames 2, Canucks 1)

Auditor: independent fact audit, Sun Dec 27, 2026 (Calgary). Post time 19:45 Calgary.
Material audited: Narration, On-screen text, Instagram caption, YouTube title and tags, First comment, Thumbnail, Claims table, in
/home/claude/studio/packages/2026-12-27-RIGHTNOW-flames-defence-goals.md.
The author's evidence notes were used only as a list of URLs. I opened every source myself (WebFetch, because no Agent/web-fetch subagent was available in this session). The first-comment link was checked with curl.

Sources opened:
- S-NHL: https://www.nhl.com/news/vancouver-canucks-calgary-flames-game-recap-december-26-2026 (NHL.com, Dec 27, 2026)
- S-CGY: https://www.nhl.com/flames/news/flames-get-offence-from-defence-in-boxing-day-win (CalgaryFlames.com, "Blueline Brigade", Dec 27, 2026)
- S-THN: https://sports.yahoo.com/nhl/articles/canucks-fight-until-end-fall-055548255.html (The Hockey News via Yahoo, Dec 27, 2026)
- S-BAB: https://thebayareabrief.com/articles/flames-2-1-canucks-jake-middleton-third-period-ends-five-game-skid-dec-26-2026
- S-FN: https://flamesnation.ca/news/calgary-flames-beat-vancouver-canucks-2-1-boxing-day-recap-dec-26-2026
- https://calgaryinsight.ca/?view=citynews (curl)

## Claims table verdicts

| # | Verdict | Source quotes checked |
|---|---|---|
| C1 Flames won last night; beat Vancouver two to one; 2–1; FLAMES 2 · CANUCKS 1; LAST NIGHT · SAT DEC 26; caption "on Boxing Day"; title "Beat Canucks 2-1" | PASS | S-NHL: "ended a five-game skid with a 2-1 win against the Vancouver Canucks", game on Saturday, URL Dec 26, 2026. S-THN: "Canucks Fight Until The End But Fall 2-1 To The Flames", "fell 2-1 to the Calgary Flames on Saturday night", caption "Dec 26, 2026"; "their 30th regulation loss" (so regulation). S-BAB: "on Saturday, Dec. 26". S-FN: started "9:13 p.m. local time". Game Sat night Dec 26, post Sun Dec 27 evening, so "last night" is correct. |
| C2 at the Saddledome; BOXING DAY · SADDLEDOME | PASS | S-CGY: "with a 2-1 victory over the Canucks at the Scotiabank Saddledome Saturday night". S-NHL and S-BAB: "Scotiabank Saddledome". Dec 26 = Boxing Day. |
| C3 WOLF: 23 SAVES | PASS | S-NHL: "Dustin Wolf made 23 saves." S-CGY: "Wolf finished with 23 saves on the evening." S-BAB: "Dustin Wolf made 23 saves for Calgary." |
| C4 Both Calgary goals came from defencemen; DEFENCEMAN x2; title/caption | PASS | S-CGY: "thanks to two big goals from defencemen!"; subhead "Nemec, Middleton score in 2-1 win over Canucks"; lineup defence pair "Jake Middleton - Simon Nemec". S-NHL subhead: "Defenseman breaks tie at 13:35 of third" (Middleton); "Nemec became the second Slovakian defenseman in NHL history to score 20 goals before age 23". S-THN scoring: only CGY scorers Nemec and Middleton. |
| C5 Nemec tied it on the power play in the second; POWER PLAY · 2ND PERIOD · 16:22; 0–1 → 1–1 | PASS | S-NHL: "Boeser gave Vancouver a 1-0 lead at 11:19 of the second period." / "Nemec scored on the power play to tie it 1-1 at 16:22." S-THN: "2nd Period, 16:22 CGY: Simon Nemec (4) from Matt Coronato and Matvei Gridin (PPG)". |
| C6 Drawn rink, both shots from near the blue line (labelled "Drawn rink, illustrative") | PASS (illustration) | S-NHL: Nemec "His wrist shot from the point deflected off Canucks forward Jacob Quillan"; Middleton "his shot from the point through traffic". S-FN: Nemec "fired a wrister from the point"; Middleton shot "from the point". S-CGY: Middleton "snapped a high wrister from just inside the blue line"; Nemec "blast home from the high slot" (the only outlier). Two of three describing sources put both at the point; with the "illustrative" label this is acceptable. |
| C7 Middleton scored the winner, late in the third; 3RD PERIOD · 13:35 · 6:25 LEFT; 1–1 → 2–1 | PASS | S-NHL headline: "Middleton's go-ahead goal helps Flames top Canucks"; subhead "breaks tie at 13:35 of third". S-CGY: "broke a 1-1 tie with 6:25 left in the third period". S-THN: "3rd Period, 13:35 CGY: Jake Middleton (5) from Morgan Frost and Simon Nemec", no later goals, so it is the game-winning goal. 20:00 − 13:35 = 6:25, consistent. "Late in the third" with 6:25 left is a fair description. |
| C8 Ended a five-game losing streak; 5-GAME SKID: OVER; 0-3-2 IN THOSE FIVE; caption "ended a losing streak" | PASS | S-NHL: "end five-game skid"; "who were 0-3-2 during their losing streak". S-BAB: "the Calgary Flames ended a five-game losing streak"; "had been 0-3-2 during the losing streak". The sources themselves call the 0-3-2 run a losing streak, so the wording is fair, and the 0-3-2 chip discloses the two OT/SO losses. |
| C9 Next: Sharks, Tuesday at seven in the evening; TUE DEC 29 · 7 PM · SADDLEDOME | PASS | S-CGY: "Tuesday night matchup at the 'Dome versus the Sharks", puck drop "7 p.m. ABT", ticket URL "calgary-flames-vs-san-jose-sharks-calgary-alberta-12-29-2026". S-FN: "back in action on Tuesday when they host the San Jose Sharks". S-BAB: "the Flames host San Jose on Tuesday night". Dec 29, 2026 is a Tuesday. |
| C10 caption "Did you catch the Flames last night?" | PASS (framing) | Game was Sat Dec 26 night; post is Sun Dec 27 evening. |
| C11 "Player of the game: Nemec or Middleton?" | PASS | Neutral, two options, the two goal scorers, answerable in one word. |
| C12 First comment link https://calgaryinsight.ca/?view=citynews (+UTM) | PASS | curl: HTTP 200 for the bare URL and for the UTM URL (page title "Calgary Insight: Calgary ward and community data, in plain words"; "citynews" present in the page). |

## Checks requested

- Factual sentence or on-screen figure missing from the claims table: none found. Every narration line, chip, the title, the caption, the tags and the thumbnail figures map to C1-C12. Tags (Dustin Wolf, Scotiabank Saddledome, etc.) are covered by C2/C3. The source line credits NHL.com, CalgaryFlames.com and The Hockey News, which carry every on-screen figure.
- Numbers in words vs figures: match ("two to one" = 2–1; "second period" = 2ND PERIOD; "third" = 3RD PERIOD; "five-game" = 5-GAME; "seven in the evening" = 7 PM; Tuesday = TUE DEC 29).
- "Last night": correct.
- "The winner": correct (last goal of a 2-1 regulation game).
- "Five-game losing streak" vs 0-3-2: fair; it is the sources' own wording, and 0-3-2 is shown on screen.
- Drawn rink: acceptable (labelled illustrative; NHL.com and FlamesNation put both shots at the point).
- Order of games in the skid: none implied (unlabelled dots; no opponents named).
- a.m./p.m. in the narration: none. The chip "7 PM" is allowed.
- Hook "Here's the catch": paid off by line 2 ("Both Calgary goals came from defencemen"). Advisory only: "catch" usually means a downside, and this payoff is a positive twist. Optional wording "Here's the twist." is more exact. Not required.
- Closing question neutral and answerable in one word: yes. "Drop your thoughts below" is present in the narration, on screen and in the caption.
- Opening hook present: yes (frame 0).
- calgaryinsight.ca appears on the closer (S7) and in the caption: yes.
- Caption has no numbers, percentages or dollar amounts: confirmed. There are no digits in the caption text or hashtags.
- No team logos, player photos or likenesses are described. The rink is "no logos", type and shapes only. The header logo is our own brand.
- No "Hassan" anywhere in the package: confirmed by grep.
- No crime, tragedy or political content: confirmed.
- Tone: fair to both teams. The Canucks are named neutrally, with no mocking language.

## Flags (non-blocking)

1. Advisory: "Here's the catch" (narration L0, S0 kinetic, thumbnail, caption) introduces a positive twist rather than a caveat. It is paid off, so this is acceptable as written. "Here's the twist" is an optional improvement.
2. Note: the first-comment page is a client-side view. curl confirms HTTP 200 but cannot confirm that the City News view renders, because that needs JavaScript. A quick manual browser check before posting is advisable.

No changes are required.

VERDICT: APPROVED

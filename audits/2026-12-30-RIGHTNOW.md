# Audit round 2: 2026-12-30 RIGHTNOW, "Sixty-six in a row: the Flames just set an NHL record"

Auditor: new independent fact auditor (round 2). I did not write the package. Audited Wed Dec 30, 2026, for posting Wed Dec 30, 2026 at 19:45 Calgary time.
Package: /home/claude/studio/packages/2026-12-30-RIGHTNOW-flames-nhl-record.md (not edited).
Scope: Narration, On-screen text (including the S0 chip "WHEN SCORING 4+ GOALS" and the new source line), the on-screen figures in the figure-to-claim map, the Instagram caption, YouTube (title, description, tags), First comment, Thumbnail and the Claims table. I did not rely on round 1 or on evidence/sources.md. I opened every source URL again today.

## Sources opened (Dec 30, 2026)
1. NHL.com recap by Laurence Heinen, dateline "CALGARY --", dated Dec 30, 2026: https://www.nhl.com/sharks/news/san-jose-sharks-calgary-flames-game-recap-december-29-2026-x4078 (loaded; opened twice to get the exact NOTES wording)
2. TSN / The Canadian Press (Donna Spencer), "Published: December 29, 2026 at 11:04p.m. EST": https://www.tsn.ca/nhl/article/flames-beat-sharks-set-obscure-nhl-record/ (loaded)
3. Medicine Hat News / The Canadian Press, "By Canadian Press on December 29, 2026": https://medicinehatnews.com/sports/national-sports/2026/12/29/calgary-flames-beat-san-jose-sharks-5-1-set-obscure-nhl-record/ (loaded)
4. ABC News / The Associated Press, Dec 29, 2026, 11:14 PM: https://abcnews.com/Sports/wireStory/coronato-leads-flames-5-1-victory-san-jose-139252968 (loaded; opened twice to get the exact wording)
5. ESPN box score, "Flames 5-1 Sharks (Dec 29, 2026) Box Score - ESPN": https://www.espn.com/nhl/boxscore/_/gameId/401893025 (loaded)
6. curl, HTTP 200 for all three: https://calgaryinsight.ca/?view=citynews, the Instagram first-comment URL with its UTM parameters, and the YouTube description URL with its UTM parameters.
7. Checked by script: Dec 29, 2026 is a Tuesday. The YouTube title is 89 characters and ends with " | Calgary Right Now #shorts". "Hassan" does not appear anywhere in the package. The Instagram caption and the YouTube description contain no numerals.

## Claims

| # | Claim (short) | Verdict | Source quote relied on |
|---|---|---|---|
| C1 | "Sixty-six in a row. The Flames just set an NHL record." / 66 + S0 chip "WHEN SCORING 4+ GOALS" / hook "Flames just set an NHL record" / NEW NHL RECORD / caption "They just set an NHL record" / title "Flames Set NHL Record" | PASS | AP and CP (TSN, Medicine Hat): "The Flames set an NHL record for consecutive wins when scoring four or more goals with their 66th." NHL.com NOTES: "The Flames won their 66th consecutive game when scoring four-plus goals (excluding shootout-deciding goals)" ... "for the longest run in NHL history." |
| C2 | "Tuesday night, they beat San Jose five to one." / FLAMES 5 · SHARKS 1 / TUE DEC 29 · SADDLEDOME / TUESDAY NIGHT · SADDLEDOME / caption "last night ... at the Saddledome" / description / tag "Scotiabank Saddledome" | PASS | NHL.com lede: "...the Calgary Flames ended the San Jose Sharks' seven-game winning streak" "with a 5-1 victory at Scotiabank Saddledome on Tuesday." ESPN: "Flames 5-1 Sharks (Dec 29, 2026)", "8:00 PM, December 29, 2026", "Scotiabank Saddledome". CP: "a 5-1 win over the visiting San Jose Sharks on Tuesday." Dec 29, 2026 is a Tuesday, so "last night" in the caption is correct for a Wed Dec 30 post. |
| C3 | "sixty-sixth straight win when scoring four or more goals" / 66-dot grid, counter 66 / STRAIGHT WINS WHEN SCORING 4+ GOALS / "Excludes shootout-deciding goals (NHL.com)" / caption "no NHL team has ever won more games in a row when scoring four or more goals" / title "66 Straight Wins When Scoring 4+ Goals" / description "longest run of straight wins in games where a team scores four or more goals" | PASS | NHL.com: "The Flames won their 66th consecutive game when scoring four-plus goals (excluding shootout-deciding goals)" "dating to Dec. 16, 2023". CP and AP: "consecutive wins when scoring four or more goals with their 66th." The on-screen note matches NHL.com's qualifier. |
| C4 | "That broke the New York Rangers' record of sixty-five." / FLAMES 66 vs RANGERS 65 / RANGERS: 2011–2014 / "passing the New York Rangers" | PASS | NHL.com: "which passed the New York Rangers (65 games from Oct. 31, 2011 to Nov. 5, 2014)". AP: "That mark surpassed the New York Rangers, who won 65 straight in that manner between 2011-2014." CP: "which surpassed the New York Rangers who won 65 straight in that manner between 2011 and 2014." |
| C5 | "Matt Coronato scored twice" / MATT CORONATO / 2 GOALS / caption, description, tag | PASS | NHL.com headline: "Coronato scores twice, Flames end Sharks' winning streak at seven games". CP: "Matt Coronato scored a pair of goals for the Calgary Flames". ESPN: 2nd period 6:57 "Matt Coronato (9)" and 17:42 "Matt Coronato (10) (Power Play)". |
| C6 | "Dustin Wolf made twenty saves" / DUSTIN WOLF / 20 SAVES / "Dustin Wolf was in goal" / tag | PASS | NHL.com: "...Jonathan Huberdeau had two assists and Dustin Wolf made 20 saves." AP: "Dustin Wolf made 20 saves and improved his career record against the Sharks to 13-2-0." ESPN: 21 shots against, 1 goal against, 20 saves. |
| C7 | "It also ended the Sharks' seven-game winning streak." / seven teal dots / SHARKS' 7-GAME WIN STREAK: OVER / "the win ended the Sharks' winning streak" | PASS | NHL.com: "the Calgary Flames ended the San Jose Sharks' seven-game winning streak". CP: "The Sharks had won seven in a row before the loss in Calgary." AP headline: "...halting Sharks' win streak at 7 games". |
| C8 | "Can they make it sixty-seven? Yes or no?" / "Can they make it 67? Yes or no?" / caption and description "Can they keep it going? Yes or no?" | PASS (question, not a fact claim) | A neutral question with two answers. 67 is the next win in a game where they score four or more, which follows from C3. It ends with "Drop your thoughts below 👇". |
| C9 | First comment "Calgary news, every day" → calgaryinsight.ca/?view=citynews (and the YouTube description link) | PASS | curl: HTTP 200 for the bare URL and for both UTM variants. |

## Flags

Round-1 fixes, verified:
1. **Source line date:** now "Sources: NHL.com · The Canadian Press · The Associated Press · Dec 29–30, 2026". This matches the publication dates. CP was published Dec 29 (TSN 11:04 p.m. EST; Medicine Hat News Dec 29). AP was published Dec 29 at 11:14 PM. NHL.com is dated Dec 30. Fixed.
2. **S0 chip "WHEN SCORING 4+ GOALS"** (also on the thumbnail): it is accurate (C1/C3) and closes the gap where "Sixty-six in a row" could be read as 66 straight wins overall. The hook ("Sixty-six in a row ... NHL record") is paid off on screen at frame 0 by the chip and in narration by L2 (about 5.4 s).

Checked, no change needed:
3. **Numbers in words vs figures:** all match. Sixty-six/66; five to one/5 · 1; sixty-sixth/66; four or more/4+; sixty-five/65; twice/2 GOALS; twenty/20; seven-game/7-GAME and seven dots; sixty-seven/67. There are no a.m./p.m. in the narration. The caption and the description have no numerals (checked by script).
4. **Dates:** Tue Dec 29, 2026 is correct (checked by script). "Tuesday night" in the narration and the description is correct and day-proof. The caption's "last night" is correct for a Wed Dec 30 post. RANGERS: 2011–2014 matches NHL.com "Oct. 31, 2011 to Nov. 5, 2014" and AP/CP "2011-2014" / "2011 and 2014".
5. **Missing claims:** none. Every factual phrase and figure in the audited sections maps to C1–C9. That covers 66, 4+, 5/1, TUE DEC 29, SADDLEDOME / Scotiabank Saddledome, the shootout note, 66/65, 2011–2014, 2 GOALS, 20 SAVES, the seven dots / 7-GAME, 67 and the calgaryinsight.ca links. The source line is attribution (flag 1). ESPN is not named in the source line, but every fact it supports (score, venue, Coronato, Wolf) is also in the named NHL.com, CP and AP sources, so the attribution is complete.
6. **Overstatement / scope:** none. Every statement of the record keeps its scope: L2, the S0 chip, S2, the caption, the title and the description. The caption's "no NHL team has ever won more games in a row when scoring four or more goals" is true (66 > 65, "longest run in NHL history"). The NHL.com shootout qualifier is shown on screen. CP and AP state the record without it, so the narration is fair.
7. **Closing question:** neutral, two answers (yes/no), with no leading framing.
8. **Logos / player photos / likenesses:** none. The package says type, numbers and drawn shapes only. The thumbnail is type, numbers and background.
9. **"Hassan":** not present (grep).
10. **Partisan / tone:** none. This is neutral sports reporting with no crime, tragedy or politics.
11. **YouTube title:** "Flames Set NHL Record: 66 Straight Wins When Scoring 4+ Goals | Calgary Right Now #shorts" is 89 characters, at most 100, and ends correctly. The first two description lines answer the title. All 10 tags are accurate.
12. **Thumbnail:** it matches frame 0 (gold 66, the WHEN SCORING 4+ GOALS chip, the hook text, FLAMES 5 · SHARKS 1). Its figures are covered by C1–C3.

Advisory (not required):
13. The line under "First comment", "(Our site has no sport page; /?view=citynews is the PLAYBOOK 0b.5 fallback ...)", is an internal note. Post only the line that starts with 🔗.
14. If the Instagram post slips past Dec 30, change the caption's "last night" to "Tuesday night".

VERDICT: APPROVED
Required fixes: none. All nine claims (C1–C9) pass against the sources as opened on Dec 30, 2026. The round-1 source-line fix is in place and correct.

# Audit round 1: 2026-12-30 RIGHTNOW, "Sixty-six in a row: the Flames just set an NHL record"

Auditor: independent fact audit (did not write the package). Audited Wed Dec 30, 2026, for posting Wed Dec 30, 2026, 19:45 Calgary time.
Package: /home/claude/studio/packages/2026-12-30-RIGHTNOW-flames-nhl-record.md (not edited).
Scope: Narration, On-screen text (including the figures in the figure-to-claim map), Instagram caption, YouTube title/description/tags, First comment, Thumbnail, Claims table. The quotes in evidence/sources.md were not relied on; every page was opened again.

## Sources opened (Dec 30, 2026)
1. NHL.com recap (Laurence Heinen, dateline Calgary, Dec 30, 2026): https://www.nhl.com/sharks/news/san-jose-sharks-calgary-flames-game-recap-december-29-2026-x4078 (loaded; opened twice for exact NOTES wording)
2. TSN / The Canadian Press (Donna Spencer), published Dec 29, 2026, 11:04 p.m. EST: https://www.tsn.ca/nhl/article/flames-beat-sharks-set-obscure-nhl-record/ (loaded)
3. Medicine Hat News / The Canadian Press, Dec 29, 2026: https://medicinehatnews.com/sports/national-sports/2026/12/29/calgary-flames-beat-san-jose-sharks-5-1-set-obscure-nhl-record/ (loaded)
4. ABC News / The Associated Press, Dec 29, 2026, 11:14 PM: https://abcnews.com/Sports/wireStory/coronato-leads-flames-5-1-victory-san-jose-139252968 (loaded)
5. ESPN box score: https://www.espn.com/nhl/boxscore/_/gameId/401893025 (loaded)
6. https://calgaryinsight.ca/?view=citynews : HTTP 200; the full first-comment URL with UTM parameters: HTTP 200 (curl).

## Claims

| # | Claim (short) | Verdict | Source quote relied on |
|---|---|---|---|
| C1 | "Sixty-six in a row. The Flames just set an NHL record." / 66 / NEW NHL RECORD / caption "They just set an NHL record" / title "Flames Set NHL Record" | PASS | AP: "The Flames set an NHL record for consecutive wins when scoring four or more goals with their 66th." CP (TSN, Medicine Hat): same sentence. NHL.com: "The Flames won their 66th consecutive game when scoring four-plus goals (excluding shootout-deciding goals)" ... "for the longest run in NHL history." |
| C2 | "Tuesday night, they beat San Jose five to one." / FLAMES 5 · SHARKS 1 / TUE DEC 29 · SADDLEDOME / TUESDAY NIGHT · SADDLEDOME / caption "last night ... at the Saddledome" / description | PASS | ESPN: "Flames 5-1 Sharks (Dec 29, 2026) Box Score", "8:00 PM, December 29, 2026", venue "Scotiabank Saddledome". CP: "a 5-1 win over the visiting San Jose Sharks on Tuesday". NHL.com: Calgary 5, San Jose 1, Scotiabank Saddledome. Dec 29, 2026 is a Tuesday; the post goes out Wed Dec 30, so "last night" in the Instagram caption is correct. |
| C3 | "sixty-sixth straight win when scoring four or more goals" / 66-dot grid, counter 66 / STRAIGHT WINS WHEN SCORING 4+ GOALS / "Excludes shootout-deciding goals (NHL.com)" / caption "no NHL team has ever won more games in a row when scoring four or more goals" / title | PASS | NHL.com: "The Flames won their 66th consecutive game when scoring four-plus goals (excluding shootout-deciding goals)". CP (Medicine Hat): "The Flames set an NHL record for consecutive wins when scoring four or more goals with their 66th". |
| C4 | "That broke the New York Rangers' record of sixty-five." / FLAMES 66 vs RANGERS 65 / RANGERS: 2011–2014 / "passing the New York Rangers" | PASS | NHL.com: "which passed the New York Rangers (65 games from Oct. 31, 2011 to Nov. 5, 2014) for the longest run in NHL history." CP: "which surpassed the New York Rangers who won 65 straight in that manner between 2011 and 2014." AP: surpassed the Rangers, who won 65 straight that way from 2011 to 2014. |
| C5 | "Matt Coronato scored twice" / MATT CORONATO / 2 GOALS / caption, description | PASS | NHL.com headline: "Coronato scores twice, Flames end Sharks' winning streak at seven games". CP: "Matt Coronato scored a pair of goals for the Calgary Flames". ESPN: Coronato 2nd period 6:57 and 17:42 (PP). |
| C6 | "Dustin Wolf made twenty saves" / DUSTIN WOLF / 20 SAVES / "Dustin Wolf was in goal" | PASS | NHL.com: "Dustin Wolf made 20 saves." CP: "Dustin Wolf made 20 saves for the win". ESPN: Wolf SA 21, GA 1, SV 20. |
| C7 | "It also ended the Sharks' seven-game winning streak." / seven dots / SHARKS' 7-GAME WIN STREAK: OVER / "ended the Sharks' winning streak" | PASS | NHL.com: "the Calgary Flames ended the San Jose Sharks' seven-game winning streak with a 5-1 victory". CP: "The Sharks had won seven in a row before the loss in Calgary." AP headline: "... halting Sharks' win streak at 7 games". |
| C8 | "Can they make it sixty-seven? Yes or no?" / "Can they make it 67? Yes or no?" / "Can they keep it going? Yes or no?" | PASS (not a fact claim) | Neutral two-option question. 67 = the next win in a game where they score four or more, which follows from C3. Not leading or one-sided. |
| C9 | First comment "Calgary news, every day" → calgaryinsight.ca/?view=citynews | PASS | curl: HTTP 200 for the bare URL and for the full URL with the Instagram UTM parameters. |

## Flags

Required fix (minor, on screen):
1. **The date in the source line is wrong for two of the three sources it names.** It says "Sources: NHL.com · The Canadian Press · The Associated Press · Dec 30, 2026". The CP story was published Dec 29, 2026 (TSN: "Published: December 29, 2026 at 11:04p.m. EST"; Medicine Hat News: "December 29, 2026"). The AP story was also published Dec 29, 2026 (11:14 PM). Only the NHL.com recap is dated Dec 30. Earlier packages follow the rule that "the date belongs to the release" (see the Dec 17 storm pond package). Fix: "Sources: NHL.com · The Canadian Press · The Associated Press · Dec 29–30, 2026". Simpler alternative: drop the date, because the score chips already show TUE DEC 29.

Checked, no change needed:
2. **Missing claims:** none. Every factual sentence and on-screen figure maps to C1–C9: 66, 5/1, TUE DEC 29, SADDLEDOME, 4+, the shootout note, 66/65, 2011–2014, 2 GOALS, 20 SAVES, seven dots / 7-GAME, 67, and the tag "Scotiabank Saddledome" (C2). The source line is attribution, not a claim, and is covered by flag 1.
3. **Numbers in words vs figures:** all match. Sixty-six/66; five to one/5 · 1; sixty-sixth/66; four or more/4+; sixty-five/65; twice/2 GOALS; twenty/20; seven-game/7-GAME and seven dots; sixty-seven/67.
4. **The "excluding shootout-deciding goals" qualifier:** the narration is fair without it. CP and AP state the record with no qualifier, NHL.com adds it, and S2 shows "Excludes shootout-deciding goals (NHL.com)" while L2 is spoken. That wording matches NHL.com's "(excluding shootout-deciding goals)".
5. **"broke the New York Rangers' record of sixty-five":** accurate. A 65-game run was the record, and the 66th win passed it ("passed" in NHL.com, "surpassed" in CP and AP). RANGERS: 2011–2014 matches NHL.com (Oct 31, 2011 to Nov 5, 2014).
6. **Date words:** "Tuesday night" is correct (Tue Dec 29, 2026, evening game) and still works if YouTube is deferred. The Instagram caption's "last night" is correct only for a Wed Dec 30 post. If the Instagram post slips to Dec 31 or later, change it to "Tuesday night". "Just set" is fine for the day after.
7. **Hook and payoff:** the opening hook is present at frame 0 (66 slam plus "Flames just set an NHL record"). L2 (about 5.4 s) pays it off with the exact scope of the record. Advisory, not required: until L2, "Sixty-six in a row" could be read as 66 straight wins overall, and Calgary is 16-20-4. The payoff comes about 5 s later and the label is on screen, so it is acceptable. If you want, add a small "WHEN SCORING 4+" line to the S0 chips to close even that gap.
8. **Overstatement:** none in the audited copy. Every place that states the record also states its scope: L2, S2, the caption, the title and the description. The caption's "no NHL team has ever won more games in a row when scoring four or more goals" is true. CP calls the record "obscure", and the package does not inflate it beyond what the sources say.
9. **Closing question:** present. It is neutral and two-option (yes/no), and it ends with "Drop your thoughts below 👇".
10. **Instagram caption figures:** the caption has no numerals (checked by script: zero digits). It is 279 characters before the link and hashtag lines, within the playbook's about 300. Spelled-out "four" in "four or more goals" is acceptable. It is the definition of the record, not a statistic, and dropping it would make the caption falsely read as an overall winning streak. The same applies to the YouTube description's "four or more goals". The description has no numerals.
11. **YouTube title:** "Flames Set NHL Record: 66 Straight Wins When Scoring 4+ Goals | Calgary Right Now #shorts" is 89 characters (under the 100 limit) and ends with " | Calgary Right Now #shorts". The first two lines of the description answer the title.
12. **Tags:** 10, all accurate (Flames, Sharks, Coronato, Wolf, Scotiabank Saddledome confirmed by sources).
13. **Logos, photos, likenesses:** none. The package states "No logos, no jerseys, no team marks, no player photos or likenesses: type, numbers and drawn shapes only". The thumbnail is type, numbers and background only.
14. **The name "Hassan":** it appears nowhere in the audited parts (grep of the package found none).
15. **Partisan or tone problems:** none. Upbeat, neutral sports reporting. No crime, tragedy or politics.
16. **Thumbnail:** it matches frame 0, and its figures (66, FLAMES 5 · SHARKS 1) are covered by C1 and C2.
17. Out of scope, for production only: S6 hold is set to about 1.3 s (tail 1.3 s). The playbook says "about 1.5 s". This is within tolerance, so no fact issue.

VERDICT: NOT APPROVED. One fix is needed. Change the on-screen source line date from "Dec 30, 2026" to "Dec 29–30, 2026", or remove the date. All nine claims pass. Once that line is fixed, the package is approvable with no other changes. If the Instagram post moves off Dec 30, also change the caption's "last night" to "Tuesday night".

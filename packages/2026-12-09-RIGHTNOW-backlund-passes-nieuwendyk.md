# Calgary Right Now · Dec 9, 2026 · Backlund passes Nieuwendyk

- Series: Calgary Right Now (PLAYBOOK section 12), slot RIGHTNOW, type right-now
- Kind: 2 (last night's Calgary sport result or milestone)
- Platforms: Instagram Reel (normal REEL, Wednesday) + YouTube Short. Never Facebook.
- Publish: 19:45 Calgary time, Dec 9, 2026 (section 7 fallback if needed)
- Length target: 20-24 s, 1080x1920, Kokoro af_heart, data-explainer lead
- Why this story: the most-talked-about Calgary sport result of the last 24 hours with a milestone: in the Flames' 6-5 home win over Nashville on Tuesday night (Dec 8, 2026), Mikael Backlund had a goal and two assists and moved past Joe Nieuwendyk into fourth on the Flames' all-time points list (reported by The Canadian Press/TSN, AP/ABC News, Flamesnation, CBS Sports; team totals on Hockey-Reference). Not in log.json in the last 14 days (the Dec 7 Teddy Bear Toss story was the Hitmen; the Dec 6 Red Mile fun fact was a street-name story). Not weather (a same-day MOMENT is still being watched today). Kind differs from any earlier RIGHTNOW entry (this is the first).
- No logos, no game footage, no player photos: names as type, numbers, a drawn arena silhouette and bars only.

## Narration (as voiced; numbers in words; 5 lines)
0. Backlund just passed Nieuwendyk.
1. Last night at the Saddledome, he had a goal and two assists in a six to five win over Nashville.
2. That's six hundred and eighteen points as a Flame, two more than Nieuwendyk.
3. Only three players in Flames history have more: Jarome Iginla, Theoren Fleury and Al MacInnis.
4. Is Backlund a Flames legend? Yes or no?

Hook: line 0 (about 1.7 s). Closing: one-word yes/no question, shown big with "Drop your thoughts below 👇" and calgaryinsight.ca, held about 1.5 s. No end card (under 2:00).

Names (PRONUNCIATION.md): Saddledome is "Checked". Backlund, Nashville, Theoren, Jarome: default phonemes fine (test Dec 9). Nieuwendyk, Iginla, MacInnis, Fleury added to probe/lexicon.json and PRONUNCIATION.md this run (default heard "Neuwendik", "Flurry", "Mackinness"; Iginla had a soft g).

## On-screen text (every word that appears)
- S0 hook (frame 0): "BACKLUND JUST PASSED NIEUWENDYK" + big "618" + chip "#4 ALL-TIME · FLAMES POINTS"
- S1: drawn saddle-roof arena silhouette, pin "SCOTIABANK SADDLEDOME", chip "LAST NIGHT · TUE DEC 8"
- S2: score card "FLAMES 6 · PREDATORS 5" (text only, team colours not used, no logos)
- S3: chips "1 GOAL" "+ 2 ASSISTS" under "MIKAEL BACKLUND"
- S4: counter rolls up from 0 to 618, "POINTS AS A FLAME" (no starting value shown)
- S5: two bars swap: "BACKLUND 618" moves above "NIEUWENDYK 616", label "+2"
- S6: ranked bars, cumulative: "1 IGINLA 1,095" "2 FLEURY 830" "3 MACINNIS 822" "4 BACKLUND 618"; title "FLAMES ALL-TIME POINTS"
- S7: "IS BACKLUND A FLAMES LEGEND?" "YES or NO?" "Drop your thoughts below 👇" "calgaryinsight.ca"
- Source line on data scenes (small): "Sources: NHL.com, The Canadian Press, AP, Hockey-Reference · Dec 9, 2026"
- Header from about 3 s: Calgary Insight logo + "CALGARY RIGHT NOW"
- Burned-in captions = narration lines word for word.

## Storyboard and production bible (section 3c)
Visual direction: navy #0B1F3A night-arena palette, gold #F2B705 numbers, white type, one red accent (#E03A3E) for the "passed" moment; Fira Sans 800/900; scoreboard-dot texture; no team marks. Continuity: the "618" figure carries from S0 into S4; the bar colours stay fixed (Backlund gold, others white-grey).

| # | Time (approx, from durs) | Line | Visual hook / animation | Technique | Sound |
|---|---|---|---|---|---|
| S0 | 0.0-1.8 | 0 | Frame 0: "618" already on screen mid-slam (scale 1.25→1), hook text punches word by word, red "PASSED" underline swipes | counter slam + kinetic type | low boom at 0.05, whoosh |
| S1 | 1.8-4.0 | 1a | push-in on a drawn saddle-roof arena silhouette at night, pin drops, "LAST NIGHT · TUE DEC 8" chip | camera push + pin drop | crowd-like noise swell (synth), pin tick |
| S2 | 4.0-6.0 | 1b | score card flips in: FLAMES 6 · PREDATORS 5 | flip card | scoreboard buzz (synth) |
| S3 | 6.0-8.0 | 1c | "MIKAEL BACKLUND" + chips pop "1 GOAL" "+ 2 ASSISTS" | chip pop | two ticks |
| S4 | 8.0-10.0 | 2a | counter rolls up from 0 to 618 "POINTS AS A FLAME" (no start value shown) | rolling counter | tick roll |
| S5 | 10.0-12.3 | 2b | two bars: Backlund's bar grows past Nieuwendyk's and they swap order, "+2" | ranked bar swap | whoosh + hit |
| S6 | 12.3-17.8 | 3 | ranked top-4 bars build down the list (Iginla, Fleury, MacInnis, then Backlund lit gold at #4); slow camera drift | cumulative ranked bars | soft risers per bar |
| S7 | 17.8-end | 4 | question card punches in, "YES or NO?" pulses, "Drop your thoughts below 👇", calgaryinsight.ca; hold ~1.5 s after voice | question card | music resolve |

AI video prompts (kept for a possible paid version; never run here): S1 "Night exterior of a saddle-roofed hockey arena in Calgary, stylised flat illustration, slow push-in, no logos, no people" · S2 "Stylised scoreboard reading 6-5, flat motion graphic, no team marks" · S6 "Animated ranked bar chart, four bars, gold highlight on fourth, navy background". Image prompts: same, stills.
Sound design / cue sheet: cues.json (music bed synth "arena pulse" low, boom at 0.05, whoosh per cut, hit at the bar swap, resolve at S7), voice on top, -14 LUFS.
EDL: one scene file, cuts at the times above (every 1.8-2.5 s except S6, a continuous build with a new bar every ~1.3 s).
Figure-to-claim map: 618 (S0, S4 counter end, S5, S6) → C5; 616 (S5 Nieuwendyk bar only) → C6; +2 → C6; 6-5 → C4; 1 goal + 2 assists → C3; TUE DEC 8 → C2; #4 → C1/C7; 1,095 / 830 / 822 → C8.
QC table (after render):
| Check | Result |
|---|---|
| Frame 0 | 618 and the first hook word on screen, already scaling in; hook complete by 0.5 s; voice from 0.25 s |
| Cuts | 1.5-2.0 s apart through S0-S5; S6 is one build with a new bar every ~1.3 s |
| Text sizes | hook 124 px, names/score 92-116 px, chips 54-96 px |
| Captions | narration word for word (generated from the same lines sent to Kokoro) |
| On-screen figures | 618, 616, +2, 6-5, 1 goal + 2 assists, 1,095/830/822 only at their audited values; counter rolls from 0 with no start value |
| Layout | S6 bars moved up after the first contact sheet showed Backlund's bar under the captions; SADDLEDOME chip moved clear of captions |
| Ending | closing question 3.7 s to the last frame (under 4 s), no end card |
| Sound | pulse bed + cue sheet, -14.5 LUFS integrated |
| File | 1080x1920, 30 fps, 21.4 s, 6.6 MB |
| Names | Nieuwendyk, Iginla, MacInnis, Fleury, Jarome added to the voice list; final listen-back heard Jerome Eginla, Theorin Fleury, Al McInnis, Neuendijk (NOO-en-dike) |
Score: all pass.

## Instagram caption
If you watched the Flames last night, you saw a bit of history at the Saddledome 🔥
Mikael Backlund had a goal and two assists in the win over Nashville and passed Joe Nieuwendyk on the Flames' all-time points list. Only Iginla, Fleury and MacInnis are ahead of him now.
Is Backlund a Flames legend? Yes or no? Drop your thoughts below 👇
🔗 Link in bio
🔔 Follow @calgaryinsight for more Calgary stories
More Calgary stories, studies and analysis: calgaryinsight.ca

#yyc #calgary #yycsports #CalgaryRightNow #CalgaryFlames

## YouTube
Title: Mikael Backlund Passes Joe Nieuwendyk for 4th in Flames All-Time Points | Calgary Right Now #shorts
Description:
Mikael Backlund had a goal and two assists in the Calgary Flames' win over the Nashville Predators at the Saddledome on Tuesday night, and passed Joe Nieuwendyk for fourth place on the Flames' all-time points list.
Only Jarome Iginla, Theoren Fleury and Al MacInnis have more points as Flames.
More Calgary stories, studies and analysis: https://calgaryinsight.ca/visit/after-dark/?utm_source=youtube&utm_medium=social&utm_campaign=calgary_right_now
Is Backlund a Flames legend? Yes or no? Drop your thoughts below 👇
#CalgaryRightNow
Tags: Mikael Backlund, Calgary Flames, Joe Nieuwendyk, Flames all-time points, Flames history, Jarome Iginla, Al MacInnis, Theoren Fleury, Saddledome, Calgary, yyc, CalgaryRightNow
Category: SPORTS · public · madeForKids false · isAiGeneratedContent false

## First comment (Instagram + YouTube)
🔗 Flames nights at the Saddledome and more Calgary after dark: https://calgaryinsight.ca/visit/after-dark/?utm_source=instagram&utm_medium=social&utm_campaign=calgary_right_now
(Page check: WebFetch of calgaryinsight.ca is refused on unattended runs (PROVENANCE_REQUIRED), as in earlier runs; page confirmed from the site source on main: web/visit_pages.py builds visit/<slug>/ for every page in web/visit_content.py PAGES, which includes slug 'after-dark', whose text covers "Flames at the Saddledome".)

## Thumbnail (1080x1920, matches frame 0)
The frame-0 design itself (rendered with --param thumb=1): big gold "618", hook "BACKLUND JUST PASSED NIEUWENDYK" (4 words, PASSED in red), chip "#4 ALL-TIME · FLAMES POINTS", Calgary Insight logo small at the top; hook, number and chip sit inside the centre 1080x1350 (checked at 270 px and as a 4:5 grid crop).

## Audit history
- Round 1 (Dec 9): NOT APPROVED, one flag: the S4 counter started at 616, implying Backlund had 616 before a three-point night (he had 615). Fixed: the counter now rolls up from 0 to 618 with no start value; 616 appears only on Nieuwendyk's bar.

- Round 2 (Dec 9, new auditor): APPROVED, every claim PASS, no flags (audits/2026-12-09-RIGHTNOW.md).

## Posting
- Instagram REEL (Wednesday, normal reel, showReelOnFeed true) at 19:45 Calgary time, Metricool 461536172.
- YouTube Short at 22:15 Calgary time, Metricool 461536353 (youtube_deferred: the 24-hours-either-side count was already 8 at 19:45; at 22:15 it is 8 with this Short; kept on Dec 9 because the narration says "last night").

## Claims table (section 3b)
| # | Claim as worded | Exact figure / period / boundary | Label | Source URL | Where |
|---|---|---|---|---|---|
| C1 | "Backlund just passed Nieuwendyk." / on-screen "#4 ALL-TIME · FLAMES POINTS" / caption "passed Joe Nieuwendyk on the Flames' all-time points list" / YT "fourth place on the Flames' all-time points list" | Mikael Backlund moved two points ahead of Joe Nieuwendyk into fourth on the Flames' all-time scoring list, Dec 8, 2026 | fact | https://www.tsn.ca/nhl/article/backlund-has-three-point-night-to-ignite-flames-in-win-over-predators/ ; https://abcnews.com/Sports/wireStory/backlunds-3-point-game-coronatos-3rd-period-goal-138775571 ; https://flamesnation.ca/news/calgary-flames-mikael-backlund-passes-joe-nieuwendyk-joel-farabee-milestones | "moves him two ahead of Joe Nieuwendyk and into fourth spot on the Flames all-time scoring list" |
| C2 | "Last night at the Saddledome" / chip "LAST NIGHT · TUE DEC 8" / YT "at the Saddledome on Tuesday night" | game played Tuesday, Dec 8, 2026, Scotiabank Saddledome, Calgary (posted Dec 9, so "last night") | fact | https://www.nhl.com/news/nashville-predators-calgary-flames-game-recap-december-8-2026 ; https://www.espn.com/nhl/recap?gameId=401892888 | "at Scotiabank Saddledome on Tuesday"; ESPN recap dated Dec 8, 2026, venue Scotiabank Saddledome |
| C3 | "he had a goal and two assists" / chips "1 GOAL" "+ 2 ASSISTS" | 1 G, 2 A on Dec 8, 2026 | fact | https://www.nhl.com/news/nashville-predators-calgary-flames-game-recap-december-8-2026 ; https://www.tsn.ca/nhl/article/backlund-has-three-point-night-to-ignite-flames-in-win-over-predators/ | "Mikael Backlund had a goal and two assists" |
| C4 | "in a six to five win over Nashville" / "FLAMES 6 · PREDATORS 5" / caption "the win over Nashville" | Calgary 6, Nashville 5, regulation | fact | https://www.nhl.com/news/nashville-predators-calgary-flames-game-recap-december-8-2026 ; https://www.espn.com/nhl/recap?gameId=401892888 | headline and linescore (CGY 6, NSH 5) |
| C5 | "six hundred and eighteen points as a Flame" / "618" / "POINTS AS A FLAME" | 618 career points with the Flames (236 G, 382 A) after Dec 8, 2026 | fact | https://www.tsn.ca/nhl/article/backlund-has-three-point-night-to-ignite-flames-in-win-over-predators/ ; https://abcnews.com/Sports/wireStory/backlunds-3-point-game-coronatos-3rd-period-goal-138775571 ; https://www.hockey-reference.com/teams/CGY/leaders_career.html | "618 career points (236 goals, 382 assists)"; H-R points leaders #4 Backlund 618 |
| C6 | "two more than Nieuwendyk" / "NIEUWENDYK 616" / "+2" (S5 bars) | Nieuwendyk 616 Flames points | fact | https://www.hockey-reference.com/teams/CGY/leaders_career.html ; https://everythinggp.com/2026/12/08/backlund-ignites-flames-response-in-6-5-bounce-back-win-over-predators/ ; TSN (above) "two ahead" | H-R points leaders #5 Nieuwendyk 616; CP: "Joe Nieuwendyk (616)" |
| C7 | (thumbnail / YT title) "4th in Flames All-Time Points" | fourth place, franchise list | fact | same as C1 | |
| C8 | "Only three players in Flames history have more: Jarome Iginla, Theoren Fleury and Al MacInnis." / bars "IGINLA 1,095" "FLEURY 830" "MACINNIS 822" / caption "Only Iginla, Fleury and MacInnis are ahead of him now" | Iginla 1,095, Fleury 830, MacInnis 822 (franchise list; Hockey-Reference includes Atlanta Flames years, none of the top 5 played in Atlanta) | fact | https://www.tsn.ca/nhl/article/backlund-has-three-point-night-to-ignite-flames-in-win-over-predators/ ; https://abcnews.com/Sports/wireStory/backlunds-3-point-game-coronatos-3rd-period-goal-138775571 ; https://www.hockey-reference.com/teams/CGY/leaders_career.html | "behind Jarome Iginla (1,095), Theoren Fleury (830) and Al MacInnis (822)" |
| C9 | caption "you saw a bit of history at the Saddledome" | framing of C1 (a franchise-list milestone) | interpretation | as C1 | |
| Q | "Is Backlund a Flames legend? Yes or no?" | closing question, two-sided | (question, not a fact) | n/a | auditor checks neutrality |

Evidence: production/2026-12-09-RIGHTNOW-backlund-passes-nieuwendyk/evidence.md (what each page said, read Dec 9, 2026).

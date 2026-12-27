# Calgary Right Now · Sun Dec 27, 2026 · The Flames won last night. Both goals came from defencemen.

- Series: Calgary Right Now (PLAYBOOK section 12) · slot RIGHTNOW · type right-now
- Kind: 2 (last night's Calgary sport result: Flames 2, Canucks 1, Sat Dec 26, 2026, Scotiabank Saddledome). Last RIGHTNOW (Dec 26, outdoor rinks) was kind 3.
- Why today: the Flames' first home game after a six-game road trip, on Boxing Day night (9:13 p.m. start), ended a five-game losing streak, and the twist is that both Calgary goals came from defencemen. Instagram over-indexes on "what happened in Calgary last night" sport stories (Cavalry win 4.1x Facebook).
- Repeats: no game-result topic in log.json in the last 14 days (Dec 25 RIGHTNOW was the World Juniors captain; Dec 15 FLAGSHIP was the Saddledome building story, not a game). No MOMENT today (10:41 watch: nothing rare), but this is not weather anyway. No crime, tragedy, politics. Not the Lost Capital series.
- Candidates considered: today's weather (no official reading checked: ECCC page not reachable from the fetch tool this run, MOMENT watch found nothing rare); Canada's World Juniors games (follow-up to Dec 25 RIGHTNOW, within 14 days).
- Platforms: Instagram REEL (Sunday: showReelOnFeed true, not a trial reel) + YouTube Short (SPORTS). Never Facebook.
- Format: 1080x1920, target ~22 s, Kokoro af_heart, Data Explainer lead (score slam, kinetic hook, drawn rink with puck paths, flip score cards, stamp, game card). No logos, no jerseys, no team marks, no player photos or likenesses: type, numbers and drawn shapes only.

## Narration (8 lines; numbers in words; no a.m./p.m.)
0. The Flames won last night. Here's the catch.
1. They beat Vancouver two to one at the Saddledome.
2. Both Calgary goals came from defencemen.
3. Simon Nemec tied it on the power play in the second period.
4. Then Jake Middleton scored the winner, late in the third.
5. It ended a five-game losing streak.
6. Next up, the Sharks, Tuesday at seven in the evening.
7. Player of the game: Nemec or Middleton? Drop your thoughts below.

Names (PRONUNCIATION.md): Calgary, Canucks (not spoken), Saddledome ("Checked"). New, to check in asr_report/phonemes: Nemec (NEM-ets, Slovak name; added to the voice list before voicing), Middleton, Vancouver, Sharks.

## On-screen text (every word and figure)
- S0 hook (frame 0): "2–1" in gold slamming in (scale 1.25 → 1) · kinetic "Flames won. Here's the catch." (first word at frame 0) · chip "FLAMES 2 · CANUCKS 1" · chip "LAST NIGHT · SAT DEC 26"
- S1: flip score cards "FLAMES 2" (gold) / "CANUCKS 1" · chip "BOXING DAY · SADDLEDOME" · chip "WOLF: 23 SAVES"
- S2: drawn rink (plain white ice, red centre line, blue line, plain goal; no logos) with two gold "D" markers near the blue line labelled "NEMEC" and "MIDDLETON", each puck flying into the net in turn (red goal light) · kinetic "BOTH GOALS: DEFENCEMEN"
- S3a: kinetic "SIMON NEMEC" · chip "DEFENCEMAN" · chip "TIES IT"
- S3b: "FLAMES – CANUCKS" · score flips "0–1 → 1–1" · chip "POWER PLAY · 2ND PERIOD · 16:22"
- S4a: kinetic "JAKE MIDDLETON" · chip "DEFENCEMAN" · chip "THE WINNER"
- S4b: "FLAMES – CANUCKS" · score flips "1–1 → 2–1" · chip "3RD PERIOD · 13:35 · 6:25 LEFT"
- S5: five plain red dots (one per game of the skid, no labels, no order implied) · stamp "5-GAME SKID: OVER" · chip "0-3-2 IN THOSE FIVE"
- S6: game card "NEXT: SHARKS" · "TUE DEC 29 · 7 PM" · "SADDLEDOME"
- S7 closer: "Player of the game: Nemec or Middleton?" · "Drop your thoughts below 👇" · "calgaryinsight.ca"
- Source line (small, bottom, every data scene): "Sources: NHL.com · CalgaryFlames.com · The Hockey News · Dec 27, 2026"; S2 adds "Drawn rink, illustrative".
- Header logo + "Calgary Insight" from 3 s. Burned-in captions = narration word for word.

## Storyboard and production bible (section 3c)
**Visual direction / continuity bible.** Data Explainer lead on the night-arena background used by the Dec 12 and Dec 25 sport reels (navy radial gradient, dot texture, two sweeping spotlights, full bleed). Colours: house gold = Calgary / Flames numbers and the win; red #e03a3e = the losing streak; ice-blue = the drawn rink lines; white = names. Fira Sans 800-900; hook 120+ px; score 380 px; chips 56-80 px. Every scene full frame, nothing boxed (0d.7): the rink is pushed in past the frame edges.

**Visual hook (0-2 s):** frame 0: "2–1" already slamming in gold, "Flames" on screen at 0.0 s and the rest of the hook word by word by 0.4 s, two chips by 0.6 s. Voice from 0.25 s. Thumbnail repeats this frame.

| # | Time (approx) | Line | Shot | Technique | Transition in | Sound |
|---|---|---|---|---|---|---|
| S0 | 0.0-~2.6 | L0 | 2–1 slam + kinetic hook + chips | number slam + kinetic type | (open) | whoosh_rev, impact, pops, crowd murmur |
| S1 | ~2.6-~5.0 | L1 | flip score cards, venue + saves chips | card flip | whip | pop, stamp |
| S2 | ~5.0-~7.2 | L2 | drawn rink, two pucks fly from the blue line into the net, goal light | animated diagram (puck paths) | push | whoosh x2, impact |
| S3 | ~7.2-~10.4 | L3 | SIMON NEMEC, score flips to 1–1, PP chip | kinetic name + score flip | whip | ticks, impact |
| S4 | ~10.4-~13.2 | L4 | JAKE MIDDLETON, score flips to 2–1, time chip | kinetic name + score flip | push | ticks, impact, horn-like pop |
| S5 | ~13.2-~15.4 | L5 | 5-GAME SKID: OVER stamp | stamp with shake | whip | stamp |
| S6 | ~15.4-~18.2 | L6 | NEXT game card | card flip + chips | push | pops |
| S7 | ~18.2-end | L7 | closing question, hold ~1.3 s | closer | dissolve | whoosh |
Cuts every 1.5-2.5 s (S3/S4 change elements inside the shot: name, then score flip, then chip). Scene lengths come from durs.json. Source: production/2026-12-27-RIGHTNOW-flames-defence-goals/scene.js and cues.json. Music bed under voice, -14 LUFS.

**AI video prompts (never run here):** S0 "Gold numerals 2–1 slam onto a dark arena background, spotlights sweep, flat motion graphic" · S1 "Two scoreboard cards flip in: FLAMES 2, CANUCKS 1" · S2 "Top-down drawn hockey rink, plain white ice, two pucks travel from the blue line into the net, goal light flashes, no logos" · S3/S4 "Kinetic white names over a dark arena; a score card flips" · S5 "A red rubber stamp '5-GAME SKID: OVER' hits the screen with a shake" · S6 "A game card flips: NEXT: SHARKS, TUE DEC 29" · S7 "Dark arena, large question text".
**Image prompts:** thumbnail = S0 frame (gold 2–1, hook text, chip), full bleed.

**Sound design / cue sheet:** whoosh on every cut, impact on the 2–1 slam and each score flip, ticks before flips, stamp on the skid stamp, pops on chips, crowd murmur low under S0. Mix -14 LUFS (sfx.py mix).

**Editing timeline (EDL):** S0 → S7 in order, one file per segment, concatenated; durations from durs.json (lead 0.25 s, gap 0.2 s, tail 1.3 s).

**Figure-to-claim map:** 2–1 / FLAMES 2 · CANUCKS 1 / "two to one" / "won" → C1 · LAST NIGHT · SAT DEC 26 / BOXING DAY / SADDLEDOME → C1, C2 · WOLF: 23 SAVES → C3 · BOTH GOALS: DEFENCEMEN / DEFENCEMAN (x2) → C4 · SIMON NEMEC / TIES IT / FLAMES – CANUCKS / POWER PLAY · 2ND PERIOD · 16:22 / 0–1 → 1–1 → C5; drawn rink, D markers, NEMEC / MIDDLETON labels → C4, C6 · JAKE MIDDLETON / THE WINNER / 3RD PERIOD · 13:35 · 6:25 LEFT / 1–1 → 2–1 / "the winner, late in the third" → C7 · five red dots → C8 · 5-GAME SKID: OVER / 0-3-2 IN THOSE FIVE → C8 · NEXT: SHARKS · TUE DEC 29 · 7 PM · SADDLEDOME → C9.

**QC table:** filled in after render (section "QC" below).

## Instagram caption (also the Metricool text, shared with YouTube)
Did you catch the Flames last night? Here's the catch 🏒
Calgary beat Vancouver at the Saddledome on Boxing Day, and both goals came from defencemen: Simon Nemec on the power play, then Jake Middleton late in the third. The win ended a losing streak.
Player of the game: Nemec or Middleton? Drop your thoughts below 👇
🔗 Link in bio
🔔 Follow @calgaryinsight for more Calgary stories
More Calgary stories, studies and analysis: calgaryinsight.ca

#yyc #calgary #yycsports #CalgaryRightNow

## YouTube
- Title: Calgary Flames Beat Canucks 2-1: Both Goals From Defencemen | Calgary Right Now #shorts
- Description: the post text above (one Metricool post for Instagram + YouTube, so one shared text); its first two lines answer the title (the Flames beat Vancouver at the Saddledome on Boxing Day; both goals by defencemen Nemec and Middleton).
- Tags (10): Calgary Flames, Vancouver Canucks, Flames vs Canucks, Simon Nemec, Jake Middleton, Dustin Wolf, Scotiabank Saddledome, NHL, Calgary, CalgaryRightNow
- Category SPORTS · madeForKids false · isAiGeneratedContent false · public · short

## First comment (most specific calgaryinsight.ca page that loads today)
🔗 Calgary news, every day: https://calgaryinsight.ca/?view=citynews&utm_source=instagram&utm_medium=social&utm_campaign=calgary_right_now
(Our news article pages returned 404 by curl on Dec 27, 2026, including the Dec 26 preview "Flames host Canucks on Boxing Day night, looking to end a five-game losing streak"; /?view=citynews returned 200, the PLAYBOOK 0b.5 fallback.)

## Thumbnail (matches frame 0)
Gold "2–1" centre; "Flames won. Here's the catch." top; chip "FLAMES 2 · CANUCKS 1"; logo header small. Full-bleed arena background.

## Claims table (section 3b). Evidence notes: production/2026-12-27-RIGHTNOW-flames-defence-goals/evidence/sources.md
| # | Claim as worded | Exact figure / scope | Label | Source URL | Where |
|---|---|---|---|---|---|
| C1 | "The Flames won last night." / "They beat Vancouver two to one" / 2–1 / FLAMES 2 · CANUCKS 1 / LAST NIGHT · SAT DEC 26 / caption "Calgary beat Vancouver ... on Boxing Day" / title "Calgary Flames Beat Canucks 2-1" | Final, regulation: Calgary 2, Vancouver 1, Sat Dec 26, 2026 (Boxing Day; "last night" = posted Sun Dec 27) | fact | https://www.nhl.com/news/vancouver-canucks-calgary-flames-game-recap-december-26-2026 ; https://sports.yahoo.com/nhl/articles/canucks-fight-until-end-fall-055548255.html ; https://www.nhl.com/flames/news/flames-get-offence-from-defence-in-boxing-day-win | NHL.com headline/recap; THN "Fall 2-1 To The Flames" |
| C2 | "at the Saddledome" / BOXING DAY · SADDLEDOME / caption "at the Saddledome on Boxing Day" | Scotiabank Saddledome, Calgary | fact | https://sports.yahoo.com/nhl/articles/canucks-fight-until-end-fall-055548255.html ; https://www.nhl.com/news/vancouver-canucks-calgary-flames-game-recap-december-26-2026 | venue line |
| C3 | WOLF: 23 SAVES | Dustin Wolf, 23 saves | fact | https://www.nhl.com/news/vancouver-canucks-calgary-flames-game-recap-december-26-2026 ; https://www.nhl.com/flames/news/flames-get-offence-from-defence-in-boxing-day-win | "made 23 saves"; "Wolf finished with 23 saves" |
| C4 | "Both Calgary goals came from defencemen." / BOTH GOALS: DEFENCEMEN / DEFENCEMAN (Nemec, Middleton) / caption "both goals came from defencemen" / title "Both Goals From Defencemen" | Calgary's two goals: Simon Nemec and Jake Middleton, both defencemen | fact | https://www.nhl.com/flames/news/flames-get-offence-from-defence-in-boxing-day-win ; https://www.nhl.com/news/vancouver-canucks-calgary-flames-game-recap-december-26-2026 | Flames.com: "two big goals from defencemen!", "Simon Nemec and Jake Middleton scored the goals", lineup "DEFENCEMEN"; NHL.com subhead "Defenseman breaks tie ...", Nemec "Slovakian defenseman" |
| C5 | "Simon Nemec tied it on the power play in the second period." / SIMON NEMEC / POWER PLAY · 2ND PERIOD · 16:22 / 0–1 → 1–1 / caption "Simon Nemec on the power play" | Vancouver led 1-0 (Boeser 11:19, 2nd); Nemec power-play goal 16:22 of the 2nd, 1-1 | fact | https://www.nhl.com/news/vancouver-canucks-calgary-flames-game-recap-december-26-2026 ; https://sports.yahoo.com/nhl/articles/canucks-fight-until-end-fall-055548255.html | "Boeser gave Vancouver a 1-0 lead at 11:19 of the second period."; "Nemec scored on the power play to tie it 1-1 at 16:22." |
| C6 | (S2) two pucks from the blue line | both goals were shots from the point / blue line (drawn, illustrative) | interpretation (illustration) | https://www.nhl.com/news/vancouver-canucks-calgary-flames-game-recap-december-26-2026 ; https://www.nhl.com/flames/news/flames-get-offence-from-defence-in-boxing-day-win | NHL.com: Nemec "wrist shot from the point", Middleton "shot from the point through traffic"; Flames.com: Middleton "high wrister from just inside the blue line" (Flames.com describes Nemec's as "from the high slot"; the drawing is labelled illustrative) |
| C7 | "Then Jake Middleton scored the winner, late in the third." / JAKE MIDDLETON / 3RD PERIOD · 13:35 · 6:25 LEFT / 1–1 → 2–1 / caption "then Jake Middleton late in the third" | Middleton 13:35 of the 3rd (6:25 left), 2-1, no further scoring = game-winning goal | fact | https://www.nhl.com/news/vancouver-canucks-calgary-flames-game-recap-december-26-2026 ; https://www.nhl.com/flames/news/flames-get-offence-from-defence-in-boxing-day-win | NHL.com "breaks tie at 13:35 of third", "go-ahead goal"; Flames.com "6:25 left in the third period" |
| C8 | "It ended a five-game losing streak." / 5-GAME SKID: OVER / 0-3-2 IN THOSE FIVE / caption "The win ended a losing streak." | five-game losing streak (0-3-2) ended | fact | https://www.nhl.com/news/vancouver-canucks-calgary-flames-game-recap-december-26-2026 ; https://thebayareabrief.com/articles/flames-2-1-canucks-jake-middleton-third-period-ends-five-game-skid-dec-26-2026 | NHL.com "ended a five-game skid", "0-3-2 during their losing streak"; Bay Area Brief "ended a five-game losing streak" |
| C9 | "Next up, the Sharks, Tuesday at seven in the evening." / NEXT: SHARKS · TUE DEC 29 · 7 PM · SADDLEDOME | Flames host San Jose Sharks, Tue Dec 29, 2026, 7 p.m. ABT, Saddledome | fact | https://www.nhl.com/flames/news/flames-get-offence-from-defence-in-boxing-day-win ; https://flamesnation.ca/news/calgary-flames-beat-vancouver-canucks-2-1-boxing-day-recap-dec-26-2026 | Flames.com "Puck drop is set for 7 p.m. ABT" (ticket link 12-29-2026); FlamesNation "host the San Jose Sharks" Tuesday |
| C10 | caption "Did you catch the Flames last night?" | framing question (game played the night before posting) | n/a | n/a | not a factual claim |
| C11 | "Player of the game: Nemec or Middleton?" | viewer question, the two goal scorers | n/a | n/a | neutral two-option question |
| C12 | First comment "Calgary news, every day" → https://calgaryinsight.ca/?view=citynews | our own City News view | fact (link description) | https://calgaryinsight.ca/?view=citynews | HTTP 200 Dec 27, 2026 |

## Audit history
- Round 1 (audits/2026-12-27-RIGHTNOW-round1.md, copied to audits/2026-12-27-RIGHTNOW.md): APPROVED, 12/12 PASS, every source re-opened live. Optional notes: "Here's the twist" would be more literal (kept "Here's the catch", the section 12 hook example; the payoff is the twist on the next lines); the citynews view is client-rendered, so curl confirms only that it loads.
- Pre-post re-check: no same-day figures (final score and fixed game facts).

## Narration QC (studio-probe)
- v1: listen-back heard "defencemen" as "defensive men" on all three speeds -> defencemen / defenceman added to probe/lexicon.json (dɪfˈɛnsmən) and PRONUNCIATION.md; Nemec added before voicing (nˈɛmɛts).
- v2 (used): mean 0.986; line 1 "check" only for ASR formatting ("2-1", "Saddle Dome"); heard "defencemen", "Simon Nemitz" / "Nemets" (NEM-ets, as intended), "Middleton"; no pauses closed; lines_used = sent.

## QC (section 3c gate)
| Item | Result |
|---|---|
| Hook stills 0/0.5/1/1.5 s (hook_sheet.jpg, from the MP4) | gold 2–1 + "FLAMES" at frame 0, full hook by 0.5 s, chips by 1.0 s; voice from 0.25 s; full frame |
| Contact sheet (final_sheet.jpg) | every string = the on-screen list; captions = approved narration word for word; rink headline moved above the caption band (rink_check.jpg); closer with "Drop your thoughts below 👇" + calgaryinsight.ca; no end card |
| Sound / file | -14.5 LUFS integrated; 26.0 s; 1080x1920 H.264 30 fps + AAC; 5.8 MB |
| Thumbnail | flames-defence-goals-thumb.jpg 1080x1920 = frame 0 design, readable at 270 px (thumb_small.jpg), inside the centre 1080x1350, full bleed |
| Scores | hook 2, text 2, explains 2, captions 2, safe areas 2, sound 2, ending 2, neutrality 2, thumbnail 2: no 0s |

## Posted
Metricool 488859242 (uuid -8142723655497072177): Instagram REEL (Sunday: showReelOnFeed true) + YouTube Short (SPORTS), Sun Dec 27, 2026 19:45 America/Edmonton; videoThumbnailUrl accepted; firstCommentText set. Planner: https://app.metricool.com/planner/calendar?blogId=7089421&openWithPostUuid=-8142723655497072177
YouTube cap: 6 uploads in the 48 h window around 19:45 (8 in 24 h max), 3 on Dec 27 (4 a day max).

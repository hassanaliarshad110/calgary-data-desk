# Calgary Right Now · Dec 12, 2026 · Same score, opposite nights

- Series: Calgary Right Now (PLAYBOOK section 12), slot RIGHTNOW, type right-now
- Kind: 2 (last night's Calgary sport result)
- Platforms: Instagram Reel as TRIAL_REEL (Saturday) + YouTube Short. Never Facebook.
- Publish: 19:45 Calgary time, Sat Dec 12, 2026 (section 7 fallback if needed)
- Length target: 20-25 s, 1080x1920, Kokoro af_heart, data-explainer lead
- Why this story: two Calgary hockey teams played on Friday night, Dec 11, 2026 and both games ended 4-0, one each way: the Flames were shut out 4-0 by the Flyers in Philadelphia, and the WHL Calgary Hitmen won 4-0 at the Tri-City Americans in Kennewick, Washington, where goalie Aidan Hesse stopped all 18 shots for his first career WHL shutout. Kind 2 differs from the last RIGHTNOW (Dec 11, kind 3). No MOMENT today (watch: nothing rare so far). Not in log.json in the last 14 days (Dec 9 RIGHTNOW was a Backlund points milestone in a different game; Dec 7 CIVIC was the Hitmen Teddy Bear Toss). Considered and dropped: weekend weather (bright, wind chill near minus 13: not unusual enough after the Dec 10 weather reel); Wranglers' 6-2 win (Wednesday, two days old).
- No logos, no game footage, no player photos: names as type, numbers, schematic route lines and score cards only.

## Narration (as voiced; numbers in words; 7 lines)
0. Same score, two Calgary teams, last night.
1. In Philadelphia, the Flames were shut out, four to nothing.
2. The Flyers' goalie stopped all thirty-three Calgary shots.
3. In Kennewick, Washington, the Calgary Hitmen won four to nothing.
4. Goalie Aidan Hesse stopped all eighteen shots, his first career shutout in the Western Hockey League.
5. The Flames play in Buffalo on Tuesday.
6. Will they bounce back? Yes or no?

Hook: line 0 (2.5 s as voiced). Closing: one-word yes/no question, shown big with "Drop your thoughts below 👇" and calgaryinsight.ca, held about 1.5 s. No end card (under 2:00).

Names (PRONUNCIATION.md): Philadelphia, Kennewick, Washington, Hesse, Buffalo, Flyers, Hitmen are not listed: voice, then check asr_report heard text and phonemes (Hesse should be one syllable "HESS"; Kennewick "KEN-uh-wick").

## On-screen text (every word that appears)
- S0 hook (frame 0): "SAME SCORE. OPPOSITE NIGHTS." + big "4–0" + two chips "FLAMES: LOST 4–0" (red) and "HITMEN: WON 4–0" (gold) + chip "LAST NIGHT · FRI DEC 11"
- S1: schematic route line CALGARY → PHILADELPHIA (not to scale, labelled "route not to scale"), chip "FRI DEC 11 · PHILADELPHIA"
- S2: score card "FLYERS 4 · FLAMES 0" (text only, no logos)
- S3: label "FLYERS GOALIE", counter 0→33, "SAVES", chip "33 FLAMES SHOTS · 0 GOALS"
- S4: schematic route line CALGARY → KENNEWICK, WASH. (not to scale), chip "FRI DEC 11 · KENNEWICK, WASH."
- S5: score card "HITMEN 4 · AMERICANS 0"
- S6: "AIDAN HESSE" + counter 0→18 "SAVES", chip "18 SHOTS · 0 GOALS"
- S7: stamp "FIRST CAREER WHL SHUTOUT" under "AIDAN HESSE · HITMEN"
- S8: "NEXT FOR THE FLAMES" + chip "AT BUFFALO · TUE DEC 15"
- S9: "WILL THEY BOUNCE BACK?" "YES or NO?" "Drop your thoughts below 👇" "calgaryinsight.ca"
- Source line on data scenes (small): "Sources: NHL.com · AP · Calgary Hitmen · Tri-City Americans · Dec 12, 2026"
- Header from about 3 s: Calgary Insight logo + "CALGARY RIGHT NOW"
- Burned-in captions = narration lines word for word.

## Storyboard and production bible (section 3c)
Visual direction: navy #0B1F3A night-arena palette with scoreboard-dot texture and two sweeping spotlights; gold #F2B705 = the Hitmen win / shutout; red #E03A3E = the Flames' loss; white type; Fira Sans 800/900; no team marks or colours copied from logos. Continuity: the "4–0" from S0 carries into both score cards; red always means the Flames' night, gold the Hitmen's.

| # | Time (approx, from durs) | Line | Visual hook / animation | Technique | Sound |
|---|---|---|---|---|---|
| S0 | 0.0-2.2 | 0 | Frame 0: "4–0" already mid-slam (scale 1.25→1), hook words punch in, the two result chips pop (red, then gold) | counter slam + kinetic type | low boom at 0.03, whoosh |
| S1 | 2.2-4.0 | 1a | schematic route: dot travels from CALGARY east to PHILADELPHIA along an arc; date chip | route line | whoosh, pop |
| S2 | 4.0-5.8 | 1b | score card flips in: FLYERS 4 / FLAMES 0 (Flames card red-edged) | flip card | stamp |
| S3 | 5.8-8.2 | 2 | "FLYERS GOALIE" label, counter rolls 0→33 SAVES, "33 FLAMES SHOTS · 0 GOALS" | rolling counter | tick roll, impact |
| S4 | 8.2-10.2 | 3a | route: dot travels CALGARY → KENNEWICK, WASH. (southwest) | route line | whoosh, pop |
| S5 | 10.2-12.0 | 3b | score card flips in: HITMEN 4 / AMERICANS 0 (Hitmen gold) | flip card | stamp |
| S6 | 12.0-14.6 | 4a | "AIDAN HESSE" kinetic + counter 0→18 SAVES | rolling counter | ticks, impact |
| S7 | 14.6-17.3 | 4b | gold stamp "FIRST CAREER WHL SHUTOUT" slams with a shake | stamp | stamp hit |
| S8 | 17.3-19.3 | 5 | "NEXT FOR THE FLAMES" + chip "AT BUFFALO · TUE DEC 15" pops; route arc from Philadelphia hint | chip pop | pop |
| S9 | 19.3-end | 6 | question card, "YES or NO?" pulses, "Drop your thoughts below 👇", calgaryinsight.ca; hold ~1.5 s after voice | question card | music resolve |

AI video prompts (kept for a possible paid version; never run here): S0 "Giant '4-0' scoreboard numerals slamming onto a navy arena backdrop with sweeping spotlights, flat motion graphic, no logos" · S1/S4 "Stylised glowing route arc between two city dots on a dark map-like grid, not geographic, no labels" · S2/S5 "Flip-card scoreboard reading 4 and 0, flat graphic, no team marks" · S7 "Gold rubber-stamp text slamming onto a navy background with a small camera shake". Image prompts: same, stills.
Sound design / cue sheet: cues.json (synth arena pulse bed low, boom at 0.03, whoosh per cut, ticks under counters, stamp at S7, resolve at S9), voice on top, -14 LUFS.
EDL: one scene file, cuts at the times above (about every 1.8-2.6 s).
Figure-to-claim map: 4–0 (S0, S2, S5) → C2, C4; FRI DEC 11 / LAST NIGHT → C1; 33 (S3) → C3; 18 (S6) → C5; FIRST CAREER WHL SHUTOUT → C6; TUE DEC 15 / BUFFALO → C7; PHILADELPHIA → C2; KENNEWICK, WASH. / AMERICANS → C4.
QC table (after render):
| Check | Result |
|---|---|
| Frame 0 | 4–0 mid-slam and the first hook word on screen; hook complete by 0.5 s; voice from 0.25 s |
| Cuts | 10 scenes in 26 s, 1.5-3 s apart |
| Text sizes | hook 124 px, score cards 92/160 px, counters 340 px, chips 50-96 px |
| Captions | narration word for word (same lines sent to Kokoro) |
| On-screen figures | 4–0, 33, 18, FRI DEC 11, TUE DEC 15 only at audited values; counters roll as whole numbers |
| Layout | hook chips moved clear of captions and the 4–0 clear of the hook after the first stills; S1/S4 changed from route lines to pin drops (auditor flag A2: no travel route implied) |
| Ending | closing question 3.9 s to the last frame, no end card |
| Sound | pulse bed + cue sheet, -14.5 LUFS integrated |
| File | 1080x1920, 30 fps, 25.96 s, 5.8 MB |
| Names | heard: Philadelphia, Kennewick, Aiden (Aidan), Hess (Hesse), Buffalo |
Score: all pass.

## Instagram caption
Two Calgary hockey teams, same score last night, opposite endings 🏒
The Flames were shut out in Philadelphia, while the Hitmen shut out Tri-City, with goalie Aidan Hesse stopping every shot for his first career WHL shutout. The Flames are back at it Tuesday in Buffalo.
Will the Flames bounce back? Yes or no? Drop your thoughts below 👇
🔗 Link in bio
🔔 Follow @calgaryinsight for more Calgary stories
More Calgary stories, studies and analysis: calgaryinsight.ca

#yyc #calgary #yycsports #CalgaryRightNow #CalgaryHitmen

## YouTube
Title: Flames Shut Out 4-0 in Philadelphia, Hitmen Win 4-0 | Calgary Right Now #shorts
Description:
The Calgary Flames were shut out by the Philadelphia Flyers on Friday night, while the Calgary Hitmen shut out the Tri-City Americans in Kennewick, Washington.
Hitmen goalie Aidan Hesse stopped every shot for his first career WHL shutout; the Flames play next on Tuesday in Buffalo.
More Calgary stories, studies and analysis: https://calgaryinsight.ca/visit/after-dark/?utm_source=youtube&utm_medium=social&utm_campaign=calgary_right_now
Will the Flames bounce back? Yes or no? Drop your thoughts below 👇
#CalgaryRightNow
Tags: Calgary Flames, Philadelphia Flyers, Flames Flyers, Calgary Hitmen, Tri-City Americans, Aidan Hesse, WHL, shutout, Calgary hockey, yyc, CalgaryRightNow
Category: SPORTS · public · madeForKids false · isAiGeneratedContent false

## First comment (Instagram + YouTube)
🔗 Flames nights at the Saddledome and more Calgary after dark: https://calgaryinsight.ca/visit/after-dark/?utm_source=instagram&utm_medium=social&utm_campaign=calgary_right_now
(Page check: the page is built from web/visit_content.py on main, slug 'after-dark', which covers "Flames at the Saddledome"; WebFetch result recorded in the log.)

## Thumbnail (1080x1920, matches frame 0)
The frame-0 design itself (rendered with --param thumb=1): big gold "4–0", hook "SAME SCORE. OPPOSITE NIGHTS." (4 words), the two result chips (FLAMES: LOST 4–0 / HITMEN: WON 4–0), Calgary Insight logo small at the top; all inside the centre 1080x1350, full-bleed arena background.

## Audit history
- Round 1 (Dec 12): NOT APPROVED. All narration and on-screen facts PASS; fixes: YouTube title over 100 characters (shortened), YouTube description had figures (reworded with none), C7 cited theScore which shows Dec 16 (UTC) (replaced by SportBusy + AP). Advisory taken: S3 now labelled "FLYERS GOALIE" and narration line 2 says "thirty-three Calgary shots" so the save count is not read as a Flames stat.

- Round 2 (Dec 12, new auditor): APPROVED, every claim PASS (audits/2026-12-12-RIGHTNOW.md). Non-blocking flag A2 acted on visually: the schematic route lines became plain pin drops so no travel from Calgary is implied.

## Posting
- One Metricool post 465628613: Instagram TRIAL_REEL (Saturday) + YouTube Short (SPORTS), 19:45 Calgary time, designed thumbnail, first comment with the after-dark link. YouTube count 24 h either side: 5 with this one.

## Claims table (section 3b)
| # | Claim as worded | Exact figure / period / boundary | Label | Source URL | Where |
|---|---|---|---|---|---|
| C1 | "Same score, two Calgary teams, last night." / "LAST NIGHT · FRI DEC 11" / "SAME SCORE. OPPOSITE NIGHTS." / caption "same score last night, opposite endings" / YT "on Friday night" | both games played Friday, Dec 11, 2026, both final 4-0 (Flames lost, Hitmen won); video posts Sat Dec 12, so "last night" | fact | https://www.nhl.com/news/calgary-flames-philadelphia-flyers-game-recap-december-11-2026 ; https://www.espn.com/nhl/recap?gameId=401892906 ; https://chl.ca/whl-americans/article/recap-strong-start-doesnt-hold-as-americans-shutout-by-calgary ; https://area51sportsnet.com/tri-city-shut-out-by-calgary-in-final-home-game-before-christmas/ ; https://chl.ca/whl-hitmen/article/game-preview-calgary-at-tri-city-12-11-26 | NHL/ESPN game date Dec 11, 2026; Americans recap "Friday night"; Hitmen preview dated for 12.11.26 |
| C2 | "In Philadelphia, the Flames were shut out, four to nothing." / "FLYERS 4 · FLAMES 0" / "FLAMES: LOST 4–0" / "FRI DEC 11 · PHILADELPHIA" / caption "The Flames were shut out in Philadelphia" / YT title "Flames Shut Out 4-0 in Philadelphia" / YT description "shut out by the Philadelphia Flyers" | Philadelphia Flyers 4, Calgary Flames 0, at Xfinity Mobile Arena, Philadelphia | fact | https://www.nhl.com/news/calgary-flames-philadelphia-flyers-game-recap-december-11-2026 ; https://www.espn.com/nhl/recap?gameId=401892906 ; https://www.nhl.com/flames/news/flames-fall-to-flyers-11-12-26 | headline "Flyers blank Flames"; linescore PHI 4, CGY 0 |
| C3 | "The Flyers' goalie stopped all thirty-three Calgary shots." / "FLYERS GOALIE" "33" "SAVES" "33 FLAMES SHOTS · 0 GOALS" | Joseph Woll, 33 saves on 33 shots (shutout) | fact | https://www.nhl.com/news/calgary-flames-philadelphia-flyers-game-recap-december-11-2026 ; https://www.espn.com/nhl/recap?gameId=401892906 | "Joseph Woll made 33 saves"; "Woll makes 33 saves" |
| C4 | "In Kennewick, Washington, the Calgary Hitmen won four to nothing." / "HITMEN 4 · AMERICANS 0" / "HITMEN: WON 4–0" / "FRI DEC 11 · KENNEWICK, WASH." / caption "the Hitmen shut out Tri-City" / YT title "Hitmen Win 4-0" / YT description "shut out the Tri-City Americans in Kennewick, Washington" | Calgary Hitmen 4, Tri-City Americans 0, Toyota Center, Kennewick, WA | fact | https://chl.ca/whl-hitmen/article/recap-aidan-hesse-earns-first-career-shutout-with-4-0-win-over-americans ; https://chl.ca/whl-americans/article/recap-strong-start-doesnt-hold-as-americans-shutout-by-calgary | "4-0 Win Over Americans"; "Kennewick, WA ... Toyota Center" |
| C5 | "Goalie Aidan Hesse stopped all eighteen shots" / "AIDAN HESSE" "18" "SAVES" "18 SHOTS · 0 GOALS" / caption + YT description "stopping/stopped every shot" | 18 saves on 18 shots | fact | https://chl.ca/whl-americans/article/recap-strong-start-doesnt-hold-as-americans-shutout-by-calgary ; https://area51sportsnet.com/tri-city-shut-out-by-calgary-in-final-home-game-before-christmas/ ; https://chl.ca/whl-hitmen/article/recap-aidan-hesse-earns-first-career-shutout-with-4-0-win-over-americans | "turned aside all 18 shots"; "stopping all 18 shots he faced"; "an 18 save shutout performance" |
| C6 | "his first career shutout in the Western Hockey League" / "FIRST CAREER WHL SHUTOUT" / caption + YT "his first career WHL shutout" | Hesse's first WHL shutout | fact | https://chl.ca/whl-hitmen/article/recap-aidan-hesse-earns-first-career-shutout-with-4-0-win-over-americans ; https://chl.ca/whl-americans/article/recap-strong-start-doesnt-hold-as-americans-shutout-by-calgary ; https://area51sportsnet.com/tri-city-shut-out-by-calgary-in-final-home-game-before-christmas/ | headline "Earns First Career Shutout"; "for his first WHL shutout"; "his first career WHL shutout" |
| C7 | "The Flames play in Buffalo on Tuesday." / "AT BUFFALO · TUE DEC 15" / caption "back at it Tuesday in Buffalo" / YT "the Flames play next on Tuesday in Buffalo" | next Flames game: at Buffalo Sabres, Tuesday, Dec 15, 2026 | fact | https://www.nhl.com/flames/news/flames-fall-to-flyers-11-12-26 ; https://www.sportbusy.com/games/nhl/14173873-calgary-flames-at-buffalo-sabres-2026-12-15/ ; https://www.espn.com/nhl/recap?gameId=401892906 ; https://www.tickpick.com/buy-buffalo-sabres-vs-calgary-flames-tickets-keybank-center-12-15-26-7pm/8138524/ | "Tuesday evening" at Buffalo (Flames.com); "At Buffalo on Tuesday night" (AP); "Tuesday, December 15, 2026" (SportBusy, TickPick) |
| C8 | caption "opposite endings" / on-screen "OPPOSITE NIGHTS" | framing of C2 + C4 (one loss, one win, same score) | interpretation | as C2, C4 | |
| Q | "Will they bounce back? Yes or no?" / caption "Will the Flames bounce back? Yes or no?" | closing question, two-sided | (question, not a fact) | n/a | auditor checks neutrality |

Evidence: production/2026-12-12-RIGHTNOW-same-score-opposite-nights/evidence.md (what each page said, read Dec 12, 2026).

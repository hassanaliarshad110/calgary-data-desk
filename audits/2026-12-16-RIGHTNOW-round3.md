# Fact audit · Calgary Right Now · Wed Dec 16, 2026 (19:45 Calgary) · round 3

Package: /home/claude/studio/packages/2026-12-16-RIGHTNOW-late-sunrise.md
Scene code: /home/claude/studio/production/2026-12-16-RIGHTNOW-late-sunrise/scene.js (engine: /home/claude/studio/motion/engine/motion.js)
Auditor: fresh independent reviewer (did not write the package, scene or earlier audits). All sources re-opened live on Dec 16, 2026, 21:31–21:34 UTC (15:31–15:34 Calgary). Working copies in the scratchpad only; nothing in the package, scene or evidence was changed.

Changes since round 2 checked: (a) new YouTube title; (b) spoken "Drop your thoughts below." removed from the last line. Change (a) is in the package. Change (b) is in the package but **not in scene.js** (see Required fix 1).

## Sources re-opened
- **USNO rstt/oneday**, coords 51.046,−114.057, tz −6, **all 46 dates** Dec 1, 2026 – Jan 15, 2027 (includes Dec 1, 10, 14, 16, 28, Jan 1, Jan 15). Every Rise and Set, converted to minutes after midnight, equals the RISE and SET arrays in scene.js: **0 mismatches** out of 92 values. Every response tz −6.0, isdst false. Key values: Dec 1 09:18/17:33; Dec 10 09:29/17:29; Dec 14 09:32/17:29; Dec 16 (Wednesday) 09:34/17:30; Dec 21 (Monday) 09:37/17:32; Dec 28 09:40/17:36; Jan 1 (Friday) 09:40/17:40; Jan 15 09:33/17:59. Sunrise max 09:40 Dec 28–Jan 1; sunset min 17:29 Dec 10–14, 17:30 Dec 15–18.
- **USNO seasons 2026** (tz −6, dst false): Solstice Dec 21, 14:50.
- **timeanddate** Calgary sun, Dec 2026 and Jan 2027 (HTTP 200, browser UA). Header "Sunrise Today 9:34 am … 128° Southeast", "Sunset Today 5:29 pm … 232° Southwest", "Next Solstice: Dec 21, 2026 2:50 pm (Winter)", "Current Time: Dec 16, 2026 at 3:31:44 pm" (fetched 21:31 UTC → UTC−6). Zone data: offset −21600 (CST) from t=1793520000 (Nov 1, 2026). Sunset 5:29 pm Dec 8–16, 5:30 pm Dec 17–19. Sunrise 9:34 am Dec 16–17, max 9:39 am Dec 26–Jan 4. Day length Dec 20 7:54:22, **Dec 21 7:54:19 (minimum)**, Dec 22 7:54:21.
- **ECCC** newest Calgary file (folders 22 and 23 empty): https://dd.weather.gc.ca/today/citypage_weather/AB/21/20261216T213116.915Z_MSC_CitypageWeather_s0000047_en.xml. Location Calgary 51.05N 114.06W. riseSet: sunrise "Wednesday December 16, 2026 at 09:34 ABT" (UTCOffset −6; 15:34 UTC); sunset "17:30 ABT" (23:30 UTC). (The package cites the 21:01 file; the newer file has the same riseSet.)
- System tzdata: 21:31 UTC = 15:31 CST America/Edmonton.
- **First-comment link** https://calgaryinsight.ca/visit/explore/?utm_source=social&utm_medium=reel&utm_campaign=calgary_right_now: HTTP 200, 0 redirects, title "Explore Calgary: trip planner, map and ideas · Calgary Insight". Also fetched what the page loads: explore.js (200), daytrips.js (200), data/calgary.json (200), daytrips/daytrips.json (200). No sunrise/sunset times, day length, solstice or "dark by" text. Only sun mentions: Calgary Tower tip "Go at sunset…", "Going-to-the-Sun Road", and December "Short, bright days; lights, skating and the markets." Nothing contradicts the video. Homepage https://calgaryinsight.ca/ HTTP 200.
- https://calgaryinsight.ca/visit/ (not linked): still writes hard-coded "4:30 pm (approx.)" for December into "Sunset today".

## Claims table check

| # | Wording (all places) | Source checked | What the source says | Verdict |
|---|---|---|---|---|
| C1 | "The sun didn't rise in Calgary until nine thirty-four this morning." / "9:34 AM" / "YOUR SUNRISE TODAY" / "SUNRISE · 9:34 AM" (scene.js S1) / chart "TODAY 9:34" / caption "Sunrise came late today" / title "Calgary Sunrise at 9:34 AM" | ECCC riseSet; USNO Dec 16; timeanddate Dec 16 | 09:34 ABT (UTC−6); USNO Rise 09:34; timeanddate 9:34 am. Chart dot at index 15 = Dec 16, value 574 = 9:34. | PASS |
| C2 | "sunrise keeps getting later, to about nine forty around New Year's" / clock 9:34→9:40 and readout "9:34 AM"…"9:40 AM" / "ABOUT 9:40 AM · AROUND NEW YEAR'S" / caption "keeps getting later until around New Year's" / title "Mornings Keep Getting Darker" | USNO Dec 16–Jan 15; timeanddate Dec, Jan | USNO 09:34 → 09:40 (Dec 28–Jan 1), never earlier before the plateau; timeanddate max 9:39 am Dec 26–Jan 4. "About"/"around" cover the one-minute difference. Peak dot drawn at index 29 = Dec 30, value 580 = 9:40, inside the plateau. Title is true now and until about New Year's; after Jan 1 (USNO)/Jan 4 (timeanddate) sunrise gets earlier (see advisory 2). | PASS |
| C3 | "Our earliest sunsets, at five twenty-nine, have already come and gone." / "EARLIEST 5:29 PM" / "ALREADY PASSED ✓" / "SUNSETS NOW GETTING LATER" / caption "our earliest sunsets have already passed" | USNO; timeanddate; ECCC | Minimum 17:29: USNO Dec 10–14, timeanddate Dec 8–16. Dashed floor line spans indices 9–13 (Dec 10–14) at 1049 = 17:29, matching USNO. Today's sunset (5:29/5:30) is over before the 19:45 post. From now on 17:30+ (USNO) / 5:30 pm+ from Dec 17 (timeanddate). Not worded "of the year". | PASS |
| C4 | "Monday is the solstice" / calendar flip "MONDAY 21 DECEMBER" / chip "MON DEC 21" / "WINTER SOLSTICE" / caption | USNO seasons; timeanddate "Next Solstice"; USNO day_of_week | Solstice Dec 21, 2026 14:50 (UTC−6); timeanddate "Dec 21, 2026 2:50 pm (Winter)"; USNO: Dec 21 = Monday. | PASS |
| C5 | "the shortest day of the year" / "SHORTEST DAY OF THE YEAR" | timeanddate day length; USNO solstice date | Dec 21 7:54:19 is the minimum (neighbours +3 s, +2 s); it is the December solstice. | PASS |
| C6 | Sunrise/sunset chart curves Dec 1 → Jan 15; axis "DEC 1" (i 0), "JAN 1" (i 31), "JAN 15" (i 45); y ticks "9:20", "9:30", "9:40" and "5:30", "5:45", "6:00" | USNO, 46 dates live | Arrays identical to live USNO (0/92 mismatches). Index 31 = Jan 1, 45 = Jan 15. Tick labels from fmt(): 560→9:20, 570→9:30, 580→9:40; 1050→5:30, 1065→5:45, 1080→6:00 (pm), all correct for their gridlines; chart ranges (555–583, 1045–1082) contain all values. Tick labels are not listed in the package (Required fix 2). | PASS |
| C7 | "WED DEC 16" chip (S0 and S1) / calendar "WEDNESDAY 16 DECEMBER" before the flip | ECCC riseSet day name; USNO day_of_week | Wednesday 16 December 2026. | PASS |
| C8 | Source lines "local time (UTC−6)" / "Calgary local time (UTC−6)" | ECCC ABT UTCOffset −6; timeanddate CST −21600 from Nov 1, 2026 and 3:31 pm at 21:31 UTC; tzdata CST | Calgary is on UTC−6 this winter. | PASS |
| Q | "Dark mornings or dark evenings: which bothers you more?" | n/a | Not a fact; two options, no side taken, no time-zone policy content. | PASS |

**Claims checked: 8 (C1–C8) plus the closing question. All PASS. No figure drawn on screen is wrong.**

## scene.js on-screen inventory vs package

Every string drawn by M.text, M.chip, chipIn, M.kinetic, M.closer and the chart ticks:

| scene.js scene | Drawn | In package on-screen list? | Correct? |
|---|---|---|---|
| S0 hook | "YOUR SUNRISE TODAY" (kinetic uppercases), "9:34" + "AM", chip "WED DEC 16 · CALGARY", source SUNSRC | yes (source wording differs, below) | yes |
| S1 sun clears skyline | chip **"SUNRISE · 9:34 AM"**, chip "WED DEC 16 · CALGARY", SUNSRC | **no: this scene and chip are not in the package storyboard or on-screen list** | yes (C1) |
| S2 clock | readout **"9:34 AM" … "9:40 AM"** (counts 9:35–9:39 AM on the way), chip "SUNRISE KEEPS GETTING LATER", USNO line | chip yes; **digital readout not listed** (package says only "hand sweeps 9:34 → 9:40") | yes (C2) |
| S3 sunrise chart | "SUNRISE IN CALGARY", ticks **"9:20" "9:30" "9:40"**, "DEC 1" "JAN 1" "JAN 15", "TODAY 9:34", "ABOUT 9:40 AM · AROUND NEW YEAR'S" | **ticks not listed**; rest yes | yes |
| S4 catch | "BUT HERE'S THE CATCH" | yes | n/a |
| S5 sunset chart | "SUNSET IN CALGARY", ticks **"5:30" "5:45" "6:00"**, axis dates, "EARLIEST 5:29 PM", "ALREADY PASSED ✓" | **ticks not listed**; rest yes | yes |
| S6 dusk | "↑", "SUNSETS NOW" / "GETTING LATER" | yes | yes |
| S7 calendar | **"WEDNESDAY" "16" → "MONDAY" "21", "DECEMBER"**, chip "WINTER SOLSTICE", SOLSRC | package lists only "MON DEC 21" for the flip; **the Wednesday 16 / Monday 21 / DECEMBER page text is not listed** | yes (C4, C7) |
| S8 sun arc | "SHORTEST DAY" / "OF THE YEAR", chip "MON DEC 21", SOLSRC | yes | yes |
| S9 closer | question (kinetic, uppercase), "Drop your thoughts below 👇", "calgaryinsight.ca" (both from M.closer) | yes | n/a |
| overlay | header logo + "Calgary Insight" from 3 s (not on closer); captions from S.captionAt (not on closer) | yes | n/a |

Source-line wording in scene.js differs from the package list (all accurate):
- SUNSRC: "Sunrise/sunset: Environment Canada · U.S. Naval Observatory · timeanddate.com · Calgary local time (UTC−6)" (package omits "· Calgary local time (UTC−6)").
- USNO: "Daily sunrise/sunset, Calgary: U.S. Naval Observatory · local time (UTC−6)" (package: "(local time, UTC−6)").
- SOLSRC: "Solstice: U.S. Naval Observatory · timeanddate.com · day length: timeanddate.com" (package: "Solstice: U.S. Naval Observatory · day length: timeanddate.com").

Storyboard mismatch: the package storyboard has 8 rows (S0–S7); scene.js has 10 scenes (adds the S1 "sun clears the skyline / SUNRISE · 9:34 AM" scene and splits the package's S6 into calendar S7 and sun-arc S8). The figure-to-claim map and scene labels in the package no longer match the code.

## Rules check
- Spoken lines (package, 6 lines): no digits, no a.m./p.m. (checked by script): OK. Number words match figures (nine thirty-four = 9:34, nine forty = 9:40, five twenty-nine = 5:29): OK.
- **Spoken-line change (b): package OK; scene.js line 16 still reads "Dark mornings or dark evenings: which bothers you more? Drop your thoughts below."** (Required fix 1). On-screen "Drop your thoughts below 👇" stays via M.closer: OK.
- Caption: no digits (script); has "Drop your thoughts below 👇", "🔗 Link in bio", "🔔 Follow @calgaryinsight for more Calgary stories", "More Calgary stories, studies and analysis: calgaryinsight.ca", #yyc #calgary #yycnow #CalgaryRightNow: OK.
- YouTube title "Calgary Sunrise at 9:34 AM: Mornings Keep Getting Darker | Calgary Right Now #shorts": 84 characters, ends with " | Calgary Right Now #shorts", 9:34 AM matches three sources, "Mornings Keep Getting Darker" is supported by C2 (sunrise later each day until about New Year's) and the video answers it; no "why" promise left: OK.
- Tags: 11, 170 characters, all relevant: OK.
- Closing question neutral and two-sided: OK. Nothing political, no time-zone policy opinion: OK. No person named in any published text or in scene.js (the "Reported to Hassan" note is internal): OK.
- Link HTTP 200, relevant, nothing on the page or its data contradicts the video: OK.
- Hook: kinetic t0 −0.12 makes "YOUR" fully visible at frame 0; "9:34" slams from frame 0; chip at 0.45 s: matches the storyboard.

## Flags

Required (blocking until done; neither changes a fact):
1. **scene.js still carries the removed spoken line.** Line 16: `'Dark mornings or dark evenings: which bothers you more? Drop your thoughts below.'`. The package says this was cut from the narration. scene.js is the script the timing (M.script) and any caption/TTS build reads; leaving it means the render does not match the approved narration, and if the TTS lines are built from it the sentence is spoken again. Change it to `'Dark mornings or dark evenings: which bothers you more?'` and re-measure DURS[5] (the default 4.2 s was sized for the longer line) so the closer still holds about 1.5 s after the voice.
2. **Package on-screen list and storyboard do not cover everything scene.js draws.** Add to the on-screen list (or claims table): S1 chip "SUNRISE · 9:34 AM" (C1) and the extra scene itself; clock readout "9:34 AM → 9:40 AM" (C2); chart tick labels "9:20", "9:30", "9:40" and "5:30", "5:45", "6:00" (C6); calendar page "WEDNESDAY 16 DECEMBER" → "MONDAY 21 DECEMBER" (C7, C4); the three source lines exactly as scene.js writes them. Update the storyboard table and figure-to-claim map to the 10 scenes in scene.js. All these figures are correct, so this is a paperwork fix only.

Advisory (not blocking):
1. Facts are all sound; once fixes 1 and 2 are made no further source checking is needed.
2. Title "Mornings Keep Getting Darker" stays true until about Jan 1 (USNO) / Jan 4 (timeanddate); after that sunrise gets earlier. Fine for a dated Right Now post; do not defend the title in replies after New Year's.
3. "SUNSETS NOW GETTING LATER": true, but at minute resolution sunset sits flat at 17:30 Dec 15–18 (USNO) and 5:30 pm from Dec 17 (timeanddate). If a commenter says "still 5:30", the answer is that the earliest sunsets (5:29) were Dec 8–16 and the clock minute moves again from about Dec 19.
4. Chart tick labels have no AM/PM; the chart titles make the context clear. Optional.
5. Keep round 2's guidance: never call 5:29 the earliest sunset "of the year" (last winter's MST sunsets were 4:29 pm); no time-zone policy replies.
6. /visit/ still shows "Sunset today 4:30 pm (approx.)" for December. Not linked from this post; the site fix is still outstanding.
7. QC still open: no durs.json, cues.json or render in the production folder yet. Check timings, burned-in captions word for word and the 0–2 s hook on the rendered file.

## Required fixes
1. scene.js line 16: drop " Drop your thoughts below." from the last script line; re-measure DURS[5].
2. Package: list every on-screen string scene.js draws (S1 "SUNRISE · 9:34 AM" scene, clock readout, chart tick labels, calendar page words, exact source lines) and update the storyboard / figure-to-claim map to the 10 scenes.

VERDICT: NOT APPROVED

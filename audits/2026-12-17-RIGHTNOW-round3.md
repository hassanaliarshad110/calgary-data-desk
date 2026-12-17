# Fact audit, round 3: 2026-12-17 RIGHTNOW "Enjoy Friday. Snow's in the forecast."

Package: packages/2026-12-17-RIGHTNOW-friday-then-snow.md · Auditor: independent, fresh read of the source · Audit time: Thu Dec 17, 2026, 15:27 to 16:03 ABT (21:27 to 22:03 UTC)

## Verdict: NOT APPROVED

Environment Canada issued a new Calgary forecast at **4:00 PM ABT** while this audit was running. Two figures used in the reel changed: Sunday's high is now minus 3 (the reel says minus 4) and Tuesday's high is now minus 5 (the reel says minus 6). Monday's high is now minus 8, which makes Monday the coldest day in the forecast, so the reel's ending on Tuesday as the cold point no longer fits. Everything else passes.

## Source checked (fresh)
- Evidence URL from citypage_1100ABT_url.txt: https://dd.weather.gc.ca/today/citypage_weather/AB/21/20261217T210126.555Z_MSC_CitypageWeather_s0000047_en.xml. HTTP 200. The file is byte-identical to evidence/citypage_1100ABT.xml (forecast issued 11:00 ABT, file created 15:01 ABT).
- I listed AB/21/, AB/22/ and AB/23/. At 15:28 ABT only the 21Z file existed. I polled until the 22Z file appeared.
- **Newest file checked:** https://dd.weather.gc.ca/today/citypage_weather/AB/22/20261217T220148.940Z_MSC_CitypageWeather_s0000047_en.xml. forecastIssue is "Thursday December 17, 2026 at 16:00 ABT" (22:00 UTC), and xmlCreation is 16:01 ABT. Location: Calgary, s0000047. AB/23/ was empty at 16:02 ABT.
- `<warnings />` is empty in both files, so no warning is in effect for Calgary.

| Period | 11:00 ABT issue (used in the package) | 16:00 ABT issue (newest) | Change |
|---|---|---|---|
| Friday | A mix of sun and cloud. Wind west 30 km/h gusting to 50. High 6. | Mainly sunny. Wind west 30 km/h gusting to 50. High 6. Wind chill minus 9 in the morning. | high unchanged |
| Saturday | A mix of sun and cloud. High zero. | Sunny. High zero. | high unchanged |
| Sunday | Increasing cloudiness. High minus 4. | Increasing cloudiness. High minus 3. | **CHANGED** |
| Sunday night | Snow. Low minus 10. | Snow. Low minus 9. | snow unchanged |
| Monday | Snow. High minus 4. | Snow. High minus 8. | snow unchanged; high now −8 |
| Monday night | Cloudy with 60 percent chance of flurries. Low minus 10. | same | unchanged |
| Tuesday | A mix of sun and cloud. High minus 6. | A mix of sun and cloud. High minus 5. | **CHANGED** |
| Wednesday | A mix of sun and cloud. High plus 1. | Sunny. High plus 4. | (not used) |

I checked the days of the week with Python: Thu Dec 17, Fri Dec 18, Sat Dec 19, Sun Dec 20, Mon Dec 21, Tue Dec 22, Wed Dec 23, 2026.

## Claims

| # | Claim | Result | Notes / correct wording |
|---|---|---|---|
| C1 | Friday high plus six: "+6°C", "FRIDAY'S HIGH · FORECAST", "FRI DEC 18 · HIGH", "FRI +6°", title "+6°C Friday", caption "mild day" | PASS | Still "High 6." Update the evidence quote to the 16:00 issue: "Mainly sunny. Wind west 30 km/h gusting to 50. High 6. Wind chill minus 9 in the morning." The 🌤️ emoji and the sunny sky still fit. |
| C2 | "Saturday's high drops to zero." / "SAT 0°" / "a chilly weekend" | PASS | 16:00 issue: "Sunny. High zero." |
| C3 | "Sunday, minus four." / "SUN −4°" | **FAIL** | The 16:00 issue says "Increasing cloudiness. High minus 3." Correct wording: narration "Sunday, minus three."; S3 bar label "SUN −3°" (scene.js `['SUN', -4, ICE]` becomes `['SUN', -3, ICE]`); burned-in caption the same; claims table "Sunday (Dec 20): Increasing cloudiness. High minus 3." "A chilly weekend" in the caption still passes. |
| C4 | Snow Sunday night and Monday: "SNOW", "SUN NIGHT, DEC 20", "MON DEC 21", "THEN SNOW.", caption, title, first comment | PASS | Sunday night is "Snow. Low minus 9." Monday is "Snow. High minus 8." Monday night is "Cloudy with 60 percent chance of flurries." Update the table's quotes. |
| C5 | "And Tuesday's high is just minus six." / "−6°C" "TUE DEC 22 · HIGH" / "a cold Tuesday" | **FAIL** | The 16:00 issue says "A mix of sun and cloud. High minus 5." Correct wording: "And Tuesday's high is just minus five." / "−5°C" (scene.js S5 `'−6°C'` becomes `'−5°C'`); claims table "High minus 5." "A cold Tuesday" in the caption is still true. See framing item R3. |
| C6 | Days and dates (FRI DEC 18, SUN NIGHT DEC 20, MON DEC 21, TUE DEC 22, ISSUED THU DEC 17), including the thumbnail chip "CALGARY · FRI DEC 18" | PASS | Checked with Python. Both issues are dated Thu Dec 17, so "ISSUED THU DEC 17" and "issued Dec 17, 2026" still hold. |
| C7 | "ENVIRONMENT CANADA", "CALGARY FORECAST", "Environment Canada's Calgary forecast" | PASS | ECCC citypage, location Calgary, s0000047. |
| C8 | "Friday is the mild day" / "Enjoy Friday" | PASS | Under the 16:00 issue, Friday's +6 is still the highest high in the whole forecast (Thu +3 today, Sat 0, Sun −3, Mon −8, Tue −5, Wed +4). It is also the last day above zero before the snow. Update the table's figures. |
| C9 | "Got plans for Friday, Calgary?" / "Ready for the snow? Yes or no?" | PASS | A neutral question that can be answered in one word. |
| C10 | First-comment link https://calgaryinsight.ca/?view=cameras | PASS | HTTP 200 with no redirect. The page contains data-view="cameras". The full UTM link also returns 200. |

## Required fixes
- **R1 (C3):** Sunday's high is now minus 3. Change narration line 2 to "Saturday's high drops to zero. Sunday, minus three." Make the same change in scene.js line 13 and in the burned-in caption. Change the S3 bar to SUN −3 (bar height scales automatically). Update the on-screen text list, the storyboard row S3 ("Sun −3"), C3 in the claims table and the "Why this story" line.
- **R2 (C5):** Tuesday's high is now minus 5. Change narration line 4 to "And Tuesday's high is just minus five." Make the same change in scene.js line 15 and the caption. Change S5 to "−5°C". Update the on-screen text list, C5 and the "Why this story" line.
- **R3 (framing):** In the new issue, Monday's high of minus 8 is the coldest day of the week, and the reel never mentions it. The reel's cold beats run Fri +6 → Sat 0 → Sun −3 → (snow) → Tue −5 and end on Tuesday as the cold payoff. With Monday at −8, Tuesday is a slight warm-up, so leaving out the coldest day while ending on a milder one misrepresents the week. Pick one fix and update C4 or C5:
  - (a) Put Monday's high on the snow beat: "Then snow Sunday night, and Monday's high is just minus eight." Add the chip "MON DEC 21 · HIGH −8°C". Snow may stay drawn because Monday has snow. Tuesday can then be dropped or kept as "Tuesday, minus five."
  - (b) Or replace the S5 Tuesday beat with Monday: "And Monday's high is just minus eight." Use "−8°C" and "MON DEC 21 · HIGH". Snow may be drawn in S5 under this option because Monday has snow. Then change the caption's "and a cold Tuesday" to "and a cold Monday" or drop it.
- **R4 (evidence):** Save the 16:00 ABT file into evidence/ (for example citypage_1600ABT.xml with its URL). Point C1 to C8 at it and quote its wording. Then do the package's pre-post re-check again before scheduling for 19:45: list AB/22/, AB/23/, AB/00/ and AB/01/ UTC for anything newer, and check `<warnings>`.
- After R1 to R3: re-voice the changed lines, re-measure the durations, re-render, and send new stills of S3, S4/S5 and the closing frame for round 4.

## Other checks (all PASS unless noted)
- **Drawn weather vs forecast.** scene.js calls M.weather('snow') in S4 (Sun night/Mon; snow is forecast) and S6 (the closing question over the map, not tied to a day; it pictures the coming snow). snowBank is used only in S4. S0 and the thumbnail use coldBand, not snow. S5 (Tuesday) draws no snow (checked in stills/s5_small.jpg). S2 and S0 draw a sunny gold sky for Friday ("Mainly sunny"). No contradictions.
- **S3 bars.** The values are hard-coded as FRI 6, SAT 0, SUN −4. Bar heights are proportional (46 px per degree) from a dashed 0° line. Only SUN needs to change (R1).
- **Frame 0 (hook_sheet.jpg).** "+6°C" is on screen with "ENJOY" and a fading-in "FRIDAY.". The full hook "ENJOY FRIDAY. THEN SNOW." (4 words) appears by 0.5 s, and the "FRIDAY'S HIGH · FORECAST" chip by 0.5 s. Voice starts at 0.25 s. No logo in the first 3 s. Full frame, nothing boxed.
- **Thumbnail.** Matches frame 0. "+6°C", "FRIDAY'S HIGH · FORECAST" and "CALGARY · FRI DEC 18" are all correct, and the thumbnail is unaffected by the forecast change. No snow drawn. Full bleed.
- **Narration.** `motion/engine/narration_check.py`: OK (6 lines). No digits and no a.m./p.m. The spoken numbers match the on-screen figures as built (after R1 and R2 they must say three and five).
- **Caption.** No digits (scanned). The first line is about the viewer and Friday ("Got plans for Friday, Calgary?"). The closing is "Ready for the snow: yes or no? Drop your thoughts below 👇". calgaryinsight.ca is present. Hashtags are #yyc #calgary #yycweather (the "now" tag) #CalgaryRightNow plus #CalgaryWeather, 5 tags, within the 4 to 5 limit.
- **YouTube title.** "Calgary Weather Forecast: +6°C Friday, Then Snow | Calgary Right Now #shorts" is 76 characters. It is searchable, labelled as a forecast and ends correctly. The title is unaffected by the forecast change. The 10 tags are fine.
- **Closer and length.** M.closer draws the question, "Drop your thoughts below 👇" and "calgaryinsight.ca", held 1.5 s after the voice. The ending is about 3.7 s. No end card. The reel is about 18 to 20 s.
- **Units and safety.** Units are metric (°C). No names of people behind the account; "Hassan" appears nowhere in the package or scene.js. No crime, tragedy or politics; the word "crime" appears only in the internal rotation note.
- **Map attribution.** The "Map data © OpenStreetMap contributors · City of Calgary Open Data" line matches motion/geo/calgary_base.json meta.sources.

## Optional
- O1: Friday now has "Wind chill minus 9 in the morning" and west gusts to 50 km/h. "Enjoy Friday" is fair for the afternoon high. The caption could add "(windy)", but this is not needed.
- O2: The first comment says "before Monday's forecast snow", but snow starts Sunday night. A closer wording is "before the snow forecast for Sunday night and Monday".
- O3: Claims table housekeeping: name the thumbnail chip "CALGARY · FRI DEC 18" in C6's worded column, and put C9 before C10.
- O4: "🔗 Link in bio" also shows in the YouTube description. This was accepted in earlier rounds and on earlier Right Now posts.
- O5: The dd.weather.gc.ca `/today/` paths expire after the day. The local evidence copies are the durable record, so keep them (R4).

Auditor's copy of the 16:00 ABT file (not placed in evidence/; this audit edits no other file): /tmp/claude-0/-home-claude-calgary-data-desk/e8859e42-0cb1-58d8-b6cb-abcefe50cad6/scratchpad/dl/f22.xml

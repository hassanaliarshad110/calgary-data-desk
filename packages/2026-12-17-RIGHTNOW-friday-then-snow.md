# Calgary Right Now · Thu Dec 17, 2026 · Enjoy Friday. Snow's in the forecast.

- Series: Calgary Right Now (PLAYBOOK section 12), slot RIGHTNOW, type right-now
- Kind: 1 (weather that people feel this week: what's coming)
- Platforms: Instagram Reel (normal REEL, Thursday) + YouTube Short. Never Facebook.
- Publish: 19:45 Calgary time, Thu Dec 17, 2026 (section 7 fallback if needed)
- Length target: about 18-21 s, 1080x1920, Kokoro af_heart, data-explainer lead
- Why this story: Environment Canada's Calgary forecast (issued today) has a mild Friday (high plus 6) and then a turn to winter: Saturday high zero, Sunday minus 3, snow Sunday night and Monday, Monday high minus 8 (4:00 PM ABT issue). It is the useful "what's coming" kind the Dec 14 weekly review found works on Instagram ("warm today, storm tomorrow": 1,920 views, 20 shares; "lead with what you can still do / what's coming tomorrow"). CTV News Calgary also ran "Calgary's temperature to plummet over the weekend" last night (not used as a source for any figure).
- Rotation and repeats: the last RIGHTNOW entry (Dec 16, late sunrise) was kind 5, so kind 1 is allowed. No MOMENT has posted today (watch at 10:41: nothing rare; Metricool shows no moment post today) and no weather warning is in effect for Calgary (ECCC citypage: warnings empty). Different event and days from the Dec 10 reel (Dec 10 warmth, Dec 11 storm) and the Dec 14 reel (Dec 14 same-day swing, Dec 15 forecast). No snow-this-weekend topic in the last 14 days in any slot. Not the Lost Capital series. No crime, tragedy, victims or politics.
- Candidates considered: Flames lost 4-3 in overtime in Buffalo Wed Dec 16 (score recaps fell flat per the Dec 14 review); Roughnecks home opener (kind 2, a sign-up/promo style that fell flat); Calgary Winter Market passing 95,000 visitors (kind 3; one newsletter source).

## Narration (as voiced; numbers in words; 6 lines)
0. Enjoy Friday. Snow's in the forecast.
1. Environment Canada's Calgary forecast has a high of plus six on Friday.
2. Saturday's high drops to zero. Sunday, minus three.
3. Then snow, Sunday night and Monday.
4. Monday's high is just minus eight.
5. Ready for the snow? Yes or no?

Hook: line 0 (about 1.8 s; "+6°C" and the first hook word are on screen at frame 0), voice from 0.25 s. Closing: a yes/no question shown big with "Drop your thoughts below 👇" and calgaryinsight.ca, held about 1.5 s. No end card (under 2:00). Narration passes motion/engine/narration_check.py (no digits, no a.m./p.m., no dotted abbreviations); no clock times.

Names (PRONUNCIATION.md): Calgary, Environment Canada (common words). No community, landmark or Indigenous names.

## On-screen text (every word and figure that appears)
- S0 hook (frame 0): big "+6°C" (slamming in) + kinetic hook "ENJOY FRIDAY. THEN SNOW." + chip "FRIDAY'S HIGH · FORECAST"; a cold steel-blue band rises from the bottom of the frame under the gold sky (the colder days coming; no snow is drawn on Friday's sky)
- S1: real Calgary map (city limits, Bow and Elbow rivers, major roads), push-in; chips "ENVIRONMENT CANADA" and "CALGARY FORECAST · ISSUED THU DEC 17"; "N ↑"
- S2: bright sky; counter rolls to "+6°C"; chips "FRI DEC 18 · HIGH" and "FORECAST"
- S3: chip "FORECAST HIGHS"; dashed zero line labelled "0°"; bars revealed one by one: "FRI +6°" (gold, above zero), "SAT 0°" (flat marker on the zero line), "SUN −3°" (ice blue, below zero)
- S4: heavy snow; big "SNOW"; chips "SUN NIGHT, DEC 20", then "MON DEC 21", and "FORECAST"
- S5: steel sky with light snow (Monday: "Snow."), "−8°C" in ice blue, frost creeping in; chips "MON DEC 21 · HIGH" and "FORECAST"
- S6 closer over the night map with snow: "READY FOR THE SNOW? YES OR NO?" "Drop your thoughts below 👇" "calgaryinsight.ca"
- Source line on data scenes (small): S0, S2-S5 "Environment Canada forecast for Calgary · issued Dec 17, 2026"; map scenes (S1, S6) "Map data © OpenStreetMap contributors · City of Calgary Open Data"
- Header from about 3 s: Calgary Insight logo + "Calgary Insight"
- Burned-in captions = narration lines word for word.

## Storyboard and production bible (section 3c)
Visual direction: warm-to-cold. Friday = gold #F2B632 / amber sky with a low sun over a stylised (non-photoreal) skyline silhouette; the weekend and next week = steel #2b3a4f with ice-blue #9fdcff figures, snow and frost. Fira Sans 800/900; numbers huge; skies, maps and charts fill the frame edge to edge, nothing boxed. Continuity: Friday is always gold; cold days and snow always ice blue; map north up. Lead identity Data Explainer (counter slam, kinetic hook, cumulative bars); borrowed: Civic Analyst map with real city limits (where the forecast applies).

| # | Time (approx) | Line | Visual hook / animation | Technique | Sound |
|---|---|---|---|---|---|
| S0 | 0.0-2.2 | 0 | Frame 0: gold sky, "+6°C" already mid-slam (scale 1.14→1); hook punches word by word; a cold steel-blue band rises from the bottom (the turn that's coming; no snow drawn on Friday) | counter slam + kinetic type + colour wipe | impact at 0.03, reverse whoosh, pop |
| S0b | 1.65-3.1 | 0 (cont.) | second shot of the hook (cut at 1.65 s): Friday stays gold on top with "+6°C" and "FRI DEC 18 · HIGH"; a steel half rises from the bottom with snow falling only there, "SNOW" and "SUN NIGHT, DEC 20" (approved strings and claims C1, C4, C6; added at QC so the first cut comes before 2.5 s) | split before/after wipe | whoosh, thud |
| S1 | 3.1-4.9 | 1a | push-in on the real Calgary map; city limits glow gold | map push-in | whoosh, ping |
| S2 | 3.9-6.0 | 1b | sunny sky; counter rolls to +6°C | counter | ticks, pop |
| S3 | 6.0-9.2 | 2 | bars from the zero line, one by one: Fri +6, Sat 0, Sun −3 (cumulative reveal, sky dimming) | comparison bars | pops, thud |
| S4 | 9.2-11.6 | 3 | snow thickens, "SNOW" slams, day chips pop in turn | particles + word slam | wind bed starts, impact |
| S5 | 11.6-14.1 | 4 | steel sky, light snow (Monday), "−8°C" drops in, frost from the edges | number drop + frost | thud |
| S6 | 14.1-end | 5 | question over the night map with snow; YES and NO highlighted; hold ~1.5 s after the voice | closer | resolve |

Cuts every 1.6-3.2 s. Scene lengths come from the measured narration (durs.json).
AI video prompts (kept for a possible paid version; never run here): S0 "A stylised prairie city skyline under a low gold winter sun, first snowflakes drifting in, flat illustration, no people, no logos" · S3 "Three bars rising and falling from a dashed zero line on a dark navy frame, motion graphic" · S4 "Heavy snow over a stylised city at dusk, steel-blue palette" · S5 "Frost creeping in from the edges of a dark blue frame". Image prompts: same, as stills; thumbnail "gold sky, huge +6°C, snow rising from the bottom".
Sound design / cue sheet: cues.json (music bed low; impact at 0.03; whoosh per cut; ping on the map; ticks under the counter; pops on each bar; thud on Sunday's bar; wind bed from S4 to the end; impact on SNOW; thud on −8°C), voice on top, -14 LUFS.
EDL: one scene file (production/2026-12-17-RIGHTNOW-friday-then-snow/scene.js), cuts at the times above; transitions whip/push 0.3 s, dissolve into the closer.
Figure-to-claim map: +6°C / FRIDAY'S HIGH · FORECAST / FRI DEC 18 · HIGH / FRI +6° → C1, C6, C8; FORECAST HIGHS / SAT 0° → C2, C8; SUN −3° → C3, C8; SNOW / SUN NIGHT, DEC 20 / MON DEC 21 / "THEN SNOW." → C4, C6; −8°C / MON DEC 21 · HIGH → C5, C6; ENVIRONMENT CANADA / CALGARY FORECAST · ISSUED THU DEC 17 / source lines → C6, C7.

QC (section 3c gate): see the QC table at the end.

## Instagram caption (also the Metricool post text; YouTube shows it as the description)
Got plans for Friday, Calgary? 🌤️
Friday is the mild day in Environment Canada's forecast. Then it turns colder: a chilly weekend, then snow Sunday night and a cold, snowy Monday.
Ready for the snow: yes or no? Drop your thoughts below 👇
🔗 Link in bio
🔔 Follow @calgaryinsight for more Calgary stories
More Calgary stories, studies and analysis: calgaryinsight.ca

#yyc #calgary #yycweather #CalgaryRightNow #CalgaryWeather

## YouTube
Title: Calgary Weather Forecast: +6°C Friday, Then Snow | Calgary Right Now #shorts
Description: the post text above (Metricool sends one shared text to Instagram and YouTube in the single post the task requires, so "🔗 Link in bio" also appears on YouTube, as on earlier Right Now posts). Its lines after the hook answer the title: Friday is the mild day in Environment Canada's forecast, then colder over the weekend with snow Sunday night and Monday.
Tags (10): Calgary weather, Calgary weather forecast, Calgary forecast, Calgary snow, Calgary snow forecast, Calgary weekend weather, Alberta weather, yyc, Calgary, CalgaryRightNow
Category: EDUCATION · madeForKids false · isAiGeneratedContent false · public · type short

## First comment (Instagram + YouTube)
Text sent as firstCommentText (exactly this one line):
🔗 Check Calgary's traffic cameras before the forecast snow: https://calgaryinsight.ca/?view=cameras&utm_source=social&utm_medium=reel&utm_campaign=calgary_right_now

Link check (not posted): https://calgaryinsight.ca/?view=cameras returned HTTP 200 on Dec 17, 2026 (evidence/calgaryinsight_cameras.html contains data-view="cameras"). No weather-specific page exists on the site; the cameras view is the most specific useful page for a snow commute.

## Thumbnail (1080x1920, matches frame 0)
Full-bleed gold sky with the low sun and skyline silhouette, a cold steel-blue band along the bottom (no snow drawn), huge "+6°C" in white with a dark amber outline, hook "ENJOY FRIDAY. THEN SNOW." above it, chips "FRIDAY'S HIGH · FORECAST" and "CALGARY · FRI DEC 18" under it, small Calgary Insight logo at the top. Hook, number and chips inside the centre 1080x1350.

## Claims table (section 3b)
Evidence folder: production/2026-12-17-RIGHTNOW-friday-then-snow/evidence/ (citypage_1600ABT.xml = ECCC citypage weather for Calgary, site s0000047, forecast issued 4:00 PM ABT Thu Dec 17, 2026, file created 16:01 ABT, URL in citypage_1600ABT_url.txt: the source for every figure; citypage_1100ABT.xml = the earlier 11:00 AM ABT issue, kept for the record). The same forecast is shown on https://weather.gc.ca/en/location/index.html?coords=51.046%2C-114.057. Local time is ABT (Alberta Time, UTC-6).

| # | Claim as worded (narration / screen / caption / title) | Exact figure, unit, period, boundary | Label | Source URL | Where in the source |
|---|---|---|---|---|---|
| C1 | "Environment Canada's Calgary forecast has a high of plus six on Friday." / "+6°C" "FRIDAY'S HIGH · FORECAST" "FRI DEC 18 · HIGH" "FRI +6°" / caption "Friday is the mild day in Environment Canada's forecast" / title "Calgary Weather Forecast: +6°C Friday" | Friday (Dec 18, 2026): "Mainly sunny. Wind west 30 km/h gusting to 50. High 6. Wind chill minus 9 in the morning." | forecast | https://dd.weather.gc.ca/today/citypage_weather/AB/22/20261217T220148.940Z_MSC_CitypageWeather_s0000047_en.xml (also https://weather.gc.ca/en/location/index.html?coords=51.046%2C-114.057) | forecastGroup, period "Friday" |
| C2 | "Saturday's high drops to zero." / "SAT 0°" / caption "Then it turns colder: a chilly weekend" | Saturday (Dec 19): "Sunny. High zero." | forecast | same | period "Saturday" |
| C3 | "Sunday, minus three." / "SUN −3°" / caption "a chilly weekend" | Sunday (Dec 20): "Increasing cloudiness. High minus 3." | forecast | same | period "Sunday" |
| C4 | "Snow's in the forecast." / "Then snow, Sunday night and Monday." / "SNOW" "SUN NIGHT, DEC 20" "MON DEC 21" / hook "THEN SNOW." / caption "snow Sunday night and Monday" / title "Forecast: ... Then Snow" / caption "then snow Sunday night and a cold, snowy Monday" / first comment "before the forecast snow" / S5 light snow on Monday | Sunday night: "Snow. Low minus 9." Monday (Dec 21): "Snow. High minus 8." (Monday night: "Cloudy with 60 percent chance of flurries.") | forecast | same | periods "Sunday night", "Monday" |
| C5 | "Monday's high is just minus eight." / "−8°C" "MON DEC 21 · HIGH" / caption "a cold, snowy Monday" | Monday (Dec 21): "Snow. High minus 8." (the lowest forecast high from Friday to Wednesday) | forecast | same | period "Monday" |
| C6 | Day-to-date chips: FRI DEC 18, SUN NIGHT, DEC 20, MON DEC 21 (S4 and S5), thumbnail "CALGARY · FRI DEC 18"; "ISSUED THU DEC 17" | The forecast was issued Thursday December 17, 2026 at 16:00 ABT ("Tonight" = Thursday night); so Friday = Dec 18, Saturday = Dec 19, Sunday = Dec 20, Monday = Dec 21, 2026 (calendar) | fact | same (forecastGroup dateTime "Thursday December 17, 2026 at 16:00 ABT"); calendar check https://www.timeanddate.com/calendar/?year=2026&country=27 | forecastGroup dateTime |
| C7 | "ENVIRONMENT CANADA" "CALGARY FORECAST" / "Environment Canada's Calgary forecast" | Environment and Climate Change Canada city forecast for Calgary (site s0000047) | fact | same | location/name "Calgary" |
| C8 | "Friday is the mild day" (caption) / "Enjoy Friday" (hook) | Friday's forecast high (6) is the highest in the whole forecast (Sat 0, Sun −3, Mon −8, Tue −5, Wed +4) and the last day above zero before the snow forecast for Sunday night | interpretation of C1-C5 | same | periods Friday-Wednesday |
| C9 | "Got plans for Friday, Calgary?" / "Ready for the snow? Yes or no?" | viewer prompts; neutral yes/no question | n/a | n/a | n/a |
| C10 | First comment link https://calgaryinsight.ca/?view=cameras (traffic cameras view) | HTTP 200 on Dec 17, 2026 | fact | https://calgaryinsight.ca/?view=cameras | data-view="cameras" |

Pre-post re-check (before scheduling): read the newest ECCC Calgary citypage file (any issue after 4:00 PM ABT). Any change to Friday's high, Saturday's or Sunday's high, the snow periods or Monday's high updates the narration, the screen, the caption and this table, with a new audit round. Any weather warning issued for Calgary is noted.

## Audit history
- Round 1 (audits/2026-12-17-RIGHTNOW-round1.md): NOT APPROVED, all 9 claims PASS against the newest issue (11:00 AM ABT); required R1: YouTube title "This Weekend" → "Calgary Weather Forecast: +6°C Friday, Then Snow" (forecast label). Optional items applied: O1 first comment "before Monday's forecast snow" (now in C4); O2 no snow drawn on Friday's sky in S0 or the thumbnail (cold band instead); O3 caption "Then it turns colder"; O4 hook spoken "Snow's in the forecast."; on-screen hook "ENJOY FRIDAY. THEN SNOW."; O5 highlight fix in scene.js. O6 (Link in bio on YouTube) accepted as on earlier Right Now posts.
- Round 2 (audits/2026-12-17-RIGHTNOW-round2.md): NOT APPROVED, all 10 claims PASS (newest issue still 11:00 AM ABT, no warnings); required R1: S5 (Tuesday) drew falling snow, Tuesday's forecast has none → snow removed, cold clear sky with frost. Optional applied: caption emoji 🌤️ (Friday is a mix of sun and cloud), "a chilly weekend" (no repeated "colder"), scene.js comments updated. C10 (first-comment link) added below.
- Round 3 (audits/2026-12-17-RIGHTNOW-round3.md): NOT APPROVED only because ECCC issued its 4:00 PM ABT Calgary forecast during the audit (file created 16:01 ABT): Sunday's high moved minus 4 → minus 3, Tuesday's minus 6 → minus 5, Monday's minus 4 → minus 8; every other claim PASS. Under the task's same-day re-check rule (a changed figure is updated and re-audited), the package now follows the 4:00 PM issue: line 2 "Sunday, minus three"; the Tuesday line is replaced by Monday (R3, coldest forecast high): "Monday's high is just minus eight.", S5 "−8°C" "MON DEC 21 · HIGH" with light snow; caption "then snow Sunday night and a cold, snowy Monday"; first comment "before the forecast snow"; claims cite citypage_1600ABT.xml. Sent to a forecast-change re-audit (round 4).
- Round 4, forecast-change re-audit (audits/2026-12-17-RIGHTNOW-round4.md): APPROVED, 10 claims checked against the 4:00 PM ABT issue (newest at 16:05 ABT, no warnings), no required fixes. Optional notes not applied (to keep the approved wording): "the mild day" stays (Friday's +6 is still the highest high in the forecast); 🌤️ stays.

## QC (section 3c gate)
| Item | Result |
|---|---|
| Hook stills 0.0/0.5/1.0/1.5 s | "+6°C" and "ENJOY" at frame 0; full hook "ENJOY FRIDAY. THEN SNOW." and chip by 0.5 s; voice from 0.25 s; full frame, nothing boxed; no snow on Friday's sky |
| Cuts | 0, 1.65 (hook split added at QC), 3.1, 4.9, 7.1, 10.8, 13.1, 15.3 s; no shot over 3.7 s (the bars scene adds a new bar every ~1.5 s) |
| Contact sheet (16 frames) | final_sheet.jpg: captions = approved narration word for word (checked by script against lines_used.json); every figure = 4:00 PM ABT forecast; bars start at the zero line, to scale; closer with "Drop your thoughts below 👇" + calgaryinsight.ca; no end card |
| Narration | Kokoro af_heart, studio-probe; lines_used.json = sent lines; listen-back mean accuracy 1.0, 0 check lines; one pause closed (line 1, 0.29 s after "forecast"); names heard correctly (Calgary, Environment Canada) |
| Sound / file | -14.6 LUFS; 19.75 s; 1080x1920 H.264 crf 23 + AAC; 4.8 MB |
| Thumbnail | friday-then-snow-thumb.jpg 1080x1920 = frame-0 design; readable at 270 px (thumb_small.jpg); all text inside the centre 1080x1350 |
| Scores | no 0s. Fixes before final: hook split into two shots (first cut was 3.1 s); S0b layout moved clear of the hook and captions |

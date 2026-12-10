# Calgary Right Now · Dec 10, 2026 · Warm today, storm tomorrow

- Series: Calgary Right Now (PLAYBOOK section 12), slot RIGHTNOW, type right-now
- Kind: 1 (weather that people feel today)
- Platforms: Instagram Reel (normal REEL, Thursday) + YouTube Short. Never Facebook.
- Publish: 19:45 Calgary time, Thu Dec 10, 2026 (section 7 fallback if needed)
- Length target: about 21-24 s, 1080x1920, Kokoro af_heart, data-explainer lead
- Why this story: the weather swing every Calgarian will feel in the next 24 hours. Thursday was mild (the airport reached 11.5 °C so far today, preliminary), and Environment Canada has a special weather statement in effect for the City of Calgary: a "potent winter storm" moves through Alberta on Friday, with snow heaviest in the morning commute, strong winds and falling temperatures. Calgary's own forecast for Friday (re-checked 22:01 UTC = 4:01 PM ABT): north wind 50 km/h gusting to 70 diminishing in the afternoon, temperature falling to minus 2 in the afternoon, wind chill minus 10 in the afternoon (the 11:00 AM forecast said steady near minus 1, wind chill minus 11). Reported today by CTV News Calgary ("weather whiplash"), CJWE and Heartland News.
- Rotation and repeats: the last RIGHTNOW entry (Dec 9) was kind 2 (sport), so kind 1 is allowed. No MOMENT has posted today (the moment watch logged "nothing rare so far"). Not a repeat of anything in log.json in the last 14 days: the Dec 6 MOMENT was a chinook jump (overnight warming), a different event; no Friday storm story exists. Not the Lost Capital series. No crime, tragedy, victims or politics.

## Narration (as voiced; numbers in words; 7 lines)
0. Today was the warm one, Calgary.
1. Eleven and a half degrees at the airport so far.
2. Tomorrow, Environment Canada says a winter storm moves through Alberta.
3. Snow is expected to be heaviest in the morning commute, likely under five centimetres.
4. Calgary's forecast: north winds gusting to seventy kilometres an hour.
5. And falling to minus two, with a wind chill of minus ten by afternoon.
6. Ready for it? Yes or no?

Hook: line 0 (about 1.6 s), voice from 0.25 s. Closing: one-word yes/no question shown big with "Drop your thoughts below 👇" and calgaryinsight.ca, held about 1.5 s. No end card (under 2:00). Narration passes motion/engine/narration_check.py (no digits, no a.m./p.m., no dotted abbreviations).

Names (PRONUNCIATION.md): Calgary, Alberta, Environment Canada (common words). No other names.

## On-screen text (every word and figure that appears)
- S0 hook (frame 0): big "11.5°C" (slamming in) + kinetic hook "WARM TODAY. STORM TOMORROW." + chip "SO FAR TODAY · YYC AIRPORT"
- S1: Calgary map (real city limits, rivers, roads), push-in to the airport, pin "CALGARY INT'L AIRPORT", chip "THU DEC 10"
- S2: thermometer (scale −20° to +20°) fills while a counter rolls up to "11.5°C"; chips "SO FAR · PRELIMINARY" and "OBSERVATION"; source line credits NAV CANADA via Environment Canada
- S3: storm clouds roll over the Calgary map from the northwest; chips "FRIDAY · WINTER STORM" and "FORECAST"; small line "Special weather statement in effect for the City of Calgary"
- S4: snow falls over the Deerfoot / Glenmore map with commute traffic dots; chips "HEAVIEST IN THE MORNING COMMUTE" and "FORECAST"
- S5: big "< 5 CM" + "LIKELY · CALGARY" chip + "FORECAST" chip
- S6: wind streaks from the north, "N ↓" arrow, counter rolls up to "70" with "KM/H GUSTS", chips "NORTH WIND · FRIDAY" and "FORECAST"
- S7: "−2°C" big with "FRIDAY AFTERNOON · FALLING TO" and "FORECAST" chips
- S8: "−10" in ice blue with "WIND CHILL · FRIDAY AFTERNOON" and "FORECAST" chips (forecast)
- S9 closer: "READY FOR IT? YES OR NO?" "Drop your thoughts below 👇" "calgaryinsight.ca"
- Source line on data scenes (small): S1-S2 "Observation: NAV CANADA via Environment Canada · Dec 10, 2026"; S3-S8 "Environment Canada forecast and special weather statement · Dec 10, 2026"; map scenes add "Map data © OpenStreetMap contributors · City of Calgary Open Data"
- Evidence chips: S2 "OBSERVATION · PRELIMINARY"; S3-S8 "FORECAST"
- Header from about 3 s: Calgary Insight logo + "Calgary Insight"; map scenes show "N ↑"
- Burned-in captions = narration lines word for word.

## Storyboard and production bible (section 3c)
Visual direction: two palettes that collide. Warm: gold #F2B632 / amber sky gradient for today; storm: steel blue-grey #2b3a4f to navy #0a1628 with ice blue #9fdcff for cold figures. Fira Sans 800/900; numbers huge; full-frame skies and maps to all four edges, no boxed pictures. Continuity: today's 11.5 is always gold; Friday's figures are always ice blue; the map keeps north up.

| # | Time (approx) | Line | Visual hook / animation | Technique | Sound |
|---|---|---|---|---|---|
| S0 | 0.0-1.9 | 0 | Frame 0: warm sky gradient with a drifting sun glow; "11.5°C" already mid-slam (scale 1.25→1); hook punches word by word; chip pops at 0.45 s | counter slam + kinetic type | impact at 0.03, reverse whoosh |
| S1 | 1.9-3.6 | 1a | push-in on the real Calgary map to the airport; gold pin drops; "THU DEC 10" chip | map push-in + pin drop | whoosh, ping |
| S2 | 3.6-5.0 | 1b | thermometer column fills to 11.5 with a counter; evidence chip | thermometer fill + counter | ticks, pop |
| S3 | 5.0-7.6 | 2 | sky darkens left to right; storm cloud band slides in from the northwest across the map; chip "FRIDAY · WINTER STORM" | weather overlay + colour shift | wind bed rises, whoosh |
| S4 | 7.6-9.4 | 3a | snow falls over the map zoomed to Deerfoot/Glenmore with traffic dots crawling | snow particles + traffic | soft wind |
| S5 | 9.4-11.4 | 3b | "< 5 CM" slams in over falling snow | number slam | impact |
| S6 | 11.4-13.9 | 4 | streaks rush down from the north; counter rolls to 70 KM/H; "N ↓" arrow | wind streaks + counter | wind gust, ticks |
| S7 | 13.9-15.8 | 5a | "−2°C" drops in, frost creeping in from the edges | number drop + frost | thud |
| S8 | 15.8-18.4 | 5b | "−10" in ice blue with wind chill chip; snow blowing sideways | number slam | impact |
| S9 | 18.4-end | 6 | question card over the snowy map; "YES or NO?" highlighted; hold ~1.5 s after the voice | closer | resolve |

Cuts every 1.4-2.6 s throughout.
AI video prompts (kept for a possible paid version; never run here): S0 "Warm golden December afternoon sky over a prairie city skyline, stylised flat illustration, slow drift, no people" · S3 "Dark winter storm cloud band rolling over a flat stylised city map from the northwest, motion graphic" · S4 "Light snow over a stylised freeway map at dawn, tiny headlights crawling" · S6 "Wind streaks rushing across a navy frame, motion graphic". Image prompts: same, stills.
Sound design / cue sheet: cues.json (music bed "pulse" low; impact at 0.03; whoosh per cut; ping at the pin; ticks under the counters; wind bed from S3 to the end; impact on "< 5 CM" and "−10"), voice on top, -14 LUFS.
EDL: one scene file, cuts at the times above; transitions whip/push 0.3 s.
Figure-to-claim map: 11.5°C (S0, S2) → C1; THU DEC 10 / airport → C1; FRIDAY · WINTER STORM / special weather statement in effect for the City of Calgary → C2; HEAVIEST IN THE MORNING COMMUTE → C3; < 5 CM LIKELY → C4; 70 KM/H GUSTS, NORTH WIND → C5; −2°C falling to (Friday afternoon) → C6; −10 wind chill by afternoon → C7.
QC table (after render):
| Check | Result |
|---|---|
| Frame 0 | 11.5°C mid-slam and the first hook word on screen at 0.0 s; hook complete by 0.5 s; voice from 0.25 s |
| Cuts | 10 scenes in 27.1 s; cuts 1.2-2.8 s apart (S3 storm roll-in 4.4 s is one continuous move with the sky darkening) |
| Full frame | skies, maps and snow reach all four edges on every scene and the cover; no boxed or framed picture |
| Text sizes | hook 128 px, numbers 250-340 px, chips 40-64 px, captions 46 px |
| Captions | generated from the same 7 lines sent to Kokoro (word for word) |
| On-screen figures | 11.5 (C1), < 5 CM (C4), 70 KM/H (C5), −2°C (C6), −10 (C7); counters roll up from 0 to the audited value, never past it |
| Ending | question line 2.4 s + 1.5 s hold = 3.9 s; no end card |
| Audio | -14.5 LUFS integrated; voice lines -18 LUFS each from the lane |
| Size | 27.1 s, 1080x1920, 5.9 MB |

## Instagram caption
Did you get outside today, Calgary? That was the warm part ☀️
Environment Canada says a winter storm moves through Alberta tomorrow: snow expected during the morning commute, strong north winds and a cold wind chill in the forecast. Allow extra time tomorrow morning.
Ready for it? Yes or no? Drop your thoughts below 👇
🔗 Link in bio
🔔 Follow @calgaryinsight for more Calgary stories
More Calgary stories, studies and analysis: calgaryinsight.ca

#yyc #calgary #yycweather #CalgaryRightNow #ABStorm

## YouTube
Title: Calgary Weather Whiplash: Warm Today, Winter Storm Friday | Calgary Right Now #shorts
Description:
Calgary was mild at the airport on Thursday, but Environment Canada says a winter storm moves through Alberta on Friday.
Snow is expected during the Friday morning commute in Calgary, with strong north winds and a cold wind chill in the forecast, so allow extra time.
More Calgary stories, studies and analysis: https://calgaryinsight.ca/?view=cameras&utm_source=youtube&utm_medium=social&utm_campaign=calgary_right_now
Ready for it? Yes or no? Drop your thoughts below 👇
#CalgaryRightNow
Tags (10): Calgary weather, Calgary storm, Calgary snow, Calgary wind, Alberta winter storm, Calgary forecast, Environment Canada, yyc, Calgary, CalgaryRightNow
Category: EDUCATION · madeForKids false · isAiGeneratedContent false · public

## First comment (Instagram + YouTube)
🔗 Check Calgary's traffic cameras before tomorrow's commute: https://calgaryinsight.ca/?view=cameras&utm_source=<instagram|youtube>&utm_medium=social&utm_campaign=calgary_right_now

## Thumbnail (1080x1920, matches frame 0)
Full-bleed warm-to-storm sky (gold top-left fading to steel blue bottom-right, snow starting at the bottom), huge "11.5°C" in gold with "SO FAR TODAY · YYC AIRPORT" under it, "→ −2°C" in ice blue below with "FRIDAY · FORECAST" under it, hook "WARM TODAY. STORM TOMORROW." in 3 lines, small Calgary Insight logo. All text inside the centre 1080x1350.

## Claims table (section 3b)
| # | Claim as worded (narration / screen / caption / title) | Exact figure, unit, period, boundary | Label | Source URL | Where in the source |
|---|---|---|---|---|---|
| C1 | "Eleven and a half degrees at the airport so far." / "11.5°C" "SO FAR TODAY · YYC AIRPORT" "THU DEC 10" "SO FAR · PRELIMINARY" / "Calgary was mild at the airport on Thursday" / "Warm today" | 11.5 °C maximum so far, Calgary Int'l Airport (CYYC), local day Thu Dec 10, 2026 (ABT, UTC-6: 06Z Dec 10 to 06Z Dec 11), preliminary (max_air_temp_pst1hr at the 19:00 UTC report = 12:00-13:00 ABT; also max past 6 h and past 24 h = 11.5 at 19Z); latest at 15:00 ABT 7.6 °C. Observational data provided by NAV CANADA (SWOB record), published by Environment Canada | fact (preliminary, same-day) | https://dd.weather.gc.ca/today/observations/swob-ml/20261210/CYYC/ (evidence: production/2026-12-10-RIGHTNOW-warm-today-storm-friday/evidence/cyyc_today_so_far.txt, swob_20261210.json); cross-check: https://weather.gc.ca/past_conditions/index_e.html?station=yyc and https://climate.weather.gc.ca/climate_data/hourly_data_e.html?StationID=50430&timeframe=1&Year=2026&Month=12&Day=10 | 2026-12-10-1900-CYYC-MAN-swob.xml elements max_air_temp_pst1hr / pst6hrs / pst24hrs = 11.5 |
| C2 | "Tomorrow, Environment Canada says a winter storm moves through Alberta." / "FRIDAY · WINTER STORM" "Special weather statement in effect for the City of Calgary" / "a winter storm moves through Alberta tomorrow" / "Winter Storm Friday" | ECCC special weather statement issued 4:45 AM ABT Thu Dec 10, 2026, in effect for the City of Calgary: "A potent winter storm will move through Alberta on Friday, bringing snowfall, strong winds and falling temperatures" | fact (official statement; forecast) | https://weather.gc.ca/en/location/index.html?coords=51.05,-114.06 ; https://weather.gc.ca/warnings/report_e.html?ab12 ; news: https://www.ctvnews.ca/calgary/article/potent-winter-storm-triggers-special-weather-statements-for-southern-alberta/ ; https://cjwe.ca/2026/12/10/winter-storm-and-yellow-wind-warnings-to-hit-alberta-qeii-travel-expected-to-be-impacted-friday/ | statement text, first paragraph; "In effect for: City of Calgary" (evidence: alerts_api.json, weather_gc_calgary_page_text_1515.txt) |
| C3 | "Snow is expected to be heaviest in the morning commute" / "HEAVIEST IN THE MORNING COMMUTE" / "snow during the morning commute" | "Along the QE2 corridor, including Calgary, Red Deer, and Edmonton, ... snowfall will be heaviest during the morning commute hours." (Friday) | fact (forecast) | same ECCC statement; https://heartlandnews.ca/2026/12/10/alberta-braces-for-a-rough-friday-as-snow-and-powerful-winds-move-in/ | statement paragraph 2 |
| C4 | "likely under five centimetres" / "< 5 CM" "LIKELY · CALGARY" | "snowfall accumulations will likely be less than 5 cm" along the QE2 corridor including Calgary | fact (forecast) | same ECCC statement; CJWE and Heartland quote the same | statement paragraph 2 |
| C5 | "Calgary's forecast: north winds gusting to seventy kilometres an hour." / "70" "KM/H GUSTS" "NORTH WIND · FRIDAY" / "strong north winds" | Calgary forecast, Friday (issued 22:00 UTC Dec 10): "Wind north 50 km/h gusting to 70 diminishing to 30 gusting to 50 in the afternoon." (statement: strong northwest winds overnight into Friday morning, gusts 70 to 90 km/h through the day) | fact (forecast) | https://weather.gc.ca/en/location/index.html?coords=51.05,-114.06 (Calgary forecast, issued 22:00 UTC = 4:00 PM ABT Dec 10) | Friday period text (evidence: recheck_2201Z/citypage_latest.xml, recheck_2201Z/weather_gc_calgary_page_text.txt) |
| C6 | "And falling to minus two" / "−2°C" "FRIDAY AFTERNOON · FALLING TO" / thumbnail "→ −2°C" | Calgary forecast, Friday (issued 22:00 UTC Dec 10): "Temperature falling to minus 2 in the afternoon." | fact (forecast) | same Calgary forecast page | Friday period text (recheck_2201Z) |
| C7 | "with a wind chill of minus ten by afternoon" / "−10" "WIND CHILL · FRIDAY AFTERNOON" / "a cold wind chill" | Calgary forecast, Friday (issued 22:00 UTC Dec 10): "Wind chill minus 10 in the afternoon." | fact (forecast) | same Calgary forecast page | Friday period text |
| C8 | Caption/description: "Allow extra time tomorrow morning" / "so allow extra time" | statement: "Prepare for quickly changing and deteriorating travel conditions. Allow extra time for travel on Friday." | fact (official advice) | same ECCC statement | final paragraph |
| C9 | "Weather Whiplash" (YouTube title) | CTV News Calgary, Dec 10, 2026: "The next 48 hours will give the term 'weather whiplash' a whole new meaning for much of southern Alberta." | interpretation (attributed framing) | https://www.ctvnews.ca/calgary/article/potent-winter-storm-triggers-special-weather-statements-for-southern-alberta/ | article dek |
| C10 | First-comment link "Check Calgary's traffic cameras before tomorrow's commute" | https://calgaryinsight.ca/?view=cameras (Traffic cameras screen) | link | site source on main: ui/index.html tab data-view="cameras" title "Traffic cameras"; ?view= links used site-wide (web/build_site.py) | n/a |
| C11 | Thumbnail "11.5°C" "SO FAR TODAY · YYC AIRPORT" → "−2°C" "FRIDAY · FORECAST" | as C1 and C6 | fact / forecast | as C1, C6 | as C1, C6 |
| C12 | Hook "Today was the warm one, Calgary." / caption "That was the warm part" / "Warm today" | today's 11.5 so far (C1) vs Friday forecast falling to minus 2 (C6); posted after sunset, so said in the past tense | interpretation | as C1, C6 | as C1, C6 |
| C13 | Map: storm band from the northwest, north wind arrows | statement: strong northwest winds; Calgary forecast: wind north 50 gusting to 70 | fact (forecast) | as C2, C5 | as C2, C5 |
| C14 | "NAV CANADA OBSERVATION VIA ENVIRONMENT CANADA" | SWOB record: "Observational data provided by NAV CANADA" | attribution | evidence swob_20261210.json / dd.weather.gc.ca | SWOB metadata |

## Audit history
- Round 1 (audits/2026-12-10-RIGHTNOW-round1.md): NOT APPROVED. Forecast lines needed attribution/hedging; the hook ("Enjoy today's warmth") and caption would be out of date after sunset; thumbnail needed "so far" and "forecast" labels; credit NAV CANADA for the observation; local time is ABT (UTC-6). All fixed.
- Round 2 (audits/2026-12-10-RIGHTNOW-round2.md): APPROVED, 14 claims, conditional on the pre-post re-check of the statement, the Friday forecast and the airport maximum.
- Pre-post re-check (22:01 UTC, evidence/recheck_2201Z/): statement unchanged (in effect for the City of Calgary, expires 02:45 UTC); airport max so far still 11.5; ECCC's 4:00 PM ABT Calgary forecast changed Friday to "temperature falling to minus 2 in the afternoon, wind chill minus 10 in the afternoon" (was steady near minus 1, wind chill minus 11) and gusts to 70 now diminish in the afternoon. Line 5, S7, S8, thumbnail and C5-C7 updated; round 3 audit.

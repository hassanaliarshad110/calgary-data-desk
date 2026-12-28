# Calgary Right Now · Mon Dec 28, 2026 · "Remember all that snow? Here's what's left."

- Slot: RIGHTNOW · type right-now · **kind 1 (weather people feel today)**. Last RIGHTNOW (Dec 27) was kind 2 (sport), so no repeat of kind. No MOMENT posted today (Dec 28 watch at 10:41: nothing rare).
- Why this story: a week ago today Calgary had its big pre-Christmas dump (the Dec 21 MOMENT reported "more than 30 cm by 6 p.m., preliminary"). Today the final daily total and a week of 6 a.m. snow-depth readings show how fast it went. Materially new evidence (final total, the depth series, today's reading); not a repeat of the Dec 21 moment or the Dec 24 chinook moment. Instagram over-indexes on weather people felt ("did you feel that snow today?" 47,287 FB; Dec 28 review).
- Lead identity: Data Explainer (fast motion graphics), with a Storyteller drone over the drawn downtown for the hook.
- Length target: about 22–25 s. 1080×1920. Kokoro af_heart. No end card.
- Evidence folder: `production/2026-12-28-RIGHTNOW-snow-week-later/evidence/` (fetched today, Dec 28, 2026, between about 15:30 and 15:45 Calgary time; `urls.json` lists the exact URLs). Local time is Alberta Time, UTC-6 (12:00 UTC = 6:00 a.m. local).

## Narration (spoken lines, numbers in words, no "a.m."/"p.m.")
0. Remember all that snow? Here's what's left.
1. A week ago today, thirty-seven point six centimetres fell at the Calgary airport.
2. CTV News called it Calgary's fifth snowiest day on record.
3. By Wednesday morning, eighteen centimetres sat on the ground.
4. This morning, ten centimetres were left.
5. Snow or no snow for New Year's? Drop your thoughts below.

## On-screen text
- S0 (frame 0): "37.6 cm" (huge) with "FELL" under it · hook "HOW MUCH SNOW IS LEFT?" · chip "A WEEK AGO TODAY · CALGARY AIRPORT"
- S1: ruler/gauge fills to "37.6 cm" · chip "MON DEC 21, 2026 · CALGARY INTL AIRPORT" · source line "Environment and Climate Change Canada, daily data, Calgary airport (station CALGARY, Climate ID 3031092)"
- S2: "5TH" · "SNOWIEST DAY ON RECORD" · chip "CTV NEWS, DEC 22, 2026"
- S3–S4: bar chart "SNOW ON THE GROUND · 6 A.M. EACH DAY · CALGARY AIRPORT", bars Dec 21 5, Dec 22 17, Dec 23 18 (highlight "18 cm · WED"), Dec 24 13, Dec 25 12, Dec 26 8, Dec 27 8, Dec 28 10 (highlight "10 cm · TODAY") · chips "6 A.M. TODAY" and "PRELIMINARY · MAY BE REVISED" · source line "ECCC hourly observations (SWOB), CYYC · today's reading preliminary"
- S5 closer: "Snow or no snow for New Year's?" · "Drop your thoughts below 👇" · "calgaryinsight.ca"
- Captions: burned in, built from the narration word for word, one sentence at a time.

## Storyboard (times from the measured narration; lead 0.3 s, gap 0.35 s, tail 1.6 s)
| # | Line | Visual (what moves) | Technique |
|---|---|---|---|
| S0 | 0 | **Visual hook, frame 0:** drone push over the drawn 3D downtown at dusk, heavy snow falling, "37.6 cm FELL" slams in (scale 1.5→1, outBack) with the hook "HOW MUCH SNOW IS LEFT?" already on screen at frame 0; at ~1.2 s the snow thins and the camera keeps pushing (second beat inside the hook) | drone camera, weather particles, number slam |
| S1 | 1 | a giant measuring stick on navy; the white snow column rises from 0 to 37.6 cm with a counter that lands on 37.6; date chip pops at ~1.6 s; snow keeps falling behind | counter, gauge fill |
| S2 | 2 | whip to "5TH" punching in, "SNOWIEST DAY ON RECORD" kinetic text, CTV attribution chip | kinetic type, attribution chip |
| S3 | 3 | push to the bar chart: bars grow left to right for Dec 21 → Dec 23; Dec 23 bar glows gold, label "18 cm · WED" | animated bars |
| S4 | 4 | the remaining bars grow (Dec 24 → 27) shrinking, then today's bar lands with "10 cm · TODAY" slam (chips "6 A.M. TODAY" and "PRELIMINARY · MAY BE REVISED") and a dashed line from the 18 cm bar across to today's bar | bar chart continue, highlight |
| S5 | 5 | closer: one-word question big, "Drop your thoughts below 👇", calgaryinsight.ca, held ~1.6 s after the voice | house closer |
Cuts/visual changes about every 1.5–2.5 s; logo header from ~3 s; no follow pill (under 25 s).

## Production bible (section 3c)
1. **Visual direction and continuity:** house navy (#0b1f3a family) and gold; snow white #ffffff and ice blue #9fd3ff for snow figures; Fira Sans 800–900; full frame edge to edge in every scene and the cover, no boxed pictures (0d rule 7). Same falling-snow particle layer (seed 7) in S0, S1, S2 for continuity; the chart scenes keep a light snow layer at low opacity.
2. **Storyboard:** above.
3. **AI video prompts (not run; for an optional paid version only):** S0 "Aerial dusk drone push toward a stylised Calgary downtown skyline in heavy snowfall, motion-graphics style, no people, 9:16"; S1 "Giant stylised measuring stick filling with white snow against a navy background, clean motion graphics"; S2 "Bold kinetic typography '5TH' punching in over drifting snow"; S3/S4 "Animated bar chart of snow depth shrinking day by day, flat graphics"; S5 "Navy closing card with a bold question".
4. **Image prompts (not run):** cover: "Stylised snowy Calgary skyline at dusk, giant '37.6 cm FELL' and 'HOW MUCH SNOW IS LEFT?' text, navy and gold, full bleed".
5. **Sound design / cue sheet:** `pulse` bed under the voice; impact at 0.0; soft whoosh at each cut; ticks under the gauge counter (S1) and bar growth (S3–S4); pop on "18 cm" and impact on "10 cm"; impact on the closer. `sfx.py mix` to about −14 LUFS.
6. **Edit timeline (EDL):** one scene per narration line via `M.script` (lead .3, gap .35, tail 1.6); transitions whip (S0→S1), whip (S1→S2), push (S2→S3), cut (S3→S4, continuous chart), zoom (S4→S5).
7. **Figure-to-claim map:** 37.6 cm → C1; "A week ago today" / Mon Dec 21, 2026 → C2; "Calgary airport" → C3; "5th snowiest day on record" → C4; 18 cm Wed (Dec 23) 6 a.m. → C5; bar values 5/17/18/13/12/8/8/10 → C6; 10 cm this morning (6 a.m. today, preliminary) → C7.
8. **QC table:** filled after render (stills 0/0.5/1/1.5 s, busiest scenes, closer, contact sheet, cover at 270 px; safe areas and full-frame check; caption = narration; −14 LUFS; duration).
9. **Source credit on screen:** ECCC on S1 and the chart; CTV on S2; "Map data © OpenStreetMap contributors · City of Calgary Open Data · 3D illustration" on S0.

## Instagram caption (section 0d; no numbers)
Noticed your snowbanks shrinking, Calgary? ❄️
A week ago today, Calgary got buried in one of its snowiest days on record. This morning's preliminary reading at the airport showed just over half of Wednesday's snow depth.
Snow or no snow for New Year's? Drop your thoughts below 👇
🔗 Link in bio
🔔 Follow @calgaryinsight for more Calgary stories
More Calgary stories, studies and analysis: calgaryinsight.ca

#yyc #calgary #yycweather #CalgaryRightNow

## YouTube
- Title: `How Much Snow Is Left in Calgary? A Week After the Big Storm | Calgary Right Now #shorts`
- Description:
  A week after 37.6 cm of snow fell at the Calgary airport on Monday, December 21, 2026, the snow on the ground there was down to 10 cm at 6 a.m. on December 28 (preliminary reading, Environment and Climate Change Canada).
  It had been 18 cm on the morning of Wednesday, December 23. CTV News called the storm Calgary's fifth snowiest day on record.
  Snow or no snow for New Year's? Drop your thoughts below 👇
  More Calgary stories, studies and analysis: https://calgaryinsight.ca/?view=videos&utm_source=youtube&utm_medium=social&utm_campaign=calgary_right_now
  Sources: Environment and Climate Change Canada (daily climate data and hourly observations, Calgary airport: station CALGARY, Climate ID 3031092, and CYYC); CTV News (Dec 22, 2026).
  #CalgaryRightNow
- Tags: Calgary, Calgary snow, Calgary weather, yyc, yycweather, snowfall, snow depth, Calgary airport, Calgary snowstorm, CalgaryRightNow
- Category EDUCATION · madeForKids false · isAiGeneratedContent false · public

## First comment (Instagram and YouTube)
🔗 More Calgary weather and stories: https://calgaryinsight.ca/?view=videos&utm_source=instagram&utm_medium=social&utm_campaign=calgary_right_now
(Section 9 default link for weather. Checked today: HTTP 200. Round 1 changed it from our Dec 21 storm story, whose headline "adds 10 to 20 cm" is the day's forecast and would confuse viewers next to 37.6 cm.)

## Thumbnail concept
Full-bleed snowy dusk skyline (same as frame 0), "37.6 cm" huge in white with "FELL" under it, "HOW MUCH SNOW IS LEFT?" in gold, logo small in a corner; text inside the centre 1080×1350.

## Claims table
| # | Claim as worded | Exact figure, unit, period, boundary | Label | Source URL | Where in the source |
|---|---|---|---|---|---|
| C1 | "thirty-seven point six centimetres fell" / on screen "37.6 cm" | Total Snow 37.6 cm on 2026-12-21, station CALGARY (Climate ID 3031092, station ID 50430, at Calgary International Airport) | fact | https://climate.weather.gc.ca/climate_data/bulk_data_e.html?format=csv&stationID=50430&Year=2026&Month=12&Day=1&timeframe=2&submit=Download+Data (human view: https://climate.weather.gc.ca/climate_data/daily_data_e.html?StationID=50430&Year=2026&Month=12) | row "2026-12-21", column "Total Snow (cm)"; saved as evidence/hist_2026_50430.csv |
| C2 | "A week ago today" (spoken on Mon Dec 28) / chip "MON DEC 21, 2026" | storm/snowfall on Monday, Dec 21, 2026 | fact | (1) ECCC daily data as C1; (2) https://www.ctvnews.ca/calgary/article/calgary-weather-mondays-snowstorm-was-calgarys-fifth-snowiest-day-on-record/ ("Monday's snowstorm", published Dec 22, 2026); (3) https://ca.news.yahoo.com/today-calgary-calgarians-digging-snow-130535813.html (Calgary Herald: "heavy snowfall hit Calgary on Monday, December 21, 2026") | C1 row date; CTV headline and date; Herald photo caption |
| C3 | "at the Calgary airport" | the ECCC station is Calgary International Airport (CALGARY INTL A / CYYC) | fact | ECCC daily data as C1 (station 50430, Climate ID 3031092, 51.12 N 114.01 W); SWOB files are station CYYC | station header / file path |
| C4 | "CTV News called it Calgary's fifth snowiest day on record" / on screen "5TH · SNOWIEST DAY ON RECORD · CTV NEWS, DEC 22, 2026" | attribution to CTV's headline | fact (attributed) | https://www.ctvnews.ca/calgary/article/calgary-weather-mondays-snowstorm-was-calgarys-fifth-snowiest-day-on-record/ | headline "Calgary weather: Monday's snowstorm was Calgary's fifth snowiest day on record", Jodi Hughes, Dec 22, 2026 |
| C5 | "By Wednesday morning, eighteen centimetres sat on the ground" / on screen "18 cm · WED" | snow depth 18 cm at 12:00 UTC (6 a.m. local) Wed Dec 23, 2026, CYYC; daily Snow on Grnd 18 cm for 2026-12-23 | fact | https://hpfx.collab.science.gc.ca/20261223/WXO-DD/observations/swob-ml/20261223/CYYC/2026-12-23-1200-CYYC-MAN-swob.xml and ECCC daily data as C1 | SWOB element snw_dpth = 18 cm; CSV row 2026-12-23 "Snow on Grnd (cm)" = 18 |
| C6 | chart bars "SNOW ON THE GROUND · 6 A.M. EACH DAY": Dec 21 5, Dec 22 17, Dec 23 18, Dec 24 13, Dec 25 12, Dec 26 8, Dec 27 8, Dec 28 10 (cm) | snw_dpth in the 12:00 UTC CYYC SWOB report of each day (the corrected report where one exists: Dec 21 COR1 = 5 cm, superseding the original 3 cm; no corrections exist for Dec 22–28) | fact (Dec 28 preliminary) | SWOB files: https://hpfx.collab.science.gc.ca/202612DD/WXO-DD/observations/swob-ml/202612DD/CYYC/2026-12-DD-1200-CYYC-MAN-swob.xml for DD = 22…27; Dec 21: https://hpfx.collab.science.gc.ca/20261221/WXO-DD/observations/swob-ml/20261221/CYYC/2026-12-21-1200-CYYC-MAN-COR1-swob.xml; Dec 28: https://hpfx.collab.science.gc.ca/20261228/WXO-DD/observations/swob-ml/20261228/CYYC/2026-12-28-1200-CYYC-MAN-swob.xml; cross-check: CSV "Snow on Grnd" Dec 21–27 = 5, 17, 18, 13, 12, 8, 8 (all match) | evidence/snow_depth_6am_series.json |
| C7 | "This morning, ten centimetres were left" / on screen "10 cm · TODAY" · "6 A.M. TODAY" · "PRELIMINARY · MAY BE REVISED" | snow depth 10 cm at 12:00 UTC (6 a.m. local) Mon Dec 28, 2026, CYYC; preliminary (not yet in daily climate data). Note: the 6 a.m. reading was 8 cm on Dec 26 and Dec 27; no precipitation was recorded since (0.0 mm in every 6-hour total, no snow in the METARs), so the rise to 10 cm is most likely measurement variation in a preliminary reading; the chart shows it as reported and labels it "PRELIMINARY · MAY BE REVISED" (no cause is given on screen), and the narration only says ten centimetres were left | fact (preliminary) | https://hpfx.collab.science.gc.ca/20261228/WXO-DD/observations/swob-ml/20261228/CYYC/2026-12-28-1200-CYYC-MAN-swob.xml (identical to the dd.weather.gc.ca/today copy) | element snw_dpth = 10 cm |
| C8 | caption "one of its snowiest days on record" | as C4 (fifth snowiest) | fact (attributed) | as C4 | headline |
| C9 | caption "This morning's preliminary reading at the airport showed just over half of Wednesday's snow depth" | 10 cm ÷ 18 cm = 0.56 | fact (arithmetic on C5, C7) | as C5, C7 | — |
| C9b | caption "Noticed your snowbanks shrinking" | airport depth 18 cm (Dec 23) → 10 cm (Dec 28, preliminary) | fact (as C5, C7); question framing | as C5, C7 | — |
| C3b | on-screen source lines name the station "Calgary airport (station CALGARY, Climate ID 3031092)" | ECCC station name for ID 50430 is CALGARY | fact | https://api.weather.gc.ca/collections/climate-stations/items?STN_ID=50430 | STATION_NAME |
| C12 | first comment and YouTube description link https://calgaryinsight.ca/?view=videos (utm) | page loads (HTTP 200) | link check | https://calgaryinsight.ca/?view=videos | — |
| C10 | YouTube description figures (37.6 cm Dec 21; 10 cm 6 a.m. Dec 28, preliminary; 18 cm morning of Wed Dec 23; CTV fifth snowiest) | as C1, C5, C7, C4 | fact | as above | — |
| Q | "Snow or no snow for New Year's?" | opinion question, two-sided | — | — | — |

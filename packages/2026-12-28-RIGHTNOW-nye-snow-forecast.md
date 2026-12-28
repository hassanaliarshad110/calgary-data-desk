# Calgary Right Now · Mon Dec 28, 2026 · "Snow on New Year's Eve? It's in the forecast."

- Slot: RIGHTNOW · type right-now · **kind 1 (weather people will feel this week)**. Last RIGHTNOW (Dec 27) was kind 2 (sport). No MOMENT posted today.
- Candidate 2 of the day: candidate 1 ("Remember all that snow? Here's what's left.", kind 1) was dropped after 3 audit rounds (audits/2026-12-28-RIGHTNOW-snow-week-later-DROPPED.md).
- Why: Environment Canada's Calgary forecast issued for 4:00 this afternoon (posted at 3:32) switched Thursday (New Year's Eve) from "Sunny, high plus 1" (the earlier forecast, issued 17:00 UTC = 11:00 this morning, still live at 21:01 UTC) to "Periods of snow, high minus 3". Thousands of Calgarians will be outside on New Year's Eve (the City's free celebration was covered Dec 15; this is the weather for it, not the event). Instagram over-indexes on weather people are waiting for (snowfall warning 1.5×; "heavy snow is expected tonight" 72,713 FB).
- Not a repeat: no forecast for New Year's Eve in the last 14 days (Dec 17 RIGHTNOW was the Dec 18–20 forecast; Dec 23 was the white Christmas check).
- Lead identity: Data Explainer. 1080×1920, ~22–26 s, Kokoro af_heart, no end card.
- Evidence: `production/2026-12-28-RIGHTNOW-nye-snow-forecast/evidence/` (`urls.json`). Forecast JSON fetched 21:37 UTC (3:37 in the afternoon Calgary time): issue timestamp 2026-12-28T22:00:00Z (4:00 in the afternoon Calgary time, UTC-6), record lastUpdated 21:32:32Z. The forecast must be re-checked right before scheduling; any change → update and re-audit.

## Narration (spoken)
0. Snow on New Year's Eve? It's in the forecast.
1. Environment Canada now calls for periods of snow Thursday, with a high of minus three.
2. More snow Thursday night, with a low of minus five.
3. New Year's Day looks sunny, with a high of zero.
4. Forecasts can change, so check before you head out.
5. Snow for New Year's: love it or hate it? Drop your thoughts below.

## On-screen text
- S0 (frame 0): "HIGH −3°" huge (over a snowy daytime skyline) with snowflakes · hook "SNOW ON NEW YEAR'S EVE?" · chip "THU DEC 31 · CALGARY FORECAST"
- S1: three forecast cards: "WED · SUNNY · HIGH −1°", "THU · NEW YEAR'S EVE · PERIODS OF SNOW · HIGH −3°" (highlighted, light snow falling on it), "FRI · NEW YEAR'S DAY · SUNNY · HIGH 0°" · source line "Environment and Climate Change Canada, Calgary forecast issued Mon Dec 28, 2026, 4:00 p.m."
- S2: night skyline with snow · "THU NIGHT" · "PERIODS OF SNOW" · "LOW −5°"
- S3: sunny morning skyline · "FRI · JAN 1, 2027" · "SUNNY" · "HIGH 0°"
- S4: "FORECASTS CAN CHANGE" · "Check before you head out" · chip "ISSUED MON DEC 28, 4:00 P.M."
- S5 closer: "Snow for New Year's: love it or hate it?" · "Drop your thoughts below 👇" · "calgaryinsight.ca"
- Burned-in captions = narration word for word, one sentence at a time.

## Storyboard (times from measured narration; lead .3, gap .35, tail 1.6)
| # | Line | Visual (what moves) | Technique |
|---|---|---|---|
| S0 | 0 | **Visual hook, frame 0:** drone push over the drawn 3D downtown on a grey snowy day, light snow falling, "HIGH −3°" slams in (1.5→1, outBack), hook "SNOW ON NEW YEAR'S EVE?" on screen from frame 0; at ~1.2 s the camera keeps pushing and the THU DEC 31 chip pops (second beat inside the hook); snow stays light (forecast says periods of snow, no amount) | drone camera, weather particles, number slam |
| S1 | 1 | the three day cards slide in left to right (0.2 s apart); THU card scales up and gets light snow | animated cards / timeline |
| S2 | 2 | whip to the drawn night skyline in falling snow (drone orbit), "LOW −5°" counter rolls down to −5 | drone camera, counter, snow particles |
| S3 | 3 | push to a sunny morning: sun rises, "HIGH 0°" slams | weather, slam |
| S4 | 4 | "FORECASTS CAN CHANGE" kinetic type punching in word by word over drifting snow, update chip pops | kinetic type |
| S5 | 5 | house closer, held ~1.6 s after the voice | closer |
Visual change every 1.5–2.5 s; header from ~3 s; no follow pill (under 25 s, or at midpoint if over).

## Production bible (section 3c)
1. **Look/continuity:** navy/gold house palette, ice blue #9fd3ff for cold figures, white snow particles (seed 7) in S0–S2; Fira Sans 800–900; full frame edge to edge, no boxed pictures (cards sit over a full-bleed sky, never a framed picture).
2. **Storyboard:** above.
3. **AI video prompts (not run):** S0 "Grey-day aerial push toward a stylised Calgary skyline in light snowfall, motion graphics, 9:16"; S1 "Three flat weather cards sliding in, middle card turns snowy"; S2 "Stylised snowy night skyline, slow orbit"; S3 "Sun rising over a stylised snowy skyline"; S4 "Bold kinetic text over drifting snow"; S5 "Navy closing card".
4. **Image prompt (not run):** cover "Snowy grey-day Calgary skyline, giant 'HIGH −3°' and 'SNOW ON NEW YEAR'S EVE?', navy and gold, full bleed".
5. **Sound cue sheet:** `pulse` bed; impact 0.0; whoosh each cut; ticks under card slide and counter; pop on THU highlight; ticks under the −5° counter; impact on the closer; `sfx.py mix` to −14 LUFS.
6. **EDL:** one scene per line via `M.script`; transitions whip, push, whip, push, zoom.
7. **Figure-to-claim map:** HIGH −3° / periods of snow Thu → C1, C2; Thu = Dec 31 = New Year's Eve → C3; Wed sunny −1° → C4; Thu night periods of snow, low −5° → C5; Fri Jan 1 2027 sunny high 0° → C6; "issued Mon Dec 28, 4:00 p.m." → C7; "now calls for" (changed from earlier issue) → C8.
8. **QC table:** after render.
9. **Credits on screen:** ECCC on S1–S4; "Map data © OpenStreetMap contributors · City of Calgary Open Data · 3D illustration" on S0, S2, S3.

## Instagram caption (no numbers)
Planning to be out on New Year's Eve, Calgary? ❄️
Environment Canada's latest forecast calls for periods of snow on New Year's Eve, then a sunny New Year's Day. Forecasts can change, so check before you go.
Snow for New Year's: love it or hate it? Drop your thoughts below 👇
🔗 Link in bio
🔔 Follow @calgaryinsight for more Calgary stories
More Calgary stories, studies and analysis: calgaryinsight.ca

#yyc #calgary #yycweather #CalgaryRightNow

## YouTube
- Title: `Will It Snow on New Year's Eve in Calgary? The Forecast | Calgary Right Now #shorts`
- Description:
  Environment Canada's Calgary forecast, issued at 4:00 p.m. Calgary time on Monday, December 28, 2026, calls for periods of snow on Thursday, December 31 (New Year's Eve), with a high of −3 °C, and periods of snow Thursday night with a low of −5 °C.
  New Year's Day (Friday, January 1, 2027) is forecast to be sunny with a high of 0 °C. Forecasts can change, so check the latest forecast before you head out.
  Snow for New Year's: love it or hate it? Drop your thoughts below 👇
  More Calgary stories, studies and analysis: https://calgaryinsight.ca/?view=videos&utm_source=youtube&utm_medium=social&utm_campaign=calgary_right_now
  Source: Environment and Climate Change Canada, Calgary city forecast.
  #CalgaryRightNow
- Tags: Calgary, Calgary weather, Calgary forecast, New Year's Eve, Calgary snow, yyc, yycweather, New Year's Day, Environment Canada, CalgaryRightNow
- Category EDUCATION · public · madeForKids false · isAiGeneratedContent false

## First comment (Instagram and YouTube)
🔗 More Calgary weather and stories: https://calgaryinsight.ca/?view=videos&utm_source=instagram&utm_medium=social&utm_campaign=calgary_right_now
(Section 9 default link for weather; HTTP 200 checked today.)

## Thumbnail
Full-bleed snowy grey-day skyline (frame 0), "HIGH −3°" huge, "SNOW ON NEW YEAR'S EVE?" in gold, small logo; inside the centre 1080×1350.

## Claims table
| # | Claim as worded | Exact figure, unit, period, boundary | Label | Source URL | Where in the source |
|---|---|---|---|---|---|
| C1 | "Environment Canada now calls for periods of snow Thursday" (hook line 0: "Snow on New Year's Eve? It's in the forecast.") / "PERIODS OF SNOW" on the THU card | Thursday: "Periods of snow. High minus 3." | forecast (attributed) | https://api.weather.gc.ca/collections/citypageweather-realtime/items/ab-52?f=json&lang=en (ECCC city page ab-52 = Calgary; human page https://weather.gc.ca/en/location/index.html?coords=51.046,-114.058) | forecastGroup.forecasts, period "Thursday", textSummary |
| C2 | "with a high of minus three" / "HIGH −3°" (S0, THU card, cover) | Thursday high −3 °C | forecast | as C1 | Thursday temperatures, class high = −3 |
| C3 | hook "Snow on New Year's Eve?" + "Thursday" / chip "THU DEC 31" / card "THU · NEW YEAR'S EVE" | Thursday of this week = Dec 31, 2026 (today is Monday Dec 28, 2026) | fact (calendar) | calendar (Dec 31, 2026 is a Thursday); City of Calgary New Year's Eve page names Dec. 31, 2026 as New Year's Eve: https://www.calgary.ca/events/new-years-eve.html; ECCC "Thursday" in the Mon Dec 28 issue = Dec 31 | — |
| C4 | on screen "WED · SUNNY · HIGH −1°" | Wednesday: "Sunny. High minus 1." | forecast | as C1 | period "Wednesday" |
| C5 | "More snow Thursday night, with a low of minus five" / "THU NIGHT · PERIODS OF SNOW · LOW −5°" | Thursday night: "Periods of snow. Low minus 5." | forecast | as C1 | period "Thursday night" |
| C6 | "New Year's Day looks sunny, with a high of zero" / "FRI · JAN 1, 2027 · SUNNY · HIGH 0°" / card "FRI · NEW YEAR'S DAY · SUNNY · HIGH 0°" | Friday: "Sunny. High zero." Friday = Jan 1, 2027 (calendar; ECCC "Friday" in the Mon Dec 28 issue) | forecast | as C1 | period "Friday" |
| C7 | chip/source "issued Mon Dec 28, 4:00 p.m." / YouTube "issued at 4:00 p.m. Calgary time on Monday, December 28, 2026" | forecastGroup.timestamp 2026-12-28T22:00:00Z = 4:00 p.m. at UTC-6 (the issue time weather.gc.ca shows; the record itself was posted at lastUpdated 21:32:32Z) | fact | as C1 | properties.forecastGroup.timestamp |
| C8 | "now calls for" (the forecast changed) | the earlier issue (forecastGroup.timestamp 2026-12-28T17:00:00Z = 11:00 a.m.; record fetched with lastUpdated 21:01:48Z) said Thursday "Sunny. High plus 1." | fact | as C1 (earlier copy saved as evidence/citypage_ab52_2101Z_earlier.json) | Thursday textSummary in the earlier copy |
| C9 | "Forecasts can change, so check before you head out" | advice; supported by C8 | — | — | — |
| C10 | IG caption: "latest forecast calls for periods of snow on New Year's Eve, then a sunny New Year's Day" | as C1, C6 | forecast (attributed) | as C1 | — |
| C11 | First comment / description link https://calgaryinsight.ca/?view=videos (utm) | HTTP 200 | link check | https://calgaryinsight.ca/?view=videos | — |
| Q | "Snow for New Year's: love it or hate it?" | opinion question, two-sided | — | — | — |

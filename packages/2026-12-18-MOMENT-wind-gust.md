# 2026-12-18 MOMENT: 88.6 km/h gust at the Calgary airport

Same-day moment (PLAYBOOK section 9). Trigger: a **gust of 80 km/h or more** at the Calgary airport (CYYC). Lead identity: Data Explainer; direction: calgary-motion-director; production: calgary-insight-video-explainer.

## Detection (16:41 check, Dec 18, 2026; Calgary = Alberta Time, UTC−6 all year since Nov 1, 2026)
- ECCC SWOB, CYYC: `max_wnd_gst_spd_10m_pst10mts` 84.6 km/h (21:49Z special) and **88.6 km/h** (22:00Z = 4:00 p.m.; the field covers the previous 10 minutes). METAR CYYC 182200Z: 31033G**48KT** (48 kt = 88.9 km/h; SWOB's 88.6 is the figure used).
- Same hour (file 22:00Z): `max_air_temp_pst1hr` 7.0 °C, `min_air_temp_pst1hr` 1.3 °C, `air_temp` at 22:00Z 1.3 °C (6.3 at 21:00Z, 4.9 at 21:49Z), so the high came first.
- Weather reported at 21:49Z: METAR SPECI CYYC 182149Z "-SN BLDU" = light snow, blowing dust.
- History: ECCC daily data, "Spd of Max Gust (km/h)", every Dec 18, 1955–2025 (71 years, none missing): only 1965 (92) is above 88.6; next 1990 (87), 1966 (85), 2006 (83). "<31" in 20 of those years means under 31 km/h.
- Not claimed: strongest of the year, season or month (Apr 24, 2026 had 105; Dec 17, 2025 had 91), "strongest gust today" (several SWOB hours carry no gust value), damage, or cause.
- ECCC alerts for Calgary: 0. Traffic incidents so far 22 (full-day median 22, p99 52): not rare. High 7.0 °C: not top 5 for the date.

## Hooks considered
1. "Eighty-eight point six kilometres an hour. That gust hit the Calgary airport just before four this afternoon." (chosen)
2. "Seven degrees. Then one. In under an hour."
3. "Did your windows rattle today?"

## Narration (Kokoro af_heart)
| # | Line |
|---|---|
| L0 | Eighty-eight point six kilometres an hour. That gust hit the Calgary airport just before four this afternoon. |
| L1 | In that same hour, the temperature fell from seven degrees to one point three, with light snow and blowing dust. |
| L2 | In daily gust records back to nineteen fifty-five, only one December eighteenth was stronger: ninety-two, in nineteen sixty-five. Today's reading is preliminary. |
| L3 | Were you inside or outside when it hit? |

## On-screen text
- S0: "88.6" + "KM/H" at frame 0 over a moving drone view of downtown with wind-driven streaks; chip "CALGARY AIRPORT · JUST BEFORE 4 P.M."; then a wind gauge (0–120 km/h) whose needle lands on 88.6, chip "GUST, DEC 18, 2026". Source line.
- S1: full-frame sky going from mild to grey; thermometer falls from 7.0° to 1.3°; "7.0°" then "1.3°"; chip "SAME HOUR: 3 TO 4 P.M."; chips "LIGHT SNOW", "BLOWING DUST". Source line.
- S2: title "STRONGEST GUST, EVERY DEC 18"; sub "Calgary airport · 1955 to 2026 · one dot = one year"; y-axis 0–100 km/h; years listed as under 31 km/h shown as hollow dots at the bottom with label "○ under 31 km/h (no exact value)"; labels "1965: 92" and "TODAY SO FAR: 88.6"; chip "PRELIMINARY". Source line.
- S3 closer: "Were you inside or outside when it hit?" + "Drop your thoughts below 👇" + calgaryinsight.ca. No end card.
- Overlay: logo header from 3 s, burned-in captions, follow pill only if over 25 s.
- Sources shown: S0/S1 "Environment Canada hourly observations (data: NAV CANADA), Calgary Intl A, Dec 18, 2026 · preliminary"; S1 also "weather: airport METAR 21:49 UTC"; S2 "Environment Canada daily climate data, Calgary Intl A, 1955–2025; today: hourly observation, preliminary"; S0 map credit "Map data © OpenStreetMap contributors · City of Calgary Open Data · illustration".

## Production bible
1. Look: house navy/gold, ice blue for cold, white streaks; full frame, nothing boxed.
2. Storyboard/techniques: S0 drone + number slam, cut to dial gauge; S1 thermometer drop with wind-blown snow and dust; S2 one-dot-per-year reveal; S3 closer.
3. Visual hook: frame 0 drone already moving, streaks flying, "88.6" on screen; gauge needle whips up. Thumbnail matches.
4. AI prompts (not run): S0 "aerial of Calgary downtown, grey winter afternoon, snow streaking sideways, 4 s"; S1 "blowing dust and light snow across an airfield, 4 s, no people"; S2/S3 graphics only.
5. Sound: pulse bed under voice; wind bed S0–S1; impact at 0, whooshes at cuts, ticks under the dots, pop on 1965 and today, impact on closer; −14 LUFS.
6. Timeline: from durs.json via M.script (lead .3, gap .35, tail 1.6).
7. Figures to claims: 88.6 → C1; 4 p.m. → C2; 7.0/1.3 → C3; snow/dust → C4; dots, 92, 1965 → C5; preliminary → C6.
8. QC: hook stills, busiest scenes, closer, contact sheet, loudness.

## Captions (no numbers)
```
Did you hear that wind this afternoon, Calgary? 💨
A powerful gust hit the airport in the same hour the temperature dropped fast, with light snow and blowing dust.
Were you inside or outside? Drop your thoughts below 👇

🔗 Link in the first comment (Instagram: link in bio)
🔔 Follow @calgaryinsight for more Calgary stories
More Calgary stories, studies and analysis: calgaryinsight.ca

#Calgary #yyc #yycweather #yycnow #CalgaryInsightMoments
```
YouTube title: `Calgary Wind Today: 88.6 km/h Gust at the Airport (Dec 18) | Calgary Moments #shorts`
First comment: `🔗 Every Calgary Insight video, with the data: https://calgaryinsight.ca/?view=videos&utm_source=social&utm_medium=social&utm_campaign=moment_wind_dec18`

## Thumbnail
1080×1920 full-bleed grey-navy sky with streaks and downtown skyline drawn by the engine; "88.6" huge, "KM/H GUST" gold, "CALGARY, TODAY" white; small logo. 

## Method and limitations
SWOB values are real-time and not quality controlled; ECCC's daily value may differ slightly (daily gusts are published in whole km/h). The daily gust list is for the airport only (stations 2205 to 2012 and 50430 from 2012). Some daily values carry ECCC's "E" (estimated) flag, e.g. 2006 and 1999; the ranking does not depend on them. The comparison is of one measured gust today against each year's daily peak, so it holds even if a stronger gust is recorded later today.

## Claims table
| # | Claim as worded | Exact figure | Label | Source URL | Where / saved file |
|---|---|---|---|---|---|
| C1 | "Eighty-eight point six kilometres an hour… That gust hit the Calgary airport" / "88.6 KM/H", gauge | 88.6 km/h | fact (preliminary) | https://dd.weather.gc.ca/today/observations/swob-ml/20261218/CYYC/ | 2026-12-18-2200-CYYC-MAN-swob.xml `max_wnd_gst_spd_10m_pst10mts`; metar.txt 182200Z G48KT |
| C2 | "just before four this afternoon" / "JUST BEFORE 4 P.M." | 10 minutes to 22:00Z = 3:50–4:00 p.m. at UTC−6 | fact | same; time zone: https://www.culturealberta.com/articles/alberta-time-is-official-bill-31-ends-clock-changes-for-good-in-alberta | same file |
| C3 | "In that same hour, the temperature fell from seven degrees to one point three" / "7.0°", "1.3°", "SAME HOUR: 3 TO 4 P.M." | max 7.0, min 1.3 in the hour to 22:00Z; spot 1.3 at 22:00Z | fact (preliminary) | same as C1 | same file, `max_/min_air_temp_pst1hr`, `air_temp` |
| C4 | "with light snow and blowing dust" / "LIGHT SNOW", "BLOWING DUST" | SPECI CYYC 182149Z: -SN BLDU (3:49 p.m.) | fact | https://aviationweather.gov/api/data/metar?ids=CYYC&hours=16&format=raw | metar.txt |
| C5 | "In daily gust records back to nineteen fifty-five, only one December eighteenth was stronger: ninety-two, in nineteen sixty-five" / S2 dots and labels | Dec 18 daily peak gusts 1955–2025, 71 of 71 years (20 of them listed as "<31"); >88.6 only 1965 (92) | fact (simple count) | https://climate.weather.gc.ca/climate_data/bulk_data_e.html?format=csv&stationID=2205&Year=1965&Month=12&Day=18&timeframe=2&submit=Download+Data (other years: change Year; stationID 50430 from 2012) | gust_daily_all_years.json, evidence_gust.json |
| C6 | "Today's reading is preliminary" / "PRELIMINARY" | real-time SWOB, not quality controlled | fact | same as C1 | — |
| CAP | caption and title wording | as C1–C4 | fact | as above | — |
| Q | "Were you inside or outside when it hit?" | neutral question | not a claim | — | — |

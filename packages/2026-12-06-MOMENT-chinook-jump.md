# 2026-12-06 MOMENT: "Minus seven point six after midnight. Plus eight by nine this morning."

Same-day moment (PLAYBOOK section 9). Trigger: a **chinook rise of 15 °C or more within 24 h** at the Calgary airport (CYYC): lowest hourly minimum −7.6 °C (hours 01:00–03:00, Calgary time) to highest hourly maximum +8.0 °C (hour 08:00–09:00), a rise of 15.6 °C, with the wind turning west and humidity collapsing. Lead identity: Data Explainer (calgary-data-explainer), direction from calgary-motion-director, production from calgary-insight-video-explainer.

## Detection (run at about 10:45 Calgary time, Dec 6, 2026; Calgary = MST, UTC−7)
- ECCC MSC SWOB-ML hourly observations, CYYC (`-MAN-swob.xml`), files 08Z–16Z Dec 6 (= Calgary 01:00–09:00; each file's max/min covers the hour ending at the file time):
  - hourly min −7.6 °C in the 09Z and 10Z files (hours 01:00–02:00 and 02:00–03:00 Calgary time)
  - hourly max +8.0 °C in the 16Z file (hour 08:00–09:00 Calgary time); spot reading 7.8 °C at 16:00Z
  - rise 8.0 − (−7.6) = **15.6 °C**, low and high at most 8 hours apart
  - relative humidity 65 % (10Z), 66 % (11Z = 04:00) → 13 % (16Z = 09:00)
  - 2-min average wind direction 183–194° (south) at 10Z–12Z → 275–283° (west) at 13Z–16Z; speed 5.8–10.1 → 18.7–25.6 km/h; 10-min gusts 31.7–38.2 km/h at 13Z–16Z
  - Later special observation 16:13Z (09:13): 1.4 °C, wind 195°, humidity 37 % (the chinook edge retreated). Not used in the video; the video reports only the overnight-to-9 a.m. jump, which is fixed.
- ECCC alerts (api.weather.gc.ca, Calgary bbox): 0 alerts. Traffic incidents today so far: 4 (365-day max 110, p99 58): not rare. News search: nothing else rare.
- Decision (python): rise 15.6 °C ≥ 15 °C → qualifies. Not claimed as a record: a Dec 6 daily range of 15.6 °C or more happened in 20 of 100 years (1926–2025), and today's 8.0 °C so far ranks 19th for the date. The video therefore explains the chinook, with no rarity claim.
- Evidence: `production/2026-12-06-MOMENT-chinook-jump/evidence_chinook.json` (summary + every hourly value), `cyyc_swob_2026-12-06.json` (all parsed SWOB files), `eccc_alerts_calgary_2026-12-06_1641Z.json`, `eccc_dec06_1926_2025.json`, `traffic_latest_2026-12-06.json`.

## Hooks considered
1. "Minus seven point six after midnight. Plus eight by nine this morning." (chosen: two numbers everyone felt, no rounding up)
2. "Calgary changed seasons before breakfast."
3. "Fifteen degrees in one morning."

## Narration (Kokoro af_heart; numbers in words)
| # | Line |
|---|---|
| L0 | Minus seven point six after midnight. Plus eight by nine this morning. |
| L1 | That's a jump of fifteen point six degrees within eight hours at the Calgary airport. These are preliminary readings, published by Environment Canada. |
| L2 | As it warmed, the wind swung from the south to the west, and the air dried out. Humidity fell from sixty-six percent to thirteen. |
| L3 | That's the signature of a chinook: a warm, dry, gusty west wind coming down off the Rockies. |
| L4 | Did you feel it this morning? Yes or no? |

## On-screen text (by scene)
- S0 (hook, frame 0): night drone over the real downtown; "−7.6°" (ice blue) slams in at 0.0 s with chip "AFTER MIDNIGHT · CALGARY AIRPORT"; at the word "Plus" a white flash and whip to a sunlit morning view, "+8.0°" (orange) slams in with chip "BY 9 A.M.". Source: "ECCC MSC Datamart hourly observations (data: NAV CANADA), Calgary Intl A (CYYC), Dec 6, 2026 · preliminary"; map credit.
- S1 (the jump): "CALGARY AIRPORT · DEC 6 · 12 A.M.–9 A.M." title; nine hourly range bars (each hour's min to max, °C) on a −10…+10 axis with a 0° line, drawing left to right: 00–01 −5.6…−4.0; 01–02 −7.6…−5.0; 02–03 −7.6…−5.0; 03–04 −7.4…−3.6; 04–05 −4.7…1.8; 05–06 −0.7…4.0; 06–07 4.0…4.9; 07–08 4.5…5.8; 08–09 6.0…8.0. Bracket from the −7.6 low to the 8.0 high with "+15.6°" and chip "WITHIN 8 HOURS"; chip "PRELIMINARY".
- S2 (why): compass rose, arrow swings from S (≈190°) to W (≈280°), label "WIND: SOUTH → WEST"; humidity gauge drains "66% → 13%" with "HUMIDITY" label.
- S3 (what it is): cross-section drawing: Rocky Mountains silhouette on the left, Calgary skyline on the right, warm air arrows pouring down the eastern slope onto the city, a chinook arch cloud; kinetic "CHINOOK"; sub "warm · dry · gusty · westerly". Source: "The Canadian Encyclopedia, 'Chinook'".
- S4 (closer): "Did you feel it this morning? Yes or no?" + "Drop your thoughts below 👇" + calgaryinsight.ca. No end card (under 2:00).
- Overlay: logo header from ~3 s; burned-in captions; follow pill at the midpoint if the reel runs over 25 s.

## Production bible (motion director)
1. Visual direction: house navy/gold; ice blue #9fd3ff for cold, warm orange #ff7a3d for warm; one look.
2. Storyboard / techniques: S0 drone push + counter slam + before/after flash (night → morning); S1 range-bar chart with bracket reveal; S2 rotating compass arrow + draining gauge; S3 drawn cutaway cross-section with flowing arrows and arch cloud; S4 closer. Techniques: drone camera, counter slam, before/after, chart reveal, cutaway diagram, gauge.
3. Visual hook: frame 0 already moving (drone push) with "−7.6°" on screen at 0.0 s; flip to "+8.0°" by about 1.8 s. Thumbnail repeats the design.
4. AI video prompts (not run): S0 "night aerial of Calgary downtown under frost, then dawn light and a chinook arch over the mountains, 4 s, no people"; S3 "wide shot of a chinook arch cloud over the Rockies from Calgary, 4 s".
5. Sound: music bed under voice; impact at frame 0, whoosh at the flip and at each cut, ticks under the bar draw, pop on "+15.6°", wind swoosh under S3, impact on the closer; `sfx.py mix` to about −14 LUFS.
6. Edit timeline: scene lengths from `durs.json` via `M.script` (lead 0.3 s, gap 0.35 s, tail 1.6 s).
7. Figure-to-claim map: −7.6°, +8.0°, bars, "+15.6°", "WITHIN 8 HOURS" → C1–C3; "PRELIMINARY" → C4; wind and humidity → C5–C6; chinook description → C7.
8. QC: stills at 0, 0.5, 1.0, 1.5 s, busiest scenes, closer; contact sheet; loudness.

## Captions (no numbers)
```
Freezing overnight, mild by breakfast: hello, chinook 🌬️
The wind turned west, the air dried out and the temperature shot up at the Calgary airport this morning.
Did you feel it? Yes or no? Drop your thoughts below 👇

🔗 Link in the first comment (Instagram: link in bio)
🔔 Follow @calgaryinsight for more Calgary stories
More Calgary stories, studies and analysis: calgaryinsight.ca

#Calgary #yyc #yycweather #Chinook #CalgaryInsightMoments
```
YouTube Short title: `Calgary airport jumped 15.6°C by 9 a.m.: a chinook | Calgary Moments #shorts`
First comment: `🔗 Every Calgary Insight video, with the data: https://calgaryinsight.ca/?view=videos&utm_source=social&utm_medium=social&utm_campaign=moment_chinook_dec6`

## Thumbnail concept
1080×1920 navy; centre 1080×1350: "−7.6°" ice blue → arrow → "+8.0°" orange, huge; "CHINOOK" white Fira Sans 900; "BY 9 A.M." gold; mountain silhouette and arch cloud at the bottom; logo small top-left.

## Method and limitations
- Data: ECCC Meteorological Service of Canada SWOB-ML hourly observations for Calgary Intl A (CYYC), Datamart https://dd.weather.gc.ca/today/observations/swob-ml/20261206/CYYC/ , fields `max_air_temp_pst1hr`, `min_air_temp_pst1hr`, `rel_hum`, `avg_wnd_dir_10m_pst2mts`, `avg_wnd_spd_10m_pst2mts`, `max_wnd_gst_spd_10m_pst10mts`. These are real-time, unquality-controlled (preliminary) values; ECCC's quality-controlled daily figures may differ slightly.
- "Within eight hours": the low fell in the hours 01:00–03:00 and the high in the hour 08:00–09:00, so they are at most eight hours apart. Calgary time is MST (UTC−7).
- No record or rarity is claimed (see Detection).
- "After midnight", not "overnight": the hour 23:00–00:00 MST on Dec 5 (07Z file) had a minimum of −7.7 °C; the video's −7.6 is the lowest after midnight (audit round 1 advisory).

## Claims table (section 3b)
| # | Claim as worded | Exact figure, unit, period, boundary | Label | Source URL | Where |
|---|---|---|---|---|---|
| C1 | "Minus seven point six after midnight" / on screen "−7.6°", "AFTER MIDNIGHT · CALGARY AIRPORT" | lowest `min_air_temp_pst1hr` −7.6 °C in the CYYC hourly files 2026-12-06 09:00Z and 10:00Z (01:00–03:00 MST) | fact (preliminary) | https://dd.weather.gc.ca/today/observations/swob-ml/20261206/CYYC/ | files 2026-12-06-0900-CYYC-MAN-swob.xml, 2026-12-06-1000-CYYC-MAN-swob.xml; saved: evidence_chinook.json |
| C2 | "Plus eight by nine this morning" / on screen "+8.0°", "BY 9 A.M." | `max_air_temp_pst1hr` 8.0 °C, file 2026-12-06 16:00Z (hour 08:00–09:00 MST) | fact (preliminary) | same | file 2026-12-06-1600-CYYC-MAN-swob.xml |
| C3 | "a jump of fifteen point six degrees within eight hours at the Calgary airport" / "+15.6°", "WITHIN 8 HOURS", S1 bars | 8.0 − (−7.6) = 15.6 °C; low in 01:00–03:00, high in 08:00–09:00 → ≤ 8 h; bar values = hourly min/max 08Z–16Z | fact (arithmetic on C1, C2) | same | files 08Z–16Z; evidence_chinook.json "hourly" |
| C4 | "These are preliminary readings, published by Environment Canada" / chip "PRELIMINARY" / source line "ECCC MSC Datamart hourly observations (data: NAV CANADA)" | SWOB real-time observations published by ECCC's MSC Datamart are not quality controlled; each record carries "Observational data provided by NAV CANADA. All rights reserved." | fact | https://dd.weather.gc.ca/today/observations/swob-ml/20261206/CYYC/ | — |
| C5 | "the wind swung from the south to the west" / "WIND: SOUTH → WEST" | `avg_wnd_dir_10m_pst2mts` 183° (10Z), 190° (11Z), 194° (12Z) → 278° (13Z), 283° (14Z), 275° (15Z), 277° (16Z) | fact (preliminary) | same | files 10Z–16Z |
| C6 | "the air dried out. Humidity fell from sixty-six percent to thirteen" / "66% → 13%" | `rel_hum` 66 % at 11Z (04:00 MST) → 13 % at 16Z (09:00 MST) | fact (preliminary) | same | files 11Z, 16Z |
| C7 | "That's the signature of a chinook: a warm, dry, gusty west wind coming down off the Rockies" / "CHINOOK", "warm · dry · gusty · westerly" | Canadian Encyclopedia: "Chinooks are warm, dry, gusty, westerly winds that blow down from the Rocky Mountains…"; abrupt, steep temperature rise at onset; downslope warming reduces relative humidity (Causes section) | interpretation (today's readings match the definition) | https://thecanadianencyclopedia.ca/en/article/chinook | definition paragraph; "Causes"; "Frequency and Intensity" |
| C8 | "this morning" / today = Sunday Dec 6, 2026 | calendar | fact | — | — |
| CAP | caption: "Freezing overnight, mild by breakfast: hello, chinook"; "The wind turned west, the air dried out and the temperature shot up at the Calgary airport this morning" | as C1, C2, C5, C6, C7 | fact | as above | — |
| TITLE | YouTube title "Calgary airport jumped 15.6°C by 9 a.m.: a chinook" | as C3 (15.6 °C rise, low −7.6 after midnight to 8.0 in the hour ending 09:00 MST, CYYC) and C7 | fact + interpretation | as C3, C7 | — |
| Q | "Did you feel it this morning? Yes or no?" | neutral closing question | not a claim | — | — |

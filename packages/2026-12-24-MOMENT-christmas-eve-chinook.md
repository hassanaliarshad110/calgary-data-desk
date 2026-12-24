# 2026-12-24 MOMENT: "Minus sixteen point seven yesterday morning. Plus five point four this morning."

Same-day moment (PLAYBOOK section 9). Trigger: a **chinook rise of 15 °C or more within 24 h** at the Calgary airport (CYYC): −16.7 °C at 07:00 Calgary time on Wed Dec 23 to an hourly maximum of +5.4 °C in the hour 06:00–07:00 on Thu Dec 24 (Christmas Eve), a rise of 22.1 °C, with the wind turning west and gusting to 60.8 km/h. Lead identity: Data Explainer (calgary-data-explainer), direction from calgary-motion-director, production from calgary-insight-video-explainer. Template: the Dec 6 chinook moment (production/2026-12-06-MOMENT-chinook-jump/).

## Detection (run at about 10:45 Calgary time, Dec 24, 2026; Calgary = MST, UTC−7)
- ECCC MSC SWOB-ML hourly observations, CYYC (`-MAN-swob.xml`), Datamart folders 20261223 and 20261224 (each file's max/min covers the hour ending at the file time):
  - low: spot `air_temp` −16.7 °C in the 2026-12-23 14:00Z file (07:00 MST Dec 23); `min_air_temp_pst1hr` −16.7 in the 14Z and 15Z files
  - high: `max_air_temp_pst1hr` +5.4 °C in the 2026-12-24 14:00Z file (hour 13:00–14:00Z = 06:00–07:00 MST Dec 24); spot readings 4.3 °C at 13:00Z, 2.0 °C at 13:42Z, 1.1 °C at 14:00Z
  - rise 5.4 − (−16.7) = **22.1 °C**; the peak came before 14:00Z Dec 24, i.e. less than 24 h after the 14:00Z Dec 23 low
  - wind (2-min average direction): 1° (north) at 14Z Dec 23; 157–195° (south) 00Z–08Z Dec 24; 262° at 09:17Z, 268° at 10Z, 270° (west) at 13Z Dec 24 with 41.0 km/h average and a 10-minute gust of 60.8 km/h (METAR 241300Z 27022G33KT: 33 kt ≈ 61 km/h)
- ECCC alerts (api.weather.gc.ca weather-alerts, Calgary bbox): 0. Citypage ab-52 warnings: none. Traffic incidents today so far: 7 by 10:26 (365-day max 110, p99 58): not rare. News search 10:45: nothing else rare for today.
- Decision (python): rise 22.1 °C ≥ 15 °C within 24 h → qualifies. **Not claimed as a record:** today's 5.4 °C so far ranks 26th of 97 Christmas Eves (1926–2025; top 5 needs ≥ 9.8 °C); a December day's high at least 22.1 °C above the previous day's low happened on 231 of 3,069 December days 1926–2025. The video explains the chinook, with no rarity claim.
- Evidence: `production/2026-12-24-MOMENT-christmas-eve-chinook/evidence_chinook.json` (summary + every hourly value), `cyyc_swob_2026-12-23.json`, `cyyc_swob_2026-12-24.json` (all parsed SWOB files), `metar_cyyc.txt`, `eccc_alerts_calgary_2026-12-24_1641Z.json`, `citypage_ab52_2026-12-24.json`, `eccc_daily_dec23_dec24_1926_2026.json`, `traffic_today_2026-12-24.json`.

## Hooks considered
1. "Minus sixteen point seven yesterday morning. Plus five point four this morning." (chosen: two numbers people felt, exact station values, no rounding up)
2. "Twenty-two degrees warmer than yesterday morning."
3. "Calgary's Christmas Eve chinook."

## Narration (Kokoro af_heart; numbers in words)
| # | Line |
|---|---|
| L0 | Minus sixteen point seven yesterday morning. Plus five point four this morning. |
| L1 | That's a rise of twenty-two point one degrees within twenty-four hours at the Calgary airport. These are preliminary readings, published by Environment Canada. |
| L2 | As it warmed, the wind swung to the west and gusted past sixty kilometres an hour. |
| L3 | That's the signature of a chinook: a warm, dry, gusty west wind coming down off the Rockies. |
| L4 | Did you feel it this Christmas Eve? Yes or no? |

## On-screen text (by scene)
- S0 (hook, frame 0): drone-style camera over a drawn 3D model of the real downtown at night; "−16.7°" (ice blue) slams in at 0.0 s with chip "7 A.M. YESTERDAY · CALGARY AIRPORT"; at the word "Plus" a white flash and whip to the same drawn 3D downtown, still fully dark (sunrise is about 8:40 a.m.), city lights only, no twilight or glow; only the number and chip turn warm orange, "+5.4°" (orange) slams in with chip "6–7 A.M. TODAY". Source: "ECCC MSC Datamart hourly observations (data: NAV CANADA), Calgary Intl A (CYYC), Dec 23–24, 2026 · preliminary"; map credit.
- S1 (the rise): title "CALGARY AIRPORT · DEC 23 → 24"; sub "7 a.m. yesterday → 7 a.m. today · each bar = one hour"; 24 hourly range bars (hour's min to max, °C) on a −20…+10 axis with a 0° line, drawing left to right. Hours starting 7 a.m. Dec 23 … 6 a.m. Dec 24 (files 15Z Dec 23 … 14Z Dec 24): LO −16.7, −16.5, −16.0, −12.1, −10.1, −8.4, −7.7, −7.5, −9.6, −9.2, −10.4, −10.7, −11.8, −9.4, −9.5, −9.2, −9.0, −6.1, −4.4, −4.4, 1.1, −1.7, −1.3, 1.0; HI −13.7, −13.9, −12.2, −10.2, −7.7, −6.7, −5.9, −6.0, −6.3, −7.5, −8.5, −9.0, −8.8, −6.8, −7.3, −7.6, −5.8, −4.3, −0.8, 2.1, 2.2, 1.3, 4.3, 5.4. Axis labels "7 a.m." (first), "noon", "6 p.m.", "midnight", "6 a.m." (last). Bracket from −16.7 to +5.4 with "+22.1°" and chips "WITHIN 24 HOURS", "PRELIMINARY".
- S2 (wind): compass rose, arrow swings from S (≈190°) to W (270°), label "WIND"; chip "FROM THE WEST ✓"; gust counter rolls to "60.8 km/h" with label "GUST · EARLY THIS MORNING".
- S3 (what it is): cross-section drawing: Rocky Mountains on the left, Calgary skyline on the right, warm air streaming down the eastern slope onto the city, chinook arch; kinetic "CHINOOK"; sub "warm · dry · gusty · westerly", "down off the Rockies". Source: "The Canadian Encyclopedia, 'Chinook' · illustration, not today's sky".
- S4 (closer): "Did you feel it this Christmas Eve? Yes or no?" + "Drop your thoughts below 👇" + calgaryinsight.ca. No end card (under 2:00).
- Overlay: logo header (plain Calgary Insight) from ~3 s; burned-in captions; follow pill at the midpoint if the reel runs over 25 s.

## Production bible (motion director)
1. Visual direction: Data Explainer lead; borrowed Storyteller drone over the real downtown (hook) and a Civic-style cutaway (chinook cross-section). House navy/gold; ice blue #9fd3ff for cold, warm orange #ff7a3d for warm; full-frame scenes edge to edge (0d rule 7), no boxed pictures.
2. Storyboard / techniques: S0 drone push over the drawn 3D downtown (motion-engine render, not footage) + counter slam + before/after flash (ice-blue night → the same dark night with warm-coloured numbers); S1 range-bar chart with bracket reveal; S2 rotating compass arrow + gust counter; S3 drawn cutaway cross-section with flowing arrows and arch cloud; S4 closer. Techniques: drone camera, counter slam, before/after, chart reveal, cutaway diagram, counter.
3. Visual hook: frame 0 already moving (drone push) with "−16.7°" on screen at 0.0 s; flip to "+5.4°" at the word "Plus" (~2.3 s). Thumbnail repeats the design.
4. AI video prompts (not run): S0 "night aerial of Calgary downtown in deep frost, then the same city still in darkness before dawn with warm wind moving the trees, no twilight, no sun, 4 s, no people"; S1 "none (data chart)"; S2 "flags on Calgary streets snapping from south to west, 3 s, no people"; S3 "wide shot of a chinook arch cloud over the Rockies seen from Calgary, 4 s".
5. Sound: `pulse` bed under voice; impact at frame 0, whoosh + impact at the flip, whoosh at each cut, ticks under the bar draw, pop on "+22.1°", ticks under the gust counter, wind swoosh under S3, impact on the closer; `sfx.py mix` to about −14 LUFS.
6. Edit timeline: scene lengths from `durs.json` via `M.script` (lead 0.3 s, gap 0.35 s, tail 1.6 s); one scene per narration line; captions one sentence at a time.
7. Figure-to-claim map: −16.7°, "7 A.M. YESTERDAY" → C1; +5.4°, "6–7 A.M. TODAY" → C2; bars, "+22.1°", "WITHIN 24 HOURS" → C3; "PRELIMINARY", source line → C4; wind, "60.8 km/h", "GUST · EARLY THIS MORNING" → C5–C6; chinook description → C7; "Christmas Eve" → C8.
8. QC: stills at 0, 0.5, 1.0, 1.5 s, busiest scenes, closer; contact sheet; loudness; full-frame check on hook stills and cover.

## Captions (no numbers)
```
From bitter cold to above freezing in a day: a Christmas Eve chinook 🌬️
The wind turned west and gusty, and the temperature shot up at the Calgary airport this morning.
Did you feel it? Yes or no? Drop your thoughts below 👇

🔗 Link in the first comment (Instagram: link in bio)
🔔 Follow @calgaryinsight for more Calgary stories
More Calgary stories, studies and analysis: calgaryinsight.ca

#Calgary #yyc #yycweather #Chinook #CalgaryInsightMoments
```
YouTube Short title: `Calgary airport warmed 22.1°C within 24 hours: a Christmas Eve chinook | Calgary Moments #shorts`
YouTube description: same caption text. Tags: Calgary, chinook, Calgary weather, yyc, Christmas Eve, CalgaryInsightMoments.
First comment: `🔗 Every Calgary Insight video, with the data: https://calgaryinsight.ca/?view=videos&utm_source=social&utm_medium=social&utm_campaign=moment_chinook_dec24`

## Thumbnail concept
1080×1920 full-bleed: drawn Rockies-to-Calgary chinook landscape with arch cloud filling the frame (no box, no margins); centre 1080×1350: "−16.7°" ice blue → arrow → "+5.4°" orange, huge; "CHINOOK" white Fira Sans 800; "CHRISTMAS EVE" gold; logo small top-left.

## Method and limitations
- Data: ECCC Meteorological Service of Canada SWOB-ML hourly observations for Calgary Intl A (CYYC), Datamart https://dd.weather.gc.ca/20261223/WXO-DD/observations/swob-ml/20261223/CYYC/ and https://dd.weather.gc.ca/today/observations/swob-ml/20261224/CYYC/ , fields `air_temp`, `max_air_temp_pst1hr`, `min_air_temp_pst1hr`, `avg_wnd_dir_10m_pst2mts`, `avg_wnd_spd_10m_pst2mts`, `max_wnd_gst_spd_10m_pst10mts`. Real-time, not quality controlled (preliminary); ECCC's quality-controlled daily figures may differ slightly.
- "Yesterday morning": −16.7 °C is the spot reading at 07:00 MST Dec 23 (and the minimum of the hours 06:00–08:00). It is not Dec 23's lowest: the hour 02:00–03:00 MST had −16.9 °C. Never call −16.7 "the low". "This morning": +5.4 °C is the maximum of the hour 06:00–07:00 MST Dec 24. The 07:00 Dec 24 reading was 1.1 °C, so the peak came less than 24 h after the low: "within twenty-four hours".
- "Gusted past sixty kilometres an hour": 10-minute maximum gust 60.8 km/h in the 13:00Z (06:00 MST) file; not rounded up.
- Today's high may still change during the day; the video reports only the morning readings, which are fixed. No record or rarity is claimed (see Detection).

## Claims table (section 3b)
| # | Claim as worded | Exact figure, unit, period, boundary | Label | Source URL | Where |
|---|---|---|---|---|---|
| C1 | "Minus sixteen point seven yesterday morning" / on screen "−16.7°", "7 A.M. YESTERDAY · CALGARY AIRPORT" | `air_temp` −16.7 °C at 2026-12-23 14:00Z (07:00 MST Dec 23), CYYC; `min_air_temp_pst1hr` −16.7 in 14Z and 15Z files | fact (preliminary) | https://dd.weather.gc.ca/20261223/WXO-DD/observations/swob-ml/20261223/CYYC/ | file 2026-12-23-1400-CYYC-MAN-swob.xml (and 1500); saved: cyyc_swob_2026-12-23.json, evidence_chinook.json |
| C2 | "Plus five point four this morning" / on screen "+5.4°", "6–7 A.M. TODAY" | `max_air_temp_pst1hr` 5.4 °C in file 2026-12-24 14:00Z (hour 06:00–07:00 MST Dec 24) | fact (preliminary) | https://dd.weather.gc.ca/today/observations/swob-ml/20261224/CYYC/ | file 2026-12-24-1400-CYYC-MAN-swob.xml; saved: cyyc_swob_2026-12-24.json |
| C3 | "a rise of twenty-two point one degrees within twenty-four hours at the Calgary airport" / "+22.1°", "WITHIN 24 HOURS", S1 bars | 5.4 − (−16.7) = 22.1 °C; low at 14:00Z Dec 23, peak inside 13:00–14:00Z Dec 24 (14:00Z reading 1.1) → < 24 h; bar values = hourly min/max files 15Z Dec 23 – 14Z Dec 24 (hourly files only; specials 0917 and 1342 excluded; 1300 COR1 identical to 1300); axis labels: bar 1 = hour 07–08 MST Dec 23 "7 a.m.", bar 6 "noon", bar 12 "6 p.m.", bar 18 "midnight", bar 24 = 06–07 MST Dec 24 "6 a.m." | fact (arithmetic on C1, C2) | both folders above | evidence_chinook.json "hours" |
| C4 | "These are preliminary readings, published by Environment Canada" / chip "PRELIMINARY" / source line "ECCC MSC Datamart hourly observations (data: NAV CANADA)" | SWOB real-time observations on ECCC's MSC Datamart are not quality controlled; each record carries "Observational data provided by NAV CANADA. All rights reserved." | fact | https://dd.weather.gc.ca/today/observations/swob-ml/20261224/CYYC/ | any file, `data_attrib_not` |
| C5 | "As it warmed, the wind swung to the west" / compass S → W, "FROM THE WEST ✓" | `avg_wnd_dir_10m_pst2mts` 157–195° (00Z–08Z Dec 24, temps −10.0 to −4.4) → 262° (09:17Z, 2.0 °C), 268° (10Z), then 238° (11Z) and 194° (12Z) before 270° (13Z, 4.3 °C) | fact (preliminary) | 20261224 folder | files 0000–0900, 0917, 1000, 1300 |
| C6 | "and gusted past sixty kilometres an hour" / "60.8 km/h", "GUST · EARLY THIS MORNING" | `max_wnd_gst_spd_10m_pst10mts` 60.8 km/h in file 2026-12-24 13:00Z (06:00 MST); METAR CYYC 241300Z 27022G33KT | fact (preliminary) | 20261224 folder; https://aviationweather.gov/api/data/metar?ids=CYYC&hours=48&format=raw | file 2026-12-24-1300-CYYC-MAN-swob.xml; saved metar_cyyc.txt |
| C7 | "That's the signature of a chinook: a warm, dry, gusty west wind coming down off the Rockies" / "CHINOOK", "warm · dry · gusty · westerly", "down off the Rockies" | Canadian Encyclopedia: "Chinooks are warm, dry, gusty, westerly winds that blow down from the Rocky Mountains…"; abrupt temperature rise at onset | interpretation (today's readings match the definition: rel_hum 69–79 % at 00Z–08Z Dec 24 → 50 % at 09:17Z and 46 % at 13Z as the wind turned west; abrupt rise −4.4 → +2.1/+5.4) | https://thecanadianencyclopedia.ca/en/article/chinook (L.C. Nkemdirim, last edited Feb 15, 2024; fetched 200 on Dec 24, 2026: "Chinooks are warm, dry, gusty, westerly winds that blow down from the Rocky Mountains"; "The temperature rise at the onset of the event is abrupt and steep") | definition paragraph; "Frequency and Intensity" |
| C9 | S0 picture: drawn 3D downtown (motion engine, OpenStreetMap/City geometry) at night for both readings; −16.7 at 07:00 and +5.4 at 06:00–07:00 MST both before sunrise (~08:40 MST) | depiction, not footage | interpretation | — | map credit on screen |
| C8 | "this Christmas Eve" / "this morning" / "yesterday" | today = Thursday Dec 24, 2026 (Calgary) | fact | — | calendar |
| CAP | caption: "From bitter cold to above freezing in a day: a Christmas Eve chinook"; "The wind turned west and gusty, and the temperature shot up at the Calgary airport this morning" | as C1–C3, C5–C7 (−16.7 → +5.4 within 24 h) | fact | as above | — |
| TITLE | YouTube title "Calgary airport warmed 22.1°C within 24 hours: a Christmas Eve chinook" | as C3, C7, C8 | fact + interpretation | as above | — |
| Q | "Did you feel it this Christmas Eve? Yes or no?" | neutral closing question | not a claim | — | — |

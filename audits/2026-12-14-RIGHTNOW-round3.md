# Fact audit · Calgary Right Now · Mon Dec 14, 2026 · "More than fifteen degrees warmer by four" (round 3, final)

Auditor: independent (did not write the package or the scene; did not see earlier working). Package: packages/2026-12-14-RIGHTNOW-temperature-swing.md (not edited). Scene: production/2026-12-14-RIGHTNOW-temperature-swing/scene.js (not edited). Sections checked: Narration, On-screen text, Instagram caption, YouTube, First comment, Thumbnail, Claims table, Audit history; scene.js strings, numbers, HOURLY array, counters, closer, THUMB branch and the 7 narration lines; round-1 and round-2 reports.

Audit time: 22:06 to 22:10 UTC = 4:06 to 4:10 PM ABT, Mon Dec 14, 2026. Planned post: 7:45 PM ABT (01:45 UTC Dec 15).

## Method: sources re-opened live with curl
- **SWOB directory** https://dd.weather.gc.ca/today/observations/swob-ml/20261214/CYYC/ : HTTP 200, 23 files (0000 to 2200). All 23 downloaded; **all byte-identical** to evidence/swob/*.xml. **2300 not yet published** (re-checked 22:09Z; normally about 23:02Z). Station in every file: stn_nam "Calgary International", icao_stn_id "CYYC", data_pvdr "NAV CANADA", lat 51.1226, long −114.013; every air_temp used carries qa_summary 100.
- Key values: 1400 record `min_air_temp_pst1hr` **−7.3** (covers 13Z-14Z = 07:00-08:00 ABT), `min_air_temp_pst6hrs` −7.3 in 14Z through 19Z; 2100 `air_temp` 6.6; **2200 `air_temp` 7.9, `max_air_temp_pst1hr` 7.9, `max_air_temp_pst24hrs` 7.9, `min_air_temp_pst24hrs` −7.3**. Local-day 1-h minima 07Z-22Z: −6.5, −6.4, −5.1, −6.1, −6.5, −6.6, −7.2, −7.3, −5.3, −4.5, −4.1, −2.6, −1.0, 0.9, 4.7, 5.1 (lowest −7.3).
- **City-page XML** (citypage_2145Z_url.txt → AB/21/20261214T214554.377Z_..._s0000047_en.xml): HTTP 200, byte-identical to evidence/citypage_2145Z.xml. Newer s0000047_en files: AB/21/20261214T214554.727Z and AB/22/20261214T220138.522Z; both carry the same **4:00 PM ABT** forecast text. **AB/23: HTTP 404** (nothing newer). `<warnings/>` empty in all.
  - Tonight: "Increasing cloudiness early this evening. Wind west 20 km/h gusting to 40. Low zero."
  - Tuesday: "Mainly cloudy. 60 percent chance of flurries late in the morning and in the afternoon. Wind west 20 km/h gusting to 40 becoming north 40 gusting to 70 in the morning. High plus 2."
  - Tuesday night: "Partly cloudy with 30 percent chance of flurries early in the evening then clear. Wind northwest 20 km/h gusting to 40 becoming light in the evening. Low minus 10. Wind chill minus 15 overnight."
  - regionalNormals "Low minus 13. High minus 1." (11:00 AM file: "Low minus 14. High minus 1."; 11 AM Tuesday wind and 60% text identical.)
  - AB/22 current conditions 16:00 ABT 7.9; hourly forecast 23Z 7, 00Z 6, 01Z 6 … 06Z 2 (no new low below −7.3 possible before local midnight on this forecast).
- **https://weather.gc.ca/en/location/index.html?coords=51.046%2C-114.057** : HTTP 200 (after redirect). "No alerts in effect"; "Observed at: Calgary Int'l Airport 4:00 PM ABT Monday 14 December 2026 … Temperature: 7.9° C"; "Normals Max -1 ° C . Min -13 ° C"; "Forecast issued : 4:00 PM ABT Monday 14 December 2026"; "Tue 15 Dec 2 ° C 60% Chance of flurries Night -10 ° C".
- **https://calgaryinsight.ca/?view=cameras** : HTTP 200, 193,154 bytes, byte-identical to evidence/calgaryinsight_cameras.html, contains `data-view="cameras" title="Traffic cameras"`. The full UTM link in the first comment also returns HTTP 200.
- Narration: package lines vs scene.js `M.script` compared by script: **7 of 7 identical**, 70 words. motion/engine/narration_check.py: "narration check: OK (7 lines)".
- Caption: no digits anywhere (checked by script, hashtags included).
- ABT = UTC−6 confirmed (city page `zone="ABT"`; 22Z record = "4:00 PM ABT" on weather.gc.ca).

## Per-claim results

| # | Claim as worded | Verdict | What I checked / exact source |
|---|---|---|---|
| C1 | "Its low was minus seven point three this morning." / S2 "−7.3°C" "THIS MORNING'S LOW · 7–8 AM" "OBSERVATION" / S3 marker "LOW −7.3°C (7–8 AM)" / caption "well below freezing this morning" / title "−7.3°C" | **PASS** | 1400 record `min_air_temp_pst1hr` −7.3 = 07:00-08:00 ABT (sunrise 9:30, so "this morning"); lowest of the local day; 22Z `min_air_temp_pst24hrs` −7.3. Counter renders prefix "−" + 7.3 to 1 decimal + "°C"; marker drawn at mid 7-8 AM, not on the line. Tonight's forecast low zero, so −7.3 stays the day's low. |
| C2 | "By four this afternoon, it was plus seven point nine." / S3 end label "+7.9°C", axis "4 PM" / S4 "+7.9°C" "TODAY 4 PM" / caption "well above it by late afternoon" / title "+7.9°C by 4 PM" | **PASS** | 2200 record (22Z = 4:00 PM ABT): air_temp 7.9, max 1 h 7.9, max 24 h 7.9; weather.gc.ca "4:00 PM ABT … 7.9° C". Time-bound, so a later reading cannot falsify it. |
| C3 | "Calgary's airport warmed up more than fifteen degrees today." / S0 + thumbnail "↑15.2°C" "WARMER BY 4 PM · YYC AIRPORT" / title "−7.3°C to +7.9°C by 4 PM" / caption "Did you feel that swing today" | **PASS** | 7.9 − (−7.3) = 15.2 (computed); "more than fifteen" correct for 15.2; same station, same local day. Lower-bound wording stays true if a later hour is warmer. |
| C4 | "The normal high for today is minus one." / S4 "−1°C" "NORMAL HIGH" "DEC 14" / caption "far warmer than the normal high for mid-December" | **PASS** | regionalNormals "High minus 1." (all files); weather.gc.ca "Normals Max -1 ° C". 7.9 vs −1 = 8.9 °C above: "far warmer" fair. Normal-low note (−14 at 11 AM, −13 at 4 PM) correct. |
| C5 | "Tuesday's forecast turns it around: north winds gusting to seventy kilometres an hour" / S5 "70" "KM/H GUSTS" "TUESDAY · NORTH WIND" "FORECAST" "N ↓" / caption "north winds" | **PASS** | 4:00 PM ABT forecast, Tuesday: "becoming north 40 gusting to 70 in the morning" (XML wind index 2: N, gust 70). Framed as forecast in narration, screen and caption; unit spoken. "Turns it around" fair (north wind, flurries, Tuesday high +2 vs today 7.9, then −10). |
| C6 | "and a chance of flurries" / S6 "60%" "CHANCE OF FLURRIES" "TUESDAY" "FORECAST" / caption "a chance of flurries" | **PASS** | Tuesday: "60 percent chance of flurries late in the morning and in the afternoon"; `<pop units="%">60</pop>`; weather.gc.ca "Tue 15 Dec 2 °C 60% Chance of flurries". |
| C7 | "Then a forecast low of minus ten Tuesday night." / S7 "−10°C" "TUESDAY NIGHT · LOW" "FORECAST" / caption "a much colder night" | **PASS** | Tuesday night: "… Low minus 10. Wind chill minus 15 overnight." (`class="low">-10`), unchanged in the AB/22 file; weather.gc.ca "Night -10 °C". Framed as forecast. Tonight low zero vs −10: "much colder" fair. |
| C8 | "MON DEC 14" / "CALGARY INT'L AIRPORT" / "YYC AIRPORT" / "this morning", "today" | **PASS** | Dec 14, 2026 is a Monday; CYYC = Calgary Int'l Airport (SWOB stn_nam, weather.gc.ca header). Pin (51.1215, −114.0076) is about 400 m from the station's listed position, on airport land. |
| C9 | S3 "TODAY · HOURLY · YYC" chart, MIDNIGHT/NOON/4 PM axis, "0°" line | **PASS** | scene.js HOURLY (17 values) = package C9 = cyyc_today_so_far.txt = live air_temp 06Z-22Z: −4.0, −5.5, −4.2, −4.6, −5.2, −5.1, −4.8, −5.9, −5.2, −4.5, −3.8, −2.6, −1.0, 0.8, 4.6, 6.6, 7.9. N = 16, so MIDNIGHT at i 0, NOON at i 12, 4 PM at i 16: correct. Line turns gold only above zero. |
| C10 | "Mild days or real winter? Which one?" (line 6, S8 closer, caption "Mild days or real winter: which one?") | **PASS** | Neutral, two-sided, one-word answer; not leading or partisan. Highlight now ['mild','winter'] (matches after "?" stripping). |
| C11 | "YOU FELT THIS TODAY" (S0, thumbnail) / caption "Did you feel that swing today, Calgary?" | **PASS** | Framing of C1-C3, no new fact; kinetic uppercases "You felt this today", "TODAY" highlighted. |

Number words: minus seven point three = −7.3; plus seven point nine = +7.9; "four this afternoon" = 4 PM; more than fifteen = 15.2; minus one = −1; seventy kilometres an hour = 70 KM/H; minus ten = −10; 60% shown only on screen (spoken "a chance of flurries"). All match.

## Round-1 and round-2 REQUIRED fixes: confirmed
- R1-F1 (hook names the airport, no "just"): done, now "Calgary's airport warmed up more than fifteen degrees today." (package + scene.js).
- R1-F2 (Tuesday-night low framed as forecast): done (line 5 "a forecast low", S7 "FORECAST").
- R1-F3 (S4 "TODAY" bar time-bound): done, now "TODAY 4 PM" / "+7.9°C".
- R1-F4 (freshness): forecast is the 4:00 PM ABT issue, still the newest (AB/23 404); SWOB 22Z applied. 23Z not yet out (see O1).
- R1-F5 (C1 SWOB-only citation, 14Z-19Z): done; verified.
- R2-R1 (option A): done in full: line 0 and line 2, S0/thumbnail "↑15.2°C" + "WARMER BY 4 PM · YYC AIRPORT", HOURLY extended to 16:00 = 7.9 with x-scale over 16 intervals, axis "4 PM", end label "+7.9°C", S4 "+7.9°C"/"TODAY 4 PM", title "−7.3°C to +7.9°C by 4 PM", C2/C3/C9 cite the 2200 record, figure-to-claim map updated, narration_check OK.
- R2-R2: "TODAY · HOURLY · YYC" now in On-screen text S3, figure-to-claim map (C2, C9) and C9.
- Round-2 optional O1-O6 all done (O1 "turns it around", O3 normal-low wording, O4 package/scene alignment, O5 map credit on closer, O6 highlight). O7 (Link in bio on YouTube) kept by design: not a blocker.

## scene.js vs package
- Narration: 7 of 7 identical. Burned-in captions from the same lines (S0-S7); on S8 the closer shows the question words instead.
- Every on-screen string matches the package: S0 "↑15.2°C", "YOU FELT THIS TODAY", "WARMER BY 4 PM · YYC AIRPORT"; S1 "CALGARY INT'L AIRPORT", "MON DEC 14", "N ↑", map credit; S2 "−7.3°C", "THIS MORNING'S LOW · 7–8 AM", "OBSERVATION"; S3 "TODAY · HOURLY · YYC", "0°", "MIDNIGHT", "NOON", "4 PM", "LOW −7.3°C (7–8 AM)", "+7.9°C"; S4 "0°", "−1°C", "NORMAL HIGH", "+7.9°C", "TODAY 4 PM", "DEC 14"; S5 "TUESDAY · NORTH WIND", "FORECAST", 70, "KM/H GUSTS", "N", "↓"; S6 "60%", "CHANCE OF FLURRIES", "TUESDAY", "FORECAST"; S7 "−10°C", "TUESDAY NIGHT · LOW", "FORECAST"; S8 (M.closer) "MILD DAYS OR REAL WINTER? WHICH ONE?", "Drop your thoughts below 👇", "calgaryinsight.ca" + map credit. Source lines OBS / OBS + "· Normal: Environment Canada" / FC / MAPSRC exactly as the package lists. Header from 3 s, not on the closer.
- Bars are to scale (50 px per °C: −1 below the zero line, +7.9 above).
- THUMB branch: warm sky, "↑15.2°C" (230 px, white, #7a3b00 dark-amber stroke), "YOU FELT THIS TODAY" fully shown, "WARMER BY 4 PM · YYC AIRPORT", gold "MON DEC 14" chip, logo header; no caption, no source line. Matches the package's Thumbnail section except the logo placement note (O2).

## Flags

### REQUIRED
None.

### Optional
- **O1. Standing pre-post SWOB re-check (the package's own rule; not an audit blocker).** The 2300 record was not published at audit time (22:09Z). Before scheduling, open 2300 (and 0000/0100Z if out). Nothing in them can make a statement false as worded: every observed figure is tied to "this morning" / "by four this afternoon" / "by 4 PM", and "more than fifteen" is a lower bound. A new lower low is ruled out by tonight's forecast (low zero; hourly forecast 2 °C by local midnight). Only if a later air_temp or max_air_temp_pst1hr reached about 9.7 °C or more (a rise of 17+ degrees, against an hourly forecast of 7 at 23Z) would "more than fifteen" become a material understatement; then re-audit.
- **O2. Thumbnail logo outside the 4:5 safe area.** The package says "All text inside the centre 1080x1350" (y 285-1635), but in the THUMB branch M.header draws the logo and "Calgary Insight" at y 140-210, which the Instagram grid crop cuts. Not a fact issue. Either change the package sentence to "All text except the small logo header inside the centre 1080x1350", or move the header in the thumbnail.
- **O3. C8 cross-check quote is stale.** "Observed at: Calgary Int'l Airport 3:00 PM ABT Monday 14 December 2026" was correct when captured; the page now reads "4:00 PM ABT". Housekeeping: "3:00 PM ABT" → "4:00 PM ABT" in C8.
- **O4. Render.** No out.mp4 or thumbnail PNG is in the production folder, so this approval covers the package text and scene.js. Render from this exact scene.js with all 7 lines voiced fresh (lines 0, 2 and 4 changed since the first voicing) and durs from the new measurement; burned-in captions come from the same lines.
- **O5. YouTube description "🔗 Link in bio".** Accepted by design (one shared Metricool post).

## Checked and fine
- Forecasts framed as forecasts everywhere: narration lines 4-5 ("Tuesday's forecast", "a forecast low"), "FORECAST" chips on S5-S7, source line "Environment Canada forecast for Calgary · issued Dec 14, 2026", caption "Environment Canada's forecast turns it around on Tuesday".
- At 7:45 PM tonight and read later on YouTube: "today", "this morning", "this afternoon" refer to Monday, and the screen carries "MON DEC 14" (S1) and "Dec 14, 2026" (source line from 0.6 s); forecasts say "Tuesday", not "tomorrow". Nothing reads as live current conditions.
- Caption: first line about today/you ("Did you feel that swing today, Calgary? 🌡️"); closing question + "Drop your thoughts below 👇"; "🔗 Link in bio"; "🔔 Follow @calgaryinsight for more Calgary stories"; "More Calgary stories, studies and analysis: calgaryinsight.ca"; hashtags #yyc #calgary #yycweather (the "now" tag, PLAYBOOK 0d rule 2) #CalgaryRightNow #CalgaryWeather (5 tags, within 4-5). No figures.
- YouTube title accurate, searchable ("Calgary Weather Swing …"), with the " | Calgary Right Now #shorts" suffix. Description's lines 1-2 answer it in plain words.
- First comment: one line, no figures, "Tuesday's commute" correct on the posting night; link HTTP 200 with the cameras view present; the link-check note is kept separate.
- Visual hook at frame 0: split cold-to-warm sky, rising gold arrow, "↑15.2°C" slamming (scale 1.12 → 1 by 0.35 s); hook words in by about 0.43 s; voice from 0.25 s. On-screen closing CTA present (question + "Drop your thoughts below 👇" + "calgaryinsight.ca"). No end card and no spoken follow line: correct for a video under 2 minutes.
- No person's name in the narration, screen strings, caption, title, tags, first comment or thumbnail. Closing question neutral, not partisan.
- Source attribution correct: SWOB data provider NAV CANADA, published by ECCC; normal and forecast from ECCC.

VERDICT: APPROVED

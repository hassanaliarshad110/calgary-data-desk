# 2026-12-21 MOMENT: snowiest December 21 on record (so far, preliminary)

Same-day moment (PLAYBOOK section 9). Trigger: measured snowfall at the Calgary airport today is already a **record for December 21** in Environment and Climate Change Canada (ECCC) daily records back to 1926, and is above every December day in those records. Finishes the 10:41 "watching" entry. Lead identity: Data Explainer; direction: calgary-motion-director; production: calgary-insight-video-explainer.

## Detection (16:41 check, re-fetched 18:03 and at the 6 p.m. (00Z) report, Dec 21, 2026; Calgary = UTC-6, so the local day is 06Z to 06Z)
- Snowfall reported by the CYYC observer in the `/Sss/` remark (MANOBS: snowfall since the last main synoptic report at 00, 06, 12 or 18Z, whole cm, rounded):
  | Report | Period (UTC / local) | Remark | Source |
  |---|---|---|---|
  | 12Z synoptic (SWOB original and COR1) | 06Z-12Z / midnight to 6 a.m. | /S03/ = 3 cm | swob_20261221.json `2026-12-21-1200-CYYC-MAN-COR1-swob.xml` rmk |
  | 18Z synoptic | 12Z-18Z / 6 a.m. to noon | /S11/ = 11 cm (hourly 13Z-17Z: 2, 3, 5, 8, 10, consistent) | swob 1800 rmk "FROIN / /S11/"; metar.txt |
  | 00Z synoptic (Dec 22 00Z) | 18Z-00Z / noon to 6 p.m. | /S18/ = 18 cm (hourly 19Z-23Z: 4, 6, 10, -, 15, consistent) | fetch_00z/metar.txt; fetch_00z/swob_2026-12-22-0000.xml |
  | Sum, midnight to 6 p.m. | | 32 cm (rounded values) | |
- Conservative total: each whole-cm value could be up to 0.5 cm high, so the total is at least 30.5 cm. Narration says "more than thirty centimetres" (30 cm), never the rounded sum.
- Water equivalent (SWOB `pcpn_amt_pst6hrs`): 0.8 mm (00Z-06Z, previous local day), 3.2 mm (06Z-12Z), 11.0 mm (12Z-18Z), 18.0 mm (18Z-00Z): 32.2 mm from midnight to 6 p.m.
- Still snowing at the last report (heavy snow (+SN), visibility 1/8 mile, at 00Z (6 p.m.); light snow (-SN) at 00:09Z). ECCC snowfall warning for City of Calgary still in effect (updated 23:27Z, fetch_1803/alerts_api.json): "Snowfall will persist tonight with another 2 to 5 cm expected before morning."
- History (ECCC daily Total Snow, Calgary airport: station 2205 to 2012, 50430 from 2012): December 21 has data in 99 of 100 years 1926-2025 (1992 missing). Record 12.0 cm (2020), then 8.4 (1955), 5.6 (1966), 5.1 (1960), 3.3 (1969). All December days 1926-2025 (3,073 with data): 21.6 cm (Dec 5, 1927), 19.1 (Dec 1, 1972), 17.0 (Dec 9, 1975), 16.3 (Dec 30, 1975), 15.2 (Dec 22, 2020).
- Not rare today: temperature -7.6 to -9.1 °C; no gust near 80 km/h; traffic incidents 39 by 4:09 p.m. (same-time rank 4 of 365; top 1% needs about 62 for a full day).

## Hooks considered
1. "More than thirty centimetres of snow at the Calgary airport today." (chosen: the number people are shovelling)
2. "Calgary just broke its December 21 snow record."
3. "No December day since 1926 has had this much snow."

## Narration (Kokoro af_heart)
| # | Line |
|---|---|
| L0 | More than thirty centimetres of snow at the Calgary airport today. And it's still coming down. |
| L1 | That's already the most snow on any December twenty-first in records back to nineteen twenty-six. The old record was twelve centimetres, in twenty twenty. |
| L2 | It's even more than any single December day in those records. The biggest was twenty-one point six, in nineteen twenty-seven. |
| L3 | Did you shovel today? Yes or no? |

## On-screen text
- S0 (frame 0): drone push over downtown in heavy snow; "30+" huge, "cm of snow today", "AND STILL / FALLING"; chip "CALGARY AIRPORT · SO FAR". Source "Environment Canada observations, Calgary Intl Airport (CYYC), Dec 21, 2026, snowfall reported midnight to 6 p.m. (06Z to 00Z) · preliminary"; map credit.
- S1: "SNOW ON DECEMBER 21 / EACH YEAR SINCE 1926", "Calgary airport · one bar = one year", chip "PRELIMINARY"; 99 bars (1992 gap) on a cm axis; today's white bar labelled "TODAY 30+ cm"; 2020 bar turns gold "2020: 12.0 cm"; "NEW RECORD FOR THE DATE". Source "Environment Canada daily climate data, Calgary airport, 1926–2025 · Dec 21: 99 of 100 years with data (1992 missing)".
- S2: "BIGGEST DECEMBER SNOW DAYS", "Calgary airport · December days, 1926–2025"; ranked bars "TODAY (so far) 30+ cm", "Dec 5, 1927 21.6 cm", "Dec 1, 1972 19.1 cm", "Dec 9, 1975 17.0 cm", "Dec 30, 1975 16.3 cm"; "#1 SO FAR"; chip "PRELIMINARY · DAY NOT OVER". Source "Environment Canada daily climate data, Calgary airport, December 1926–2025 · 3,073 December days with data; today: midnight to 6 p.m., preliminary".
- S3 closer: "Did you shovel today? Yes or no?" + "Drop your thoughts below 👇" + calgaryinsight.ca. No end card.
- Overlay: logo header from 3 s; burned-in captions.

## Production bible
1. Look: house navy/gold, white and ice blue for snow; full frame, nothing boxed.
2. Techniques: S0 drone push + number slam in heavy snow; S1 one bar per year with today's bar rising past the old record; S2 ranked bars; S3 closer over the snowy city.
3. Visual hook: frame 0 already moving through snow with the number on screen. Thumbnail "SNOWIEST DEC 21 ON RECORD 30+ cm · SO FAR".
4. AI prompts (not run): S0 "aerial push over Calgary downtown in heavy snow at dusk, 4 s"; S1-S2 graphics only; S3 "snowy residential street, shovelled driveway, no people, 3 s".
5. Sound: engine bed; impact at 0 and 1.5 s; wind under S0; whooshes at cuts; ticks on bars; riser on today's bar; pop on 2020; impact on "#1 SO FAR"; about -14 LUFS.
6. Timeline: from durs.json via M.script (lead .2, gap .3, tail 1.4).
7. Figures to claims: 30+ → C1; still falling → C2; record for the date, 99 years → C3; 12.0 in 2020 → C4; December days → C5; "#1 so far" → C6.
8. QC: hook stills, busiest scenes, closer, contact sheet, loudness.

## Captions (no numbers)
```
Calgary, did you feel that snow today? ❄️
The airport has already measured more snow than on any December 21 in records going back nearly a century, and it's still coming down. Preliminary, and the day isn't over.
Did you shovel today? Yes or no? Drop your thoughts below 👇

🔗 Link in the first comment (Instagram: link in bio)
🔔 Follow @calgaryinsight for more Calgary stories
More Calgary stories, studies and analysis: calgaryinsight.ca

#Calgary #yyc #yycweather #yycnow #CalgaryInsightMoments
```
YouTube title: `Calgary's Snowiest December 21 on Record (Preliminary) | Calgary Moments #shorts`
First comment: `🔗 Every Calgary Insight video, with the data: https://calgaryinsight.ca/?view=videos&utm_source=social&utm_medium=social&utm_campaign=moment_snowiest_dec21`

## Method and limitations
- Today's amount is the sum of the observer's synoptic snowfall remarks since midnight (06Z), each in whole cm and rounded, so the stated figure takes the conservative floor (sum minus 0.5 cm per report). These are preliminary observations; ECCC's daily climate value for Dec 21, 2026 is not yet published and could differ slightly. Snow is still falling, so the final day total will be higher.
- History: ECCC daily Total Snow at the Calgary airport (station 2205 to 2012, 50430 from 2012), every December 21 and every December day 1926-2025 with data. Simple ranks, no modelling.
- "Nearly a century" in the caption = 1926 to 2025.

## Claims table
Evidence folder: `production/2026-12-21-MOMENT-snowiest-dec21/evidence/`
| # | Claim as worded | Exact figure | Label | Source URL | Where / saved file |
|---|---|---|---|---|---|
| C1 | "More than thirty centimetres of snow at the Calgary airport today" / "30+" / "cm of snow today" / "TODAY 30+ cm" / "TODAY (so far) 30+ cm" / thumbnail | 3 + 11 + 18 = 32 cm reported in whole-cm remarks, 06Z-00Z; conservative floor 30.5 cm; stated as "more than 30" | fact (preliminary) | https://dd.weather.gc.ca/today/observations/swob-ml/20261221/CYYC/ ; https://dd.weather.gc.ca/today/observations/swob-ml/20261222/CYYC/ ; https://aviationweather.gov/api/data/metar?ids=CYYC&hours=48&format=raw ; MANOBS https://www.canada.ca/content/dam/eccc/documents/pdf/weather/manobs/manobs-8e-am3-2026-09-e.pdf (s. 6.6.2.10) | swob_20261221.json `rmk`, `pcpn_amt_pst6hrs`; metar.txt; fetch_00z/metar.txt; fetch_00z/swob_2026-12-22-0000.xml |
| C2 | "And it's still coming down" / "AND STILL FALLING" / caption | heavy snow (+SN), visibility 1/8 mile, at 00Z (6 p.m.); light snow (-SN) at 00:09Z; ECCC warning: another 2 to 5 cm expected tonight | fact | same; https://api.weather.gc.ca/collections/weather-alerts/items?f=json&bbox=-114.4,50.8,-113.8,51.25&limit=50 | fetch_00z/metar.txt; fetch_1803/alerts_api.json (City of Calgary, snowfall warning) |
| C3 | "That's already the most snow on any December twenty-first in records back to nineteen twenty-six" / "SNOW ON DECEMBER 21 EACH YEAR SINCE 1926" / bars / "NEW RECORD FOR THE DATE" / "99 of 100 years with data (1992 missing)" / thumbnail "SNOWIEST DEC 21 ON RECORD" / caption "more snow than on any December 21 in records going back nearly a century" / YouTube title | max Dec 21 Total Snow 1926-2025 = 12.0 cm; today ≥ 30 | fact (simple rank; preliminary) | https://climate.weather.gc.ca/climate_data/bulk_data_e.html?format=csv&stationID=2205&Year=1955&Month=12&Day=21&timeframe=2&submit=Download+Data (one file per year; 50430 from 2012) | history_1926_2025.json `dec21_by_year`; hist_*.csv |
| C4 | "The old record was twelve centimetres, in twenty twenty" / "2020: 12.0 cm" | 2020-12-21 Total Snow 12.0 cm (station 50430) | fact | https://climate.weather.gc.ca/climate_data/bulk_data_e.html?format=csv&stationID=50430&Year=2020&Month=12&Day=21&timeframe=2&submit=Download+Data | hist_2020_50430.csv |
| C5 | "It's even more than any single December day in those records. The biggest was twenty-one point six, in nineteen twenty-seven." / ranked bars 21.6 (Dec 5, 1927), 19.1 (Dec 1, 1972), 17.0 (Dec 9, 1975), 16.3 (Dec 30, 1975) / "3,073 December days with data" | as stated | fact (simple rank; today preliminary) | https://climate.weather.gc.ca/climate_data/bulk_data_e.html?format=csv&stationID=2205&Year=1927&Month=12&Day=5&timeframe=2&submit=Download+Data (and 1972, 1975) | history_1926_2025.json `top_december_days`; hist_1927_2205.csv |
| C6 | "#1 SO FAR" / "PRELIMINARY · DAY NOT OVER" | today ≥ 30 > 21.6 | fact (preliminary) | as C1 and C5 | as C1 and C5 |
| Q | "Did you shovel today? Yes or no?" | neutral yes/no | not a claim | — | — |

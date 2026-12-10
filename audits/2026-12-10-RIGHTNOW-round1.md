# Fact audit, round 1: 2026-12-10 RIGHTNOW "Warm today, storm tomorrow"

Package: packages/2026-12-10-RIGHTNOW-warm-today-storm-friday.md
Auditor: independent; did not write the package. Audited Thu Dec 10, 2026 (afternoon, Calgary).

## Source access
- weather.gc.ca (Calgary location page and warnings/report_e.html?ab12), dd.weather.gc.ca (SWOB listing) and calgaryinsight.ca could NOT be fetched by the auditor (permission requests blocked). ECCC claims were checked against the saved evidence files instead: weather_gc_calgary_page_text_1515.txt, citypage_latest_21.xml (issued 21:01Z), citypage_ab52.json, alerts_api.json (timeStamp 21:15Z), swob_20261210.json (raw JSON parsed by the auditor), cyyc_today_so_far.txt, eccc_daily_2026_12.csv.
- Fetched live: CTV News Calgary, CJWE, Heartland News (all Dec 10, 2026).
- The past_conditions and climate hourly cross-check URLs were not reachable either; the daily CSV row for Dec 10 is still empty (not yet published).

## Time zone note
ECCC labels Calgary local time as "ABT", UTC-6 (citypage XML `zone="ABT" UTCOffset="-6"`; the 21:00Z observation is shown as "3:00 PM ABT"; sunrise is 9:26 ABT). So the local day for Dec 10 runs from 06Z Dec 10 to 06Z Dec 11, not from 07Z as the brief assumed. The result is the same either way. In the raw SWOB JSON, the `max_air_temp_pst1hr` values for the hours ending 07Z through 21Z are 9.9, 8.1, 5.6, 3.7, 2.2, 2.0, 6.9, 5.9, 9.0, 8.8, 9.2, 6.6, **11.5 (19Z)**, 8.8 and 8.8. The local-day maximum so far is 11.5 °C. That hour is 12:00 to 1:00 PM ABT. The 19Z values for the past 6 hours and the past 24 hours are also 11.5. The latest reading is 7.6 °C at 21Z, which is 3:00 PM ABT. The station is "Calgary International" (CYYC) and the data is original, not corrected.

## Claims
| # | Claim | Verdict | Evidence checked |
|---|---|---|---|
| C1 | "Eleven and a half degrees at the airport so far" / 11.5°C, SO FAR TODAY · YYC AIRPORT, THU DEC 10, SO FAR · PRELIMINARY / "mild at the airport on Thursday" | PASS (from evidence; live page not reachable) | The raw SWOB JSON gives a local-day max so far of 11.5. It is not rounded and is labelled "so far" and preliminary. Dec 10, 2026 is a Thursday (citypage `day name="Thursday"`). Claims-table housekeeping: label the times ABT (UTC-6), not MST. The clock times written there (12:00-13:00, 15:00) are right only for ABT. cyyc_today_so_far.txt should use 06Z as the start of the local day. |
| C2 | "Tomorrow, a winter storm moves through Alberta" / FRIDAY · WINTER STORM / "Special weather statement in effect for the City of Calgary" | PASS (from evidence), but re-check is required (see F3) | Page text: SPECIAL WEATHER STATEMENT, 4:45 AM ABT Thu 10 Dec 2026, "A potent winter storm will move through Alberta on Friday, bringing snowfall, strong winds and falling temperatures", "In effect for: City of Calgary". alerts_api.json: SPS, feature "City of Calgary", status issued. CJWE and Heartland quote the same statement. |
| C3 | "Snow is heaviest in the morning commute" / HEAVIEST IN THE MORNING COMMUTE | PASS on wording; hedging is flagged (F1) | Statement: "Along the QE2 corridor, including Calgary, Red Deer, and Edmonton, ... snowfall will be heaviest during the morning commute hours." |
| C4 | "likely under five centimetres" / < 5 CM, LIKELY · CALGARY | PASS | Statement: "snowfall accumulations will likely be less than 5 cm" for the QE2 corridor, naming Calgary. The hedge "likely" is kept. Heartland quotes the same text. The "Amount 2 to 4 cm" line in Heartland's article is for another location and is correctly not used. |
| C5 | "North winds gusting to seventy kilometres an hour" / 70 KM/H GUSTS, NORTH WIND / "strong north winds" | PASS on figure; hedging is flagged (F1) | Calgary forecast for Friday (11:00 AM ABT, unchanged in the 21:01Z citypage): "Wind north 50 km/h gusting to 70." It correctly uses the Calgary figure, not the provincial 70-90 or CJWE's 110. |
| C6 | "It stays near minus one" / −1°C, FRIDAY · STEADY NEAR | PASS on figure; hedging is flagged (F1) | "Temperature steady near minus 1." |
| C7 | "wind chill of minus eleven by afternoon" / −11, WIND CHILL · FRIDAY AFTERNOON | PASS | "Wind chill minus 11 in the afternoon." It is correctly shown without °C. |
| C8 | "Allow extra time tomorrow morning" / "so allow extra time" | PASS | Statement: "Allow extra time for travel on Friday." The caption narrows this to the morning, which is consistent with the heaviest snow falling then. |
| C9 | "Weather Whiplash" (YouTube title) | PASS | CTV News Calgary, Dec 10, 2026, live: dek "The next 48 hours will give the term 'weather whiplash' a whole new meaning for much of southern Alberta." |
| C10 | First-comment link calgaryinsight.ca/?view=infra, "Calgary's roads, community by community" | PASS from source code; live page not reachable by the auditor | Repo ui/index.html:670 "Infrastructure condition: Where roads and pipes are wearing out, and whether 311 requests about them are rising"; ui/app.js:142 renders view=infra. The producer must confirm the live page loads. |
| C11 | Thumbnail "11.5°C → −1°C" | FAIL | The figures match C1 and C6, but the thumbnail has no "so far" label on today's reading and no "forecast" label on Friday's. A same-day reading must be marked "so far". Fix: add a small "SO FAR TODAY · YYC AIRPORT" under 11.5°C and "FRIDAY · FORECAST" beside −1°C. |
| C12 | "Enjoy today's warmth, Calgary" (hook) / "Did you get outside today, Calgary? Enjoy it while it lasts ☀️" | FAIL (timing) | The post goes out at 7:45 PM, after sunset (5:31 PM ABT). The temperature had already fallen to 7.6 at 3 PM, and tonight's forecast is "a few rain showers or flurries ... Low zero". "Enjoy" in the present tense is stale by then. Fix the hook to something like "Today was the warm one, Calgary." and the caption first line to "Did you get outside today, Calgary? That was the warm part ☀️". |
| C13 | Map and motion direction: storm from the northwest (S3), "N ↓" wind (S6) | PASS | Statement: strong northwest winds; snow begins over central Alberta and spreads southeastward. Calgary forecast: wind north. |
| C14 | Attribution: "ENVIRONMENT CANADA OBSERVATION" chip and source line "Environment Canada · observations" | FAIL (attribution) | The SWOB record says `data_pvdr: NAV CANADA` and "Observational data provided by NAV CANADA. All rights reserved." Fix: the chip should read "ENVIRONMENT CANADA / NAV CANADA OBSERVATION" (or "AIRPORT OBSERVATION · NAV CANADA VIA ENVIRONMENT CANADA"), and the source line should read "Environment Canada forecast; airport observation provided by NAV CANADA, Dec 10, 2026". |

## Flags
- **F1 (required): forecasts are voiced as certain facts.** Narration lines 2 to 5 have no spoken attribution or hedge, and scenes S3 and S4 have no FORECAST chip. Example fixes:
  - Line 2: "Tomorrow, Environment Canada says a winter storm moves through Alberta."
  - Line 3: "Snow is expected to be heaviest in the morning commute, likely under five centimetres."
  - Line 5: "The forecast stays near minus one, with a wind chill of minus eleven by afternoon."
  - Add a "FORECAST" chip to S3 and S4 (S5 to S8 already have one).
  
  The caption and description are attributed already and are fine.
- **F2 (required): timing of the hook and the caption's first line.** See C12.
- **F3 (required before scheduling): the statement's expiry.** In alerts_api.json and the citypage XML, the SPS bulletin expires at 02:45Z Dec 11, which is 8:45 PM ABT on Dec 10, one hour after the post. Right before scheduling, re-check that the statement is still in effect for the City of Calgary. If it has been upgraded (for example to a snowfall or wind warning), changed or ended, update the on-screen line "Special weather statement in effect for the City of Calgary" and the narration, then re-audit. Also re-check that the CYYC maximum so far is still 11.5.
- **F4 (required): thumbnail labels.** See C11.
- **F5 (required): NAV CANADA attribution.** See C14.
- **F6 (housekeeping, required for the claims table):** label local times ABT (UTC-6), and make cyyc_today_so_far.txt use 06Z as the start of the local day. The figure does not change.

### Checked with no problem found
- Every spoken number matches its on-screen figure: 11.5, 5 CM, 70, −1, −11.
- No digits in the narration or burned-in captions. No digits in the Instagram caption text.
- The opening hook is present and runs under 2 s. Frame 0 has a visual hook (11.5°C mid-slam).
- The closing yes/no question is neutral, not leading.
- The Instagram first line is about today and the viewer (only its tense needs the F2 fix).
- No province-wide figure is presented as Calgary's. "Under 5 cm" names Calgary in the source, and the gusts use Calgary's 70, not the provincial range.
- "Tomorrow" means Friday Dec 11, which is correct for a post on Thursday evening.
- No politics and no fear-mongering. "Potent winter storm" is ECCC's own phrase.
- No person named Hassan. No league or team logos.

### Advisory (non-blocking)
- Calgary's own Friday forecast reads "A few flurries ending in the morning then a mix of sun and cloud". Adding "a few flurries" to line 3, or showing light rather than heavy snow in S4, would keep the snow from being overstated against the storm framing.
- For a Friday-commute story, ?view=cameras (Traffic cameras) or ?view=livemap (live traffic incidents) may fit the first-comment link better than ?view=infra.
- The YouTube title "Winter Storm Friday" is acceptable shorthand for ECCC's statement.

VERDICT: NOT APPROVED. Required fixes:
1. Hedge or attribute the forecast lines in the narration and add FORECAST chips to S3 and S4 (F1).
2. Change the past-tense hook and the caption's first line (F2, C12).
3. Add "so far" and "forecast" labels to the thumbnail (F4, C11).
4. Credit NAV CANADA for the airport observation (F5, C14).
5. Fix the ABT time labels in the claims table and evidence note (F6).
6. Immediately before scheduling, re-check that the SPS is still in effect for the City of Calgary and that the CYYC maximum so far is still 11.5 (F3).
7. Confirm that the calgaryinsight.ca/?view=infra link loads live (C10).

# Fact audit · Calgary Right Now · Thu Dec 17, 2026 (19:45 Calgary) · round 1

Package: /home/claude/studio/packages/2026-12-17-RIGHTNOW-friday-then-snow.md (not edited)
Scene code: /home/claude/studio/production/2026-12-17-RIGHTNOW-friday-then-snow/scene.js (not edited); closer from /home/claude/studio/motion/engine/motion.js (M.closer)
Thumbnail and stills viewed: friday-then-snow-thumb.jpg; stills/still_0000.00.png, still_0009.00.png, still_0011.50.png, still_0017.00.png
Auditor: independent. I did not write the package or the scene. All sources were re-opened live on Dec 17, 2026, 21:19–21:22 UTC (15:19–15:22 Calgary). Working copies are in the scratchpad only.

## Sources re-opened
- **AB hour folders listed live:** 15 to 21 each hold s0000047_en files. Folders 22 and 23 have none yet. The newest file is **https://dd.weather.gc.ca/today/citypage_weather/AB/21/20261217T210126.555Z_MSC_CitypageWeather_s0000047_en.xml**. HTTP 200, 34,469 bytes. It is the same URL as evidence/citypage_1100ABT_url.txt and **byte-identical** to evidence/citypage_1100ABT.xml (checked with cmp).
  - File created: Thursday December 17, 2026 at 21:01 UTC / 15:01 ABT.
  - **Forecast issued: Thursday December 17, 2026 at 11:00 ABT (17:00 UTC).**
  - Location: Calgary, code s0000047, 51.05N 114.06W.
  - **`<warnings />` is empty.** No warning is in effect for Calgary.
- **Earlier files cross-checked:** AB/16 163122.405Z and AB/20 200112.713Z carry the same 11:00 ABT issue. All forecast periods are identical; only the file-creation time differs.
- **Calendar** (Python datetime): 2026-12-17 Thu, 18 Fri, 19 Sat, 20 Sun, 21 Mon, 22 Tue, 23 Wed.
- **Time zone:** tzdata America/Edmonton gives 15:21 CST at 21:21 UTC, so Calgary is on **UTC−6** this winter. That matches ECCC's "ABT" (UTC−6). The brief's "UTC-7" does not apply. No clock time appears in the video, so nothing on screen is affected.
- **First-comment link:** https://calgaryinsight.ca/?view=cameras returns **HTTP 200**, and so does the full UTM link. The page contains `data-view="cameras"`.

Full 7-day forecast, newest issue (11:00 ABT):

| Period | ECCC text |
|---|---|
| Thursday (Today) | Sunny. Wind west 20 km/h gusting to 40. High plus 3. |
| Thursday night | Increasing cloudiness early this evening. Wind west 30 km/h gusting to 50. Low minus 2. Wind chill minus 8 this evening. |
| Friday | A mix of sun and cloud. Wind west 30 km/h gusting to 50. High 6. |
| Friday night | Clear. Low minus 5. |
| Saturday | A mix of sun and cloud. High zero. |
| Saturday night | Clear. Low minus 8. |
| Sunday | Increasing cloudiness. High minus 4. |
| Sunday night | Snow. Low minus 10. |
| Monday | Snow. High minus 4. |
| Monday night | Cloudy with 60 percent chance of flurries. Low minus 10. |
| Tuesday | A mix of sun and cloud. High minus 6. |
| Tuesday night | Cloudy periods. Low minus 10. |
| Wednesday | A mix of sun and cloud. High plus 1. |

## Claim-by-claim

| # | Claim as worded (all places) | What the newest source says | Verdict |
|---|---|---|---|
| C1 | "...forecast has a high of plus six on Friday." / "+6°C" (S0, S2 counter) / "FRIDAY'S HIGH · FORECAST" / "FRI DEC 18 · HIGH" / bar "+6°" FRI / caption "Friday is the mild day..." / title "+6°C Friday" | Friday: "A mix of sun and cloud. Wind west 30 km/h gusting to 50. High 6." Fri = Dec 18. | **PASS** (the title wording is flagged in R1) |
| C2 | "Saturday's high drops to zero." / "0°" + "SAT" flat marker / caption "colder over the weekend" | Saturday: "A mix of sun and cloud. High zero." | **PASS** |
| C3 | "Sunday, minus four." / "−4°" + "SUN" / caption "colder over the weekend" | Sunday: "Increasing cloudiness. High minus 4." | **PASS** |
| C4 | "Snow is on the way." / "Then snow, Sunday night and Monday." / "SNOW" / "SUN NIGHT, DEC 20" / "MON DEC 21" / hook "SNOW'S COMING" / caption "snow Sunday night and Monday" / title "Then Snow" | Sunday night: "Snow. Low minus 10." Monday: "Snow. High minus 4." Monday night: 60% chance of flurries. | **PASS** (the first-comment wording is flagged in O1) |
| C5 | "And Tuesday's high is just minus six." / "−6°C" / "TUE DEC 22 · HIGH" / caption "a cold Tuesday" | Tuesday: "A mix of sun and cloud. High minus 6." | **PASS** |
| C6 | Date chips FRI DEC 18, SUN NIGHT DEC 20, MON DEC 21, TUE DEC 22; "ISSUED THU DEC 17"; source line "issued Dec 17, 2026"; thumbnail "CALGARY · FRI DEC 18" | Forecast issued Thursday December 17, 2026 at 11:00 ABT. The calendar confirms Fri 18, Sun 20, Mon 21, Tue 22. | **PASS** |
| C7 | "ENVIRONMENT CANADA" / "CALGARY FORECAST" / "Environment Canada's Calgary forecast" / source line "Environment Canada forecast for Calgary" | ECCC citypage, location name "Calgary", s0000047 | **PASS** |
| C8 | "Friday is the mild day" (caption) / "Enjoy Friday" (hook) | Friday's high of 6 is the highest of all 7 forecast days (Thu +3, Fri 6, Sat 0, Sun −4, Mon −4, Tue −6, Wed +1). It is also the last day above zero before the Sunday-night snow. | **PASS**: fair, not cherry-picked (see fairness notes) |
| C9 | "Got plans for Friday, Calgary?" / "Ready for the snow? Yes or no?" | Viewer prompts, not facts. The question is neutral and can be answered in one word. | **PASS** |

**All 9 claims pass against the newest forecast issue. No figure has changed since the evidence copy.**

## On-screen inventory (scene.js) vs package
| Scene | Drawn by scene.js | Listed in package | Correct |
|---|---|---|---|
| S0 | "+6°C"; kinetic "Enjoy Friday. Snow's coming." (shown uppercase); chip "FRIDAY'S HIGH · FORECAST" (from 0.4 s); source FC (from 0.6 s); the THUMB branch adds "CALGARY · FRI DEC 18" | yes | yes |
| S1 | "N ↑", "ENVIRONMENT CANADA", "CALGARY FORECAST · ISSUED THU DEC 17", map source | yes | yes |
| S2 | counter rising to "+6°C", "FRI DEC 18 · HIGH", "FORECAST", FC | yes | yes |
| S3 | "FORECAST HIGHS", axis "0°", "+6°"/"0°"/"−4°", "FRI"/"SAT"/"SUN"; bars scale 46 px/°, so +6 → 276 px up and −4 → 184 px down (in proportion) | yes ("0°" axis label not in the table; trivial) | yes |
| S4 | "SNOW", "SUN NIGHT, DEC 20", "MON DEC 21", "FORECAST", FC | yes | yes |
| S5 | "−6°C", "TUE DEC 22 · HIGH", "FORECAST", FC | yes | yes |
| S6 | "READY FOR THE SNOW? YES OR NO?", "Drop your thoughts below 👇", "calgaryinsight.ca", map source | yes | yes |
| overlay | header from 3 s (not on the closer); captions = narration word for word | yes | yes |

Every data scene (S0, S2–S5) carries a FORECAST chip and the source line "Environment Canada forecast for Calgary · issued Dec 17, 2026".

## Rules check
- Spoken narration (6 lines): no digits, no "a.m."/"p.m.", no dotted abbreviations (checked by script). Number words match the figures: plus six = +6, zero = 0, minus four = −4, minus six = −6. OK.
- Instagram caption: no digits (checked by script). Line 1 "Got plans for Friday, Calgary? ☀️" is about you. The question is followed by "Drop your thoughts below 👇". It has "🔗 Link in bio", the Follow line, and the calgaryinsight.ca line. Hashtags: #yyc #calgary #yycweather (the "now" tag) #CalgaryRightNow #CalgaryWeather, which is 5. OK.
- YouTube title: 80 characters, searchable, ends " | Calgary Right Now #shorts". OK apart from R1. Tags: 10, all relevant.
- Visual hook at frame 0: "+6°C" mid-slam and "ENJOY" visible on a gold sky (still_0000.00 confirms). OK.
- No end card; the closer is the question. calgaryinsight.ca is in the closer and the caption. OK.
- No person's name anywhere, no crime, tragedy or politics. Metric units only (°C). OK.
- Forecasts as observed facts: none are worded as observed. On screen, every forecast figure is labelled FORECAST. In narration, line 1 attributes the list ("Environment Canada's Calgary forecast has...") and lines 2–4 continue it. Exceptions: the title (R1) and the first comment (O1).

## Fairness / framing
- "Enjoy Friday. Snow is on the way." / "Friday is the mild day": **fair**. Friday's forecast high (6) is the warmest of the full 7-day forecast, ahead of today's +3 and Wednesday's +1. Friday is "a mix of sun and cloud" with no precipitation. Snow is forecast Sunday night and Monday. Friday also has a west wind of 30 km/h gusting to 50, which the video leaves out. That is not misleading for a "mild day" framing.
- "Then it turns to winter" (caption) and stopping at Tuesday's −6: the forecast rebounds to a high of plus 1 on Wednesday (Dec 23). The video's scope is "what's coming" through Tuesday, so this is not material cherry-picking. See O3.

## Flags

### Required
- **R1. The YouTube title states forecast figures without a forecast label.** "Calgary Weather This Weekend: +6°C Friday, Then Snow" is read on its own in search, with no FORECAST chip or attribution beside it. "This Weekend" is also loose, since Friday is not the weekend and the snow runs into Monday. Fix: **"Calgary Weather Forecast: +6°C Friday, Then Snow | Calgary Right Now #shorts"** (73 characters, searchable on "Calgary weather forecast"). Update the C1/C4 rows of the claims table to the new title wording.

### Condition at scheduling (already in the package; not a fix)
- **Freshness re-check.** ECCC normally reissues the Calgary forecast in the afternoon. At 21:22 UTC, AB/22 and AB/23 had no s0000047 file yet, so the 4 PM ABT issue could not be audited. Before scheduling, read the newest s0000047_en.xml (AB/22 or AB/23, or AB/00–01 under the Dec 18 UTC date). Any change to Friday 6, Saturday zero, Sunday −4, the Sunday-night/Monday snow, Tuesday −6, or any new warning means updating the narration, screen, caption, title and table, and running a new audit round.

### Optional / recommended
- **O1. First comment, "before Monday's snowy commute".** This is a forecast stated as certain, and the claims table does not list it (C4 omits the first comment). Fix: "🔗 Check Calgary's traffic cameras before Monday's forecast snow: https://calgaryinsight.ca/?view=cameras&utm_…", and add the wording to C4. The link loads (200).
- **O2. Snow falling over Friday's gold sky (S0 and thumbnail).** It is meant as "snow is on the way", but the thumbnail pairs falling snow and a snow bank with the chip "CALGARY · FRI DEC 18". Friday's forecast has no precipitation. Consider fewer flakes on the thumbnail, or dropping the Friday date chip there in favour of the S0 chip set.
- **O3. Caption "Then it turns to winter".** Wednesday's forecast high is plus 1. Wording such as "Then it turns colder" avoids implying a lasting change. Optional.
- **O4. Hook line 0 "Snow is on the way."** It comes before the attribution in line 1 (the FORECAST chip shows from 0.4 s). Acceptable as a hook. "Snow's in the forecast" would be stricter.
- **O5. Cosmetic: the S0 kinetic highlight does not work.** `highlight: ['Friday.', "Snow's"]` is compared against lowercased, apostrophe-stripped words ("friday.", "snows"), so neither word turns gold. Use `['friday.', 'snows']`. The thumbnail confirms the hook is all white. The S2 counter briefly shows "+0°C" to "+5°C" while it rolls, which is normal for a counter.
- **O6. The YouTube description includes "🔗 Link in bio".** The package already acknowledges this. It means nothing on YouTube.
- **O7. Time-zone note.** Calgary is UTC−6 this winter (tzdata CST, ECCC ABT), so 19:45 Calgary is 01:45 UTC Dec 18. The package is consistent with this.

## VERDICT: NOT APPROVED
Required fix: **R1** (add "Forecast" to the YouTube title, as above, and update the claims-table title wording). All 9 claims pass against the newest ECCC issue (11:00 ABT, file 21:01 UTC), and there is no warning in effect. After R1, plus the scheduled freshness re-check (no figure changes), the package can be approved.

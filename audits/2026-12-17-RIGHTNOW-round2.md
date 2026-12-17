# Audit round 2 · 2026-12-17 RIGHTNOW · "Enjoy Friday. Snow's in the forecast."

Package: packages/2026-12-17-RIGHTNOW-friday-then-snow.md (read in full). Also checked: production/2026-12-17-RIGHTNOW-friday-then-snow/scene.js, motion/engine/motion.js (M.closer), friday-then-snow-thumb.jpg, hook_sheet.jpg, evidence/.
Audit run: Thu Dec 17, 2026, 21:24 UTC (15:24 ABT).

## Source re-check
- Newest Calgary file found: https://dd.weather.gc.ca/today/citypage_weather/AB/21/20261217T210126.555Z_MSC_CitypageWeather_s0000047_en.xml
  - xmlCreation: Thu Dec 17, 2026, 21:01 UTC (15:01 ABT). forecastIssue: Thu Dec 17, 2026, 17:00 UTC (11:00 AM ABT).
  - Folders listed: AB/17 to AB/21 each have one s0000047_en file (17:00, 18:01, 19:01, 20:01, 21:01 UTC). AB/22 and AB/23 are still empty. The newest file is the same one as the evidence URL.
  - A fresh curl of the evidence URL returned HTTP 200 and is byte-identical to evidence/citypage_1100ABT.xml.
- `<warnings />` is empty. There is no warning in effect for Calgary.
- Forecast periods in the newest issue (11:00 AM ABT): Today (Thu) high plus 3 · Fri "A mix of sun and cloud. Wind west 30 km/h gusting to 50. High 6." · Fri night low minus 5 · Sat "A mix of sun and cloud. High zero." · Sat night low minus 8 · Sun "Increasing cloudiness. High minus 4." · Sun night "Snow. Low minus 10." · Mon "Snow. High minus 4." · Mon night "Cloudy with 60 percent chance of flurries. Low minus 10." · Tue "A mix of sun and cloud. High minus 6." · Tue night low minus 10 · Wed high plus 1.
- No newer issue exists yet. No figure has changed.
- Calendar (Python datetime): Thu Dec 17, Fri Dec 18, Sat Dec 19, Sun Dec 20, Mon Dec 21, Tue Dec 22, Wed Dec 23, 2026.
- The secondary URL (weather.gc.ca location page) could not be fetched. The proxy reset the connection. No figure depends on it.

## Claims
| # | Claim | Verdict | Note |
|---|---|---|---|
| C1 | Fri high plus six / "+6°C" / "FRIDAY'S HIGH · FORECAST" / "FRI DEC 18 · HIGH" / "FRI +6°" / title "+6°C Friday" | PASS | Friday "High 6." Labelled forecast. |
| C2 | "Saturday's high drops to zero." / "SAT 0°" | PASS | Saturday "High zero." |
| C3 | "Sunday, minus four." / "SUN −4°" | PASS | Sunday "High minus 4." |
| C4 | Snow Sunday night and Monday / "SNOW" "SUN NIGHT, DEC 20" "MON DEC 21" / "THEN SNOW." / caption / title / first comment "Monday's forecast snow" | PASS | Sunday night "Snow." Monday "Snow." |
| C5 | "Tuesday's high is just minus six." / "−6°C" "TUE DEC 22 · HIGH" / "a cold Tuesday" | PASS | Tuesday "High minus 6." (See R1: the drawing on this scene is wrong.) |
| C6 | Day↔date chips; "ISSUED THU DEC 17"; source line "issued Dec 17, 2026" | PASS | forecastIssue Thu Dec 17, 2026, 11:00 ABT. The dates match the calendar above. |
| C7 | "Environment Canada's Calgary forecast" / "ENVIRONMENT CANADA" "CALGARY FORECAST" | PASS | Site s0000047, location "Calgary". |
| C8 | "Friday is the mild day" / "Enjoy Friday" | PASS | Friday's 6 is the highest high in the whole forecast (Thu 3, Sat 0, Sun −4, Mon −4, Tue −6, Wed 1). |
| C9 | "Got plans for Friday, Calgary?" / "Ready for the snow? Yes or no?" | PASS | Viewer prompts. The question is neutral. |
| C10 (added) | First comment "Check Calgary's traffic cameras" → calgaryinsight.ca/?view=cameras | PASS | HTTP 200, with and without UTM. The live page has the "Traffic cameras" view. |

Every spoken number matches its figure: plus six = +6, zero = 0, minus four = −4, minus six = −6. Every figure is labelled as a forecast, and none is stated as observed. All units are metric (°C).

## Flags: required
- **R1 (drawing contradicts the forecast).** S5, the "TUE DEC 22 · HIGH" / "−6°C" scene, draws falling snow. scene.js line 130 has `M.weather(c, 'snow', t, W, H, { count: 140, ... })` over `stormSky`, which is a dark overcast sky. The forecast for Tuesday is "A mix of sun and cloud. High minus 6.", with no precipitation. The package's own S5 description ("−6°C in ice blue, frost creeping in") does not mention snow either. Fix: remove the `M.weather(... 'snow' ...)` call from S5, keep the frost, and preferably use a cold clear or partly cloudy sky (for example `sunSky(c, t, 0)`) instead of `stormSky`. Re-render and re-check the S5 stills.

## Flags: optional
- O1. S2 (Friday) draws a cloudless sunny sky, and the caption uses ☀️. Friday's forecast is "a mix of sun and cloud". 🌤️ and a few clouds would match better. This is minor and not misleading.
- O2. The caption says "Then it turns colder: a colder weekend". "colder" appears twice. Suggested wording: "Then it turns cold: a chilly weekend, snow Sunday night and Monday, and a frigid Tuesday." This is style only.
- O3. Some scene.js comments are stale. Line 85 says "snow creeping up from the bottom", but the code draws `coldBand`. The header says "Snow is on the way". Some claim tags in the comments (S1 "C9") do not match the package's figure map. These are comments only and nothing is drawn from them.
- O4. Before scheduling, follow the package's own pre-post re-check. The 21:01 UTC file still carries the 11:00 AM issue, and the afternoon issue is not out yet. Re-read the newest AB/22 or AB/23 file before 19:45 ABT. Any change to Fri, Sat or Sun highs, the Sun night or Mon snow, or the Tue high needs another audit round. Also check `<warnings>` again.

## Format checks (all OK)
- Narration: 6 lines. No digits, no "a.m." or "p.m." (checked by script). Burned-in captions use the narration word for word (`S.captionAt`).
- Frame 0 (hook_sheet): the gold sky, "+6°C" mid-slam and "ENJOY" are on screen, and "FRIDAY." is fading in. No snow is drawn on Friday in S0 or in the thumbnail; the steel cold band is used instead. The thumbnail matches the package description: "+6°C", "FRIDAY'S HIGH · FORECAST", "CALGARY · FRI DEC 18", and the logo.
- Closer: `M.closer` draws "READY FOR THE SNOW? YES OR NO?", then "Drop your thoughts below 👇", then "calgaryinsight.ca". There is no end card. The header is hidden on the closer.
- Instagram caption: 0 digits. Line 1 ("Got plans for Friday, Calgary? ☀️") speaks to the viewer. The question is "Ready for the snow: yes or no?", followed by "Drop your thoughts below 👇". It has "🔗 Link in bio", the Follow line and the calgaryinsight.ca line. Hashtags: #yyc #calgary #yycweather (the now tag) #CalgaryRightNow #CalgaryWeather, which is 5.
- YouTube title: "Calgary Weather Forecast: +6°C Friday, Then Snow | Calgary Right Now #shorts". It is 76 characters, searchable, labelled as a forecast, and ends with the required suffix. All 10 tags are on topic.
- No names of the people behind the account. No crime, tragedy or politics. CTV is mentioned only in the internal notes and is not posted.
- Source lines on the data scenes and the map attribution on the map scenes are present.

## Verdict: NOT APPROVED
All 10 claims PASS against the newest issue (11:00 AM ABT, file 21:01 UTC). One required fix: R1, remove the falling snow drawn on Tuesday's scene (S5) and re-render. After that fix, and a clean O4 pre-post re-check, the package can be approved.

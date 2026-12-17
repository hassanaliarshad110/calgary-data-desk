# Audit round 4: 2026-12-17 Calgary Right Now, "Enjoy Friday. Snow's in the forecast."

Independent re-audit after Environment Canada's new forecast. Package: packages/2026-12-17-RIGHTNOW-friday-then-snow.md (whole file read, audit history included). Also checked: scene.js, friday-then-snow-thumb.jpg, hook_sheet.jpg, stills/changed_scenes.jpg, evidence/.

## Source re-check (done 22:05 UTC = 16:05 ABT, Thu Dec 17, 2026)
- I downloaded the cited URL again (https://dd.weather.gc.ca/today/citypage_weather/AB/22/20261217T220148.940Z_MSC_CitypageWeather_s0000047_en.xml): HTTP 200, and it is byte-identical to evidence/citypage_1600ABT.xml.
- Directory listings for the s0000047_en files:
  - AB/22/: only 20261217T220148.940Z.
  - AB/23/: no file yet.
  - today/…/AB/00/: only 20261217T000132.853Z (Dec 17 00:01 UTC, older).
  - Next-day folder 20261218: 404 (not created yet).
- **Newest file:** https://dd.weather.gc.ca/today/citypage_weather/AB/22/20261217T220148.940Z_MSC_CitypageWeather_s0000047_en.xml. It is the forecast issued "Thursday December 17, 2026 at 16:00 ABT" (22:00 UTC). The site is Calgary, s0000047.
- **Warnings:** `<warnings />` (none).
- **Forecast in that file:**
  - Tonight (Thursday night): low −2.
  - Friday: "Mainly sunny… High 6."
  - Friday night: low −5.
  - Saturday: "Sunny. High zero."
  - Saturday night: low −9.
  - Sunday: "Increasing cloudiness. High minus 3."
  - Sunday night: "Snow. Low minus 9."
  - Monday: "Snow. High minus 8."
  - Monday night: "Cloudy with 60 percent chance of flurries."
  - Tuesday: "A mix of sun and cloud. High minus 5."
  - Wednesday: "Sunny. High plus 4."
- **Figures used vs. newest issue:** Fri 6, Sat 0, Sun −3, snow Sunday night and Monday, Mon −8. All match. No changed figure.
- **Calendar (checked with Python):** Thu Dec 17, Fri Dec 18, Sat Dec 19, Sun Dec 20, Mon Dec 21, Tue Dec 22, Wed Dec 23, 2026.

## Claims
| # | Claim | Verdict | Note |
|---|---|---|---|
| C1 | Friday high plus six. This covers the narration, "+6°C", "FRIDAY'S HIGH · FORECAST", "FRI DEC 18 · HIGH", "FRI +6°", the caption and the title. | PASS | Friday: "Mainly sunny… High 6." |
| C2 | Saturday's high drops to zero / "SAT 0°" / "a chilly weekend" | PASS | "Sunny. High zero." |
| C3 | "Sunday, minus three." / "SUN −3°" | PASS | "Increasing cloudiness. High minus 3." |
| C4 | Snow Sunday night and Monday. This covers the narration, hook, "SNOW", the chips, the caption, the title, the first comment, and the snow drawn in S4/S5. | PASS | Sunday night "Snow. Low minus 9."; Monday "Snow. High minus 8." |
| C5 | "Monday's high is just minus eight." / "−8°C" "MON DEC 21 · HIGH" / "a cold, snowy Monday" | PASS | "Snow. High minus 8." It is the lowest forecast high from Friday to Wednesday (6, 0, −3, −8, −5, +4). |
| C6 | Day/date chips (FRI DEC 18, SUN NIGHT DEC 20, MON DEC 21, thumbnail "CALGARY · FRI DEC 18") and "ISSUED THU DEC 17" | PASS | The issue time and the calendar both confirm them. |
| C7 | "Environment Canada's Calgary forecast" / "ENVIRONMENT CANADA" "CALGARY FORECAST" | PASS | ECCC citypage, location Calgary s0000047. |
| C8 | "Friday is the mild day" / "Enjoy Friday" | PASS | Friday's +6 is the highest in the whole forecast and the last day above zero before the snow. See optional O1. |
| C9 | Viewer prompts ("Got plans for Friday, Calgary?", "Ready for the snow? Yes or no?") | PASS | These are not factual claims, and the question is neutral. |
| C10 | First-comment link https://calgaryinsight.ca/?view=cameras | PASS | HTTP 200 now. The full UTM URL also returns 200. |

## On-screen figures (scene.js and images)
- **S0 and thumbnail:**
  - Frame 0 shows "+6°C" mid-slam, the hook words punching in and a gold sky.
  - The cold band is drawn with coldBand. No snow is drawn on Friday's sky. The hook sheet and the thumbnail confirm this.
  - The chip reads "FRIDAY'S HIGH · FORECAST". The thumbnail chip reads "CALGARY · FRI DEC 18". All correct.
- **S1:** "ENVIRONMENT CANADA", "CALGARY FORECAST · ISSUED THU DEC 17", the real map, and "N ↑". Correct.
- **S2:** the counter rolls to +6°C, with "FRI DEC 18 · HIGH" and "FORECAST". Correct.
- **S3** (checked in changed_scenes.jpg):
  - FRI +6° (gold bar, above zero), SAT 0° (flat marker), SUN −3° (ice bar, below zero).
  - Bars are scaled at 46 px/°, and the chip reads "FORECAST HIGHS". Correct.
  - There is no snow call in this scene.
- **M.weather('snow') calls:**
  - S4 shows Sun night and Mon, which are forecast "Snow". OK.
  - S5 shows Monday, forecast "Snow. High minus 8.". OK.
  - S6 is the closer: the night map with snow and "Ready for the snow?". No day is labelled, and it matches the snow forecast for Sunday night and Monday. OK.
  - No snow is drawn in S0, S2, S3 or the thumbnail.
- **S5** (checked in changed_scenes.jpg): "−8°C", "MON DEC 21 · HIGH" and "FORECAST", with light snow. Correct.
- **Spoken numbers vs. figures:** six/+6, zero/0, minus three/−3, minus eight/−8. All match. Units are °C, which is metric.
- **Labels:** every data scene carries "FORECAST" or "FORECAST HIGHS" plus the source line "Environment Canada forecast for Calgary · issued Dec 17, 2026".

## Other checks
- **Narration:** `narration_check.py` returns OK (6 lines). There are no digits, no "a.m."/"p.m." and no clock times.
- **Instagram caption:**
  - No digits (checked by script).
  - The first line speaks to the viewer ("Got plans for Friday, Calgary?").
  - The question is "Ready for the snow: yes or no?", followed by "Drop your thoughts below 👇". The question is neutral and has a one-word answer.
  - calgaryinsight.ca is present.
  - Hashtags are #yyc #calgary #yycweather (the "now" tag) #CalgaryRightNow #CalgaryWeather: 5 tags, the same as the precedent from Dec 14.
- **YouTube title:** "Calgary Weather Forecast: +6°C Friday, Then Snow | Calgary Right Now #shorts" (76 characters). It is searchable, labelled as a forecast, and has the correct suffix. The tags are relevant.
- **Visual hook and length:** the visual hook is on screen at frame 0. There is no end card; the closer holds about 1.5 s.
- **Content limits:**
  - No names of people behind the account appear in any published text.
  - No crime, tragedy or politics.
- **Claims table coverage:** every factual sentence and figure in the narration, the screen, the caption, the title, the first comment and the thumbnail maps to C1–C10. Nothing is missing.
- **Full-forecast framing:** the reel is a "what's coming this weekend" piece. Every figure it uses is accurate and labelled as a forecast. See O1.

## Flags
**Required:** none.

**Optional:**
- **O1:** The new 4:00 PM issue ends with a rebound to +4 on Wednesday (it was +1 in the 11:00 AM issue). The video and caption end on "a cold, snowy Monday", and "Friday is the mild day" uses the definite article. Changing it to "Friday is the mildest day in Environment Canada's forecast" would be exactly true. Mentioning the Wednesday rebound is optional; nothing in the package says the cold lasts.
- **O2:** The audit history's reason for the 🌤️ emoji says Friday is "a mix of sun and cloud". In the 4:00 PM issue Friday is "Mainly sunny". 🌤️ still fits, and ☀️ would too. Only the internal note is out of date.
- **O3:** hook_sheet.jpg and the thumbnail were rendered at 15:23, before the 4:00 PM update. Nothing in S0 or the thumbnail changed (Friday's +6 is unchanged), so they remain valid. Re-render them after the final render as normal QC.

**Standing condition (already in the package):** do the pre-post re-check of the newest ECCC citypage file before scheduling for 19:45. Any changed figure or any new warning means updating the package and running another audit.

## Verdict
**APPROVED.** All 10 claims PASS against the newest ECCC Calgary forecast (issued 4:00 PM ABT, 22:00 UTC, Dec 17, 2026), and no warnings are in effect. Nothing required is flagged.

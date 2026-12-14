# Calgary Right Now · Mon Dec 14, 2026 · Almost fourteen degrees warmer by three

- Series: Calgary Right Now (PLAYBOOK section 12), slot RIGHTNOW, type right-now
- Kind: 1 (weather that people feel today)
- Platforms: Instagram Reel (normal REEL, Monday) + YouTube Short. Never Facebook.
- Publish: 19:45 Calgary time, Mon Dec 14, 2026 (section 7 fallback if needed)
- Length target: about 21-24 s, 1080x1920, Kokoro af_heart, data-explainer lead
- Why this story: the swing every Calgarian felt today. The airport (CYYC) bottomed out at minus 7.3 °C this morning (07:00-08:00 ABT) and was plus 6.6 °C at 3:00 PM ABT: a rise of 13.9 °C in the same day, against a normal high of minus 1 for the date. Environment Canada's Calgary forecast then turns it around on Tuesday: north wind gusting to 70 km/h, 60 percent chance of flurries, low minus 9 Tuesday night. CTV News Calgary also ran "Warm and windy start to the week with snow possible Tuesday" this morning.
- Rotation and repeats: the last RIGHTNOW entry (Dec 13, bird count) was kind 3, so kind 1 is allowed. No MOMENT has posted today (the 10:41 watch logged "nothing rare so far"; Metricool shows no moment post today). The Dec 10 RIGHTNOW was a different event (Thursday's 11.5 °C maximum ahead of Friday's storm); this one is today's same-day swing from below the normal low range to well above the normal high, a different day, figure and angle. The Dec 6 MOMENT was an overnight chinook. Not the Lost Capital series. No crime, tragedy, victims or politics.

## Narration (as voiced; numbers in words; 7 lines)
0. Calgary's airport warmed up almost fourteen degrees today.
1. Its low was minus seven point three this morning.
2. By three this afternoon, it was plus six point six.
3. The normal high for today is minus one.
4. Tuesday's forecast flips it: north winds gusting to seventy kilometres an hour, and a chance of flurries.
5. Then a forecast low of minus nine Tuesday night.
6. Mild days or real winter? Which one?

Hook: line 0 (about 2.4 s; the on-screen hook and number are complete by 0.5 s), voice from 0.25 s. Closing: short two-option question (answerable in one word: "mild" or "winter") shown big with "Drop your thoughts below 👇" and calgaryinsight.ca, held about 1.5 s. No end card (under 2:00). Narration passes motion/engine/narration_check.py (no digits, no a.m./p.m., no dotted abbreviations). Times in words ("three this afternoon").

Names (PRONUNCIATION.md): Calgary (common word). No other names.

## On-screen text (every word and figure that appears)
- S0 hook (frame 0): big "↑13.9°C" (slamming in) + kinetic hook "YOU FELT THIS TODAY" + chip "WARMER BY 3 PM · YYC AIRPORT"
- S1: Calgary map (real city limits, rivers, roads), push-in to the airport, pin, chips "CALGARY INT'L AIRPORT" and "MON DEC 14"
- S2: cold dawn sky, frost; counter to "−7.3°C"; chips "THIS MORNING'S LOW · 7–8 AM" and "OBSERVATION"
- S3: line chart of today's hourly airport temperatures (midnight to 3 PM, real readings) drawing left to right; zero line labelled "0°"; end dot labelled "+6.6°C" with chip "3 PM"; axis labels "MIDNIGHT", "NOON", "3 PM"; the hourly line uses only the top-of-hour readings, and the −7.3 low is a separate ice-blue marker (not on the line) labelled "LOW −7.3°C (7–8 AM)"
- S4: two bars: "NORMAL HIGH −1°C" (grey) vs "TODAY 3 PM +6.6°C" (gold); chip "DEC 14"
- S5: wind streaks from the north, "N ↓" arrow, counter rolls up to "70" with "KM/H GUSTS"; chips "TUESDAY · NORTH WIND" and "FORECAST"
- S6: flurries over a steel sky; big "60%" + "CHANCE OF FLURRIES"; chips "TUESDAY" and "FORECAST"
- S7: "−9°C" in ice blue; chips "TUESDAY NIGHT · LOW" and "FORECAST"
- S8 closer: "MILD DAYS OR REAL WINTER? WHICH ONE?" "Drop your thoughts below 👇" "calgaryinsight.ca"
- Source line on data scenes (small): S0-S4 "Observation: NAV CANADA via Environment Canada · Calgary Int'l Airport · Dec 14, 2026" (S4 adds "Normal: Environment Canada"); S5-S7 "Environment Canada forecast for Calgary · issued Dec 14, 2026"; map scene adds "Map data © OpenStreetMap contributors · City of Calgary Open Data"
- Header from about 3 s: Calgary Insight logo + "Calgary Insight"; map scene shows "N ↑"
- Burned-in captions = narration lines word for word.

## Storyboard and production bible (section 3c)
Visual direction: cold-to-warm-to-cold. Morning cold = ice blue #9fdcff on navy #0a1628 with frost; today's warmth = gold #F2B632 / amber sky; Tuesday = steel #2b3a4f with ice blue figures. Fira Sans 800/900; numbers huge; full-frame skies, maps and charts to all four edges, no boxed pictures. Continuity: the rise is always gold; Tuesday's figures always ice blue; map north up.

| # | Time (approx) | Line | Visual hook / animation | Technique | Sound |
|---|---|---|---|---|---|
| S0 | 0.0-2.1 | 0 | Frame 0: sky split cold (bottom) to warm (top) with a rising gold arrow; "↑13.9°C" already mid-slam (scale 1.25→1); hook punches word by word; chip at 0.45 s | counter slam + kinetic type | impact at 0.03, reverse whoosh |
| S1 | 2.1-3.6 | 1a | push-in on the real Calgary map to the airport; pin drops; date chip | map push-in + pin drop | whoosh, ping |
| S2 | 3.6-5.3 | 1b | frosty dawn; counter falls to −7.3 | counter + frost | ticks, thud |
| S3 | 5.3-8.0 | 2 | hourly line chart draws left to right, climbing through zero; end dot pops at +6.6 | line chart reveal | rising whoosh, pop |
| S4 | 8.0-10.2 | 3 | two bars grow: normal −1 vs today +6.6 | comparison bars | ticks, pop |
| S5 | 10.2-13.2 | 4a | sky turns steel; streaks rush down from the north; counter to 70 KM/H | wind streaks + counter | wind gust, ticks, impact |
| S6 | 13.2-15.0 | 4b | flurries; "60%" slams in | particles + number slam | impact |
| S7 | 15.0-17.3 | 5 | "−9°C" drops in, frost creeps from the edges | number drop + frost | thud |
| S8 | 17.3-end | 6 | question card over the night map; "WHICH ONE?" highlighted; hold ~1.5 s after the voice | closer | resolve |

Cuts every 1.5-2.7 s throughout. Scene lengths come from the measured narration (durs.json).
AI video prompts (kept for a possible paid version; never run here): S0 "A prairie city skyline at dawn under frost, the sky warming to gold within seconds, stylised flat illustration, no people" · S3 "A glowing line graph rising across a dark navy frame, motion graphic" · S5 "Wind streaks rushing down across a steel-grey frame, motion graphic" · S6 "Light flurries over a stylised city at dusk". Image prompts: same, stills.
Sound design / cue sheet: cues.json (music bed low; impact at 0.03; whoosh per cut; ping at the pin; ticks under counters and bars; wind bed from S5 to the end; impact on "70", "60%"; thud on "−9°C"), voice on top, -14 LUFS.
EDL: one scene file, cuts at the times above; transitions whip/push 0.3 s.
Figure-to-claim map: ↑13.9°C / WARMER BY 3 PM / "almost fourteen degrees" → C3; YYC AIRPORT / CALGARY INT'L AIRPORT / MON DEC 14 → C1, C2, C8; −7.3°C / THIS MORNING'S LOW → C1; hourly chart, +6.6°C, 3 PM, TODAY 3 PM +6.6°C → C2, C9; LOW −7.3°C (7–8 AM) marker, THIS MORNING'S LOW · 7–8 AM → C1; YOU FELT THIS TODAY → C11; NORMAL HIGH −1°C / DEC 14 → C4; 70 KM/H GUSTS / TUESDAY · NORTH WIND → C5; 60% CHANCE OF FLURRIES → C6; −9°C TUESDAY NIGHT · LOW → C7.

## Instagram caption (also the Metricool post text; YouTube shows it as the description)
Did you feel that swing today, Calgary? 🌡️
Calgary's airport went from well below freezing this morning to well above it by mid-afternoon, far warmer than the normal high for mid-December.
Environment Canada's forecast turns it around on Tuesday: north winds, a chance of flurries and a much colder night.
Mild days or real winter: which one? Drop your thoughts below 👇
🔗 Link in bio
🔔 Follow @calgaryinsight for more Calgary stories
More Calgary stories, studies and analysis: calgaryinsight.ca

#yyc #calgary #yycweather #CalgaryRightNow #CalgaryWeather

## YouTube
Title: Calgary Weather Swing: −7.3°C to +6.6°C in One Day | Calgary Right Now #shorts
Description: the post text above. Metricool sends one shared text to Instagram and YouTube in a single post (the task requires ONE post), so the "🔗 Link in bio" line also appears in the YouTube description; accepted, as on earlier Right Now posts.
Description note (its first two lines after the hook answer the title: the airport went from well below freezing in the morning to well above it by mid-afternoon; Tuesday turns colder with north winds and a chance of flurries).
Tags (10): Calgary weather, Calgary weather today, Calgary temperature, Calgary forecast, Calgary wind, Calgary flurries, Alberta weather, yyc, Calgary, CalgaryRightNow
Category: EDUCATION · madeForKids false · isAiGeneratedContent false · public · type short

## First comment (Instagram + YouTube)
Text sent as firstCommentText (exactly this one line):
🔗 Check Calgary's traffic cameras before Tuesday's commute: https://calgaryinsight.ca/?view=cameras&utm_source=social&utm_medium=reel&utm_campaign=calgary_right_now

Link check (not posted): (Checked: https://calgaryinsight.ca/?view=cameras returned HTTP 200 on Dec 14, 2026 (evidence/calgaryinsight_cameras.html); the cameras view is data-view="cameras" in ui/index.html on main. No weather-specific page exists on the site.)

## Thumbnail (1080x1920, matches frame 0)
Full-bleed cold-to-warm sky (ice blue bottom, gold top), huge "↑13.9°C" in white with gold outline, "WARMER BY 3 PM · YYC AIRPORT" chip under it, hook "YOU FELT THIS TODAY" above, small "MON DEC 14" chip, small Calgary Insight logo. All text inside the centre 1080x1350.

## Claims table (section 3b)
Evidence folder: production/2026-12-14-RIGHTNOW-fourteen-degree-swing/evidence/ (swob/*.xml = the 22 hourly CYYC SWOB-ML records for Dec 14 00Z-21Z; cyyc_today_so_far.txt and cyyc_swob_20261214.json = parsed summary; citypage_latest.xml = ECCC citypage forecast for Calgary s0000047, issued 11:00 AM ABT, with URL in citypage_latest_url.txt). Local time is ABT (Alberta Time, UTC-6), as shown on weather.gc.ca ("3:00 PM ABT").

| # | Claim as worded (narration / screen / caption / title) | Exact figure, unit, period, boundary | Label | Source URL | Where in the source |
|---|---|---|---|---|---|
| C1 | "Its low was minus seven point three this morning." / "−7.3°C" "THIS MORNING'S LOW · 7–8 AM" / chart marker "LOW −7.3°C (7–8 AM)" / caption "well below freezing this morning" / title "−7.3°C" | −7.3 °C, lowest 1-hour minimum at Calgary Int'l Airport (CYYC) on Mon Dec 14, 2026 local day so far; occurred in the hour 07:00-08:00 ABT (13Z-14Z). Observational data provided by NAV CANADA, published by ECCC | fact (same-day observation) | https://dd.weather.gc.ca/today/observations/swob-ml/20261214/CYYC/ (only source for −7.3: weather.gc.ca's past-conditions page shows top-of-hour readings only, lowest 07:00 −5.9) | file 2026-12-14-1400-CYYC-MAN-swob.xml, element min_air_temp_pst1hr = -7.3 (also min_air_temp_pst6hrs = -7.3 in the 14Z-19Z records) |
| C2 | "By three this afternoon, it was plus six point six." / "+6.6°C" "3 PM" / caption "well above it by mid-afternoon" / title "+6.6°C" | +6.6 °C air temperature at CYYC at 21:00 UTC = 3:00 PM ABT, Mon Dec 14, 2026 (also the max of the past hour) | fact (same-day observation) | https://dd.weather.gc.ca/today/observations/swob-ml/20261214/CYYC/ ; cross-check https://weather.gc.ca/en/location/index.html?coords=51.046%2C-114.057 (current conditions "6.6°C", observed "3:00 PM ABT Monday 14 December 2026") | 2026-12-14-2100-CYYC-MAN-swob.xml air_temp = 6.6, max_air_temp_pst1hr = 6.6 |
| C3 | "Calgary's airport warmed up almost fourteen degrees today." / "↑13.9°C" "WARMER BY 3 PM · YYC AIRPORT" / thumbnail same / title "−7.3°C to +6.6°C in One Day" / caption "Did you feel that swing today" | 6.6 − (−7.3) = 13.9 °C, from the morning low (C1) to the 3 PM reading (C2), same local day, same station | fact (simple difference of two official observations) | as C1, C2 | arithmetic |
| C4 | "The normal high for today is minus one." / "NORMAL HIGH −1°C" "DEC 14" / caption "far warmer than the normal high for mid-December" | normal high −1 °C (normal low −14 °C) for Calgary for today, per ECCC's Calgary city page | fact | https://weather.gc.ca/en/location/index.html?coords=51.046%2C-114.057 ; citypage XML (URL in evidence/citypage_latest_url.txt) | "Normals: Max -1°C, Min -14°C"; XML regionalNormals "Low minus 14. High minus 1." |
| C5 | "Tuesday's forecast flips it: north winds gusting to seventy kilometres an hour" / "70 KM/H GUSTS" "TUESDAY · NORTH WIND" "FORECAST" / caption "north winds" | Tuesday Dec 15, 2026 Calgary forecast: "Wind west 20 km/h gusting to 40 becoming north 40 gusting to 70 in the morning." (ECCC, issued 11:00 AM ABT Dec 14) | forecast | https://weather.gc.ca/en/location/index.html?coords=51.046%2C-114.057 | forecast, "Tue" period |
| C6 | "and a chance of flurries" / "60%" "CHANCE OF FLURRIES" "TUESDAY" / caption "a chance of flurries" | "60 percent chance of flurries late in the morning and in the afternoon" (Tuesday) | forecast | same | forecast, "Tue" period |
| C7 | "Then a forecast low of minus nine Tuesday night." / "−9°C" "TUESDAY NIGHT · LOW" / caption "a much colder night" | Tuesday night: "Clear. Low minus 9." | forecast | same | forecast, "Tuesday night" period |
| C8 | "MON DEC 14" / "CALGARY INT'L AIRPORT" / "YYC AIRPORT" / "this morning", "today" | Observations are from Calgary Int'l Airport (CYYC), Monday Dec 14, 2026 | fact | https://dd.weather.gc.ca/today/observations/swob-ml/20261214/CYYC/ ; https://weather.gc.ca/en/location/index.html?coords=51.046%2C-114.057 ("Observed at: Calgary Int'l Airport 3:00 PM ABT Monday 14 December 2026") | SWOB file names / station; current-conditions header |
| C9 | S3 chart: hourly airport temperatures midnight to 3 PM | ABT hour: °C (air_temp at the top of each hour, 06Z-21Z), plotted exactly as in evidence/cyyc_today_so_far.txt: 00:00 −4.0, 01:00 −5.5, 02:00 −4.2, 03:00 −4.6, 04:00 −5.2, 05:00 −5.1, 06:00 −4.8, 07:00 −5.9, 08:00 −5.2, 09:00 −4.5, 10:00 −3.8, 11:00 −2.6, 12:00 −1.0, 13:00 0.8, 14:00 4.6, 15:00 6.6; the chart also marks the −7.3 hourly minimum (07:00-08:00) as the low point | fact (observations, plotted) | https://dd.weather.gc.ca/today/observations/swob-ml/20261214/CYYC/ | air_temp in each hourly record 06Z-21Z |
| C10 | "Mild days or real winter? Which one?" | closing question, opinion prompt (neutral, two-sided) | n/a | n/a | n/a |
| C11 | "YOU FELT THIS TODAY" (frame 0 and thumbnail) / caption "Did you feel that swing today, Calgary?" | framing of C1-C3 (the same-day swing at the city's official airport station); addresses the viewer, no new fact | interpretation | as C1-C3 | n/a |

Note: every observed figure is from the official airport station (CYYC), named in line 0 and on screen. "this morning", "this afternoon" and "today" refer to Mon Dec 14 (posted the same evening, and the screen shows MON DEC 14); the forecast lines name Tuesday.

Pre-post re-check (before scheduling): re-read the CYYC SWOB records (if a later hourly maximum exceeds 6.6, the 13.9 / "almost fourteen" wording is still true "by three this afternoon" but the hook and title will be reviewed) and the latest ECCC Calgary forecast for Tuesday (gusts, flurries, Tuesday night low); any change updates lines 4-5, S5-S7, the caption and the claims, with a new audit round.

## Audit history
(filled in below)

# Fact audit, round 2 (independent, fresh eyes) · Calgary Right Now · Thu Dec 10, 2026

Package: packages/2026-12-10-RIGHTNOW-warm-today-storm-friday.md
Audited: 21:28-21:45 UTC (15:28-15:45 ABT), Thu Dec 10, 2026. Post planned 19:45 ABT tonight; "tomorrow" = Fri Dec 11.

## Source access
- weather.gc.ca Calgary page and calgaryinsight.ca/?view=cameras: WebFetch blocked (permission not granted). dd.weather.gc.ca: blocked by the sandbox proxy (HTTP 403). For these I used the saved evidence (fetched 21:15 UTC via the studio-probe lane): swob_20261210.json, cyyc_today_so_far.txt, citypage_latest_21.xml (created 21:01 UTC, forecast issued 17:00 UTC = 11:00 ABT), citypage_ab52.json, alerts_api.json (timeStamp 21:15:31 UTC), weather_gc_calgary_page_text_1515.txt, and the site source on origin/main.
- Opened live: CTV News Calgary article (headline, dek, date Dec 10, 2026), CJWE article, Heartland News article.
- I parsed the raw SWOB JSON myself (not the summary file).

## Claims
| # | Claim | Verdict | Evidence |
|---|---|---|---|
| C1 | "Eleven and a half degrees at the airport so far" / 11.5°C, SO FAR TODAY · YYC AIRPORT, THU DEC 10, SO FAR · PRELIMINARY / "mild at the airport on Thursday" | PASS | Raw SWOB, station "Calgary International" (CYYC), data_pvdr NAV CANADA. Local day Dec 10 = reports 07Z onward (the 06Z report's past-hour max covers 23:00-00:00 ABT Dec 9). Highest value in any report from 06Z to 21Z: max_air_temp_pst1hr = 11.5 at the 19:00Z report (hour 12:00-13:00 ABT). max_air_temp_pst6hrs and pst24hrs = 11.5 at 19Z, 20Z and 21Z agree. Latest air_temp 7.6 at 21Z (15:00 ABT), so the temperature is falling. Not rounded up; marked "so far" and preliminary. The daily climate CSV row for Dec 10 is still empty, as expected. |
| C2 | "Tomorrow, Environment Canada says a winter storm moves through Alberta" / FRIDAY · WINTER STORM / "Special weather statement in effect for the City of Calgary" / title "Winter Storm Friday" | PASS (from evidence) | alerts_api.json: special weather statement, feature "City of Calgary", published 10:45Z (4:45 AM ABT) Dec 10, status issued. Text: "A potent winter storm will move through Alberta on Friday, bringing snowfall, strong winds and falling temperatures to the province." The weather.gc.ca page text says "In effect for: City of Calgary". Heartland News quotes the same text. Attributed to Environment Canada in the narration. |
| C3 | "Snow is expected to be heaviest in the morning commute" / HEAVIEST IN THE MORNING COMMUTE | PASS | Statement: "Along the QE2 corridor, including Calgary, Red Deer, and Edmonton, ... snowfall will be heaviest during the morning commute hours." This agrees with the Calgary Friday forecast ("A few flurries ending in the morning"). CJWE and Heartland say the same. Hedged with "expected". |
| C4 | "likely under five centimetres" / "< 5 CM" LIKELY · CALGARY | PASS | Statement: "snowfall accumulations will likely be less than 5 cm" along the QE2 corridor including Calgary. The "likely" hedge is kept. CJWE: "under 5 cm". |
| C5 | "Calgary's forecast: north winds gusting to seventy kilometres an hour" / 70 KM/H GUSTS, NORTH WIND / "strong north winds" | PASS (from evidence) | Calgary forecast issued 11:00 ABT, Friday: "Wind north 50 km/h gusting to 70." This is correctly given as Calgary's own forecast, not the province-wide 70-90 km/h in the statement. |
| C6 | "And near minus one" / −1°C FRIDAY · STEADY NEAR | PASS (from evidence) | Friday: "Temperature steady near minus 1." |
| C7 | "with a wind chill of minus eleven by afternoon" / −11 WIND CHILL · FRIDAY AFTERNOON / "a cold wind chill" | PASS (from evidence) | Friday: "Wind chill minus 11 in the afternoon." |
| C8 | "Allow extra time tomorrow morning" / "so allow extra time" | PASS | Statement: "Allow extra time for travel on Friday." The morning focus matches "heaviest during the morning commute hours". |
| C9 | "Weather Whiplash" (YouTube title) | PASS (interpretation) | CTV News Calgary, Dec 10, 2026, dek: "The next 48 hours will give the term 'weather whiplash' a whole new meaning for much of southern Alberta." The title uses it as a common idiom, which is fair framing of 11.5 today against near −1 tomorrow. |
| C10 | First-comment link: Calgary's traffic cameras, ?view=cameras | PASS (from site source; live fetch blocked) | origin/main ui/index.html line 133 has tab data-view="cameras" titled "Traffic cameras", and line 1037 has section id="view-cameras" with the h1 "Traffic cameras". ?view= deep links are used across the site (web/build_site.py line 78, ui/search.js). The link carries utm_campaign=calgary_right_now. |
| C11 | Thumbnail 11.5°C SO FAR TODAY · YYC AIRPORT → −1°C FRIDAY · FORECAST, "WARM TODAY. STORM TOMORROW." | PASS | Same evidence as C1, C6 and C2. |
| C12 | Hook "Today was the warm one, Calgary." / "That was the warm part" / "Warm today" | PASS (interpretation) | 11.5 so far today against Friday near −1 and Saturday high −2. Today's normal maximum is −1 (weather.gc.ca normals). Past tense suits a 7:45 PM post. The video pays off the hook. |
| C13 | Storm band from the northwest, north wind arrows | PASS | Statement: snow begins over central Alberta and spreads southeastward, with strong northwest winds. Calgary forecast: wind north. |
| C14 | "NAV CANADA OBSERVATION VIA ENVIRONMENT CANADA" | PASS | SWOB data_attrib_not: "Observational data provided by NAV CANADA." The records are published on ECCC's Datamart. |

## Flag checks
- Factual statements missing from the claims table: none found. Map attribution, the Deerfoot/Glenmore traffic dots and the frost and snow effects are illustration, not claims.
- Spoken numbers against figures: they all match (eleven and a half = 11.5; five centimetres = 5 cm; seventy = 70 km/h; minus one = −1; minus eleven = −11). The narration has no digits and no a.m./p.m.
- Forecasts as certain facts: none. The narration uses "Environment Canada says", "is expected", "likely" and "Calgary's forecast", and the screen chips say FORECAST.
- Same-day reading: marked "so far" and "preliminary", and not rounded up.
- Province against city: handled correctly. The 70 km/h gust is Calgary's forecast, not the provincial 70-90; "under 5 cm" is the corridor figure that names Calgary; "moves through Alberta" is attributed at province level.
- Timing: "Tomorrow" means Friday Dec 11 for a 7:45 PM Thursday post, which is correct. The statement covers Friday.
- Hook payoff: yes. Tone: calm and practical, not fear-mongering ("likely under five centimetres" keeps it in proportion), with no politics.
- Closing question "Ready for it? Yes or no?": two-sided and not leading. The opening hook is present (line 0 plus "WARM TODAY. STORM TOMORROW."), and the storyboard names the visual hook (S0 counter slam and kinetic type).
- Instagram caption first line ("Did you get outside today, Calgary? That was the warm part ☀️") is about today and the viewer. The CTA is present ("Drop your thoughts below 👇", the follow line, the calgaryinsight.ca line).
- No digits in the caption, YouTube title, description, tags or first comment.
- No mention of a person named Hassan in any public text.
- There are 5 hashtags, within section 0d's 4-5: #yyc #calgary #yycweather #CalgaryRightNow #ABStorm.

## Conditions the process already requires (these do not block approval)
1. **Re-check before scheduling.** The forecast audited was issued at 11:00 AM ABT. ECCC's afternoon update (about 4 PM ABT) will come before the 7:45 PM post, and the statement's expiry time is 02:45Z = 8:45 PM ABT, after which it is reissued or replaced. Right before scheduling, re-open the Calgary forecast and alerts:
   - If the Friday text changes "north 50 gusting to 70", "steady near minus 1" or "wind chill minus 11", update those figures and re-audit.
   - If the special weather statement for the City of Calgary has been replaced (for example by a winter storm or wind warning) or ended, change the S3 line "Special weather statement in effect for the City of Calgary" and re-audit.
   - Re-check the CYYC max so far. It is very unlikely to rise above 11.5 this evening, since it was 7.6 and falling at 3 PM, but if it does, update it.
2. Advisory only: #ABStorm is the tag ECCC asks the public to use for reporting severe weather. Media outlets also use it, so it is acceptable, but #yycsnow or #albertaweather would avoid adding a promotional post to that reporting stream. Your call.

## Unreachable sources (relied on saved evidence)
- https://weather.gc.ca/en/location/index.html?coords=51.05,-114.06: WebFetch permission not granted.
- https://dd.weather.gc.ca/today/observations/swob-ml/20261210/CYYC/: proxy 403.
- https://calgaryinsight.ca/?view=cameras: WebFetch permission not granted. Checked in the site source instead.
- I did not open weather.gc.ca/warnings/report_e.html?ab12, the past_conditions page or the climate hourly page (same blocked host). The saved alerts API and city page cover them.

VERDICT: APPROVED (subject to the mandatory same-day re-check in condition 1 right before scheduling)

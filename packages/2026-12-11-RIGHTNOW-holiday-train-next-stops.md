# Calgary Right Now · Dec 11, 2026 · Missed the Holiday Train? Its next stops near Calgary

- Series: Calgary Right Now (PLAYBOOK section 12), slot RIGHTNOW, type right-now
- Kind: 3 (something happening this week people will run into)
- Platforms: Instagram Reel (normal REEL, Friday) + YouTube Short. Never Facebook.
- Publish: 19:45 Calgary time, Fri Dec 11, 2026 (after the Calgary show, 7:00-7:30 PM at Anderson Station)
- Length target: about 20-25 s, 1080x1920, Kokoro af_heart, data-explainer lead with a map
- Why this story: the CPKC Holiday Train plays Calgary tonight (Anderson CTrain Station, 7:00 PM), and it is the thing many Calgarians are going to or talking about this week. Posted at 19:45, it speaks to everyone who missed it: the train still stops in Airdrie on Monday, and in Cochrane, Stoney Nakoda, Canmore and Banff on Tuesday. Free shows; donations go to local food banks.
- Rotation and repeats: last RIGHTNOW (Dec 10) was kind 1 (weather) and Dec 9 kind 2 (sport); kind 3 is allowed. Nothing in log.json in the last 14 days covers the Holiday Train (checked). No MOMENT posted today. Not the Lost Capital series. No crime, tragedy, victims or politics. CPKC is named only as the event's name; no logos, no photos of the train or performers (the train is drawn as a simple stylised silhouette of lights).

## Narration (as voiced; numbers in words; 7 lines)
0. Missed the Holiday Train tonight?
1. It's not done with us yet.
2. On Monday, it stops in Airdrie, at Nose Creek Park.
3. On Tuesday, it rolls west to Cochrane, Stoney Nakoda, Canmore and Banff.
4. The shows are free. Bring food or cash for the local food bank.
5. It's the train's twenty-eighth year raising food and money for food banks.
6. Going? Yes or no?

Hook: line 0 (about 1.5 s), voice from 0.25 s. Closing: one-word yes/no question shown big with "Drop your thoughts below 👇" and calgaryinsight.ca, held about 1.5 s. No end card (under 2:00). Narration passes motion/engine/narration_check.py (no digits, no a.m./p.m., no dotted abbreviations).

Names (PRONUNCIATION.md): Airdrie, Canmore, Stoney Nakoda (checked list); Cochrane (fixed in the voice list, "KOK-run"); Banff (fixed, "bamf"); Nose Creek Park (common words). Read the heard text for every name in asr_report.json.

## On-screen text (every word and figure that appears)
- S0 hook (frame 0): night map of south Calgary (real city limits, Red Line CTrain), gold pin pulsing on Anderson Station; a stylised string-of-lights train sliding across the lower frame; kinetic hook "MISSED THE HOLIDAY TRAIN?"; chip "CALGARY · ANDERSON STATION · FRI DEC 11 · 7 PM"
- S1: camera pulls out from Calgary to the region (schematic): dim dots appear for Airdrie, Cochrane, Stoney Nakoda, Canmore, Banff; text "NOT DONE YET"; label "SCHEMATIC MAP"
- S2a: a light trail draws north from Calgary to Airdrie; Airdrie pin drops; chip "MON DEC 14"
- S2b: zoom on Airdrie pin; chips "AIRDRIE · NOSE CREEK PARK" and "5:30 PM"
- S3a: chip "TUE DEC 15"; trail draws west to Cochrane ("COCHRANE 3:00 PM") then Stoney Nakoda ("STONEY NAKODA 4:25 PM", small "Morley Trading Post Station")
- S3b: trail continues to Canmore ("CANMORE 6:00 PM") and Banff ("BANFF 7:15 PM"); all stops stay lit (cumulative)
- S4a: big "FREE" slams in over falling snow and holiday lights; chip "EVERY SHOW"
- S4b: a drawn food can and a coin drop into a box; chip "BRING FOOD OR CASH" and "FOR THE LOCAL FOOD BANK"
- S5: counter rolls to "28TH" with "YEAR" under it; chip "RAISING FOOD + MONEY FOR FOOD BANKS"; small chip "SOURCE: CALGARY TRANSIT"
- S6 closer: "GOING? YES OR NO?" "Drop your thoughts below 👇" "calgaryinsight.ca"
- Source line (small) on data scenes: "Schedule: Calgary Transit, Tourism Calgary, Narcity, CFWE Radio, Daily Hive, Banff & Lake Louise Tourism · read Dec 11, 2026"; S5 instead shows "Source: Calgary Transit, Dec 4, 2026"; map scenes add "Map data © OpenStreetMap contributors · City of Calgary Open Data · region schematic"
- Header from about 3 s: Calgary Insight logo + "Calgary Insight"; map scenes show "N ↑"
- Burned-in captions = narration lines word for word.

## Storyboard and production bible (section 3c)
Visual direction (continuity bible): winter night. Navy #0a1628 background, map land #1e3354, city limits in gold #F2B632, the train's light trail in warm festive colours (red #ff4d4d, green #3ddc84, gold), stops as gold pins that stay lit once reached. Fira Sans 800/900; hook 120+ px; chips 48+ px; full-frame maps and night skies to all four edges; no boxed pictures (0d rule 7). North up on every map; region map labelled schematic. Light snow drifting across every scene (decorative, it is December).

| # | Time (approx) | Line | Visual hook / animation | Technique | Sound |
|---|---|---|---|---|---|
| S0 | 0.0-1.8 | 0 | Frame 0: map already on screen with the Anderson pin pulsing and the lit train sliding in from the left; hook words punch in from frame 0; chip pops at 0.4 s | map pin + kinetic type + moving object | impact at 0.03, bell sparkle |
| S1 | 1.8-3.6 | 1 | camera pulls back from Calgary to the whole region; five dim dots fade in west and north | zoom-out reveal | whoosh |
| S2a | 3.6-5.0 | 2a | light trail draws north to Airdrie, pin drops | route draw + pin drop | whoosh, ping |
| S2b | 5.0-6.6 | 2b | push-in on Airdrie, time chip slams | push-in + chip | pop |
| S3a | 6.6-8.6 | 3a | trail draws west: Cochrane, then Stoney Nakoda, each with its time chip | cumulative route reveal | whoosh, ping x2 |
| S3b | 8.6-10.6 | 3b | trail continues to Canmore and Banff; whole route glows | cumulative route reveal | ping x2 |
| S4a | 10.6-12.2 | 4a | "FREE" slams in over a lights-and-snow night | word slam | impact |
| S4b | 12.2-14.2 | 4b | can and coin drop into a box | object drop | thud, pop |
| S5 | 14.2-17.6 | 5 | counter rolls to 28TH | counter slam | ticks, impact |
| S6 | 17.6-end | 6 | question over the glowing route; hold ~1.5 s after the voice | closer | resolve |

Cuts every 1.4-2.2 s; final timings come from the measured narration (durs.json).
AI video prompts (kept for a possible paid version; never run here): S0 "Stylised night map of south Calgary, a glowing gold pin pulsing on a train station, a silhouette train outlined in coloured holiday lights gliding past, light snow, motion graphic, no logos, no people" · S1 "Camera pulls back from a glowing city to a schematic map of the foothills and mountains to the west, five small lights waiting" · S3 "A trail of festive lights drawing west across a schematic map into the Rocky Mountains, stopping at four towns" · S4 "The word FREE slamming in over a snowy night with soft holiday bokeh" · S4b "A cartoon food can and a coin dropping into a donation box". Image prompts: the same frames as stills; thumbnail: night snowy map with a lit train silhouette and the hook.
Sound design / cue sheet: cues.json (music bed low and warm; impact at 0.03; whoosh per cut; ping per stop reached; ticks under the counter; impact on FREE and 28TH), voice on top, -14 LUFS.
EDL: one scene file, cuts as above; transitions whip/push 0.3 s; dissolve into the closer.
Figure-to-claim map: FRI DEC 11 · 7 PM · ANDERSON STATION (S0) → C1; MON DEC 14, AIRDRIE, NOSE CREEK PARK, 5:30 PM (S2) → C2; TUE DEC 15, COCHRANE 3:00 PM, STONEY NAKODA 4:25 PM / Morley Trading Post Station, CANMORE 6:00 PM, BANFF 7:15 PM (S3) → C3-C6; FREE / EVERY SHOW (S4a) → C7; BRING FOOD OR CASH / LOCAL FOOD BANK (S4b) → C8; 28TH YEAR / RAISING FOOD + MONEY FOR FOOD BANKS (S5) → C9; map → C10.
QC table (after render):
| Check | Result |
|---|---|
| Frame 0 | south Calgary map with the Red Line, gold pin on Anderson Station, lit train on screen and "MISSED" already up at 0.0 s; hook complete by 0.5 s; voice from 0.25 s |
| Cuts | 11 scenes in 23.5 s; cuts 1.3-2.3 s apart (S5 split into 28TH counter + lit route map after the round-2 note) |
| Full frame | maps, night sky and snow reach all four edges on every scene and the cover; no boxed or framed picture |
| Text sizes | hook 124 px, AIRDRIE 130, FREE 330, 28TH 330, chips 40-96 px, captions 46 px |
| Captions | generated from the same 7 lines sent to Kokoro (word for word) |
| On-screen figures | FRI DEC 11 · 7 PM (C1), MON DEC 14 · 5:30 PM (C2), 3:00 / 4:25 / 6:00 / 7:15 PM (C3-C6), 28TH (C9, counter lands on 28, never past) |
| Names (voice) | Nakoda added to the voice list (nəkˈoʊdə) and re-voiced; heard: Airdrie, Cochran (= KOK-run), Stoney Nikota, Canmore, Banff; ASR mean 0.974, no line flagged; one pause closed in line 5 (after "year") |
| Ending | question line 2.1 s + 1.5 s hold = 3.6 s; no end card |
| Audio | -14.6 LUFS integrated; voice lines -18 LUFS each from the lane |
| File | 23.5 s, 1080x1920, H.264 crf 23, 5.8 MB; thumbnail 1080x1920 checked at 270 px |

## Instagram caption
Missed the Holiday Train in Calgary tonight? You still have a few chances 🚂🎄
It stops in Airdrie on Monday, then rolls west to Cochrane, Stoney Nakoda, Canmore and Banff on Tuesday. The shows are free; bring food or cash for the local food bank.
Going? Yes or no? Drop your thoughts below 👇
🔗 Link in bio
🔔 Follow @calgaryinsight for more Calgary stories
More Calgary stories, studies and analysis: calgaryinsight.ca

#yyc #calgary #yycevents #CalgaryRightNow #HolidayTrain

## YouTube
Title: CPKC Holiday Train 2026: Airdrie, Cochrane, Canmore, Banff Stops | Calgary Right Now #shorts
Description:
Missed the CPKC Holiday Train in Calgary? It stops in Airdrie at Nose Creek Park on Monday, then in Cochrane, Stoney Nakoda, Canmore and Banff on Tuesday.
The shows are free; bring food or cash for the local food bank.
Plan a day trip from Calgary: https://calgaryinsight.ca/visit/explore/?utm_source=youtube&utm_medium=social&utm_campaign=calgary_right_now
Going? Yes or no? Drop your thoughts below 👇
#CalgaryRightNow
Tags (11): CPKC Holiday Train, Holiday Train 2026, Holiday Train Calgary, Holiday Train Airdrie, Holiday Train Cochrane, Holiday Train Canmore, Holiday Train Banff, Calgary events, yyc, Calgary, CalgaryRightNow
Category: EDUCATION · madeForKids false · isAiGeneratedContent false · public

## First comment (Instagram + YouTube)
Posted as one Metricool post, so one comment for both: utm_source=social&utm_medium=reel&utm_campaign=calgary_right_now (as on Dec 10). Metricool uses the Instagram caption as the YouTube description too; its first two lines answer the question with the place names.
🔗 Plan a day trip from Calgary, from Cochrane to Banff: https://calgaryinsight.ca/visit/explore/?utm_source=<instagram|youtube>&utm_medium=social&utm_campaign=calgary_right_now
(Page checked Dec 11, 2026 with curl: HTTP/2 200, title "Explore Calgary: trip planner, map and ideas · Calgary Insight", description mentions "day trips within a few hours"; its day-trip data (visit/explore/daytrips/daytrips.json) lists Cochrane, Canmore and Banff. Evidence saved: production/2026-12-11-RIGHTNOW-holiday-train-next-stops/evidence/explore_headers.txt, explore_index.html, daytrips.json.)

## Thumbnail (1080x1920, matches frame 0)
Full-bleed snowy night map with the lit train silhouette across the lower third; hook "MISSED THE HOLIDAY TRAIN?" in 3 lines; the day's number big in gold: "DEC 14 & 15"; chip "AIRDRIE · COCHRANE · CANMORE · BANFF"; small Calgary Insight logo. All text inside the centre 1080x1350.

## Claims table (section 3b)
| # | Claim as worded (narration / screen / caption / title) | Exact figure, unit, period, boundary | Label | Source URL | Where in the source |
|---|---|---|---|---|---|
| C1 | "Missed the Holiday Train tonight?" / "CALGARY · ANDERSON STATION · FRI DEC 11 · 7 PM" / "Missed the Holiday Train in Calgary tonight?" | Calgary stop Fri Dec 11, 2026, show 7:00-7:30 PM at Anderson CTrain Station | fact (event schedule) | https://www.calgarytransit.com/news/CPKC-holiday-train-2026.html ; https://www.visitcalgary.com/events/cpkc-holiday-train ; https://www.narcity.com/cpkc-holiday-train-canada-2026-schedule-stops ; https://cfweradio.ca/2026/10/15/cpkc-holiday-train-releases-schedule/ | Calgary Transit: "rolls into Calgary on Friday, December 11th, with a free concert at Anderson CTrain Station" / "scheduled to start at 7 p.m."; Tourism Calgary: "December 11, 2026", "7:00 PM - 7:30 PM" (note: the Calgary Transit news index summary says "Friday, December 12th", a typo; the article and all others say Dec 11) |
| C2 | "On Monday, it stops in Airdrie, at Nose Creek Park." / "MON DEC 14" "AIRDRIE · NOSE CREEK PARK" "5:30 PM" / "It stops in Airdrie on Monday" | Airdrie, Mon Dec 14, 2026, 5:30-6:00 PM, Nose Creek Park | fact (event schedule) | https://www.narcity.com/cpkc-holiday-train-canada-2026-schedule-stops ; https://cfweradio.ca/2026/10/15/cpkc-holiday-train-releases-schedule/ ; https://dailyhive.com/calgary/cpkc-holiday-train-alberta-stops-2026 | Narcity: "Airdrie, Alberta — December 14 from 5:30 p.m. to 6 p.m. at Nose Creek Park"; Daily Hive: "Monday, Dec. 14 - Arrives in Airdrie at 5:30 p.m." |
| C3 | "On Tuesday, it rolls west to Cochrane" / "TUE DEC 15" "COCHRANE 3:00 PM" | Cochrane, Tue Dec 15, 2026, 3:00-3:30 PM | fact (event schedule) | Narcity; CFWE; Daily Hive (as C2) | Narcity: "Cochrane, Alberta — December 15 from 3 p.m. to 3:30 p.m. behind the provincial building..."; Daily Hive: "Tuesday, Dec. 15 - Arrives in Cochrane at 3 p.m." |
| C4 | "Stoney Nakoda" / "STONEY NAKODA 4:25 PM" "Morley Trading Post Station" | Stoney Nakoda stop, Tue Dec 15, 2026, 4:25-4:45 PM, Morley Trading Post Station | fact (event schedule) | Narcity; CFWE; Daily Hive | Narcity: "Stoney Nakoda, Alberta — December 15 from 4:25 p.m. to 4:45 p.m. at Morley Trading Post Station" |
| C5 | "Canmore" / "CANMORE 6:00 PM" | Canmore, Tue Dec 15, 2026, 6:00-6:30 PM | fact (event schedule) | Narcity; CFWE; Daily Hive | Narcity: "Canmore, Alberta — December 15 from 6 p.m. to 6:30 p.m." |
| C6 | "and Banff" / "BANFF 7:15 PM" / title "Airdrie, Cochrane, Canmore, Banff Stops" | Banff, Tue Dec 15, 2026, 7:15-7:45 PM, train station | fact (event schedule) | https://www.banfflakelouise.com/events/cp-holiday-train ; Narcity; CFWE; Daily Hive | Banff & Lake Louise Tourism: "When Dec. 15, 2026", "From 7:15 - 7:45 pm" |
| C7 | "The shows are free." / "FREE" "EVERY SHOW" / "The shows are free" | free to attend at every stop | fact | Narcity; Daily Hive; Calgary Transit (Calgary); Banff & Lake Louise Tourism (Banff) | Narcity: "It's free to attend the CPKC Holiday Train events in Canada"; Daily Hive: "with free concerts at every stop" |
| C8 | "Bring food or cash for the local food bank." / "BRING FOOD OR CASH" "FOR THE LOCAL FOOD BANK" | attendees asked to bring a food or money donation for the local food bank | fact (organiser's request as reported) | Narcity; Calgary Transit; Daily Hive | Narcity: "you're asked to bring a food or monetary donation for the local food bank"; Calgary Transit: "cash or non-perishable food donations are encouraged!" |
| C9 | "It's the train's twenty-eighth year raising food and money for food banks." / "28TH" "YEAR" "RAISING FOOD + MONEY FOR FOOD BANKS" "SOURCE: CALGARY TRANSIT" | 28th year (2026); one official-partner source (Calgary Transit, the City's transit service), credited on screen | fact | https://www.calgarytransit.com/news/CPKC-holiday-train-2026.html | "This is the Holiday Train's 28th year raising money, food, and awareness for local food banks in communities along the CPKC network." |
| C10 | Map: Anderson Station on the Red Line in south Calgary; Airdrie north; Cochrane, Stoney Nakoda (Morley), Canmore, Banff west | Calgary limits, CTrain and Anderson station from motion/geo (OpenStreetMap + City of Calgary Open Data); towns at approximate coordinates, labelled schematic; Tourism Calgary map pin for the event 50.953667,-114.073077 | fact (geography, schematic) | https://www.visitcalgary.com/events/cpkc-holiday-train ; motion/geo/calgary_base.json | event map pin; geo pack |
| C11 | "It's not done with us yet." / "NOT DONE YET" / "You still have a few chances" | after Calgary (Dec 11) the train still has stops near Calgary on Dec 14 and 15 (C2-C6) | interpretation | as C2-C6 | as C2-C6 |
| C12 | "rolls west" | Cochrane, Stoney Nakoda (Morley), Canmore and Banff all lie west of Calgary and Airdrie, in that order of stop times | fact (geography) | as C3-C6, C10 | stop times 3:00, 4:25, 6:00, 7:15 PM |
| C13 | Thumbnail "DEC 14 & 15" "AIRDRIE · COCHRANE · CANMORE · BANFF" | as C2-C6 | fact | as C2-C6 | as C2-C6 |
| C14 | First comment "Plan a day trip from Calgary, from Cochrane to Banff" / YouTube description "Plan a day trip from Calgary" | https://calgaryinsight.ca/visit/explore/ returns HTTP/2 200 (curl, Dec 11, 2026); title "Explore Calgary: trip planner, map and ideas · Calgary Insight"; meta description "... what's on, and day trips within a few hours"; day-trip data lists Cochrane, Canmore, Banff | link | https://calgaryinsight.ca/visit/explore/ and https://calgaryinsight.ca/visit/explore/daytrips/daytrips.json | evidence/explore_headers.txt, explore_index.html, daytrips.json (WebFetch is blocked for this domain in this session; verify with `curl -sI https://calgaryinsight.ca/visit/explore/` and `curl -s https://calgaryinsight.ca/visit/explore/daytrips/daytrips.json`) |
| C15 | YouTube title "CPKC Holiday Train 2026" / tag "Holiday Train 2026" | the 2026 tour | fact | https://www.narcity.com/cpkc-holiday-train-canada-2026-schedule-stops ; https://www.banfflakelouise.com/events/cp-holiday-train | Narcity (Oct 14, 2026): "the festive CPKC Holiday Train is back for 2026"; Banff: "When Dec. 15, 2026" |

## Audit history
- Round 1 (audits/2026-12-11-RIGHTNOW-round1.md): NOT APPROVED. C1-C13 PASS; C14 (calgaryinsight.ca link) unverified because the auditor's fetch was blocked; flags: C9 rests on one source (now credited on screen to Calgary Transit), on-screen source line omitted Daily Hive (added), title year not in the claims table (C15 added). Link evidence saved with curl.
- Round 2 (audits/2026-12-11-RIGHTNOW-round2.md, final copy audits/2026-12-11-RIGHTNOW.md): APPROVED, 15 claims; second source found for the 28th year (CPKC press release, Oct 13, 2026). Render note on S5 length handled (split into two cuts).
- Pre-post re-check (~15:45 Calgary time): no cancellation or delay reported for the Calgary show; schedule unchanged.

## Posting
Metricool id 464555640, Instagram REEL (Friday, normal reel, showReelOnFeed) + YouTube Short, Fri Dec 11, 2026 19:45 America/Edmonton, thumbnail set, isAiGenerated false / isAiGeneratedContent false. Planner: https://app.metricool.com/planner/calendar?blogId=7089421&openWithPostUuid=-5498787633091689163

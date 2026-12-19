# 2026-12-19 PM · Fun fact · "Planes used to land where this Calgary campus stands."

- Calendar row: 2026-12-19 PM "Lincoln Park: Mount Royal University's campus was once an air force airfield" (used as written; verified this run against Mount Royal University's own pages, an RCAF aerodrome plan and site plan on rcaf.info, CBC and a quoted 2013 Calgary Herald article). No open verification note left.
- 7b test: twist yes (a campus thousands of Calgarians know was a wartime airfield, then a race strip); one-sentence hook yes; no repeat: no Lincoln Park / Mount Royal University / Currie post in log.json (nearest: Mount Royal "American Hill" Dec 13, a different place; Calgary Origins airport film Dec 9-12, a different airfield; Peace Bridge flagship today mentions a helicopter path only). Fits the day: yes.
- 0d Facebook topic test: PASS (a landmark most Calgarians know + one plain surprise; sibling of "Chinook Centre was a drive-in", "what it used to be").
- Skill: calgary-data-explainer lead + calgary-civic-analyst real map + calgary-storyteller drawn plates; calgary-motion-director for direction, sound, QC.
- Length target 20-24 s, 1080x1920. Link: https://calgaryinsight.ca/communities/lincoln-park/ (opened this run: 200, title "Lincoln Park, Calgary: population, 311 requests and crime | Calgary Insight").

## Five possible topics (one line each)
1. The campus was an airfield, then a race strip, then a campus: chosen.
2. The flying school of 1940 and its parade: cut (no twist on its own).
3. Hangar 6 later housed a farmers' market: later, different idea.
4. Street names in Currie and Garrison communities: later.
5. The emergency runway kept open for pilots using wartime maps until 1964: cut for length.

## Hook options
1. **"Planes used to land where this Calgary campus stands."** (chosen)
2. "This Calgary campus used to be an airfield."
3. "Before the students, this campus had runways."

## Final narration (spoken; no abbreviations, no digits)
| # | Line | Scene |
|---|---|---|
| 0 | Planes used to land where this Calgary campus stands. | S0a map dive with runways lit under the campus + S0b whip to a plane landing |
| 1 | Mount Royal University's campus was a wartime airfield, where the air force trained pilots. | S1 map: runway triangle draws itself |
| 2 | The airfield closed, and sports cars and motorcycles took over an old runway. | S2 same runway view, cars and bikes |
| 3 | Then the college moved in, and the racing carried on for years. | S3 same view, campus rises beside it; then timeline |
| 4 | Did you ever see the races there? Yes or no? | S4 closer: "Drop your thoughts below 👇" and calgaryinsight.ca on screen only (ending stays within 4 s; no end card) |

Names: Calgary, Mount Royal University ("Royal" is fixed in the voice list).

## On-screen text
- Hook (frame 0): "PLANES LANDED WHERE THIS CAMPUS STANDS" (124 px); map label "MOUNT ROYAL UNIVERSITY".
- S1: stamp "1940 · PILOT TRAINING OPENS"; chip "WARTIME AIRFIELD"; map label "CROWCHILD TRAIL".
- S2: chip "1964 · AIRFIELD CLOSED"; stamp "SPORTS CARS + MOTORCYCLES".
- S3: chip "1972 · COLLEGE MOVES IN"; stamp "RACING UNTIL 1983".
- S4: "Did you ever see the races there? Yes or no?" + "Drop your thoughts below 👇" + calgaryinsight.ca
- Source line (every scene except the S4 closing question): "Source: Mount Royal University · RCAF plans via rcaf.info". Map scenes: "Map data © OpenStreetMap contributors · City of Calgary Open Data" and "runway layout from RCAF plans · position approximate". Drawn scenes: "illustration".

## Production bible
### 1. Visual direction and continuity bible
- Lead Data Explainer (kinetic hook, stamps, fast cuts). Borrowed: Civic real map (where the runways were), Storyteller drawn plates (one fixed camera on one runway through three eras).
- Continuity anchor: the same runway, same vanishing point, same foothills in every drawn plate; only the users change (plane → cars and motorcycles → campus buildings beside it). On the map the runways are always gold.
- Palette: navy #0b1f3a, gold #F2B632, white; dawn (1940s), hot afternoon (racing), evening (campus). Fira Sans 800. Hook 124 px, stamps 84-130, chips 52-60. North up, "N ↑".
### 2. Beat list
| Beat | Line | Technique | Explains |
|---|---|---|---|
| B0a | 0 | map dive, runways light up, plane shadow crosses | where, and what is hidden there |
| B0b | 0 | whip to drawn landing, kinetic hook stays | planes landed here |
| B1 | 1 | route-draw of the runway triangle on the real map + stamp | layout and date |
| B2 | 2 | match cut to the same runway with racing | what it became |
| B3 | 3 | campus buildings rise beside the same runway while cars pass | both at once |
| B4 | 4 | closer | question |
### 3. Storyboard cards
- S0a (0-1.4 s): visual hook: at frame 0 the map of southwest Calgary is already zooming onto Lincoln Park; gold runways glow; a twin-engine plane flies across the frame; hook text on screen from frame 0. SFX whoosh_rev + impact.
- S0b (1.4 s to end of line 0): whip to a dawn prairie runway seen from its end; a twin-engine trainer comes in to land toward the viewer. SFX whoosh.
- S1 (line 1): back to map; the three pairs of runways draw on one after another into a triangle; stamp "1940". SFX whoosh, ticks, stamp.
- S2 (line 2): same runway, afternoon, weeds; sports cars then motorcycles rush toward the viewer; chip then stamp. SFX whoosh, pop, stamp.
- S3 (line 3): same runway, evening; low campus buildings rise at the left side; a car still passes; chip then stamp. SFX whoosh, impact, stamp.
- S4: dimmed S3 plate, closing question. SFX soft whoosh.
### 4. AI video prompts (not run)
- S0a: "Top-down animated map of a city district, camera dives to a campus, three pairs of glowing gold runways appear beneath it in a triangle, clean motion graphics, 9:16, 1.3 s."
- S0b: "Stylised illustrated 1940s prairie runway at dawn seen from the runway end, a twin-engine trainer aircraft lands toward the camera, foothills behind, no people, no markings, 9:16, 2 s."
- S2: "Same illustrated runway in hot afternoon light, weeds in the cracks, small sports cars and motorcycles race toward the camera, no logos, 9:16, 4 s."
- S3: "Same illustrated runway at evening, low modern campus buildings rise beside it while one sports car passes, 9:16, 4 s."
### 5. Image prompts
- Thumbnail plate: "Illustrated prairie runway at dawn with a twin-engine trainer aircraft landing toward the viewer, foothills, big empty sky for headline text, 1080x1920."
### 6. Sound design
- Voice Kokoro af_heart (studio-probe lane); music bed "pulse"; whoosh on each cut, impact at frame 0, ticks under the runway draw, stamps on the stamps; mix about -14 LUFS (sfx.py). cues.json in production/2026-12-19-PM/.
### 7. Editing timeline (EDL)
S0a 0.00-1.40 → S0b whip .25 → S1 zoom .3 → S2 whip .25 → S3 dissolve .3 (match cut, same camera) → S4 dissolve .3. Scene lengths from durs.json; captions from the narration; logo header from 3 s; no end card.
### 8. Figure-to-claim map
Hook → C1; "MOUNT ROYAL UNIVERSITY" label → C1; "1940 · PILOT TRAINING OPENS", "WARTIME AIRFIELD" → C2; runway triangle → M1; "1964 · AIRFIELD CLOSED" → C3; "SPORTS CARS + MOTORCYCLES" → C4; "1972 · COLLEGE MOVES IN" → C5; "RACING UNTIL 1983" → C6.
### 9. QC table
| # | Check | Score (0-2) | Note |
|---|---|---|---|
| 1 | Opening | 2 | map already zooming at frame 0, runways lit, plane crossing, hook 124 px at frame 0; thumbnail matches the S0b landing frame |
| 2 | Every scene informs | 2 | where (map), layout (runway draw), what it became, both at once |
| 3 | Achievable | 2 | all engine-built |
| 4 | Transitions | 2 | whip / zoom / dissolve, no blank frames |
| 5 | Consistent style | 2 | one runway camera through three eras, north up |
| 6 | Data accurate | 2 | 1940, 1964, 1972, 1983 map to C2-C6; layout "position approximate" |
| 7 | Documentary, not slideshow | 2 | constant motion, 4 techniques |
| 7b | No step back | 2 | hook 124, stamps 92-124, chips 56-60 px ("PILOT TRAINING OPENS" 66 px as a stamp sub-line) |
| 8 | Safe areas, full frame | 2 | full bleed; caption partly covers the south end of the runways in S1 |
| 9 | Captions match | 2 | built from the approved lines |
| 10 | Sound | 2 | -14.6 LUFS, effects on visual events |
| 11 | Ending | 2 | question frame 3.96 s, no end card |
Result: PASS (no 0). 21.0 s, 1080x1920, 30 fps, 9.2 MB.

## Captions
### Facebook (own post)
Planes used to land where this Calgary campus stands ✈️
Mount Royal University's campus was a wartime airfield where the air force trained pilots. After it closed, sports cars and motorcycles raced on an old runway, and kept racing after the college moved in.
Did you ever see the races there? Yes or no? Drop your thoughts below 👇
🔗 Link in the first comment
🔔 Follow @calgaryinsight for more Calgary stories
More Calgary stories, studies and analysis: calgaryinsight.ca

#Calgary #yyc #MountRoyalUniversity #CalgaryHistory #CalgaryInsightFacts

First comment (Facebook): 🔗 See Lincoln Park on our community page: https://calgaryinsight.ca/communities/lincoln-park/?utm_source=facebook&utm_medium=social&utm_campaign=campus-airfield

### Instagram + YouTube Short (one post)
Ever walked across the Mount Royal University campus? Planes used to land there ✈️
It was a wartime airfield where the air force trained pilots. After it closed, sports cars and motorcycles raced on an old runway, and kept racing after the college moved in.
Did you ever see the races there? Yes or no? Drop your thoughts below 👇
🔗 Link in the first comment (or in bio)
🔔 Follow @calgaryinsight for more Calgary stories
More Calgary stories, studies and analysis: calgaryinsight.ca

#yyc #calgary #yycnow #MountRoyalUniversity #CalgaryInsightFacts

First comment (Instagram): 🔗 See Lincoln Park on our community page: https://calgaryinsight.ca/communities/lincoln-park/?utm_source=instagram&utm_medium=social&utm_campaign=campus-airfield

Facebook Reel title field: This Calgary campus was a wartime airfield

YouTube title: Mount Royal University's Campus Was Once a Wartime Airfield | Calgary Fun Facts #shorts
YouTube tags: Mount Royal University, Lincoln Park Calgary, Calgary history, RCAF, Currie Barracks, CalgaryInsightFacts
YouTube category EDUCATION, public, madeForKids false, isAiGeneratedContent false.

## Thumbnail concept
Full-bleed dawn runway with the twin-engine trainer landing toward the viewer; hook "THIS CAMPUS WAS AN AIRFIELD" (140 px) in the centre 1080x1350; chip "MOUNT ROYAL UNIVERSITY"; small logo.

## Sources
- [MRU-S] Mount Royal University, Summit magazine, "Changing skies" (Fall 2015): https://mtroyal.ca/Summit/aviation.htm
- [MRU-R] Mount Royal University, "The runway ahead" (Feb 24, 2023): https://www.mtroyal.ca/AboutMountRoyal/MediaRoom/Stories/2023/02/the-runway-ahead.htm
- [MRU-L] Mount Royal University, "Celebrating Lincoln Park" (Katherine Sharples): https://www.mtroyal.ca/AboutMountRoyal/celebrating-lincoln-park.htm
- [RCAF] RCAF.Info, "RCAF Station Calgary-Lincoln Park", with the RCAF aerodrome manual page and the Department of National Defence site plan: https://rcaf.info/rcaf-stations/alberta-rcaf-stations/rcaf-station-calgary-lincoln-park/
- [CBC] CBC News, Calgary's Second World War history: https://amp.cbc.ca/news/canada/calgary/calgary-second-world-war-history-1.6641678
- [BLOG] RCAF Calgary blog (Nov 11, 2016), quoting a Calgary Herald article of May 5, 2013: https://rcafcalgary.blogspot.com/2016/11/remnants-of-second-world-war-flying.html

## Claims table
| # | Claim as worded | Exact figure / detail | Label | Source URL | Where in source |
|---|---|---|---|---|---|
| C1 | "Planes used to land where this Calgary campus stands." / on screen "PLANES LANDED WHERE THIS CAMPUS STANDS", label "MOUNT ROYAL UNIVERSITY" / Instagram "Planes used to land there" | Runways "at the heart of what's now the Mount Royal University campus"; "Lincoln Park was erected in the middle of the site of a former airfield" | fact | https://mtroyal.ca/Summit/aviation.htm ; https://www.mtroyal.ca/AboutMountRoyal/celebrating-lincoln-park.htm | MRU-S opening paragraphs; MRU-L |
| C2 | "Mount Royal University's campus was a wartime airfield, where the air force trained pilots." / "WARTIME AIRFIELD", "1940 · PILOT TRAINING OPENS" | No. 3 Service Flying Training School; airport opened Oct 28, 1940; pilot training for the Second World War | fact | https://mtroyal.ca/Summit/aviation.htm ; https://www.mtroyal.ca/AboutMountRoyal/MediaRoom/Stories/2023/02/the-runway-ahead.htm ; https://amp.cbc.ca/news/canada/calgary/calgary-second-world-war-history-1.6641678 | MRU-S "How Calgary got its wings"; MRU-R "sits on the former site of the No. 3 Service Flying Training School" |
| C3 | "The airfield closed" / "1964 · AIRFIELD CLOSED" | Parts of the airfield remained open until 1964; aviation closed for good in 1964 | fact | https://mtroyal.ca/Summit/aviation.htm ; https://rcafcalgary.blogspot.com/2016/11/remnants-of-second-world-war-flying.html | MRU-S "Parts of the Currie Barracks airfield remained open until 1964"; BLOG "closed aviation operations for good in 1964" |
| C4 | "sports cars and motorcycles took over an old runway" / "SPORTS CARS + MOTORCYCLES" | the abandoned north-south runway became a racing strip for sports cars and motorcycles | fact | https://mtroyal.ca/Summit/aviation.htm ; https://rcafcalgary.blogspot.com/2016/11/remnants-of-second-world-war-flying.html | MRU-S "From then until 1983, the abandoned north-south runway was repurposed as a racing strip for sports cars and motorcycles" |
| C5 | "Then the college moved in" / "1972 · COLLEGE MOVES IN" | Mount Royal College moved to the Lincoln Park campus in 1972 (officially opened Nov 17, 1972) | fact | https://www.mtroyal.ca/AboutMountRoyal/celebrating-lincoln-park.htm ; https://mtroyal.ca/Summit/aviation.htm | MRU-L "Officially opened on Nov. 17, 1972"; MRU-S "moved to its current home in 1972" |
| C6 | "and the racing carried on for years" / "RACING UNTIL 1983" / captions "kept racing after the college moved in" | racing strip from 1964 until 1983 (MRU-S); "until the early 1980s" (BLOG) | fact | https://mtroyal.ca/Summit/aviation.htm ; https://rcafcalgary.blogspot.com/2016/11/remnants-of-second-world-war-flying.html | as C4 |
| M1 | Map: runway triangle drawn as three directions, each a parallel pair, west of Crowchild Trail and north of Glenmore Trail; labelled "runway layout from RCAF plans · position approximate" | RCAF aerodrome page: runways 16-34, 10-28, 4-22, two each; MRU-S "carved in a triangular shape" | illustration | https://rcaf.info/rcaf-stations/alberta-rcaf-stations/rcaf-station-calgary-lincoln-park/ ; https://mtroyal.ca/Summit/aviation.htm ; https://en.wikipedia.org/wiki/Lincoln_Park,_Calgary (location: north of Glenmore Trail, west of Crowchild Trail) | RCAF page images (aerodrome manual page; site plan); Summit paragraph on the airfield |
| T1 | YouTube title "Mount Royal University's Campus Was Once a Wartime Airfield" / thumbnail hook "THIS CAMPUS WAS AN AIRFIELD" + chip "MOUNT ROYAL UNIVERSITY" | restates C1-C2 (the campus site, not the institution) | fact | https://mtroyal.ca/Summit/aviation.htm ; https://www.mtroyal.ca/AboutMountRoyal/MediaRoom/Stories/2023/02/the-runway-ahead.htm | as C1, C2 |
| M2 | Drawn twin-engine trainer (scenes S0a, S0b, S1 and thumbnail); generic drawing, labelled "illustration" in S0b | generic drawing; the school flew twin-engine Avro Ansons | illustration | https://rcafcalgary.blogspot.com/2016/11/remnants-of-second-world-war-flying.html ; https://mtroyal.ca/Summit/aviation.htm | BLOG, August 1941 crash report: "Avro Anson bomber"; "No. 3 Service Flying Training School, home base of the plane"; Summit: "twin-engine Avro-Anson bombers" |
| K1 | First comment: "See Lincoln Park on our community page" | the campus is in the community of Lincoln Park | fact | https://en.wikipedia.org/wiki/Lincoln_Park,_Calgary | "Notable landmarks in the neighbourhood include Mount Royal University" |
| Q | "Did you ever see the races there? Yes or no?" | viewer question, neutral | — | — | — |

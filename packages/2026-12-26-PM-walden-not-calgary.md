# 2026-12-26 PM · Fun fact · "Everything lit up here wasn't part of Calgary until this century" (Walden / the 2005 south annexation)

Calendar row (PM): "Everything you see here was farmland: a deep-south Calgary suburb lit over today's map, with the year it became Calgary (map reveal; verify annexation and first-homes years)". Used as written: the suburb chosen is Walden (not used before; Lake Bonavista, the Dec 3 deep-south "was prairie" reel, is excluded by no-repeat; Fish Creek is the Jan 3 flagship, so not used). The farm wording follows the Board's own description ("farms and pasture"), not "farmland" as a blanket claim; first-homes year replaced by the City census (0 residents in 2009) because no source read gave a first-homes year.
- 7b topic test: twist (a suburb many know was outside the city until this century), hook line in the 0b.2b "Your neighbourhood wasn't in Calgary until ___" form, no repeat in log.json/calendar within 7 days (Forest Lawn "was a town" Origins Dec 23 is a different place and angle: a town with a mayor vs. farm land annexed in 2005), fits the day (Dec 25 Elbow Lake, Dec 24 Eau Claire name). 0d Facebook topic test: a neighbourhood with a one-sentence twist and a "this was all of it"-style map → Facebook + Instagram + YouTube.
- Skill: calgary-data-explainer (lead), calgary-motion-director (README in motion/), PLAYBOOK 3c.
- Length 24.6 s, 1080x1920, 30 fps. Link: https://calgaryinsight.ca/communities/walden/ (curl 200, title "Walden, Calgary: population, 311 requests and crime | Calgary Insight"; WebFetch refused by a permission timeout, as on Dec 24-25).

## Narration (audited wording; every number in words)
- L0 (hook, 1.05 speed): "Everything lit up here wasn't part of Calgary until this century."
- L1: "It joined the city on New Year's Day, two thousand five, from the Municipal District of Foothills."
- L2: "Back then, it was rural land, with farms and pasture."
- L3: "Today, part of it is Walden. In two thousand nine, nobody lived there. Five years later, more than two thousand people did."
- L4 (closing question, 0.97): "Did you know it was this new? Yes or no?"
Measured (durs.json): 3.324, 5.504, 3.264, 7.597, 2.896 s; lead .25, gaps .2, tail 1.0 → 24.635 s. ASR mean accuracy 0.97, 0 lines to check (mismatches were digit normalisation only: "2005", "2,000"); names heard right (Calgary, Walden, Foothills); pauses closed in L0 (0.18 s and 0.20 s, after "here" and "Calgary"; duration normal).

## On-screen text
- Frame 0 onward (hook, 128 px): "This wasn't Calgary until this century" over a north-up map of today's Calgary; the land annexed in 2005 south of the city (City of Calgary Open Data, Historic City Annexation, "Order In Council 52/2005") glows gold; the rest of today's city is grey.
- S1: dashed line labelled "CITY LIMIT, 2004" (union of all City annexation polygons before 2005, same dataset) that redraws to take in the gold area; stamp "JAN 1, 2005"; chip "FROM THE MD OF FOOTHILLS"; small label "SOUTH OF THE CITY · WEST OF THE BOW".
- S2: drawn field strips, farm buildings and fences fill the gold area (labelled "illustration"); chip "FARMS & PASTURE".
- S3: zoom to the Walden community outline (City of Calgary Open Data, Community District Boundaries) inside the gold area; label "WALDEN"; counter "RESIDENTS" with year chip: "2009: 0" then counts up to "2014: 2,181"; source line "City of Calgary civic census".
- S4 closer: "Did you know it was this new? Yes or no?" + "Drop your thoughts below 👇" + small "calgaryinsight.ca".
- Every map scene: "N ↑", "Map data © OpenStreetMap contributors · City of Calgary Open Data"; source line "Sources: Alberta Municipal Government Board Order MGB 115/04 · City of Calgary".
- Logo header from 3 s. Burned-in captions = narration word for word.

## Captions
**Facebook**
```
Everything lit up here wasn't part of Calgary until this century 🗺️
This land south of the city joined Calgary from the Municipal District of Foothills. Back then it was farms and pasture; today part of it is Walden, a whole new community.
Did you know it was this new? Yes or no? Drop your thoughts below 👇

🔗 Link in the first comment
🔔 Follow @calgaryinsight for more Calgary stories
More Calgary stories, studies and analysis: calgaryinsight.ca

#Calgary #yyc #Walden #CalgaryHistory #CalgaryInsightFacts
```
First comment: "🔗 See Walden today, and find your own community: https://calgaryinsight.ca/communities/walden/?utm_source=facebook&utm_medium=social&utm_campaign=walden-not-calgary"

**Instagram + YouTube Short** (Instagram's own first line)
```
Ever driven down Macleod Trail past Walden? This wasn't Calgary until this century 🗺️
This land south of the city joined Calgary from the Municipal District of Foothills. Back then it was farms and pasture; today part of it is Walden, a whole new community.
Did you know it was this new? Yes or no? Drop your thoughts below 👇

🔗 Link in the first comment (and in bio)
🔔 Follow @calgaryinsight for more Calgary stories
More Calgary stories, studies and analysis: calgaryinsight.ca

#yyc #calgary #yycnow #Walden #CalgaryInsightFacts
```
YouTube title: "Walden Wasn't Part of Calgary Until 2005 | Calgary Fun Facts #shorts"
YouTube description first lines: "Walden, in southeast Calgary along Macleod Trail, sits on land that joined the City of Calgary on January 1, 2005, from the Municipal District of Foothills. Back then it was rural land with farms and pasture."

## Claims table
| # | Claim as worded | Exact figure / unit / boundary | Label | Source URL | Where in source |
|---|---|---|---|---|---|
| C1 | "Everything lit up here wasn't part of Calgary until this century." / "It joined the city on New Year's Day, two thousand five, from the Municipal District of Foothills." / "JAN 1, 2005" / "FROM THE MD OF FOOTHILLS" | Annexation effective January 1, 2005: land "separated from the Municipal District of Foothills No. 31 and annexed to the City of Calgary" | fact | https://open.alberta.ca/dataset/ab1960e9-71fc-4484-84e0-1605ce48fddf/resource/757c7a17-afca-4c7f-84ad-d3ece99d0b75/download/mgb-115-04.pdf | Order, p. 1, item (a) |
| C2 | "SOUTH OF THE CITY · WEST OF THE BOW"; caption "This land south of the city" | "The annexation area is located south of the City and west of the Bow River." (~5,600 acres) | fact | same MGB 115/04 PDF | Executive Summary (p. 7 of the PDF) |
| C3 | Map: the gold area and the 2004 city limit | City of Calgary Open Data "Historic City Annexation" polygons: the 2005 polygon described "Order In Council 52/2005 (Amendment 570/2005)" (south of the city, about 22.6 km², matching MGB's ~5,600 acres); the 2004 limit = the dataset's annexations and withdrawals applied in date order up to and including 2004 (1923 withdrawal, 1954 re-annexation, 1993 withdrawal applied; the 2011 and 2023 withdrawals NOT applied, since they happened after 2004) | fact (map display of official data) | https://data.calgary.ca/Base-Maps/Historic-City-Annexation/xrns-k6ck (data table g9nd-fuwf: https://data.calgary.ca/resource/g9nd-fuwf.json) ; linked from https://www.calgary.ca/planning/annexation.html ("see the History of Annexation Map") | dataset rows year_annexed / description |
| C4 | "Back then, it was rural land, with farms and pasture." / "FARMS & PASTURE" | Board describes the area as kept "in a relatively unsubdivided state" in the MD; the agreement covers "existing taxation of farm residences and farm buildings" and "farming operations"; an objector's land "in the middle of the annexation area" had a "farming operation"; a landowner in the area needed "to maintain good pasture" | fact (summary wording) | same MGB 115/04 PDF | pp. 7 ("relatively unsubdivided"; objector "in the middle of the annexation area"; "farming operation"), 12 ("farm residences and farm buildings"), 13 ("farming operations"), 14 ("good pasture") |
| C5 | "Today, part of it is Walden." / "WALDEN" outline inside the gold area | Walden: southeast Calgary, south of 194 Avenue SE and Chaparral, west boundary Macleod Trail; "Annexed: 2005"; approved by Council July 2007 | fact | https://en.wikipedia.org/wiki/Walden,_Calgary ; outline from City of Calgary Open Data Community District Boundaries (https://data.calgary.ca/d/surr-xmvs) | infobox; first paragraph |
| C6 | "In two thousand nine, nobody lived there. Five years later, more than two thousand people did." / "2009: 0" → "2014: 2,181" | Walden population, Calgary Civic Census: 2009 = 0; 2014 = 2,181 | fact | https://www.calgary.ca/content/dam/www/csps/cns/documents/community_social_statistics/walden.pdf | p. 2 "2014 Calgary Civic Census Population" table |
| C7 | Instagram line "Ever driven down Macleod Trail past Walden?" | Walden is bounded "to the west by Macleod Trail" | fact | https://en.wikipedia.org/wiki/Walden,_Calgary | first paragraph |
| C8 | "a whole new community" (caption) | Walden "Established: 2007", population 0 in 2009 | interpretation of C5/C6 | as C5, C6 | as above |
| C9 | YouTube title "Walden Wasn't Part of Calgary Until 2005" | Walden "Annexed: 2005"; its whole outline lies inside the OIC 52/2005 polygon effective Jan 1, 2005 | fact | as C1, C3, C5 | as above |
| Q | "Did you know it was this new? Yes or no?" | viewer question | n/a (neutral) | n/a | n/a |

## Production bible
**1. Visual direction / continuity bible.** Data Explainer lead: navy #0b1f3a, gold #f2b632, Fira Sans 800; rural tan outside the city with a faint section grid, today's city light grey with community lines, roads white, rivers #3d78ad. North always up ("N ↑"). Continuity anchor: the gold 2005 area (City data polygon OIC 52/2005) lit in every map scene. Full-frame: the map bleeds off all four edges; no boxed picture.
**2. Beat list (technique per beat).**
| Beat | What the viewer must understand | Technique | Identity |
|---|---|---|---|
| S0a 0-1.6 s | "here" = this gold patch on today's city | real map, gold area glowing with a pulse ring, slow push, kinetic hook at frame 0 | Civic map + Explainer kinetic |
| S0b to 3.8 s | it sits at the south edge | whip-zoom south, label "LIT: OUTSIDE THE CITY" | Civic map |
| S1 (L1) | when and from where | dashed 2004 city limit (official polygons), gold area wipes in, "JAN 1, 2005" stamp, MD of Foothills chip, "south of the city · west of the Bow" | Civic before/after + Explainer stamp |
| S2 (L2) | what it was | drawn field strips, pasture and farm buildings fill the area (labelled illustration), "FARMS & PASTURE" stamp | Storyteller plate |
| S3 (L3) | what it is now, how fast | zoom to Walden's outline; farms fade, drawn homes pop in; counter 2009: 0 → 2014: 2,181 residents | Explainer counter + Civic map |
| S4 (L4) | the question | closer over the dimmed map | house closer |
**3. Storyboard cards.** As the beat list; transitions whip (S0b→S1), push (S1→S2), whip (S2→S3), dissolve (S3→S4). Cuts/changes at 1.6, 3.8, ~5.2 (stamp), ~7.7 (chip) s in the first 8 s.
**4. AI video prompts (not run).** S0: "Vertical 9:16, top-down stylised map of a prairie city at dusk, a gold patch glows at the southern edge, camera pushes in." S1: "Vertical, dashed city-limit line redraws to take in a gold block of land, date stamp slams in." S2: "Vertical, top-down farm fields and red barns in strips, early-winter light, stylised illustration." S3: "Vertical, top-down: farm strips dissolve into rows of new suburban houses inside an outlined neighbourhood, counter graphic." S4: "Vertical, dimmed map, bold question text."
**5. Image prompts (not run).** Thumbnail: "Full-bleed vertical stylised map of Calgary, north up, a gold block lit at the south edge, big white-and-gold headline space in the upper middle."
**6. Sound design.** af_heart VO on top; synthesised "pulse" bed ducked; cues.json: 0.0 whoosh_rev + impact; 1.6 whoosh; S1 whoosh + stamp (date) + pop (chip); S2 whoosh + ticks + stamp; S3 whoosh + pop (year chip) + ticks under the counter + impact on 2,181; S4 soft whoosh. Integrated loudness -14.6 LUFS.
**7. Editing timeline.** S0a 0-1.60; S0b 1.60-3.77; S1 3.77-9.48; S2 9.48-12.94; S3 12.94-20.74; S4 20.74-24.64 (closing question to last frame 3.9 s, no end card). Captions burned in = narration; header from 3 s.
**8. Figure-to-claim map.** Hook + "JAN 1, 2005" + "FROM THE MD OF FOOTHILLS" → C1. "SOUTH OF THE CITY · WEST OF THE BOW" → C2. Gold area + "CITY LIMIT, 2004" → C3. "FARMS & PASTURE" → C4. "WALDEN" outline → C5. "2009 / 0", "2014 / 2,181 RESIDENTS" → C6. Thumbnail "WALDEN · SE" → C5 (southeast quadrant).
**9. QC table.** Below.

## Claims table
| # | Claim as worded | Exact figure / unit / boundary | Label | Source URL | Where in source |
|---|---|---|---|---|---|
| C1 | "Everything lit up here wasn't part of Calgary until this century." / "It joined the city on New Year's Day, two thousand five, from the Municipal District of Foothills." / "JAN 1, 2005" / "FROM THE MD OF FOOTHILLS" | Annexation effective January 1, 2005: land "separated from the Municipal District of Foothills No. 31 and annexed to the City of Calgary" | fact | https://open.alberta.ca/dataset/ab1960e9-71fc-4484-84e0-1605ce48fddf/resource/757c7a17-afca-4c7f-84ad-d3ece99d0b75/download/mgb-115-04.pdf | Order, p. 1, item (a) |
| C2 | "SOUTH OF THE CITY · WEST OF THE BOW"; caption "This land south of the city" | "The annexation area is located south of the City and west of the Bow River." (~5,600 acres) | fact | same MGB 115/04 PDF | Executive Summary (p. 7 of the PDF) |
| C3 | Map: the gold area and the 2004 city limit | City of Calgary Open Data "Historic City Annexation" polygons: the 2005 polygon described "Order In Council 52/2005 (Amendment 570/2005)" (south of the city, about 22.6 km², matching MGB's ~5,600 acres); the 2004 limit = the dataset's annexations and withdrawals applied in date order up to and including 2004 (1923 withdrawal, 1954 re-annexation, 1993 withdrawal applied; the 2011 and 2023 withdrawals NOT applied, since they happened after 2004) | fact (map display of official data) | https://data.calgary.ca/Base-Maps/Historic-City-Annexation/xrns-k6ck (data table g9nd-fuwf: https://data.calgary.ca/resource/g9nd-fuwf.json) ; linked from https://www.calgary.ca/planning/annexation.html ("see the History of Annexation Map") | dataset rows year_annexed / description |
| C4 | "Back then, it was rural land, with farms and pasture." / "FARMS & PASTURE" | Board describes the area as kept "in a relatively unsubdivided state" in the MD; the agreement covers "existing taxation of farm residences and farm buildings" and "farming operations"; an objector's land "in the middle of the annexation area" had a "farming operation"; a landowner in the area needed "to maintain good pasture" | fact (summary wording) | same MGB 115/04 PDF | pp. 7 ("relatively unsubdivided"; objector "in the middle of the annexation area"; "farming operation"), 12 ("farm residences and farm buildings"), 13 ("farming operations"), 14 ("good pasture") |
| C5 | "Today, part of it is Walden." / "WALDEN" outline inside the gold area | Walden: southeast Calgary, south of 194 Avenue SE and Chaparral, west boundary Macleod Trail; "Annexed: 2005"; approved by Council July 2007 | fact | https://en.wikipedia.org/wiki/Walden,_Calgary ; outline from City of Calgary Open Data Community District Boundaries (https://data.calgary.ca/d/surr-xmvs) | infobox; first paragraph |
| C6 | "In two thousand nine, nobody lived there. Five years later, more than two thousand people did." / "2009: 0" → "2014: 2,181" | Walden population, Calgary Civic Census: 2009 = 0; 2014 = 2,181 | fact | https://www.calgary.ca/content/dam/www/csps/cns/documents/community_social_statistics/walden.pdf | p. 2 "2014 Calgary Civic Census Population" table |
| C7 | Instagram line "Ever driven down Macleod Trail past Walden?" | Walden is bounded "to the west by Macleod Trail" | fact | https://en.wikipedia.org/wiki/Walden,_Calgary | first paragraph |
| C8 | "a whole new community" (caption) | Walden "Established: 2007", population 0 in 2009 | interpretation of C5/C6 | as C5, C6 | as above |
| C9 | YouTube title "Walden Wasn't Part of Calgary Until 2005" | Walden "Annexed: 2005"; its whole outline lies inside the OIC 52/2005 polygon effective Jan 1, 2005 | fact | as C1, C3, C5 | as above |
| Q | "Did you know it was this new? Yes or no?" | viewer question | n/a (neutral) | n/a | n/a |

## Audit history
- Round 1: NOT APPROVED (all claims passed; fixes: 2004-limit method wording/rebuild in date order, YouTube title no longer puts "farms and pasture" on Walden itself, page references).
- Round 2: APPROVED (10 items, C1-C9 + Q). Report: audits/2026-12-26-PM.md.

## QC (motion/references/quality-control.md)
| # | Item | Score | Note |
|---|---|---|---|
| 1 | Opening | 2 | frame 0: today's map with the gold area glowing and a pulse ring, push-in; hook "This wasn't Calgary until this century" (128 px) on screen at frame 0; voice from 0.25 s; matches the thumbnail |
| 2 | Every scene informs | 2 | where (gold area), when/from where (2004 limit, date stamp), what it was (fields), what it is now (Walden + census counter) |
| 3 | Achievable | 2 | all engine-built, official polygons |
| 4 | Transitions | 2 | frames checked at each cut; whip/push/whip/dissolve; no blank frames (S2→S3 zoom replaced after the preview showed a boxed frame) |
| 5 | Consistent style | 2 | one palette and map look; north up throughout |
| 6 | Data accurate | 2 | counter lands exactly on 2,181; polygons from City open data; sources and map credit on every map scene |
| 7 | Not a slideshow | 2 | camera motion in every map scene; 4 techniques (map reveal, before/after limit, drawn plate, counter) |
| 7b | No step back | 2 | hook 128 px, WALDEN 110 px, chips 56-64 px, stamps 104-120 px, closer 92 px on dark backings |
| 8 | Safe areas / full frame | 2 | map bleeds to all four edges; key content y 250-1420; captions in the band; caption no longer covers the gold area (camera moved after the first stills) |
| 9 | Captions = narration | 2 | built from the approved lines |
| 10 | Sound | 2 | -14.6 LUFS, voice on top, cues tied to stamps/counter |
| 11 | Ending | 2 | 24.6 s, closing question + "Drop your thoughts below 👇" + calgaryinsight.ca, 3.9 s to the end, no end card |

Thumbnail: production/2026-12-26-PM/walden-not-calgary-thumb.jpg (1080x1920, hook 140 px within the centre 1080x1350, checked at 270 px: thumb_small.jpg).

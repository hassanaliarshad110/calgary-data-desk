# 2026-12-29 FLAGSHIP · Where Calgary's straight streets end (Calgary Insight Origins)

- Slot: FLAGSHIP · type flagship · skill calgary-storyteller (lead) + calgary-motion-director; borrows calgary-data-explainer (kinetic hook, chips, colour-coded city map) and calgary-civic-analyst (attributed quote card, source lines).
- Calendar topic (row 2026-12-29 FLAGSHIP): "Why Calgary's streets stop being straight: where the old grid ends and the curves and cul-de-sacs begin (map of today's city, viewers find their own street)". Used as planned; changed_from_calendar: null.
- 7b test: twist (a street everyone drives is a clue to when the neighbourhood was built; the railway that drew the grid also broke it) PASS · hook line in the 0b.2b style ("This is where Calgary's streets stop being straight.") PASS · no repeat (log.json: Nov 17 flagship was street NAMES/renumbering, a different subject; no grid/curve video; the Dec 22 AM cul-de-sac fun fact was never made; Mount Royal "American Hill" fun fact Dec 13 was about the name, not the streets, 16 days ago) PASS · fits the day (Dec 29 PM is Sandstone City, downtown buildings; Dec 28 pelicans; Dec 31 Tom Campbell's Hill) PASS.
- 0d Facebook topic test: PASS: every viewer's own street and neighbourhood on today's real map, one surprise in one sentence; sibling of the boundary map (141,281) and "Why does it look like that?" (Peace Bridge 100,358); Instagram's plow map showed people look for their own street.
- Link (0b.5): `https://calgaryinsight.ca/communities/` (curl 200 on Dec 29, 2026, title "Calgary communities: population, 311 requests and crime for every neighbourhood"), + `?utm_source=<facebook|instagram|youtube>&utm_medium=social&utm_campaign=calgary-grid-to-curves`. Personal reason: "Find your neighbourhood".

## 1. Title, hooks, why it matters
- Title: **This Is Where Calgary's Streets Stop Being Straight**
- Hooks: (A, used) "This is where Calgary's streets stop being straight." over the real street map, the old grid lit gold. (B) "Is your street a straight line or a curve? It's a clue to when it was built." (C) "The railway that drew Calgary's grid was also the first to bend it."
- Why it matters: everyone lives on one or the other. The map lets each viewer find their own street, and the story explains a thing they see every day (grid vs crescents and cul-de-sacs) with three turning points: the railway grid, the Olmsted curves in Mount Royal and Scarboro, the post-war suburbs.

## 2. Research findings (verified in this run; full table in section 9)
- The Dominion Land Survey divided the prairie into square townships, "rigidly applied, regardless of the topography"; CPR townsite plans were all grids (Corbet & Simpson, *Calgary's Mount Royal: A Garden Suburb*, 1994, City of Calgary heritage resource, p. 1).
- "In 1884 when the CPR surveyors were laying out streets and avenues..." (Heritage Calgary, Historian in Residence: Speculative Subdivisions in Early Calgary, 2023).
- "For the first 75 years, Calgary spread block by block in a grid pattern" (Sandalack & Alaniz Uribe, University of Calgary, *Calgary's Middle Ring Neighbourhoods*, 2011, slide "Zoning Map - 1934"); "established communities (i.e. those built before 1960) are mostly based on a grid" (Everyday Tourist, R. White).
- The CPR "departed so dramatically from the grid system" for its south-west residential subdivisions; "The streets followed the contours of the topography" (Corbet & Simpson p. 1). Doupe's own 1905 and 1907 Mount Royal plans already curved roads with the contours (Corbet pp. 9-10); Lonsdale Doupe, CPR chief surveyor, contracted the Olmsted Brothers of Brookline, Massachusetts, for the 1911 South Mount Royal subdivision; "gracefully curving streets" that "followed the natural topographical contours" (Heritage Calgary, Mount Royal Walking Tour, p. 2). Scarboro: planned 1909-1910, commissioned by the CPR, designed by John Charles Olmsted of the Olmsted Brothers; "Curvilinear streets trace the contours of the land" (Scarboro Community Association, History). Everyday Tourist calls Mount Royal and Scarboro "the two exceptions" to the grid.
- Thomas Mawson: "On February 4, 1913, The City of Calgary decided to hire Mawson"; "He was fond of boulevards and curvilinear streets rather than the predominant grid-iron pattern"; "The First World War brought the city's early population and economic boom to an end" (Heritage Calgary, Vienna on the Bow: Exploring the Mawson Plan, 2025). "The war arrived in August of 1914 and Mawson's plan never went further" (Heritage Calgary, Speculative Subdivisions). 
- After the Second World War: "huge surge in car ownership"; "'Neighbourhood unit' planning module defined as the area served by the average elementary school (Perry, 1929)"; "Warped grid and crescents block pattern organized around a central school and recreation fields"; middle-ring neighbourhoods "developed between the 1950s and 1970s" (U of C slides).
- "Calgary's post-1960 suburbs are full of curved street and cul-de-sacs" (Everyday Tourist). Retired City transit planner Neil McKendrick (quoted there): curves allow "more saleable land since there is less land devoted to roadways and alleys".
- Map: every street from the City of Calgary's Street Centreline open dataset (data.calgary.ca, 4dx8-rtm5, 120,627 segments downloaded Dec 29, 2026). Colour is a visual sort of the geometry, not a narrated figure: gold = a straight segment running north-south or east-west (within 3 degrees, under 10 degrees of bending, 50 m or longer), blue = curved or angled. Labelled on screen.
- Not used (could not verify to the standard): "first curved street in Calgary" claims (sources differ: an 1905 plan already curved 8th Street up the hill), CMHC's role, Knob Hill as the first neighbourhood-unit community (only a model summary of the City paper), the City's current grid policy for new communities.

## 3. Narration (Canadian English, numbers in words). Wide = all lines; Short = all except L3, L8, L9, L13.
| id | line | cut |
|---|---|---|
| L0 | This is where Calgary's streets stop being straight. | both |
| L1 | And the shape of your street is a clue to when your neighbourhood was built. | both |
| L2 | It starts with a grid. In eighteen eighty-four, railway surveyors were laying out Calgary's streets and avenues. | both |
| L3 | Across the prairie, the land survey drew squares, whatever the land looked like. | wide |
| L4 | For about seventy-five years, Calgary grew block by block, in a grid. | both |
| L5 | But there was a big exception. And it came from the same railway. | both |
| L6 | Around nineteen ten, the railway brought in the Olmsted Brothers, a design firm from Massachusetts, to plan Scarboro and help plan Mount Royal. | both |
| L7 | In both neighbourhoods, the streets curve to follow the hills. | both |
| L8 | Calgary almost went further. In nineteen thirteen, the City hired a planner named Thomas Mawson, who preferred curving streets to the grid. | wide |
| L9 | Then the First World War ended Calgary's boom, and his plan was never carried out. | wide |
| L10 | The big change came after the Second World War, with a huge surge in car ownership. | both |
| L11 | New neighbourhoods were planned around an elementary school, with crescents and bent streets. | both |
| L12 | And Calgary's suburbs built after nineteen sixty are full of curving streets and cul-de-sacs. | both |
| L13 | One retired City transit planner says curves also meant more land to sell, with less of it going to roads and back lanes. | wide |
| Q | So, is your street a straight line or a curve? | both |
| C | Straight or curved? Drop your thoughts below. | both |

Opening hook: L0 (spoken by 0.3 s, on screen at frame 0). Closing viewer question: Q + C. No end card (both cuts under 2:00). Site spoken nowhere (no end card); captions and the closing frame show calgaryinsight.ca.

## 4. On-screen text (both cuts unless marked)
- L0 kinetic hook: "WHERE THE STRAIGHT STREETS END" · legend chips "STRAIGHT GRID" (gold) / "CURVES" (blue) · map credit "Streets: City of Calgary Open Data · Map © OpenStreetMap contributors" · note "Gold: straight north-south or east-west streets · Blue: curved or angled".
- L1 chip "YOUR STREET = A CLUE".
- L2 stamp "1884" · chip "RAILWAY SURVEYORS" · pin "DOWNTOWN".
- L3 (wide) chip "THE LAND SURVEY: SQUARES" · note "Schematic".
- L4 chip "ABOUT 75 YEARS OF GRID" · note "Grid growth shown outward from downtown: illustrative order".
- L5 chip "A BIG EXCEPTION".
- L6 names "MOUNT ROYAL", "SCARBORO" · chips "AROUND 1910", "OLMSTED BROTHERS · MASSACHUSETTS".
- L7 chip "FOLLOWING THE HILLS" · note "Shaded relief: Terrain Tiles (Mapzen)".
- L8 (wide) stamp "1913" · name "THOMAS MAWSON" · chip "CURVES OVER THE GRID" · note "Illustration, not Mawson's drawing".
- L9 (wide) chip "FIRST WORLD WAR" · chip "NEVER CARRIED OUT".
- L10 chip "AFTER THE SECOND WORLD WAR" · chip "CAR OWNERSHIP SURGES".
- L11 diagram labels "ELEMENTARY SCHOOL", "CRESCENTS" · chip "NEIGHBOURHOOD UNIT" · note "Schematic".
- L12 stamp "AFTER 1960" · chip "CURVES & CUL-DE-SACS".
- L13 (wide) quote card: "More saleable land… less land devoted to roadways and alleys" — retired City transit planner Neil McKendrick (via Everyday Tourist) · diagram labels "GRID", "CURVES".
- Q: "Is your street a straight line or a curve?" · C closer: "Straight or curved?" + "Drop your thoughts below 👇" + "calgaryinsight.ca".
- Header from 3 s: logo + "Calgary Insight" + "ORIGINS" (orange). Follow pill at mid-video. Burned-in captions = narration.

## 5. Production bible (motion director)
**Visual direction / continuity bible.** Lead identity Storyteller, night-map look: a top-down, north-up map of the real city (every City street centreline), dark navy ground, gold = straight grid, blue = curves, orange (#F7931E) = the Olmsted streets (Mount Royal, Scarboro), white = city limits. Camera: slow 2D dolly/zoom moves on the map (push-in, glide, pull-back), never static. Type: Fira Sans 800-900; hook 132 px vertical / 124 px wide; names 110+; chips 54 vertical / 46 wide; source lines 28/24. Grade: soft vignette, light grain. Full frame edge to edge, no boxes (0d rule 7).
**Beat list (technique per beat).** L0 map push-in with the grid glowing (map reveal, Storyteller) · L1 colour legend + glow pulse on both kinds (Data Explainer chips) · L2 year stamp; grid streets draw on outward from downtown (draw-on reveal) · L3 schematic survey squares laid over the land, rivers ignoring them (schematic overlay) · L4 cumulative grid growth ring (cumulative reveal, 0b.2b) · L5 camera glide south-west, two outlines pulse (focus pull) · L6 orange streets light up inside Upper Mount Royal and Scarboro, name stamps (highlight + name cards) · L7 shaded relief fades in under the curves (terrain reveal: why they curve) · L8 sketched curves and boulevards draw over the grid, labelled illustration (what-if overlay) · L9 the sketch tears away / fades (reversal) · L10 car dots flow along the real major roads (traffic, Civic) · L11 schematic neighbourhood unit diagram builds: school, ring, crescents (cutaway diagram) · L12 pull back to the whole city, blue curves sweep outward (cumulative reveal) · L13 split grid/curve schematic blocks with road area shaded + quote card (comparison + quote card, Civic) · Q/C full-city map, both colours, closing question.
**Storyboard cards** (vertical / wide share the scene file; vertical keeps text between y 300-1420, clear of the right 120 px):
| scene | picture | motion | text |
|---|---|---|---|
| L0 | full street map, grid gold | 1.0→2.2x push toward downtown | hook kinetic at frame 0 |
| L1 | same map | glow pulse gold then blue | legend chips, clue chip |
| L2 | inner city | grid draws on from downtown | 1884, RAILWAY SURVEYORS |
| L3 | prairie squares over rivers | squares draw on | schematic |
| L4 | inner city widening | ring of gold grows | 75 YEARS chip |
| L5 | glide SW | outlines pulse | A BIG EXCEPTION |
| L6 | Mount Royal + Scarboro | orange streets light | names, 1910, Olmsted |
| L7 | relief under curves | relief fades in, slow zoom | FOLLOWING THE HILLS |
| L8 | sketch over inner city | sketch draws on | 1913, MAWSON |
| L9 | sketch fading | tear/fade | WWI, NEVER CARRIED OUT |
| L10 | whole city, major roads | car dots flow | car ownership chips |
| L11 | schematic unit | builds piece by piece | school, crescents |
| L12 | whole city | blue sweeps outward | AFTER 1960 |
| L13 | grid vs curves blocks | road area shading | quote card |
| Q | whole city | slow drift | question |
| C | darkened map | — | closer |
**AI video prompts (not run; for an optional paid version).** L0: "Top-down night aerial of Calgary, Alberta, street grid glowing gold at the centre, curving suburbs in blue, slow push-in toward downtown, north up, no text." L2: "Animated survey lines drawing a square street grid outward from a small 1880s railway town on the open prairie, top-down, warm gold lines on dark ground." L3: "Square survey sections drawn across rolling prairie, crossing a winding river without bending, top-down schematic." L5-L7: "Top-down view of a hillside neighbourhood whose streets curve with the slope, warm orange street lines over shaded relief, slow orbit." L8-L9: "Hand-drawn 1913 town-planning sketch lines (curving boulevards) appearing over a grid, then fading like old ink." L10: "Stylised headlights flowing along major roads across a city map at night." L11: "Schematic of a post-war neighbourhood: school and playing field in the middle, crescents wrapping around, clean motion-graphic style." L12: "Pull back from a city map as curving suburban streets light up in blue from the centre outward." L13: "Split diagram: grid block with alleys vs curving crescent block, road area tinted." Continuity tags: north-up, gold grid, blue curves, orange Olmsted streets, navy night.
**Image prompts.** Thumbnail plate: "Night top-down street map of Calgary, gold straight grid core, blue curving suburbs, high contrast, empty space top for a headline." Mawson sketch plate: "Sepia pencil sketch of curving boulevards and a round civic plaza, early-1900s town-planning style, transparent background."
**Sound design.** VO af_heart on top; documentary "story" bed, ducked; impact + whoosh at 0.0; pops on chips; stamp on year stamps (L2, L8, L12); riser under L4 and L12 sweeps; soft paper rustle (whoosh_rev) for the Mawson sketch; car-hum (wind at low gain) under L10; impact on Q. Timestamps in production/2026-12-29-FLAGSHIP/cues.json (generated by the scene from the measured line lengths).
**Editing timeline (EDL).** One scene per narration line, cut lengths from durs.json (lead 0.3 s, gap 0.4 s wide / 0.24 s short, tail 1.1 s); transitions: cut, cut, dissolve, zoom, dissolve, push, dissolve, dissolve, dissolve, dissolve, push, dissolve, zoom, dissolve, cut. Written per cut to edl_wide.txt / edl_short.txt after the voice comes back.
**Figure-to-claim map.** 1884 → C3 · "75 years" → C5 · "around 1910" → C8 · Olmsted Brothers / Massachusetts → C8 · Mount Royal / Scarboro → C8, C9 · following the hills → C10 · 1913 / Mawson → C11, C12 · First World War / never carried out → C13 · Second World War / car ownership → C14 · neighbourhood unit / elementary school / crescents → C15 · after 1960 / curves & cul-de-sacs → C16 · quote card → C17 · street map and colours → C18.
**QC table.** See section 10 (copied from production/2026-12-29-FLAGSHIP/qc.md).

## 6. Captions (short, no numbers)
**Facebook (post A, Reel):**
```
This is where Calgary's streets stop being straight 🗺️
Calgary grew on a straight railway grid. Mount Royal and Scarboro were planned with curves that follow the hills, and after the Second World War new suburbs filled with crescents and cul-de-sacs.
Is your street straight or curved? Drop your thoughts below 👇
🔗 Link in the first comment
🔔 Follow @calgaryinsight for more Calgary Insight Origins stories
More Calgary stories, studies and analysis:
calgaryinsight.ca

#Calgary #yyc #CalgaryInsightOrigins #CalgaryHistory
```
First comment (Facebook): `🔗 Find your neighbourhood on the map: https://calgaryinsight.ca/communities/?utm_source=facebook&utm_medium=social&utm_campaign=calgary-grid-to-curves`

**Instagram + YouTube Short (post A):**
```
Live on a crescent or a cul-de-sac? Your street's shape is a clue to when it was built 🗺️
Calgary grew on a straight railway grid. Mount Royal and Scarboro were planned with curves that follow the hills, and after the Second World War new suburbs filled with crescents and cul-de-sacs.
Is your street straight or curved? Drop your thoughts below 👇
🔗 Link in the first comment (and in bio)
🔔 Follow @calgaryinsight for more Calgary Insight Origins stories
More Calgary stories, studies and analysis:
calgaryinsight.ca

#yyc #calgary #CalgaryInsightOrigins #CalgaryHistory #yycliving
```
First comment (Instagram): same line with utm_source=instagram. YouTube Short description = the same text (Metricool single text field).

**YouTube Short title:** `Why Are Some Calgary Streets Curved? Where the Grid Ends | Calgary Insight Origins #shorts`
**YouTube film title (post B):** `Why Does Calgary Have Curved Streets? Where the Old Grid Ends | Calgary Insight Origins`
**YouTube film description (post B):**
```
Why are most of Calgary's older inner-city streets a straight grid, while Mount Royal, Scarboro and the suburbs curve? The railway grid, the curving streets planned for Mount Royal and Scarboro, a plan that was never carried out, and the post-war suburbs of crescents and cul-de-sacs.
Is your street straight or curved? Drop your thoughts below 👇
🔗 Find your neighbourhood: https://calgaryinsight.ca/communities/?utm_source=youtube&utm_medium=social&utm_campaign=calgary-grid-to-curves
More Calgary stories, studies and analysis: calgaryinsight.ca

Chapters
0:00 Where the straight streets end
0:06 The railway grid
0:22 Mount Royal and Scarboro
0:39 A plan for curving streets
0:53 After the Second World War
1:03 Curves and cul-de-sacs

#CalgaryInsightOrigins
```
Tags (≤15): Calgary, Calgary history, Calgary streets, Mount Royal Calgary, Scarboro Calgary, Olmsted Brothers, cul-de-sac, urban planning, street grid, Calgary neighbourhoods, yyc, CalgaryInsightOrigins.

## 7. Thumbnail concept
Vertical 1080x1920 (cover inside the centre 1080x1350) and 1280x720: the real street map full bleed, gold grid core and blue curves, hook "WHERE THE GRID ENDS" (vertical: "WHERE / THE GRID / ENDS", ENDS in blue), small Calgary Insight ORIGINS logo bottom-left. Same picture as frame 0.

## 8. Sources (clickable)
1. Corbet, E. & Simpson, C., *Calgary's Mount Royal: A Garden Suburb* (1994; City of Calgary heritage resource, reprinted 2006): https://www.calgary.ca/PDA/pd/Documents/Heritage-planning/heritage-resources/calgary-mount-royal-garden-part1.pdf
2. Heritage Calgary, *Mount Royal Walking Tour*: https://www.heritagecalgary.ca/s/Mount-Royal-Walking-Tour-web-jwzc.pdf
3. Heritage Inspires YYC, Mount Royal, Lower & Upper (1906, 1911): https://www.heritageinspiresyyc.org/heritage-places/communities-mount-royal/
4. Scarboro Community Association, History: Scarboro Unique: https://scarboro.squarespace.com/history-scarboro-unique
5. Heritage Calgary, Historian in Residence: Speculative Subdivisions in Early Calgary (K. Burns, 2023): https://www.heritagecalgary.ca/heritage-calgary-blog/subdivisions
6. Heritage Calgary, Vienna on the Bow: Exploring the Mawson Plan (A. Panda, 2025): https://www.heritagecalgary.ca/heritage-calgary-blog/mawsonplan
7. (removed: City of Calgary Conserving Calgary's Historic Streets Plan PDF returned 404 at audit)
8. Sandalack, B. & Alaniz Uribe, F., *Calgary's Middle Ring Neighbourhoods* (University of Calgary, 2011): https://sapl.ucalgary.ca/sites/default/files/teams/3/Ideas/Presentation%20-%201108%20-%20Calgary's%20Middle%20Ring%20Neighbourhoods.pdf
9. White, R., Grid vs Curvilinear Streets: Which One Is Better? (Everyday Tourist): https://everydaytourist.ca/street-views/grid-vs-curvilinear-streets-which-one-is-betternbsp
10. City of Calgary Open Data, Street Centreline (4dx8-rtm5): https://data.calgary.ca/d/4dx8-rtm5

## 9. Claims table
| # | claim as worded | figure / unit / period / boundary | label | source URL | where |
|---|---|---|---|---|---|
| C1 | "This is where Calgary's streets stop being straight." (over the map: the grid core gold, curves blue) | today's City street network; the straight grid is concentrated in the older central area | fact (shown by data) / interpretation of the map | https://data.calgary.ca/d/4dx8-rtm5 ; https://everydaytourist.ca/street-views/grid-vs-curvilinear-streets-which-one-is-betternbsp | Street Centreline geometry; Everyday Tourist "established communities (i.e. those built before 1960) are mostly based on a grid" |
| C2 | "the shape of your street is a clue to when your neighbourhood was built" | grid mostly before 1960; curves and cul-de-sacs after 1960 (with the Mount Royal/Scarboro exceptions) | interpretation | https://everydaytourist.ca/street-views/grid-vs-curvilinear-streets-which-one-is-betternbsp ; https://sapl.ucalgary.ca/sites/default/files/teams/3/Ideas/Presentation%20-%201108%20-%20Calgary's%20Middle%20Ring%20Neighbourhoods.pdf | Everyday Tourist: "built before 1960 ... mostly based on a grid"; "post-1960 suburbs are full of curved street and cul-de-sacs"; U of C slide "Zoning Map - 1934": "for the first 75 years, Calgary spread block by block in a grid pattern" |
| C3 | "In eighteen eighty-four, railway surveyors were laying out Calgary's streets and avenues." / stamp "1884" · "RAILWAY SURVEYORS" | 1884, CPR surveyors | fact | https://www.heritagecalgary.ca/heritage-calgary-blog/subdivisions | "In 1884 when the CPR surveyors were laying out streets and avenues, real estate activity became feverish" |
| C4 | "It starts with a grid." / "Across the prairie, the land survey drew squares, whatever the land looked like." | Dominion Land Survey square townships; CPR townsite plans all grids | fact | https://www.calgary.ca/PDA/pd/Documents/Heritage-planning/heritage-resources/calgary-mount-royal-garden-part1.pdf | p. 1 Introduction: "surveyed the entire prairie region ... into square townships. This grid spatial pattern was rigidly applied, regardless of the topography"; CPR plans "were all of a grid configuration" |
| C5 | "For about seventy-five years, Calgary grew block by block, in a grid." / "ABOUT 75 YEARS OF GRID" | first 75 years | fact (as stated by the researchers) | https://sapl.ucalgary.ca/sites/default/files/teams/3/Ideas/Presentation%20-%201108%20-%20Calgary's%20Middle%20Ring%20Neighbourhoods.pdf | slide "Zoning Map - 1934": "for the first 75 years, Calgary spread block by block in a grid pattern" |
| C6 | "But there was a big exception. And it came from the same railway." / "A BIG EXCEPTION" | the CPR's south-west residential subdivisions (Mount Royal) and Scarboro | fact | https://www.calgary.ca/PDA/pd/Documents/Heritage-planning/heritage-resources/calgary-mount-royal-garden-part1.pdf ; https://everydaytourist.ca/street-views/grid-vs-curvilinear-streets-which-one-is-betternbsp | Corbet p. 1: the company "departed so dramatically from the grid system when it came to development of its residential subdivisions in the south west area"; Everyday Tourist: Mount Royal and Scarboro "the two exceptions" |
| C7 | (Mount Royal and Scarboro are railway/CPR projects) | CPR | fact | https://www.heritagecalgary.ca/s/Mount-Royal-Walking-Tour-web-jwzc.pdf ; https://scarboro.squarespace.com/history-scarboro-unique | Walking Tour p. 2: "founded by Canadian Pacific Railway between 1910 and 1911"; Scarboro: "Scarboro's design was commissioned by Canadian Pacific Railway (CPR)" |
| C8 | "Around nineteen ten, the railway brought in the Olmsted Brothers, a design firm from Massachusetts, to plan Scarboro and help plan Mount Royal." / "AROUND 1910" · "OLMSTED BROTHERS · MASSACHUSETTS" | Scarboro planned 1909-1910 (J. C. Olmsted, Olmsted Brothers); South Mount Royal 1911 plan with the Olmsted Brothers of Brookline, Massachusetts, contracted by CPR chief surveyor Doupe | fact | https://www.heritagecalgary.ca/s/Mount-Royal-Walking-Tour-web-jwzc.pdf ; https://scarboro.squarespace.com/history-scarboro-unique ; https://www.heritageinspiresyyc.org/heritage-places/communities-mount-royal/ | Walking Tour p. 2: Doupe "contracted the Olmsted Brothers of Brookline, Massachusetts"; Scarboro: "planned ... from 1909 to 1910", "John Charles Olmsted ... of the famous Olmsted Brothers firm of Brookline, Mass.", "CPR retained the Olmsted Brothers firm ... in Bridgeland, Mount Royal, and Scarboro"; Heritage Inspires: "American design firm" |
| C9 | names on map: MOUNT ROYAL (the Upper Mount Royal polygon only; Lower Mount Royal is flat and partly grid, not highlighted) and SCARBORO (the SCARBORO polygon only) | City community boundaries | fact | https://data.calgary.ca/d/surr-xmvs | Community District Boundaries (in motion/geo/calgary_base.json) |
| C10 | "In both neighbourhoods, the streets curve to follow the hills." / "FOLLOWING THE HILLS" | contour-following streets | fact | https://www.heritagecalgary.ca/s/Mount-Royal-Walking-Tour-web-jwzc.pdf ; https://scarboro.squarespace.com/history-scarboro-unique ; https://www.calgary.ca/PDA/pd/Documents/Heritage-planning/heritage-resources/calgary-mount-royal-garden-part1.pdf | Walking Tour p. 2: "followed the natural topographical contours of the area", "gracefully curving streets"; Scarboro: "Curvilinear streets trace the contours of the land"; Corbet p. 1: "The streets followed the contours of the topography" |
| C11 | "In nineteen thirteen, the City hired a planner named Thomas Mawson" / stamp "1913" · "THOMAS MAWSON" | Feb 4, 1913 | fact | https://www.heritagecalgary.ca/heritage-calgary-blog/mawsonplan | "On February 4, 1913, The City of Calgary decided to hire Mawson to prepare a plan for the city's future development." |
| C12 | "who preferred curving streets to the grid" / "CURVES OVER THE GRID" | — | fact | https://www.heritagecalgary.ca/heritage-calgary-blog/mawsonplan ; https://www.heritagecalgary.ca/heritage-calgary-blog/subdivisions | "He was fond of boulevards and curvilinear streets rather than the predominant grid-iron pattern"; Burns: his plan "made use of curved and diagonal streets rather than the grid system" |
| C13 | "Calgary almost went further." / "Then the First World War ended Calgary's boom, and his plan was never carried out." / "FIRST WORLD WAR" · "NEVER CARRIED OUT" | WWI, 1914 | fact | https://www.heritagecalgary.ca/heritage-calgary-blog/mawsonplan ; https://www.heritagecalgary.ca/heritage-calgary-blog/subdivisions | Panda: "The First World War brought the city's early population and economic boom to an end" (and the funding); Burns: "The war arrived in August of 1914 and Mawson's plan never went further" |
| C14 | "The big change came after the Second World War, with a huge surge in car ownership." / "AFTER THE SECOND WORLD WAR" · "CAR OWNERSHIP SURGES" | post-WW2 | fact | https://sapl.ucalgary.ca/sites/default/files/teams/3/Ideas/Presentation%20-%201108%20-%20Calgary's%20Middle%20Ring%20Neighbourhoods.pdf | slide "Suburban expansion post WW2": "huge surge in car ownership" |
| C15 | "New neighbourhoods were planned around an elementary school, with crescents and bent streets." / "NEIGHBOURHOOD UNIT" · "ELEMENTARY SCHOOL" · "CRESCENTS" (schematic) | middle-ring neighbourhoods, 1950s-1970s | fact | https://sapl.ucalgary.ca/sites/default/files/teams/3/Ideas/Presentation%20-%201108%20-%20Calgary's%20Middle%20Ring%20Neighbourhoods.pdf | slide "Middle Ring Neighbourhood Characteristics": "'Neighbourhood unit' planning module defined as the area served by the average elementary school"; "Warped grid and crescents block pattern organized around a central school and recreation fields"; slide "The Middle Ring": "developed between the 1950s and 1970s" |
| C16 | "And Calgary's suburbs built after nineteen sixty are full of curving streets and cul-de-sacs." / "AFTER 1960" · "CURVES & CUL-DE-SACS" | post-1960 suburbs | fact (as described by the writer) | https://everydaytourist.ca/street-views/grid-vs-curvilinear-streets-which-one-is-betternbsp | section "Grid & Infill Development": "Calgary's post-1960 suburbs are full of curved street and cul-de -sacs" |
| C17 | "One retired City transit planner says curves also meant more land to sell, with less of it going to roads and back lanes." / quote card "More saleable land… less land devoted to roadways and alleys" — Neil McKendrick | attributed opinion | interpretation (attributed) | https://everydaytourist.ca/street-views/grid-vs-curvilinear-streets-which-one-is-betternbsp | section "Curvilinear Street Bad For Transit": McKendrick, retired City transit planner: curves allow "more saleable land since there is less land devoted to roadways and alleys" |
| C18 | On-screen street map and colour legend: "Gold: straight north-south or east-west streets · Blue: curved or angled" ; "Streets: City of Calgary Open Data" | 120,627 built segments, downloaded Dec 29, 2026; colour = geometry test (≤3° from N-S/E-W, <10° bending, ≥50 m = gold) | fact (data) + method note | https://data.calgary.ca/d/4dx8-rtm5 | Street Centreline dataset |
| C19 | Closing question "So, is your street a straight line or a curve?" / "Straight or curved?" | — | question (neutral) | — | — |

Schematics labelled on screen: L3 survey squares, L4 growth order ("illustrative order"), L8 sketch ("Illustration, not Mawson's drawing"), L11 neighbourhood unit, L13 grid vs curve blocks.


## 10. Audit and QC
Audit: APPROVED in round 2 (19 claims; round 1 fixes: L6 'help plan Mount Royal', map highlights Upper Mount Royal only, YouTube description wording, dead link removed). Report: audits/2026-12-29-FLAGSHIP.md.

# QC 2026-12-29 FLAGSHIP (both cuts)
| # | item | score | note |
|---|---|---|---|
| 1 | opening | 2 | frame 0 already pushing in on the real street map with the gold grid glowing; "WHERE" on screen at 0.0 s, full hook by 0.5 s; voice at 0.3 s; no logo before 3 s; cover uses the same map |
| 2 | every scene adds information | 2 | where the grid is (L0-L1), when/who (L2), why squares (L3), how long (L4), the exception (L5-L6), why curves (L7 relief), the plan that wasn't (L8-L9), what changed (L10-L12), why curves paid (L13) |
| 3 | achievable | 2 | 2D canvas + motion engine, free; City open data |
| 4 | transitions | 2 | dissolve, zoom, push, cuts; L6 re-rendered and spliced, joins checked at 21.0/31.0 s (short) and 26.5/36.3 s (wide) |
| 5 | consistent style | 2 | one night map, gold = straight grid, blue = curves, orange = Upper Mount Royal + Scarboro throughout |
| 6 | data accuracy | 2 | every street from the City's Street Centreline (120,627 segments); real community polygons; colour rule labelled; schematics labelled (survey squares, growth order, Mawson sketch, neighbourhood unit, grid vs curve blocks) |
| 7 | documentary, not slideshow | 2 | camera moving on the map in every scene; draw-on rings, glow pulses, relief reveal, traffic dots, building diagram |
| 7b | no step back | 2 | vertical hook 132 px, names 110+, chips 54+ (wide 46+) |
| 8 | safe areas / full frame | 1 | full bleed, no boxes; small source/key lines at y 1452-1540 on vertical |
| 9 | captions = approved narration | 2 | scene LINES = approved lines = voiced lines (lines_used.json), checked by script |
| 10 | sound | 2 | -14.5 / -14.4 LUFS, peak -4.0 dBFS; story bed ducked under af_heart |
| 11 | ending | 2 | no end card (56.0 s / 83.7 s); closing question + "Drop your thoughts below 👇" + calgaryinsight.ca held 1.5 s after the voice |
Fixed before final: legend chip under the caption (moved up), long key note overlapping the credit (shortened on vertical), L6 name labels hitting the chips and the caption (moved; L6 re-rendered both cuts), L13 quote card under the caption (moved up), relief too strong (lowered).
Narration lane: mean accuracy 1.0 over 16 lines, 0 to check; pauses closed in lines 1, 12, 13 (listened: natural). Names heard right: Olmsted, Massachusetts, Scarboro (heard "Scarborough", same sound), Mawson, Mount Royal (voice list). No 0 scores: pass.

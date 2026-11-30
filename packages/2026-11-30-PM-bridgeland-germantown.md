# 2026-11-30 PM · Fun fact · "Before it was Little Italy, this was Germantown."

Slot: quick-insight PM (calendar row: "Bridgeland: Calgary's old Little Italy"). Skill: calgary-data-explainer, directed with calgary-motion-director (Data Explainer lead). 1080x1920, target 18-24 s.

## Topic test (PLAYBOOK 0b.7b)
- Calendar angle "Calgary's old Little Italy" is a plain label. Same subject, sharper twist: before it was Little Italy, the area was known as Germantown (Russian-German settlers), and even the name Bridgeland came from a company, the Dominion Bridge Company.
- Twist: a place people know as Little Italy was first Germantown (pass). Hook line: one pointing sentence over the map (0b.2b style) (pass). No repeat: no Bridgeland/Riverside post in log.json; calendar Nov 23 - Dec 7 has Kensington (Dec 1 AM) and Mission (Dec 1 PM) as different neighbourhoods; the Nov 23 annexation flagship covered Bowness/Rouleauville, not Bridgeland (pass). Fits the day: today's other posts are Today in Calgary History (1883 Herald) and water-restrictions news (pass).
- Nov 30 AM row (Pat Burns) not made: one fun fact a day (0b.8).

## 1. Potential topics
1. Little Italy was first Germantown, and the name came from the Dominion Bridge Company (Heritage Calgary; Wikipedia) - chosen.
2. The 1910 Calgary General Hospital in Bridgeland, imploded in 1998 - a demolition, not a light fun fact.
3. Dinny the dinosaur at the Zoo is the last in-place sculpture of the Dinosaur Gardens - Zoo is the Dec 5 flagship.
4. Riverside's streets once had German names - single community-association slide deck as source, too thin.

## 2. Hooks
- A (used): "Before it was Little Italy, this was Germantown."
- B: "This Calgary neighbourhood isn't named after a bridge you cross."
- C: "Calgary's Little Italy had a German name first."

## 3. Narration (every number in words)
| # | Line |
|---|---|
| L0 | Before it was Little Italy, this was Germantown. |
| L1 | Bridgeland began as Riverside, founded by Russian-German immigrants in the eighteen eighties. |
| L2 | From nineteen ten, Italian immigrants arrived, and the lower area became known as Little Italy. |
| L3 | And the name Bridgeland? It came from a company, the Dominion Bridge Company, which operated in the village. |
| L4 | Did you know this? Yes or no? Drop your thoughts below. |

Names: Bridgeland (PRONUNCIATION.md), Riverside, Germantown, Little Italy, Dominion Bridge Company (plain English words; checked in asr_report/phonemes after voicing).

## 4. On-screen text (all of it)
- S0 hook (frame 0): "Before Little Italy, this was GERMANTOWN" (kinetic, 120 px, "Germantown" highlighted); 3D map dive with the Bridgeland/Riverside community boundary lit gold; pin "BRIDGELAND-RIVERSIDE"; "N ↑"; map credit.
- S0b: a street sign flips from "LITTLE ITALY" to "GERMANTOWN"; hook text stays.
- S1: timeline bar; counter lands on "1880s"; dot label "GERMANTOWN"; chips "RIVERSIDE" and "RUSSIAN-GERMAN IMMIGRANTS".
- S2: the timeline keeps the 1880s dot lit and adds "1910"; chips "FIRST WAVE OF ITALIAN IMMIGRANTS · 1910–14" and stamp "LITTLE ITALY" ("THE LOWER AREA").
- S3: "BRIDGE + LAND" split title; steel truss line-draw; chip "DOMINION BRIDGE COMPANY"; chip "OPERATED IN THE VILLAGE".
- S4: closing question "Did you know this? Yes or no?" + "Drop your thoughts below 👇" + calgaryinsight.ca.
- Source line on fact scenes: "Sources: Heritage Calgary, Bridgeland/Riverside Walking Tour · Wikipedia (Bridgeland/Riverside)".
- Map credit: "Map data © OpenStreetMap contributors · City of Calgary Open Data".
- Header logo from 3 s (plain Calgary Insight). Burned-in captions = narration.

## 5. Production bible (motion director)
**Visual direction / continuity:** Data Explainer lead (kinetic hook, counter, chips, stamp, split title) + Storyteller 3D map dive over real Calgary geography (geo pack: City of Calgary community boundary "BRIDGELAND/RIVERSIDE", Bow River, downtown) + cumulative timeline (dots stay lit). Palette navy #0b1f3a / gold; accent green street-sign #1f6b4a; steel grey for the truss. Continuity anchor: the street sign / timeline bar.

**Storyboard cards**
| Scene | Time | Purpose | Picture / camera / animation | Transition | Narration |
|---|---|---|---|---|---|
| S0 hook | 0-1.6 s | WHERE: the neighbourhood on today's map | 3D dive from 9 km to ~1.5 km onto Bridgeland/Riverside, boundary lit gold from frame 0, pin pops 0.2 s, ping ring; hook text on a dark band from frame 0 | zoom | L0 start |
| S0b twist | 1.6 s - end L0 | WHAT changed: the name | green street sign flips LITTLE ITALY -> GERMANTOWN (3D flip on the y axis), map faded behind | push | L0 end |
| S1 1880s | L1 | WHEN / WHO first | timeline bar draws; year counter 1860 -> 1880s; dot "GERMANTOWN" lights; chips pop | whip | L1 |
| S2 1910 | L2 | WHAT changed next | timeline slides on; 1880s dot stays lit; 1910 dot lights; chip; stamp "LITTLE ITALY" | push | L2 |
| S3 name | L3 | HOW it got its name | "BRIDGE" + "LAND" split title; truss girder line-draws; company chip | whip | L3 |
| S4 question | L4 | ASK | closer card; faded sign behind | cut | L4 |
Techniques: map dive (geo), kinetic type, sign flip, counter, cumulative timeline, chips, stamp, line-draw truss (8). Text-only scenes in a row: none.

**AI video prompts (not run):** S0 "aerial dusk dolly-down over Calgary's Bow River toward an inner-city neighbourhood on the north bank, gold outline, stylised motion graphics, no people"; S0b "green street sign rotates to reveal a different name, flat illustration"; S1 "timeline bar with a glowing dot, 1880s, flat"; S2 "second dot lights, red stamp lands"; S3 "steel truss bridge girder draws itself line by line, blueprint style"; S4 "navy card, question text". Continuity: navy/gold, Fira Sans, no real people.
**Image prompts (not run):** thumbnail "green street sign reading GERMANTOWN over a gold-lit neighbourhood map, navy, bold type".

**Sound:** pulse bed under; t=0 whoosh_rev + impact; pin pop 0.45 s; whoosh at each cut; flip whoosh + pop on the sign; ticks under the counter, impact on landing; pop per chip; stamp on LITTLE ITALY; pops on the truss; mix -14 LUFS, voice on top (cues.json).

**EDL:** S0 0-1.6, S0b 1.6-end of L0, S1..S4 from measured durs (lead .25, gap .2, tail .22). No end card (under 2:00); ending ≤ 4 s.

**Figure-to-claim map:** hook + "GERMANTOWN" sign -> C1; map boundary/pin -> C6; "1880s", "RIVERSIDE", "RUSSIAN-GERMAN IMMIGRANTS" -> C2; "1910", "FIRST WAVE OF ITALIAN IMMIGRANTS · 1910–14" -> C3; "LITTLE ITALY", "THE LOWER AREA" -> C4; "DOMINION BRIDGE COMPANY", "OPERATED IN THE VILLAGE", "BRIDGE + LAND" -> C5.

**QC table:** filled after stills and final render (log entry).

## 6. Caption (all three networks; no numbers)
```
Before it was Calgary's Little Italy, Bridgeland was Germantown.
It began as Riverside, founded by Russian-German immigrants. Then Italian immigrants arrived and the lower area became known as Little Italy. Even the name has a twist: it came from the Dominion Bridge Company.
Did you know this? Yes or no? Drop your thoughts below 👇
🔗 Link in the first comment
🔔 Follow @calgaryinsight for more Calgary stories
More Calgary stories, studies and analysis: calgaryinsight.ca
#Calgary #yyc #Bridgeland #yycHistory #CalgaryInsightFacts
```
First comment (per network utm): `🔗 See Bridgeland-Riverside today, from its numbers to its map: https://calgaryinsight.ca/communities/bridgeland-riverside/?utm_source=<network>&utm_medium=social&utm_campaign=bridgeland-germantown`
YouTube Short title: `Before It Was Little Italy, Calgary's Bridgeland Was Germantown | Calgary Fun Facts #shorts`
YouTube tags: Calgary, Bridgeland, Riverside, Little Italy, Germantown, yyc, Calgary Fun Facts, CalgaryInsightFacts
Thumbnail (1080x1920, text inside the centre 1080x1350): "BEFORE LITTLE ITALY: GERMANTOWN" over the lit map and the green sign; small logo corner.

## Claims table (section 3b)
| # | Claim as worded | Exact detail | Label | Source URL | Where |
|---|---|---|---|---|---|
| C1 | L0 / on-screen hook "Before (it was) Little Italy, this was Germantown"; sign flip LITTLE ITALY -> GERMANTOWN; caption line 1; thumbnail | the community was originally referred to as Germantown and later (with Italian immigrants) its lower area became known as Little Italy | fact | https://www.heritagecalgary.ca/s/Bridgeland-Riverside-Brochure-final-web-pet4.pdf ; https://en.wikipedia.org/wiki/Bridgeland,_Calgary | Heritage Calgary, Riverside intro: "Originally referred to as Germantown, the community grew over time, with Italian and Ukrainian immigrants"; George Befus Residence: river flats "known as 'Germantown' from the late 1800s"; Wikipedia History: "when Riverside was known as Germantown" |
| C2 | L1 "Bridgeland began as Riverside, founded by Russian-German immigrants in the eighteen eighties"; chips "1880s", "RIVERSIDE", "RUSSIAN-GERMAN IMMIGRANTS"; caption "It began as Riverside, founded by Russian-German immigrants" | Riverside established by Russian-German immigrants, first established in the 1880s; Riverside was the formal name, Bridgeland the popular one | fact | https://www.heritagecalgary.ca/s/Bridgeland-Riverside-Brochure-final-web-pet4.pdf ; https://en.wikipedia.org/wiki/Bridgeland,_Calgary | Heritage Calgary Riverside intro ("Riverside was established by Russian-German immigrants during Calgary's first significant population boom"; 1880s; "along with its formal name of Riverside"); Wikipedia History ("The community of Riverside was established by Russian-German immigrants during Calgary's first population boom in the 1880s") |
| C3 | L2 "From nineteen ten, Italian immigrants arrived"; chip "FIRST WAVE OF ITALIAN IMMIGRANTS · 1910–14"; timeline dot "1910"; caption "Then Italian immigrants arrived" | first small wave of Calgary's ethnic Italians settled in the community 1910-14 | fact | https://www.heritagecalgary.ca/s/Bridgeland-Riverside-Brochure-final-web-pet4.pdf | Gallelli Block entry: "From 1910-14 the first small wave of Calgary's ethnic Italians, settled in the community"; Cannibale Block entry |
| C4 | L2 "the lower area became known as Little Italy"; stamp "LITTLE ITALY" / "THE LOWER AREA"; caption same | lower area became known as Little Italy | fact | https://www.heritagecalgary.ca/s/Bridgeland-Riverside-Brochure-final-web-pet4.pdf ; https://en.wikipedia.org/wiki/Bridgeland,_Calgary | Heritage Calgary Riverside intro: "With the influx of Italian immigrants to the community ... Bridgeland-Riverside lower area became known as Little Italy"; Wikipedia: "Parts of lower Bridgeland were popularly known as 'Little Italy'" |
| C5 | L3 "the name Bridgeland ... came from a company, the Dominion Bridge Company, which operated in the village"; chips "DOMINION BRIDGE COMPANY", "OPERATED IN THE VILLAGE"; "BRIDGE + LAND"; caption "it came from the Dominion Bridge Company" | citizens started calling the village Bridgeland because the Dominion Bridge Company operated in it | fact | https://www.heritagecalgary.ca/s/Bridgeland-Riverside-Brochure-final-web-pet4.pdf ; https://en.wikipedia.org/wiki/Bridgeland,_Calgary | Heritage Calgary Riverside intro: "Because the Dominion Bridge Company operated in the village, citizens started referring to the village as Bridgeland"; Wikipedia: "The name 'Bridgeland' appeared as a result of the Dominion Bridge Company operating nearby." |
| C6 | S0 map: Bridgeland-Riverside highlighted on today's Calgary map, north bank of the Bow | City of Calgary community boundary BRIDGELAND/RIVERSIDE (comm_code BRD) | fact (map) | City of Calgary Open Data community boundaries + OpenStreetMap (geo pack motion/geo/calgary_base.json); https://en.wikipedia.org/wiki/Bridgeland,_Calgary | map credit on screen |
Closing question (not a fact): "Did you know this? Yes or no?" - neutral, one word.
Link: https://calgaryinsight.ca/communities/bridgeland-riverside/ (slug from web/seo_pages.py slug("BRIDGELAND/RIVERSIDE"); WebFetch of calgaryinsight.ca refused by this unattended run's permission gate, as on Nov 29).

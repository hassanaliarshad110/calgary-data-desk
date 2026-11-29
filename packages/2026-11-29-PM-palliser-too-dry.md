# 2026-11-29 PM · Fun fact · "This Calgary hotel is named after a man who said part of the prairies was too dry to farm."

Slot: quick-insight PM (calendar row: "Hotel Palliser: a railway hotel from 1914"). Skill: calgary-data-explainer, directed with calgary-motion-director (Data Explainer lead). 1080x1920, target 22-25 s.

## Topic test (PLAYBOOK 0b.7b)
- Calendar angle "a railway hotel from 1914" is a plain statement and fails the twist test. Same subject, new twist: the hotel's name comes from Captain John Palliser, whose expedition reported a dry stretch of the prairies as unsuitable for crops (Palliser's Triangle), and Calgary is one of the triangle's boundary points.
- Hook line: one twist sentence about a place everyone knows (pass). No Palliser / Palliser's Triangle post in log.json or calendar Nov 22 - Dec 6 (pass). Fits the day: today's other posts are Today in Calgary History (1900 Herald), the 1988 Olympics flagship; nothing about hotels, names or farming (pass).

## 1. Five potential topics
1. The Palliser is named after an explorer who reported part of the prairies too dry for crops (Wikipedia; Historic Hotels; TCE) - chosen.
2. The Palliser was Calgary's tallest building until 1958 after floors were added in 1929 (Wikipedia; Historic Hotels) - a record, weaker twist.
3. A trick rider rode his horse through the Palliser lobby and up the stairs during the 1960 Stampede (Fairmont) - Stampede topics are on Dec 3.
4. The Palliser's bar stayed men-only until 1970 (Wikipedia) - weaker.
5. The hotel was designed to resemble prairie grain elevators, E-shaped (Fairmont) - good, kept as a visual detail only.

## 2. Recommendation
Topic 1: a hidden origin in a name everyone sees downtown, a clean picture (map of the triangle with Calgary on its corner), and a yes/no question.

## 3. Hooks
- A (used): "This Calgary hotel is named after a man who said part of the prairies was too dry to farm."
- B: "You've walked past this name downtown. It belongs to a man who doubted the prairies."
- C: "Calgary's famous railway hotel is named after a prairie pessimist."

## 4. Narration (approved wording goes to Kokoro; every number in words)
| # | Line |
|---|---|
| L0 | This Calgary hotel is named after a man who said part of the prairies was too dry to farm. |
| L1 | The Palliser opened in nineteen fourteen. |
| L2 | It's named after Captain John Palliser, who explored the region in the eighteen fifties. |
| L3 | He reported a dry stretch of the prairies as unsuitable for crops. We still call it Palliser's Triangle. |
| L4 | Did you know? Yes or no? Drop your thoughts below. |

Names: Palliser (PRONUNCIATION.md "Checked"), John, Calgary. On-screen only: Cardston, Lloydminster, Cartwright, Canadian Pacific Railway.

## 5. On-screen text (all of it)
- S0 hook (frame 0): "Its namesake said part of the prairies was too dry to farm" (kinetic, 120 px, "too dry" highlighted); pin label "FAIRMONT PALLISER"; map credit.
- S0b: hotel drawing with sign "PALLISER"; chip "DOWNTOWN CALGARY".
- S1: chip "OPENED"; year counter landing on "1914"; chip "BUILT BY CANADIAN PACIFIC RAILWAY".
- S2: "CAPTAIN JOHN PALLISER" (110 px); chip "EXPLORER · 1850s"; chip "PALLISER EXPEDITION 1857-60".
- S3: schematic map with "AB", "SK", "MB", "USA"; triangle labelled "PALLISER'S TRIANGLE"; corner pins "Calgary", "Cardston", "Lloydminster", "Cartwright"; stamp "UNSUITABLE FOR CROPS"; note "Schematic, not to scale · boundary towns: The Canadian Encyclopedia".
- S4: closing question "Did you know? Yes or no?" + "Drop your thoughts below 👇" + calgaryinsight.ca.
- Source line on data scenes: "Sources: Wikipedia (Fairmont Palliser Hotel, John Palliser) · Historic Hotels of America · The Canadian Encyclopedia".
- Header logo from 3 s (plain Calgary Insight). Burned-in captions = narration.

## 6-16. Production bible (motion director)
**Visual direction / continuity:** Data Explainer lead (kinetic hook, year counter, chips, stamp) + Storyteller map dive over real downtown geography (geo pack, OSM footprint "Fairmont Palliser Hotel" beside the Calgary Tower) + Civic-style schematic map with a cumulative reveal (triangle draws corner by corner, Calgary pin stays lit). Palette navy #0b1f3a / gold / wheat #d9b45a for the prairie; brick red #9b4a3a for the hotel. One stylised E-plan brick hotel drawing (8 storeys over a base, sign "PALLISER") is the continuity anchor. North up on all maps.

**Beat list / storyboard cards**
| Scene | Time (from durs) | Purpose | Picture / camera / animation | Transition | Narration |
|---|---|---|---|---|---|
| S0 hook | 0-1.6 s | WHERE: the hotel everyone knows, downtown | 3D dive from 12 km to 1.3 km onto the Fairmont Palliser footprint (pin pops at 0.2 s, ping ring), dusk sky; hook text on dark band from frame 0 | zoom-through | L0 (start) |
| S0b twist | 1.6 s - end L0 | WHAT: the hotel vs the dry land | hotel drawing rises from the bottom; wheat-coloured prairie behind cracks dry (crack lines draw), hook text stays | push | L0 (end) |
| S1 1914 | L1 | WHEN it opened | year counter 1900 -> 1914 slams; hotel drawing slides in, window lights switch on floor by floor; CPR chip pops | whip | L1 |
| S2 name | L2 | WHO the name honours | name punch-in 110 px; brass compass drawing spins and settles north; chips pop | push | L2 |
| S3 triangle | L3 | WHERE he meant: the triangle, Calgary on its corner | schematic prairie map, borders draw; four corner pins pop in order Calgary -> Cardston -> Cartwright -> Lloydminster; triangle fills wheat; stamp "UNSUITABLE FOR CROPS" hits; Calgary pin pulses | whip | L3 |
| S4 question | L4 | ASK | closer card, faded hotel + triangle behind | cut | L4 |
Techniques: map dive (geo), kinetic type, counter, chips, schematic map with cumulative reveal, stamp, line-draw cracks (6). Text-only scenes: none.

**AI video prompts (not run; path B only):** S0 "aerial dusk dolly-down over downtown Calgary toward a 1914 E-shaped brick railway hotel beside a tall concrete observation tower, stylised motion graphics, no people"; S0b "stylised brick hotel rises in front of a cracked dry prairie, flat illustration"; S1 "hotel windows light floor by floor, night"; S2 "antique brass compass on a 19th-century survey notebook, macro, slow spin"; S3 "animated map of the Canadian prairies, a wheat-coloured triangle fills in, flat graphic"; S4 "dark navy card, soft prairie texture". Image prompts: thumbnail background "stylised E-shaped brick hotel against cracked dry prairie at dusk, navy sky".

**Sound:** pulse bed under; t=0 whoosh_rev + impact; pin pop 0.45 s; whoosh at each cut; ticks under the year counter, impact on 1914; pops on each corner pin; stamp on "UNSUITABLE FOR CROPS"; mix -14 LUFS, voice on top (cues.json).

**EDL:** S0 0-1.6, S0b 1.6-end of L0, S1..S4 from measured durs (voice.py lead .25, gap .2, tail .3). No end card (under 2:00); ending ≤ 4 s.

**Figure-to-claim map:** "FAIRMONT PALLISER" pin -> C1/C7; "1914", "OPENED" -> C2; "BUILT BY CANADIAN PACIFIC RAILWAY" -> C3; "CAPTAIN JOHN PALLISER", "EXPLORER · 1850s" -> C4; "PALLISER EXPEDITION 1857-60" -> C5; "UNSUITABLE FOR CROPS" -> C6; "PALLISER'S TRIANGLE" + corner towns -> C8/C9; "too dry to farm" (hook) -> C6.

**QC table:** filled after stills and final render (see log entry).

## 9. Caption (all three networks; no numbers)
```
This Calgary hotel is named after a man who said part of the prairies was too dry to farm.
The Palliser takes its name from Captain John Palliser, an explorer of the region. The dry stretch he described is still called Palliser's Triangle.
Did you know where the name came from? Yes or no? Drop your thoughts below 👇
🔗 Link in the first comment (Instagram: link in bio)
🔔 Follow @calgaryinsight for more Calgary stories
More Calgary stories, studies and analysis: calgaryinsight.ca
#Calgary #yyc #yycHistory #PallisersTriangle #CalgaryInsightFacts
```
First comment: `🔗 Explore downtown Calgary's historic places: https://calgaryinsight.ca/visit/downtown/?utm_source=facebook&utm_medium=social&utm_campaign=palliser-name`
YouTube Short title: `Why a Calgary Hotel Shares Its Name With a Dry Prairie Triangle | Calgary Fun Facts #shorts`
YouTube tags: Calgary, Fairmont Palliser, Palliser Hotel, Palliser's Triangle, John Palliser, yyc, Calgary Fun Facts, CalgaryInsightFacts
Thumbnail (1080x1920, text inside centre 1080x1350): "TOO DRY TO FARM?" hook in 3 lines (no quotation marks) over the hotel drawing and cracked prairie; small logo corner.

## Claims table (section 3b)
| # | Claim as worded | Exact detail | Label | Source URL | Where |
|---|---|---|---|---|---|
| C1 | "This Calgary hotel is named after a man..." / "It's named after Captain John Palliser" / caption "takes its name from Captain John Palliser" | The Palliser Hotel (Fairmont Palliser), Calgary, named after Captain John Palliser | fact | https://en.wikipedia.org/wiki/Fairmont_Palliser_Hotel ; https://www.historichotels.org/hotels-resorts/fairmont-palliser/history.php | Wikipedia: "The hotel was named after Captain John Palliser, who was an explorer in the region during the 1850s."; Historic Hotels intro |
| C2 | "The Palliser opened in nineteen fourteen." / on screen "OPENED 1914" | opened June 1, 1914 | fact | https://en.wikipedia.org/wiki/Fairmont_Palliser_Hotel ; https://www.fairmont.com/ja/hotels/calgary/fairmont-palliser/story.html | Wikipedia lead ("opened ... on June 1, 1914"); Fairmont "Opening Day June 1, 1914" |
| C3 | on screen "BUILT BY CANADIAN PACIFIC RAILWAY" | built by Canadian Pacific Railway(s) | fact | https://www.fairmont.com/ja/hotels/calgary/fairmont-palliser/story.html | intro: "Built in the heart of downtown Calgary by Canadian Pacific Railways in 1914" |
| C4 | "who explored the region in the eighteen fifties" / "EXPLORER · 1850s" / caption "an explorer of the region" | explorer in the region during the 1850s | fact | https://en.wikipedia.org/wiki/Fairmont_Palliser_Hotel | same sentence as C1 |
| C5 | on screen "PALLISER EXPEDITION 1857-60" | British North American Exploring Expedition, 1857-60 | fact | https://www.thecanadianencyclopedia.ca/en/article/palliser-expedition | "The Palliser Expedition (British North American Exploring Expedition), 1857-60, was initiated by John Palliser" |
| C6 | hook "said part of the prairies was too dry to farm"; "He reported a dry stretch of the prairies as unsuitable for crops"; stamp "UNSUITABLE FOR CROPS"; on screen "Its namesake said part of the prairies was too dry to farm"; thumbnail "TOO DRY TO FARM?" | Palliser described the region as "a more or less arid" desert, unsuitable for crops; reported the region (now SE Alberta / SW Saskatchewan) too arid for farming | fact | https://en.wikipedia.org/wiki/Palliser%27s_Triangle ; https://en.wikipedia.org/wiki/John_Palliser | Palliser's Triangle article: "'a more or less arid' desert and thus unsuitable for crops"; John Palliser article: "Palliser reported that the region including what is now southeastern Alberta and southwestern Saskatchewan, was too arid for farming." |
| C7 | S0 map pin "FAIRMONT PALLISER" downtown | location of the hotel footprint | fact | OpenStreetMap (geo pack motion/geo/calgary_base.json, building "Fairmont Palliser Hotel"); https://en.wikipedia.org/wiki/Fairmont_Palliser_Hotel (downtown Calgary) | map data credit on screen |
| C8 | "We still call it Palliser's Triangle." / caption "still called Palliser's Triangle" | the dry region is known as Palliser's Triangle | fact | https://www.thecanadianencyclopedia.ca/en/article/drought-in-pallisers-triangle-feature ; https://en.wikipedia.org/wiki/Palliser%27s_Triangle | TCE: "The area, which became known as Palliser's Triangle"; Wikipedia lead (present tense) |
| C9 | S3 map: triangle with corner towns Calgary, Cardston, Lloydminster, Cartwright; Calgary on its edge | "bounded by Cartwright, Man., Lloydminster, Sask., and Calgary and Cardston, Alta." | fact (map schematic, labelled) | https://www.thecanadianencyclopedia.ca/en/article/drought-in-pallisers-triangle-feature | Editorial body |
| C10 | "DOWNTOWN CALGARY" chip | hotel is downtown | fact | https://www.fairmont.com/ja/hotels/calgary/fairmont-palliser/story.html | "Built in the heart of downtown Calgary" |
Closing question (not a fact): "Did you know? Yes or no?" - neutral.

## Audit log
- Round 1: all 10 claims PASS; NOT APPROVED for two attribution flags (quotation marks in the YouTube title; colon in the S0 hook read as a direct quote). Fixed: S0 hook reworded as above; title rewritten without a quotation (the auditor's suggested title was 117 characters, over YouTube's 100); thumbnail hook has no quotation marks.
- Round 2: all 10 claims PASS; NOT APPROVED for one flag (S0 on-screen hook "said the land was" broader than the sources). Fixed: S0 hook now "Its namesake said part of the prairies was too dry to farm", matching L0.

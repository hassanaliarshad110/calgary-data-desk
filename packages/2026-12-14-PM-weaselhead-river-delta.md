# 2026-12-14 PM · Fun fact · "Calgary's only river delta started with a dam." (Weaselhead Flats)

- Calendar row: 2026-12-14 PM "The Weaselhead: a wild river delta hiding inside the city, where the Elbow River meets Glenmore Reservoir" (used as written; not changed).
- 7b test: twist yes (a wild-looking delta that only began forming when the City built a dam; Calgary's only delta); one-sentence hook yes; no repeat (no Weaselhead story in log.json; nearest: Dec 9 PM tap water (Glenmore Reservoir as a water source: different subject and angle), Dec 13 flagship Stoney/Tsuut'ina Trail (ring road, no Weaselhead content), Dec 13 Right Now bird count (magpies)); fits the day (today: 1909 union depot, school flag rules, Heroes Part 4, weather swing).
- 0d Facebook topic test: PASS (a nature place many Calgarians know + one plain twist; sibling of "Nature that doesn't belong here" / "Where it came from").
- Skill: calgary-data-explainer lead (fast motion graphics) + Civic-style real map (Weaselhead Flats lit, Elbow River flowing into Glenmore Reservoir) + Storyteller drawn plates (delta forming, spruce forest with a black bear); calgary-motion-director for direction.
- Length target 20-24 s, 1080x1920. Link: https://calgaryinsight.ca/visit/river/ (River & pathways guide; checked 200 this run).

## Hook options
1. **"Calgary's only river delta started with a dam."** (chosen: place + twist in one plain sentence)
2. "There's a river delta inside Calgary."
3. "This wild corner of Calgary was made by a dam."

## Final narration (spoken; every number in words; no abbreviations)
| # | Line | Scene |
|---|---|---|
| 0 | Calgary's only river delta started with a dam. | S0a/S0b hook: real map dive onto Weaselhead Flats |
| 1 | This is the Weaselhead, where the Elbow River runs into the Glenmore Reservoir. | S1 map: Elbow lights and flows into the reservoir |
| 2 | Since the dam went in, the river slows there and drops sand and gravel, building channels, sandbars and marsh. | S2a dam chip + slowing flow; S2b drawn delta forming |
| 3 | It's also your best chance in the City's parks to see a black bear. | S3 drawn spruce forest + bear |
| 4 | Have you walked the Weaselhead? Yes or no? Drop your thoughts below. | S4 closer |

Names: Calgary, Weaselhead, Elbow River, Glenmore (all "fixed in the voice list" in PRONUNCIATION.md).

## On-screen text
- Hook (frame 0): "CALGARY'S ONLY RIVER DELTA" (kinetic, 124 px), map label "WEASELHEAD FLATS"
- S0b: chip "STARTED WITH A DAM"
- S1: map labels "ELBOW RIVER", "GLENMORE RESERVOIR", "WEASELHEAD"; chip "SW CALGARY"
- S2a: chip "GLENMORE DAM · 1933"; chip "THE RIVER SLOWS"
- S2b: chip "SAND + GRAVEL"; stamp "CHANNELS · SANDBARS · MARSH"
- S3: chip "BLACK BEARS"; stamp "BEST CHANCE IN A CITY PARK"
- S4: "Have you walked the Weaselhead? Yes or no?" + "Drop your thoughts below 👇" + calgaryinsight.ca
- Source lines: "Source: City of Calgary · Weaselhead Flats" (every scene); map credit "Map data © OpenStreetMap contributors · City of Calgary Open Data"; "illustration" on drawn plates.

## Production bible
**Visual direction / continuity bible.** Lead identity Data Explainer: navy #0b1f3a, gold #f2b632, white; Fira Sans 800. Real map north-up with "N ↑": Weaselhead Flats outline lit gold, Elbow River teal (#3cc6c0) with moving flow dashes, reservoir blue. The continuity anchor is the flowing teal river: the same colour in the map, in the drawn delta plate (S2b) and as the stream behind the forest (S3). Drawn plates are full-frame top-down/eye-level illustrations (no photoreal, no people). Everything full frame, nothing boxed (0d rule 7).
**Beat list (technique per beat).**
1. S0a 0-1.3 s HOOK: real map, fast camera dive from the whole city to the west end of Glenmore Reservoir, Weaselhead outline flashes gold; kinetic hook on screen at frame 0 (map dive, Civic borrow).
2. S0b WHAT: map settles, label WEASELHEAD FLATS, chip STARTED WITH A DAM pops (pin/label + chip).
3. S1 WHERE: Elbow River lights up and flows east into the reservoir; labels pop (cumulative reveal).
4. S2a HOW (cause): flow dashes slow down as they reach the reservoir, chip GLENMORE DAM · 1933 and THE RIVER SLOWS (speed-change explainer).
5. S2b HOW (result): drawn top-down delta: sand/gravel particles drop out, sandbars grow, channels braid, marsh greens in (build-up animation), stamp CHANNELS · SANDBARS · MARSH.
6. S3 PAYOFF: drawn spruce forest at the river, a black bear silhouette walks across, stamp BEST CHANCE IN A CITY PARK (Storyteller plate + stamp slam).
7. S4 QUESTION: dimmed map, closer, no end card.
**Storyboard cards.** S0a (1.3 s): city map dive; purpose: where. S0b (rest of line 0): Weaselhead lit + chip; purpose: the twist. S1 (line 1): river into reservoir; purpose: where exactly. S2a (first ~40% of line 2): flow slows at the reservoir; purpose: why. S2b (rest of line 2): delta builds; purpose: what it made. S3 (line 3): forest + bear; purpose: why visit. S4 (line 4): question.
**AI video prompts (path B only, not run).** S0: "Vertical 9:16, top-down stylised map of Calgary, camera dives toward a glowing gold patch where a teal river meets a blue reservoir in the southwest, clean motion-graphics look, no text." S1: "Top-down stylised river flowing east into a reservoir, flow lines brighten, calm winter light." S2a: "Close top-down view, river current slows as it meets still water, particles of sand settle, motion-graphics style." S2b: "Time-lapse style top-down illustration of a braided river delta forming: sandbars rise, channels split, marsh grass spreads." S3: "Illustrated white spruce forest by a teal river at dusk, a black bear silhouette walks slowly across, painterly, no people." S4: "Dimmed map, calm, room for text."
**Image prompts.** Thumbnail plate: "Vertical stylised top-down map of a braided river delta entering a blue reservoir, the delta glowing gold, high contrast, space at the top for large text."
**Sound design.** af_heart; music bed "pulse"; cues: 0.0 whoosh_rev + impact (map dive), 1.3 whoosh + pop (label), 1.65 pop (chip), S1 whoosh + ticks (river lights) + pop labels, S2a pop (dam chip), S2b whoosh + ticks (delta builds) + stamp, S3 whoosh + stamp, S4 whoosh. Voice on top, -14 LUFS.
**Editing timeline (EDL).** Scene lengths from durs.json: S0a 0-1.3; S0b 1.3-end of L0; S1 = L1; S2a + S2b = L2 (split at ~40%); S3 = L3; S4 = L4. Transitions: whip (S0b), push (S1), zoom (S2a), whip (S2b), push (S3), dissolve (S4). Captions: approved lines, burned in.
**Figure-to-claim map.** "CALGARY'S ONLY RIVER DELTA" → C1; "STARTED WITH A DAM" → C2; "WEASELHEAD FLATS"/lit outline, "ELBOW RIVER", "GLENMORE RESERVOIR" → C3, M1; "SW CALGARY" → C3; "GLENMORE DAM · 1933" → C2; "THE RIVER SLOWS", "SAND + GRAVEL" → C4; "CHANNELS · SANDBARS · MARSH" → C5; "BLACK BEARS", "BEST CHANCE IN A CITY PARK" → C6.
**QC table.** Filled after render (see log entry `qc`).

## Captions
**Facebook (own post):**
```
Calgary's only river delta started with a dam 🌲

At the Weaselhead, the Elbow River slows into the Glenmore Reservoir and drops its sand and gravel, building a maze of channels, sandbars and marsh. It's also your best chance in a City park to see a black bear.

Have you walked the Weaselhead? Yes or no? Drop your thoughts below 👇

🔗 Link in the first comment
🔔 Follow @calgaryinsight for more Calgary stories
More Calgary stories, studies and analysis: calgaryinsight.ca

#Calgary #yyc #Weaselhead #CalgaryParks #CalgaryInsightFacts
```
First comment (Facebook): `🔗 Calgary's river parks and pathways: https://calgaryinsight.ca/visit/river/?utm_source=facebook&utm_medium=social&utm_campaign=weaselhead-river-delta`

**Instagram + YouTube Short (one post):**
```
You can walk through a river delta without leaving Calgary 🌲

At the Weaselhead, the Elbow River slows into the Glenmore Reservoir and drops its sand and gravel, building a maze of channels, sandbars and marsh. It's also your best chance in a City park to see a black bear.

Have you walked the Weaselhead? Yes or no? Drop your thoughts below 👇

🔗 Link in the first comment (and in our bio)
🔔 Follow @calgaryinsight for more Calgary stories
More Calgary stories, studies and analysis: calgaryinsight.ca

#yyc #calgary #yycwildlife #Weaselhead #CalgaryInsightFacts
```
First comment (Instagram): `🔗 Calgary's river parks and pathways: https://calgaryinsight.ca/visit/river/?utm_source=instagram&utm_medium=social&utm_campaign=weaselhead-river-delta`

**YouTube title:** `Weaselhead Flats: Calgary's Only River Delta Started With a Dam | Calgary Fun Facts #shorts`
**YouTube description (first lines):** "The Weaselhead in southwest Calgary is the city's only river delta: since the Glenmore Dam, the Elbow River slows into the Glenmore Reservoir and drops sand and gravel, building channels, sandbars and marsh. Calgary's river parks and pathways: https://calgaryinsight.ca/visit/river/?utm_source=youtube&utm_medium=social&utm_campaign=weaselhead-river-delta" + the caption text (the YouTube post uses the Instagram caption text above; the first-comment link is in the YouTube text instead).
**YouTube tags:** Weaselhead, Weaselhead Flats, Calgary, Elbow River, Glenmore Reservoir, Calgary parks, CalgaryInsightFacts. Category EDUCATION.

## Thumbnail concept
1080x1920, same design as the frame-0 hook: the real map pushed in on the west end of Glenmore Reservoir, the Weaselhead outline glowing gold, the teal Elbow River entering; hook "CALGARY'S ONLY RIVER DELTA" in 4 lines of Fira Sans 900 (≥130 px), gold on "RIVER DELTA"; small logo in a corner; all text inside the centre 1080x1350; full bleed.

## Sources
- City of Calgary, "Weaselhead Flats" (park page; read Dec 14, 2026): https://www.calgary.ca/parks/weaselhead-flats.html
- Map geometry: OpenStreetMap contributors + City of Calgary Open Data (repo file motion/geo/calgary_base.json: "Weaselhead Flats" park polygon, "Elbow River" line, "Glenmore Reservoir" polygon).

## Claims table
| # | Claim as worded in the script | Exact figure, unit, period, boundary | Label | Source URL | Where in the source |
|---|---|---|---|---|---|
| C1 | "Calgary's only river delta" (L0, hook on screen, captions, title, thumbnail) | the only delta in the City of Calgary | fact | https://www.calgary.ca/parks/weaselhead-flats.html | "Delve into the only delta in the city." + "This type of habitat is called a delta" (delta formed by the Elbow River) |
| C2 | "started with a dam" (L0); "Since the dam went in" (L2); chip "GLENMORE DAM · 1933"; chip "STARTED WITH A DAM" | the flats began developing in 1933 when the Glenmore Dam was created | fact | https://www.calgary.ca/parks/weaselhead-flats.html | "The flats as we know them started developing in 1933 when the Glenmore Dam was created." |
| C3 | "This is the Weaselhead, where the Elbow River runs into the Glenmore Reservoir." (L1); labels WEASELHEAD FLATS, ELBOW RIVER, GLENMORE RESERVOIR; chip "SW CALGARY"; caption "At the Weaselhead, the Elbow River slows into the Glenmore Reservoir" | Weaselhead Flats at the mouth of the Elbow River, southwest Calgary, where the Elbow flows into the Glenmore Reservoir | fact | https://www.calgary.ca/parks/weaselhead-flats.html | "Weaselhead Flats lay at the mouth of the Elbow River in the southwest part of the city." + "As the Elbow River flows into the Glenmore Reservoir it slows down…" |
| C4 | "the river slows there and drops sand and gravel" (L2); chips "THE RIVER SLOWS", "SAND + GRAVEL"; caption "drops its sand and gravel" | — | fact | https://www.calgary.ca/parks/weaselhead-flats.html | "As the Elbow River flows into the Glenmore Reservoir it slows down, thus depositing sand and gravel…" |
| C5 | "building channels, sandbars and marsh" (L2); stamp "CHANNELS · SANDBARS · MARSH"; caption "a maze of channels, sandbars and marsh" | network of bars, channels and marsh areas | fact | https://www.calgary.ca/parks/weaselhead-flats.html | same sentence, continuing: creates a network of bars, channels and marsh areas |
| C6 | "It's also your best chance in the City's parks to see a black bear." (L3); chip "BLACK BEARS"; stamp "BEST CHANCE IN A CITY PARK"; caption "your best chance in a City park to see a black bear" | best opportunity to see black bears in the City's park system | fact | https://www.calgary.ca/parks/weaselhead-flats.html | "The flats' proximity to the countryside provides the best opportunity to see Black Bears in The City's park system." |
| C7 | Instagram first line "You can walk through a river delta without leaving Calgary" | the delta is a City park in southwest Calgary with hiking trails and pathways | fact | https://www.calgary.ca/parks/weaselhead-flats.html | location sentence (C3) + park features list "Hiking trails … Pathways" |
| M1 | Map: Weaselhead Flats outline, Elbow River course, Glenmore Reservoir shape, north up | geometry only, no figures | fact (map data) | OpenStreetMap / City of Calgary Open Data (motion/geo/calgary_base.json) | park polygon "Weaselhead Flats", river "Elbow River", water "Glenmore Reservoir" |
| Q1 | Closing question "Have you walked the Weaselhead? Yes or no?" | not a fact; open yes/no question | question | — | — |

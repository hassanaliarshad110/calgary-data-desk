# 2026-12-15 PM · Fun fact · "This part of Calgary was once its own town." (Forest Lawn)

- **Status: blocked-by-audit after 3 rounds (Dec 15, 2026 PM run). Not narrated, rendered or posted.** Round 3 found every claim PASS and only a claims-table wording error (row C5), now corrected; a later run may re-audit this package (round 1 of a new cycle) before producing it.
- Calendar row: 2026-12-15 PM "Forest Lawn was its own town until Calgary took it in (map: the town's limits lit inside today's city; verify the annexation year and town status with City of Calgary / Glenbow sources)". Used as written. One change: no source read this run gives the old town's street limits, so the map lights **today's** Forest Lawn community boundary (City Community District Boundaries) and says so on screen, instead of drawing the old town limits.
- 7b test: twist yes (a big east-end neighbourhood people drive through was a separate town with its own council, and its name reportedly came from a Los Angeles cemetery); one-sentence hook yes; no repeat (no Forest Lawn story in log.json; Forest Lawn was only named in passing in the Nov 23 annexation flagship, more than 7 days ago; nearest posts: Dec 14 Weaselhead, Dec 15 Saddledome flagship, Dec 15 NYE Right Now, Dec 16 Ogden Origins (a different southeast community, railway-shop story, not a town/annexation story)); fits the day (no other town/annexation post today or tomorrow).
- 0d Facebook topic test: PASS (a neighbourhood most Calgarians know + one plain twist; direct sibling of "Bowness was a town", 48,856 FB).
- Skill: calgary-data-explainer lead (kinetic hook, chips, stamps, fast camera) + Civic real map (today's Forest Lawn lit in east Calgary, Calgary's colour sweeping over it for the annexation) + Storyteller drawn plates (prairie town sign with a cumulative timeline; palm trees and lawn for the name twist); calgary-motion-director for direction.
- Length target 20-25 s, 1080x1920. Link: https://calgaryinsight.ca/communities/forest-lawn/ (community page; see delivery note on the link check).

## Hook options
1. **"This part of Calgary was once its own town."** (chosen: 0b.2b "this was all of it" style, points at the lit map)
2. "Forest Lawn wasn't always Calgary."
3. "This Calgary neighbourhood had its own council."

## Final narration (spoken; every number in words; no abbreviations)
| # | Line | Scene |
|---|---|---|
| 0 | This part of Calgary was once its own town. | S0a/S0b hook: real map dive onto east Calgary, Forest Lawn lit |
| 1 | Forest Lawn became a village in the nineteen thirties, elected its own council, and became a town in nineteen fifty-two. | S1 drawn prairie town sign + cumulative timeline chips |
| 2 | Then, in nineteen sixty-one, Calgary annexed it. | S2 map: Calgary's colour sweeps east over Forest Lawn, stamp |
| 3 | And its name was reportedly borrowed from a cemetery in Los Angeles. | S3 drawn palms + lawn, "REPORTEDLY" chip |
| 4 | Did you know Forest Lawn was a town? Yes or no? Drop your thoughts below. | S4 closer |

Names: Calgary, Forest Lawn (PRONUNCIATION.md), Los Angeles (common word; check in asr_report).

## On-screen text
- Hook (frame 0): "THIS WAS ITS OWN TOWN" (kinetic, 124 px); map label "FOREST LAWN"
- S0b: chip "EAST CALGARY"; small note "Shown: today's Forest Lawn community boundary"
- S1: sign (illustration) "TOWN OF FOREST LAWN"; timeline chips "1930s · VILLAGE", "1946 · ELECTED COUNCIL", "1952 · TOWN"
- S2: map label "CALGARY"; stamp "1961 · ANNEXED BY CALGARY"
- S3: chip "THE NAME?"; stamp "A LOS ANGELES CEMETERY" with chip "REPORTEDLY" landing in the same frame (never the stamp without it)
- S4: "Did you know Forest Lawn was a town? Yes or no?" + "Drop your thoughts below 👇" + calgaryinsight.ca
- Source lines: "Source: City of Calgary · International Avenue ARP (history)" on every scene; map credit "Map data © OpenStreetMap contributors · City of Calgary Open Data"; "illustration" on drawn plates.

## Production bible
**Visual direction / continuity bible.** Lead identity Data Explainer: navy #0b1f3a, gold #f2b632, white; Fira Sans 800. Real map north-up with "N ↑": city land pale, Bow and Elbow blue, today's Forest Lawn community lit gold (the continuity anchor: the same gold appears on the town sign and timeline chips). Annexation is shown as Calgary's navy colour sweeping east over the gold area. Drawn plates are full-frame stylised illustrations (no photoreal, no people, no real cemetery or gate drawn). Everything full frame, nothing boxed (0d rule 7).
**Beat list (technique per beat).**
1. S0a 0-1.3 s HOOK: real map, fast camera dive from the whole city onto east Calgary, Forest Lawn flashes gold; kinetic hook on screen at frame 0 (map dive, Civic borrow).
2. S0b WHAT: map settles, label FOREST LAWN, chip EAST CALGARY, note "today's boundary" (label + chip).
3. S1 WHEN: drawn prairie road, town sign swings up; timeline chips stamp in one by one and stay (cumulative reveal, Storyteller plate + Data Explainer chips).
4. S2 WHAT CHANGED: back to the map, Calgary's navy colour wipes east across the gold area; stamp 1961 · ANNEXED BY CALGARY (before/after wipe).
5. S3 TWIST: drawn palm trees and a rolling green lawn under a warm sun; chip THE NAME? then stamp A LOS ANGELES CEMETERY with chip REPORTEDLY (stamp slam).
6. S4 QUESTION: dimmed map, closer, no end card.
**Storyboard cards.** S0a (1.3 s): city map dive; purpose: where. S0b (rest of L0): Forest Lawn lit + chips; purpose: the twist. S1 (L1): town sign + timeline; purpose: when it was a village and town. S2 (L2): annexation wipe; purpose: what changed. S3 (L3): name twist; purpose: shareable surprise. S4 (L4): question.
**AI video prompts (path B only, not run).** S0: "Vertical 9:16 stylised top-down map of Calgary, camera dives east toward a glowing gold district, clean motion graphics, no text." S1: "Stylised 1950s prairie road at golden hour, a small-town welcome sign swings up, simple houses behind, flat illustration, no people." S2: "Top-down stylised map, a navy colour wave sweeps east and covers a glowing gold district." S3: "Flat illustration of tall palm trees over a rolling green lawn under a warm sun, calm, no people, no buildings." S4: "Dimmed map, room for text."
**Image prompts.** Thumbnail plate: "Vertical stylised top-down map of east Calgary at night, one district glowing gold, high contrast, space at the top for large text."
**Sound design.** af_heart; music bed "pulse"; cues: 0.0 whoosh_rev + impact (map dive), 1.3 whoosh + pop (label/chip), S1 whoosh + 3 stamps (timeline), S2 whoosh + sweep ticks + stamp, S3 whoosh + pop + stamp, S4 whoosh. Voice on top, -14 LUFS.
**Editing timeline (EDL).** Scene lengths from durs.json: S0a 0-1.3; S0b 1.3-end of L0; S1 = L1; S2 = L2; S3 = L3; S4 = L4. Transitions: whip (S0b), push (S1), zoom (S2), whip (S3), dissolve (S4). Captions: approved lines, burned in.
**Figure-to-claim map.** "THIS WAS ITS OWN TOWN" → C1, C3; "FOREST LAWN" label + lit area → M1; "EAST CALGARY" → M1; "1930s · VILLAGE" → C2; "1946 · ELECTED COUNCIL" → C4; "TOWN OF FOREST LAWN" sign, "1952 · TOWN" → C3; "1961 · ANNEXED BY CALGARY" → C5; "THE NAME?", "A LOS ANGELES CEMETERY", "REPORTEDLY" → C6.
**QC table.** Filled after render (see log entry `qc`).

## Captions
**Facebook (own post):**
```
This part of Calgary was once its own town 🏘️

Forest Lawn grew from a hamlet into a village, elected its own council and became a town, before Calgary annexed it. Its name was reportedly borrowed from a cemetery in Los Angeles.

Did you know Forest Lawn was a town? Yes or no? Drop your thoughts below 👇

🔗 Link in the first comment
🔔 Follow @calgaryinsight for more Calgary stories
More Calgary stories, studies and analysis: calgaryinsight.ca

#Calgary #yyc #ForestLawn #CalgaryHistory #CalgaryInsightFacts
```
First comment (Facebook): `🔗 Explore Forest Lawn, the community today: https://calgaryinsight.ca/communities/forest-lawn/?utm_source=facebook&utm_medium=social&utm_campaign=forest-lawn-own-town`

**Instagram + YouTube Short (one post):**
```
Been to Forest Lawn? You were standing in what used to be its own town 🏘️

Forest Lawn grew from a hamlet into a village, elected its own council and became a town, before Calgary annexed it. Its name was reportedly borrowed from a cemetery in Los Angeles.

Did you know Forest Lawn was a town? Yes or no? Drop your thoughts below 👇

🔗 Link in the first comment (and in our bio)
🔔 Follow @calgaryinsight for more Calgary stories
More Calgary stories, studies and analysis: calgaryinsight.ca

#yyc #calgary #yycnow #ForestLawn #CalgaryInsightFacts
```
First comment (Instagram): `🔗 Explore Forest Lawn, the community today: https://calgaryinsight.ca/communities/forest-lawn/?utm_source=instagram&utm_medium=social&utm_campaign=forest-lawn-own-town`

**YouTube title:** `Forest Lawn Calgary Was Once Its Own Town | Calgary Fun Facts #shorts`
**YouTube description (first lines):** "Forest Lawn in east Calgary was once its own town: first a village, then a town, until Calgary annexed it. Explore Forest Lawn: https://calgaryinsight.ca/communities/forest-lawn/?utm_source=youtube&utm_medium=social&utm_campaign=forest-lawn-own-town" + the Instagram caption text (the YouTube post uses the Instagram caption text with the link line in place of "Link in the first comment").
**YouTube tags:** Forest Lawn, Forest Lawn Calgary, Calgary history, Calgary annexation, east Calgary, Calgary, CalgaryInsightFacts. Category EDUCATION.

## Thumbnail concept
1080x1920, same design as the frame-0 hook: the real map pushed in on east Calgary, today's Forest Lawn glowing gold with the label FOREST LAWN; hook "THIS WAS ITS OWN TOWN" in Fira Sans 900 (≥130 px), gold on "OWN TOWN"; small logo in a corner; all text inside the centre 1080x1350; full bleed.

## Sources
- City of Calgary, International Avenue Area Redevelopment Plan (proposed, Oct 2018), section 1.1 history (read Dec 15, 2026): https://www.calgary.ca/content/dam/www/engage/documents/18-00228199-international-avenue-arp-v-drive-oct-25.pdf
- CREB (Calgary Real Estate Board), "A city founded…" (CREB Now, October 2014), supporting the name claim only (never used for dates; its town date conflicts with the City plan): https://www.creb.com/News/CREBNow/2014/October/a_city_founded/
- Map geometry: City of Calgary Open Data, Community District Boundaries (surr-xmvs) + OpenStreetMap contributors (repo file motion/geo/calgary_base.json: community "FOREST LAWN", city boundary, rivers).

## Claims table
| # | Claim as worded in the script | Exact figure, unit, period, boundary | Label | Source URL | Where in the source |
|---|---|---|---|---|---|
| C1 | "This part of Calgary was once its own town." (L0); hook "THIS WAS ITS OWN TOWN"; captions first lines; YouTube title "Forest Lawn Calgary Was Once Its Own Town"; thumbnail | Forest Lawn was a separate municipality (village, then town) outside Calgary until annexed | fact | City ARP PDF | s.1.1: "in 1952, Forest Lawn was re-incorporated as a town" + "Calgary annexed Forest Lawn in 1961" |
| C2 | "Forest Lawn became a village in the nineteen thirties" (L1); chip "1930s · VILLAGE"; captions "grew from a hamlet into a village" | hamlets reorganized by the province into villages; 1934: hamlets reorganized into two villages, Albert Park and Forest Lawn; 1935: reorganized as the Village of Forest Lawn | fact | City ARP PDF | s.1.1: "In 1934 … the province withdrew the hamlets and reorganized them into two villages, Albert Park and Forest Lawn." "The villages were reorganized in 1935 as the Village of Forest Lawn." |
| C3 | "and became a town in nineteen fifty-two" (L1); chip "1952 · TOWN"; sign "TOWN OF FOREST LAWN" (illustration); captions "became a town" | 1952 | fact | City ARP PDF | s.1.1: "in 1952, Forest Lawn was re-incorporated as a town." |
| C4 | "elected its own council" (L1); chip "1946 · ELECTED COUNCIL"; captions "elected its own council" | 1946: an elected three-member council replaced the official administrator | fact | City ARP PDF | s.1.1: "An elected three-member council replaced the official administrator in 1946." |
| C5 | "Then, in nineteen sixty-one, Calgary annexed it." (L2); stamp "1961 · ANNEXED BY CALGARY"; captions "before Calgary annexed it"; YT description "until Calgary annexed it" | 1961 | fact | City ARP PDF | s.1.1: "Calgary annexed Forest Lawn in 1961." |
| C6 | "And its name was reportedly borrowed from a cemetery in Los Angeles." (L3); chips "THE NAME?", "REPORTEDLY", stamp "A LOS ANGELES CEMETERY"; captions | named by owner C.T. Gilbert, reportedly for the Los Angeles cemetery | fact (attributed, "reportedly" kept) | City ARP PDF; supporting: CREB page | ARP s.1.1: "Forest Lawn (named by owner C.T. Gilbert, reportedly for the Los Angeles cemetery)"; CREB: "Named after the infamous Hollywood cemetery" |
| C7 | YT description "Forest Lawn in east Calgary was once its own town: first a village, then a town, until Calgary annexed it" (no numbers) | same as C2, C3, C5; location east Calgary | fact | City ARP PDF; map M1 | as C2/C3/C5; ARP s.1.1 villages "situated between Calgary's eastern limit and the CPR tracks to the east" |
| M1 | Map: today's Forest Lawn community boundary lit in east Calgary, label "FOREST LAWN", chip "EAST CALGARY", note "Shown: today's Forest Lawn community boundary"; Calgary's colour sweeping over it in S2 (illustrative of the annexation, not the 1961 boundary) | geometry only, no figures | fact (map data) | City of Calgary Open Data Community District Boundaries https://data.calgary.ca/d/surr-xmvs / OpenStreetMap (motion/geo/calgary_base.json) | community "FOREST LAWN" polygon |
| I1 | Instagram first line "Been to Forest Lawn? You were standing in what used to be its own town" | today's community lies within the area of the former village/town | fact | City ARP PDF + M1 | C1 + C2 (the former Village of Forest Lawn) |
| Q1 | Closing question "Did you know Forest Lawn was a town? Yes or no?" | not a fact; open yes/no question | question | — | — |

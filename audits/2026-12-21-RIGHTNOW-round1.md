# Audit: 2026-12-21 RIGHTNOW, sledding hills (round 1)

Package: /home/claude/studio/packages/2026-12-21-RIGHTNOW-sledding-hills.md
Auditor: independent fact audit. Every source was fetched live with curl on Dec 21, 2026; the evidence copies were not relied on.

## Claims

| Claim # | Verdict | What the source says | URL |
|---|---|---|---|
| C1 (twenty-two / 22 hills, "City hills for tobogganing", "The City's list", YouTube "The City's 22 Hills", caption "lists the hills where tobogganing is allowed") | PASS | Under "City maintained hills" the live page lists 22 named hills: NE 7, NW 4, SE 3 and SW 8. The NE table also has one empty row (no hill name, no location), which is correctly not counted. The page also says "Please note: All listings are weather dependent." | https://www.calgary.ca/parks/activities/tobogganing.html |
| C2 (bylaw sentence, "Not every City hill is allowed", "PARKS AND PATHWAYS BYLAW", "NO SLEDDING DOWNHILL IN OTHER CITY-MAINTAINED PARKS") | PASS | Exact text: "For safety reasons, the Parks and Pathways Bylaw prohibits tobogganing or sledding downhill in any City-maintained park except the ones listed on this page. The bylaw does not apply to private, provincial, or federal land." The claims-table quote matches word for word. The narration line "its parks bylaw prohibits sledding downhill in any other City-maintained park" is a faithful shortening, and the bylaw name on the stamp is correct. | https://www.calgary.ca/parks/activities/tobogganing.html |
| C3 (eight SW, seven NE, four NW, three SE) | PASS | Counted on the live page. **SW 8:** Bridlewood, Glendale Park, Kingsland, Richmond Green, Sacramento, Scarboro, Signal Hill, Stanley Park. **NE 7:** Big Marlborough Park, Deerfoot Athletic Park, Marlborough Community Association, Monterey Park, Prairie Winds Park, Rundle, Thorncliffe/Greenview. **NW 4:** Confederation Park, Hidden Valley, Royal Oak, St. Andrew's Heights. **SE 3:** McKenzie Towne, New Brighton, Maple Ridge. Total 22. | https://www.calgary.ca/parks/activities/tobogganing.html |
| C4 ("wear a helmet", "don't sled at night", "The City's tips") | PASS | The "Safety tips" list contains "Wear a helmet." and "Don't sled at night." word for word (2 of its 7 tips; the video never says how many tips there are). | https://www.calgary.ca/parks/activities/tobogganing.html |
| C5 (22 map dots and their placement method) | PASS | See the C5 detail below. | https://services1.arcgis.com/AVP60cs0Q9PEA8rH/arcgis/rest/services/Winter%20Activities%20Toboggan%20Hills/FeatureServer/0/query?where=1%3D1&outFields=*&outSR=4326&f=geojson ; https://nominatim.openstreetmap.org/search?q=223%20Castleridge%20Blvd%20NE%2C%20Calgary&format=json ; https://data.calgary.ca/resource/surr-xmvs.json?name=SCARBORO |
| C6 (questions) | n/a, neutral | The questions are not factual claims. | n/a |

**C5 detail:**
- **Feature layer.** The live layer has 22 polygons (HTTP 200; identical to the evidence copy). Together they carry 20 distinct listed names: New Brighton is split over 2 polygons, and 1 polygon (OBJECTID 14405) has no name.
- **Layer hills.** I recomputed the vertex-mean centroids for those 20 names. They match the placed dots within 0.5 m.
- **Prairie Winds Park.** It is not in the layer. Nominatim returns 51.1050934, -113.9729871 ("Prairie Winds Depot, 223 Castleridge Boulevard NE"), and the dot matches within 0.2 m.
- **Scarboro.** It is not in the layer. The dot (51.0416, -114.1057) sits inside the live Scarboro community boundary from City Open Data. It is 120 m from that boundary's live centroid and about 340 m from the Scarboro Community Association building, which OSM places at 1727 14 Ave SW, next door to the listed 1737 14 Ave SW. That offset is acceptable at the stated city scale.

## Coverage check (every factual sentence is in the claims table)

- **Narration.**
  - L0 is covered by C6 and C2.
  - L1 by C1.
  - L2 by C2.
  - L3 by C3.
  - L4 by C4.
  - L5 is a question.
  - Number words match the figures: twenty-two = 22, eight = 8, seven = 7, four = 4, three = 3.
- **On-screen text.** All of it is mapped in the figure-to-claim map: 22, the chips, the bylaw stamp, SW 8 / NE 7 / NW 4 / SE 3, the tips, and the dots. The source lines are present.
- **Instagram caption.** It contains three factual sentences, covered by C1 and C2; the rest are questions or calls to action. It has no digits (checked) and no number words used as figures.
- **YouTube title.** "The City's 22 Hills" is covered by C1.
- **Tags.** The 11 tags make no factual claims.

## Tone and format

- **"Not every City hill is allowed."** This is a fair paraphrase. The source bans sledding downhill in City-maintained parks except the listed hills, and L2 states the exact scope straight away.
- **No overstatement found:**
  - Nothing says or implies the bylaw applies to private, provincial or federal land. Every statement is scoped to "City" or "City-maintained park".
  - No fine or penalty is mentioned.
  - Nothing says the hills are open, groomed or in good condition today. The video only says the City "lists" them.
- **Hook and closing:**
  - The spoken and on-screen hook "Going sledding…" starts at frame 0.
  - The visual hook is named in the storyboard (map with all 22 dots lit, push-in, "22" slam at 0.25 s).
  - The closing question "Is one near you? Yes or no?" is neutral, and "Drop your thoughts below" is present on screen, in the narration and in the caption.
  - calgaryinsight.ca appears on screen (S5) and in the caption.
- **Banned name.** The name Hassan does not appear anywhere in the package.
- **Units and times.** There are no units at all, so nothing non-metric. There is no "a.m." or "p.m." in the narration.
- **End card.** None, by design (the video is under 2:00); not flagged.

## First comment

- https://calgaryinsight.ca/communities/?utm_source=social&utm_medium=reel&utm_campaign=calgary_right_now returns HTTP 200 with no redirect. The bare /communities/ URL also returns 200.
- The page title is "Calgary communities: population, 311 requests and crime for every neighbourhood | Calgary Insight", and the page lists every community by ward with a link to each community's page.
- So "Find your community's page" is accurate. Neither the page nor the comment makes any sledding claim, so there is nothing to contradict.

## Other problems

**Required fixes:** none.

**Advisory (optional, does not block approval):**
1. **YouTube title.** "Where Can You Go Sledding in Calgary? The City's 22 Hills" could be read as "these are the only legal places in Calgary". The bylaw covers only City-maintained parks; it does not apply to private, provincial or federal land. "The City's" mostly scopes the title, but a tighter version would be "Where Can You Sled in a Calgary Park? The City's 22 Hills". This is optional.
2. **Caption.** You could add the City's own note that "all listings are weather dependent", so nobody reads the list as a promise of conditions. This is optional.
3. **Scarboro placement.** This one hill is placed at its community centroid rather than at its listed address, about 340 m from the community hall on 14 Ave SW. For consistency with how Prairie Winds was placed, you could geocode 1737 14 Ave SW instead. The current dot is inside the right community and fine at city scale.
4. **Claims table, C5.** The URL column does not list the source of the Scarboro community boundary. Add https://data.calgary.ca/resource/surr-xmvs.json?name=SCARBORO (City of Calgary Open Data, Community District Boundaries); the build script reads it from motion/geo. This is a documentation gap only.

VERDICT: APPROVED

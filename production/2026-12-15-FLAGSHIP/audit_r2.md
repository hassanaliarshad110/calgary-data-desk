# Audit round 2: 2026-12-15 FLAGSHIP "The Saddledome's last winter"
Independent auditor. Every source URL was opened on 2026-12-15. Claim 17 was checked in the local JSON file.

| # | claim | verdict | source checked | note |
|---|---|---|---|---|
| 1 | "This is the Flames' last winter under this roof." / chip "2026–27: SADDLEDOME FAREWELL SEASON" | PASS | calgary.ca Scotia Place FAQ | The page says verbatim: "CSEC is marking its final season at the Saddledome through the 2026–27 Saddledome Farewell Season" and "on schedule for a fall 2027 opening, in advance of the 2027/2028 NHL hockey season." |
| 2 | Work began in Victoria Park in July 1981 | PASS | Global News 10018393 | Verbatim: "Construction began in Calgary's Victoria Park in July 1981 on what was then known as The Coliseum." |
| 3 | "first called the Olympic Coliseum" | PASS | NHL.com "Birth of the Saddledome" | Verbatim: "The Olympic Coliseum broke ground in July of 1981". Advisory: Global calls it "The Coliseum", so the name varies slightly between sources. |
| 4 | Shovels in the ground helped win the 1988 bid that September / "SEPT 1981" | PASS | Global News 10018393 | The narration matches the source sentence word for word. |
| 5 | Saddle of concrete panels hung on a web of steel cables; "STEEL CABLE NET", "PRECAST CONCRETE PANELS", "HUNG ON CABLES" | PASS | CPCI Jan 2013; Global News 10018393 | CPCI: "reverse hyperbolic paraboloid", "precast concrete panels suspended by post-tensioned cables", "6 m x 6 m grid network of sagging and hogging cables". CPCI does not say what the cables are made of. Global says "118 kilometers of steel cables". |
| 6 | 391 panels | PASS | CPCI; Global | Both sources give 391. |
| 7 | 122 m span, no pillars | PASS | CPCI | "unobstructed 122 m span covering 12,000 m2"; "pillar free view from all seats". |
| 8 | Roof only 60 cm thick | PASS | CPCI | "only 600 mm thick". 600 mm = 60 cm. |
| 9 | World's largest clear-span concrete roof when built | PASS | Global (body + editor's note); NHL.com | Global's editor's note confirms "world's largest clear span concrete roof". NHL.com: "the largest of its kind ever built at the time". |
| 10 | Opened Oct 15, 1983; Flames vs Oilers; Oilers won | PASS | Global News 10018393 | "On Oct. 15, 1983, the Olympic Saddledome officially opened its doors." The Flames played the Oilers after the ribbon cutting, and the Oilers won. |
| 11 | Built to host Olympic hockey and figure skating in 1988 | PASS | CPCI | The page says it was built in 1983 to replace the Corral and "to host ice hockey and figure skating at the 1988 Winter Olympics." |
| 12 | June 2013 floodwater reached the eighth row of seats | PASS | Global News 664536 (June 22, 2013); CBC 1.1301599 | Both say verbatim: "The floodwaters reached the eighth row of seats in the lower bowl." The CBC page shows no year, but the Global article confirms June 2013. Advisory: the narration leaves out "in the lower bowl". This is acceptable because the cutaway is labelled schematic. |
| 13 | Reopened that September / "REOPENED SEPT 2013" | PASS | Global News 10018393 | "On Sept. 1, 2013, after 650-thousand hours of tireless work, the 'Dome's doors reopened." |
| 14 | Replacement rising at 12 Ave & Olympic Way: Scotia Place / "UNDER CONSTRUCTION" | PASS | Global 11887553 (June 2, 2026); Global 11588444 (Dec 22, 2025, updated Jan 23, 2026); calgary.ca landing page | Both Global articles give "the corner of 12 Avenue and Olympic Way S.E." The June 2026 article says it "rounds the halfway point towards a fall 2027 opening". Global 11588444 says "will replace the Scotiabank Saddledome in 2027". The City page lists a "Topping Off milestone" in fall 2026. |
| 15 | Set to open fall 2027 / "FALL 2027" | PASS | calgary.ca FAQ; calgary.ca landing page | The FAQ says "on schedule for a fall 2027 opening" and the landing page says "Opening fall 2027." The narration hedges it correctly with "set to". |
| 16 | City says the Saddledome will be taken apart and its land handed to the Stampede | PASS | calgary.ca FAQ | "After Scotia Place opens, the Saddledome will be deconstructed, and the lands will be turned over to the Calgary Stampede for future redevelopment." The claim is attributed to the City. |
| 17 | Map pins, footprint, downtown footprints, boundary | PASS | /home/claude/studio/motion/geo/calgary_base.json; Global 11588444 | The file was built 2026-11-12 from OSM Overpass (ODbL) and City of Calgary Open Data. The credit line in the file matches the on-screen credit. Saddledome: 51.0374003, -114.0520169 (way/4397328). Scotia Place: 51.0401334, -114.0518635 (way/170773754). The two pins are 304 m apart, Scotia Place almost due north. buildings_downtown includes a "Scotiabank Saddledome" footprint. |
| 18 | Caption: world's largest clear-span concrete roof when built | PASS | as claim 9 | |
| 19 | Caption: "It hosted the Olympics, came back from the flood, and is being replaced by Scotia Place." | FAIL | CPCI; Global 10018393; NHL.com | The table backs "hosted the Olympics" with claim 11, but claim 11 only supports "built to host". L7 was reworded to "built to host" in round 1 for this reason. Global says only that Calgary hosted the '88 Games and the arena "played a pivotal role". The Olympics were hosted by Calgary, not by the building. The rest of the sentence passes. Corrected wording (no numbers): "It was built for the Olympics, came back from the flood, and is being replaced by Scotia Place." |
| 20 | Caption (IG/YT): "This is its last winter of Flames hockey." | PASS | as claim 1 | |

## Flags

1. **REQUIRED. Claim 19 caption overstates (Facebook, Instagram, YouTube Short).** Replace "It hosted the Olympics" with "It was built for the Olympics" in every caption (see the corrected wording above).
2. **REQUIRED. The YouTube widescreen description breaks the house rule.** The rule (PLAYBOOK section 3, Nov 10, 2026) says: "The full YouTube widescreen description may add chapters below the same short text, nothing else." The full text in the file has two problems:
   - (a) Its body is different text from the caption. It starts "Calgary's Scotiabank Saddledome is in its farewell season: the Flames are set to move to Scotia Place. Its saddle roof…" instead of the caption's short text. This also contradicts the file's own line 48 ("the same short text plus chapters only").
   - (b) It adds an extra line, "See Stampede Park and the Saddledome: (calgaryinsight.ca deep link with utm tags)". That is beyond the short text and chapters.

   Fix: use the same short text as the captions (with the claim 19 fix), plus the comment prompt, the follow/subscribe line, "More Calgary stories, studies and analysis: calgaryinsight.ca", hashtags, and the chapters. Remove the deep-link line.
3. **REQUIRED (claims-table gap). Factual caption and description sentences are missing from the claims table.**
   - The caption sentence "the Saddledome's saddle roof is concrete panels hung on steel cables" is in all captions but has no row of its own. It is supported by claim 5. Add a row mapping it to claim 5.
   - If any of the description's own wording is kept ("is in its farewell season", "the Flames are set to move to Scotia Place"), it needs rows mapped to claims 1, 14 and 15. This goes away if flag 2 is fixed by using the same short text.
4. **Numbers in the Facebook, Instagram and Short captions:** none found. Hashtags have no digits. Chapter titles have no figures or years.
5. **Opening hook, frame-0 visual hook, hook payoff:** present. L0 shows the kinetic hook text over a night 3D Saddledome. L9 and L10 pay it off. No issue.
6. **Closing question:** "Will you miss the Saddledome? Yes or no?" is neutral and takes no side on the replacement. No issue.
7. **End CTA (judged by the house rule of Nov 11, 2026, for videos of 2:00 or less):**
   - The closing frame has the comment prompt and calgaryinsight.ca.
   - The follow prompt comes from the mid-video pill and the caption line.
   - There is no end card, Subscribe button or spoken Follow line.

   All of this complies.
8. **Projections and attribution:** L9's "set to open" is hedged. L10 is attributed to the City. L0 relies on the officially named farewell season. No issue.
9. **Correlation as cause, partisan or unfair content, mismatched periods, words not matching figures:** none found. L2's causal "it helped Calgary win the bid" repeats Global News's own sentence.
10. **Person named Hassan:** none in the narration, on-screen text, captions or description.

## Advisory (no change needed)
- L8: you could add "in the lower bowl" ("reached the eighth row of seats in the lower bowl") to match the source exactly.
- L1: Global calls the building "The Coliseum" and NHL.com calls it "The Olympic Coliseum". The current wording follows NHL.com and is supported.
- Claim 14: the June 2, 2026 Global article does not mention the Saddledome. The "replace" wording comes from Global 11588444.
- The Short leaves out L7 (Olympic purpose), but its caption mentions the Olympics. This is still accurate after the claim 19 fix, and L1's "Olympic Coliseum" gives the context.

VERDICT: NOT APPROVED. Required changes:
1. Captions on all platforms: change "It hosted the Olympics" to "It was built for the Olympics" (claim 19).
2. YouTube widescreen description: replace the body with the same short text as the captions, and remove the "See Stampede Park and the Saddledome" deep-link line, so it is that text plus chapters only.
3. Claims table: add a row for the caption sentence "the Saddledome's saddle roof is concrete panels hung on steel cables", mapped to claim 5. If any of the description's own wording stays, add rows for it too.

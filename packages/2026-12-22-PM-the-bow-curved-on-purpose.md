# 2026-12-22 PM · Fun fact · "This Calgary tower is curved on purpose."

- Calendar row: 2026-12-22 PM "Why The Bow tower is curved: the shape was picked with the sun and the wind in mind" (weekly review Dec 21; replicates "Why does it look like that?", Peace Bridge 59,308). Used as given.
- 7b test: twist yes (the curve everyone sees downtown is not decoration: the inner curve faces the sun, the rounded back faces the wind, and the curve gave the tower its name); one-sentence hook pointing at the picture, no numbers or names; no repeat: no Bow tower topic anywhere in log.json or calendar.json; nearest similar: Peace Bridge flagship Dec 19 (different subject, 3 days; same "why does it look like that" family the review asked us to replicate), Chinese Cultural Centre dome Dec 21 (a building shape, but a different landmark and reason). Fits the day: yes (today: On This Day 1909 City Hall architect, Christmas parking Right Now; no tower, no wind/sun story).
- 0d Facebook topic test: PASS (the tallest-looking curved tower downtown, a landmark nearly every Calgarian knows by sight + one plain surprise).
- Indigenous rule (section 0): not triggered. Lost Capital rule: not touched.
- Skill: calgary-data-explainer lead (kinetic hook, stamps, fast cuts, plan-view diagrams) + calgary-civic-analyst real map (The Bow's real OpenStreetMap footprint downtown, Bow River) + calgary-storyteller drawn plate (the tower at dusk); calgary-motion-director for direction, sound and QC.
- Length target 20-24 s, 1080x1920. Link: https://calgaryinsight.ca/visit/downtown/ (checked this run: HTTP 200, title "Downtown Calgary: a visitor's guide · Calgary Insight").

## Five possible topics (one line each)
1. The Bow's curve faces the sun and turns its back to the wind (Dezeen / Zeidler / Wikipedia): chosen (calendar).
2. The Bow is named for its crescent shape and the river view (Wikipedia): folded into 1.
3. The Bow's sky gardens (Dezeen): later (less of a twist).
4. The giant white head on the Bow's plaza (Plensa's Wonderland): later, needs an art source.
5. Calgary's oldest bridge still in use: dropped by the weekly review (an "oldest" topic, second bridge in 3 days).

## Hook options
1. **"This Calgary tower is curved on purpose."** (chosen: points at the picture, no names or numbers)
2. "You've seen this curve downtown. Here's why it bends."
3. "Why does The Bow bend?"

## Final narration (spoken; no abbreviations, no digits)
| # | Line | Scene |
|---|---|---|
| 0 | This Calgary tower is curved on purpose. | S0a frame 0: the drawn curved tower at dusk already pushing in + S0b whip to the real map dive onto The Bow's footprint |
| 1 | The Bow's inner curve faces south, toward the sun, to take in daylight and heat. | S1 plan view: the real footprint, compass, the sun crossing the southern sky, rays filling the inner curve |
| 2 | Its rounded back turns into the prevailing wind, so the tower needed less steel. | S2 plan view: wind streamlines hit the rounded back and slide around it; steel beams fade away |
| 3 | Even its name comes from that crescent shape, and the view of the Bow River. | S3 the crescent gets a string (an archer's bow), then the map widens to show the Bow River next to the tower |
| 4 | Did you know why it bends? Yes or no? | S4 closer: "Drop your thoughts below 👇" + calgaryinsight.ca (no end card) |

Names: Calgary, The Bow, Bow River ("Bow" is in probe/lexicon.json as BOH; check the heard text in asr_report).

## On-screen text
- Hook (frame 0, over the drawn tower): "CURVED ON PURPOSE" (≥124 px, highlight PURPOSE); chip "THE BOW · DOWNTOWN CALGARY". S0b map: the real footprint lit gold, label "THE BOW", "BOW RIVER".
- S1: compass "N ↑" / "S"; chip "INNER CURVE FACES SOUTH"; stamp "DAYLIGHT + HEAT".
- S2: arrows labelled "PREVAILING WIND"; chip "ROUNDED BACK INTO THE WIND"; stamp "LESS STEEL NEEDED".
- S3: chip "WHY IT'S CALLED THE BOW"; stamp "CRESCENT SHAPE" then "+ VIEW OF THE BOW RIVER".
- S4: "Did you know why it bends? Yes or no?" + "Drop your thoughts below 👇" + calgaryinsight.ca.
- Source line (every scene except S4): "Source: Foster + Partners via Dezeen · Zeidler Architecture · Wikipedia". Map scenes: "Map data © OpenStreetMap contributors · City of Calgary Open Data". Drawn tower plate: "illustration". Plan diagrams: "diagram, not to scale".

## Production bible
### 1. Visual direction and continuity bible
- Lead Data Explainer (kinetic hook, stamps, plan-view diagrams with moving arrows, fast cuts every 1.5-2.5 s). Borrowed: Civic real map (where: The Bow's real footprint at the east end of downtown, the Bow River to the north), Storyteller drawn plate (the tower at dusk with its glass curve and triangle grid).
- Continuity anchor: ONE crescent footprint, the real OSM outline of The Bow, used in every plan-view scene in the same orientation (north up), so the map, the sun diagram, the wind diagram and the bow all show the same shape. Sun = gold #F2B632; wind = cool white/cyan #bfe8ff; steel = grey.
- Palette: navy #0b1f3a, gold #F2B632, glass blue #6fa8dc, white. Fira Sans 800. Hook 124 px, stamps 84-110, chips 50-60. North up with "N ↑".
### 2. Beat list
| Beat | Line | Technique | Explains |
|---|---|---|---|
| B0a | 0 | drawn curved tower at dusk, fast push-in from frame 0, hook text on it | what we're looking at |
| B0b | 0 | whip to the real-map dive onto The Bow's footprint downtown, outline glows | where |
| B1 | 1 | plan-view diagram: sun arc across the south, rays fill the inner curve (cumulative glow) | which way it faces and why |
| B2 | 2 | plan-view diagram: wind streamlines part around the rounded back; grey steel beams fade out | how the shape saves steel |
| B3 | 3 | the crescent gets an archer's string (shape = bow), then zoom out to the Bow River beside it | where the name comes from |
| B4 | 4 | closer | question |
### 3. Storyboard cards
- S0a (0-1.4 s): visual hook: at frame 0 a drawn tall glass tower with a curved face and a triangle grid stands against a dusk sky over generic downtown silhouettes, already pushing in; hook text "CURVED ON PURPOSE" + chip from frame 0. SFX whoosh_rev + impact.
- S0b (1.4 s to end of line 0): whip to the real map of downtown diving onto The Bow's footprint (gold), Bow River labelled to the north. SFX whoosh, pop.
- S1 (line 1): the footprint large, north up; a gold sun travels along an arc across the bottom (south) of the frame; rays fan into the inner curve, which fills with warm light; chip and stamp. SFX whoosh, rising tone, stamp.
- S2 (line 2): same footprint; white wind streamlines come from the rounded back side and curve smoothly around it; a stack of grey steel beams on the side loses beams; chip and stamp. SFX wind whoosh, stamp.
- S3 (line 3): the crescent rotates slightly, a string draws across its tips and an arrow nocks (the archer's bow); then the camera pulls back to the real map with the Bow River lit blue beside the tower. SFX pop, whoosh.
- S4: dimmed tower plate, closing question. SFX soft whoosh.
### 4. AI video prompts (one per scene; not run here)
- S0a: "Stylised illustration of a tall curved glass office tower with a triangular steel grid on its face, downtown skyline at dusk, fast push-in, flat painted motion-graphic style, 9:16, no logos."
- S0b: "Top-down animated map of downtown Calgary, north up, Bow River in blue, one crescent-shaped building footprint glowing gold, fast push-in, flat motion-graphics style, 9:16."
- S1: "Plan-view diagram of a crescent-shaped building, north up, a golden sun moving along an arc to the south, light rays filling the inside of the curve, clean infographic style."
- S2: "Same crescent plan, white wind streamlines flowing smoothly around the rounded back, a stack of grey steel beams shrinking, clean infographic style."
- S3: "The crescent shape gains a bowstring and an arrow, then the camera pulls back to a map showing a river curling beside it."
- S4: "Hold on the tower at dusk, darkened for an end question overlay."
### 5. Image prompts (keyframes and thumbnail)
- Thumbnail/hook plate: "Full-bleed illustration of a tall curved glass tower with a triangle grid at dusk, high contrast, space in the upper middle for a large headline, 9:16, no border, no frame."
### 6. Sound design
- VO: Kokoro af_heart (studio-probe lane), hook at 1.05, closer at 0.97, line gaps 0.2 s.
- Music: synthesised "pulse" bed, ducked under voice; -14 LUFS final.
- Effects cue sheet (cues.json, times from the measured lines): 0.00 whoosh_rev + impact; 1.3 whoosh (whip); 1.7 pop (footprint); S1 whoosh, riser under the sun, stamp on "daylight and heat"; S2 whoosh (wind) ×2, stamp on "less steel"; S3 pop on the string, whoosh on the pull-back, pop on the river; S4 soft whoosh.
### 7. Editing timeline (EDL; final in/out from durs.json, recorded in the log)
| # | In-out | Scene | Shot | Transition in | Sound | Caption | On-screen text |
|---|---|---|---|---|---|---|---|
| 1 | 0.0-1.4 | S0a | tower plate push-in | cut (frame 0) | whoosh_rev, impact | line 0 | hook, chip |
| 2 | 1.4-end L0 | S0b | map dive onto the footprint | whip 0.25 | whoosh, pop | line 0 | hook, THE BOW, BOW RIVER |
| 3 | L1 | S1 | sun diagram | zoom 0.3 | whoosh, riser, stamp | line 1 | INNER CURVE FACES SOUTH, DAYLIGHT + HEAT |
| 4 | L2 | S2 | wind diagram | whip 0.25 | whoosh, stamp | line 2 | ROUNDED BACK INTO THE WIND, PREVAILING WIND, LESS STEEL NEEDED |
| 5 | L3 | S3 | bow + river | dissolve 0.2 | pop, whoosh | line 3 | WHY IT'S CALLED THE BOW, CRESCENT SHAPE, + VIEW OF THE BOW RIVER |
| 6 | L4 + 1.2 s hold | S4 | closer | dissolve 0.3 | soft whoosh | none (closer text) | question, drop thoughts, calgaryinsight.ca |
### 8. Figure-to-claim map
| On-screen item | Claim |
|---|---|
| hook "CURVED ON PURPOSE", chip "THE BOW · DOWNTOWN CALGARY" | C1, C2 |
| map footprint lit, "THE BOW", "BOW RIVER" | C2, C5 |
| "INNER CURVE FACES SOUTH", sun arc to the south, "DAYLIGHT + HEAT" | C3 |
| "PREVAILING WIND" arrows onto the rounded back, "ROUNDED BACK INTO THE WIND", "LESS STEEL NEEDED" | C4 |
| "WHY IT'S CALLED THE BOW", "CRESCENT SHAPE", "+ VIEW OF THE BOW RIVER" | C5 |
### 9. QC table: filled after the stills and after the final render (below).

## Captions (no numbers)
### Facebook (Facebook-only post)
```
This Calgary tower is curved on purpose 🌇
The Bow's inner curve faces south, toward the sun, for daylight and heat. Its rounded back turns into the prevailing wind, so the tower needed less steel. Even its name comes from that crescent shape and the view of the Bow River.
Did you know why it bends? Yes or no? Drop your thoughts below 👇
🔗 Link in the first comment
🔔 Follow @calgaryinsight for more Calgary stories
More Calgary stories, studies and analysis: calgaryinsight.ca

#Calgary #yyc #TheBow #CalgaryInsightFacts
```
First comment (Facebook): `🔗 Explore downtown Calgary: https://calgaryinsight.ca/visit/downtown/?utm_source=facebook&utm_medium=social&utm_campaign=the_bow_curve`

### Instagram + YouTube Short (one post)
```
You walk or drive past The Bow downtown. That curve is there on purpose 🌇
Its inner curve faces south, toward the sun, for daylight and heat. Its rounded back turns into the prevailing wind, so the tower needed less steel.
Did you know why it bends? Yes or no? Drop your thoughts below 👇
🔗 Link in the first comment (or in our bio)
🔔 Follow @calgaryinsight for more Calgary stories
More Calgary stories, studies and analysis: calgaryinsight.ca

#yyc #calgary #yycnow #TheBow #CalgaryInsightFacts
```
First comment (Instagram): `🔗 Explore downtown Calgary: https://calgaryinsight.ca/visit/downtown/?utm_source=instagram&utm_medium=social&utm_campaign=the_bow_curve`

YouTube title: `Why Is The Bow Tower in Calgary Curved? | Calgary Fun Facts #shorts` · description: the Instagram caption with `https://calgaryinsight.ca/visit/downtown/?utm_source=youtube&utm_medium=social&utm_campaign=the_bow_curve` in place of "Link in the first comment" · tags: The Bow Calgary, Calgary skyscraper, Calgary architecture, Calgary landmarks, Calgary facts, CalgaryInsightFacts · category EDUCATION · madeForKids false · isAiGeneratedContent false.

## Thumbnail concept
Full-bleed tower plate at dusk at the same framing as the hook; "CURVED ON PURPOSE" in 2-3 lines, 140+ px white with PURPOSE in gold, chip "THE BOW · CALGARY"; all text inside the centre 1080x1350; small logo top corner. No number.

## Claims table
| # | Claim as worded in the script | Exact figure, unit, period, boundary | Label | Source URL | Where in the source |
|---|---|---|---|---|---|
| C1 | "This Calgary tower is curved on purpose." / on screen "CURVED ON PURPOSE" / captions "This Calgary tower is curved on purpose", "That curve is there on purpose" | the crescent form was designed to face the sun and turn into the prevailing wind (reasons in C3, C4) | fact | https://www.dezeen.com/2013/06/07/the-bow-by-foster-partners/ ; https://zeidler.com/projects/the-bow/ | Dezeen: "faces south, curving towards the sun to take advantage of daylight and heat"; "By turning the convex facade into the prevailing wind, the structural loading is minimised, thus reducing the amount of steel required"; Zeidler: same wording |
| C2 | "The Bow" is a Calgary tower downtown / chip "THE BOW · DOWNTOWN CALGARY", map footprint | office tower in downtown Calgary (footprint: OpenStreetMap "The Bow" in motion/geo/calgary_base.json) | fact | https://en.wikipedia.org/wiki/The_Bow_(skyscraper) ; https://www.aisc.org/globalassets/modern-steel/archives/2012/04/2012v04_bow_tower.pdf | Wikipedia: skyscraper in Calgary (infobox/lead); AISC: site "just south of the Bow River in Calgary" |
| C3 | "The Bow's inner curve faces south, toward the sun, to take in daylight and heat." / "INNER CURVE FACES SOUTH", "DAYLIGHT + HEAT"; captions "inner curve faces south, toward the sun, for daylight and heat" | concave (inner) facade on the south side, facing the sun; daylight and heat | fact | https://www.dezeen.com/2013/06/07/the-bow-by-foster-partners/ ; https://zeidler.com/projects/the-bow/ | Dezeen: "The tower faces south, curving towards the sun to take advantage of daylight and heat" and "a concave facade on the south side facing the sun"; Zeidler: "The tower faces south, curving towards the sun to take advantage of daylight and heat" |
| C4 | "Its rounded back turns into the prevailing wind, so the tower needed less steel." / "PREVAILING WIND", "ROUNDED BACK INTO THE WIND", "LESS STEEL NEEDED"; captions same wording | convex (rounded) facade turned into the prevailing wind; structural loading minimised, reducing the steel required | fact | https://www.dezeen.com/2013/06/07/the-bow-by-foster-partners/ ; https://zeidler.com/projects/the-bow/ ; https://www.aisc.org/globalassets/modern-steel/archives/2012/04/2012v04_bow_tower.pdf | Dezeen: "By turning the convex facade into the prevailing wind, the structural loading is minimised, thus reducing the amount of steel required"; Zeidler: "By turning the convex façade into the prevailing wind, the structural loading is minimized thus reducing the amount of steel required"; AISC: "as a result of the curving bow shape, wind loads were reduced, resulting in a more efficient framing system" |
| C5 | "Even its name comes from that crescent shape, and the view of the Bow River." / "WHY IT'S CALLED THE BOW", "CRESCENT SHAPE", "+ VIEW OF THE BOW RIVER", map label "BOW RIVER"; FB caption same | named The Bow for its crescent shape and the view of the Bow River | fact | https://en.wikipedia.org/wiki/The_Bow_(skyscraper) | Wikipedia: "The project filed for development permit application is called The Bow, for its crescent shape and the view of the Bow River." |
| C6 | YouTube title "Why Is The Bow Tower in Calgary Curved?" | as C1-C4 | fact | as C1-C4 | as C1-C4 |
| C7 | Closing question "Did you know why it bends? Yes or no?" | question, not a fact | n/a | n/a | n/a |

## QC (motion/references/quality-control.md; 0 = blocks posting, 1 = acceptable, 2 = good)
| Item | Stills (before full render) | Final (contact sheet + frames from the MP4) |
|---|---|---|
| 1 Hook at frame 0 (subject moving, hook text on screen, matches thumbnail) | 2 | 2 (tower + "CURVED ON PURPOSE" at 0.0 s, push-in visible at 0.5/1.0, map dive at 1.5 s) |
| 2 Every scene adds information | 2 (map = where; sun diagram = which way it faces; wind diagram = why less steel; bow + river = the name) | 2 |
| 3 Achievable / engine-built | 2 | 2 |
| 4 Transitions smooth | 2 | 2 |
| 5 Consistent style (one footprint, north up everywhere) | 2 | 2 |
| 6 Data/labels match claims (C1-C5), source line on every scene, map credited | 2 | 2 |
| 7 Professional, not a slideshow (motion throughout, 4 techniques) | 2 | 2 |
| 7b Type sizes ≥ house style (hook 132, stamps 80-108, chips 56-58, closer 92) | 2 | 2 |
| 8 Safe areas / full frame | 1 (THE BOW label and footprint under the captions on the map; sun arc in the caption band; BOW RIVER clipped at the left: all fixed) | 2 |
| 9 Captions = approved narration | 2 | 2 |
| 10 Sound | n/a | 2 (-14.6 LUFS integrated, -3.9 dBFS peak; voice on top, pulse bed, effects on cues) |
| 11 Ending (question + drop thoughts + calgaryinsight.ca, no end card, ≤ 4 s) | 2 | 2 (closer about 2.9 s + hold) |
| Thumbnail at 270 px, text inside centre 1080x1350, full-bleed | 2 | 2 |
Result: PASS (no 0). Length 20.1 s, 1080x1920, 30 fps, 5.2 MB. Narration: asr mean accuracy 1.0, 5 lines, 0 to check, no pauses closed; "Bow's" phonemes bˈoʊz and "Bow River" (lexicon BOH) heard correctly.

## Audit log
- Round 1: APPROVED (7 claims, no flags). Notes acted on: wind arrows carry no compass bearing; the archer's-bow string is illustration only, with no text saying it was named after an archer's bow.

## Posting
- Facebook Reel (Facebook-only caption, Metricool 481465865) and Instagram Reel + YouTube Short (Instagram caption, Metricool 481465907), 2026-12-22 18:30 Calgary time, first comment with the /visit/downtown/ link (utm per platform), designed thumbnail, no AI labels. YouTube 24-hour count around 18:30 stays at 6 or fewer; 3 YouTube uploads on Dec 22 (11:00, 18:30, 19:45; the 14:00 copy failed).

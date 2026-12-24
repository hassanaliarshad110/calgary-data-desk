# 2026-12-24 PM · Fun fact · "This Calgary neighbourhood's name came from Wisconsin."

- Calendar row: 2026-12-24 PM "Calgary's odds of a white Christmas". **Changed:** it repeats yesterday's Calgary Right Now "Will Calgary Have a White Christmas? 18 cm on the Ground" (Dec 23 19:45, 7b no-repeat) and today's 13:00 Christmas Eve chinook moment and tomorrow's AM "warmest and coldest Christmas Days" (7b fits-the-day); it is also a statistic, not a twist (7b twist test). Replacement picked from the 0d replicate list "How a place got its name" (hockey fans named the Red Mile, 12,062): Eau Claire, the downtown neighbourhood on the Bow, is named after a Wisconsin lumber town.
- 7b test: twist yes (a neighbourhood everyone knows by the river, named after a town in the United States, via a lumber company); one-sentence hook that points at the picture, no numbers or dates; no repeat: no Eau Claire naming topic in log.json (the Nov 23 Prince's Island video named Peter Prince and the channel, not Wisconsin or the name; Prince's Island Park last appeared Dec 15, 9 days ago, as a fireworks venue); fits the day: today = On This Day 1910 athletic ground, Christmas message, Christmas Eve chinook, Remember This (Shaw Millennium Park), Forest Lawn part 2, Christmas tree drop-off; tomorrow = Christmas Day weather, Confederation Park, Elbow River source. No other naming story within 7 days (Marda Loop was Dec 17).
- 0d Facebook topic test: PASS (a downtown neighbourhood most Calgarians know, with a twist they can say in one sentence).
- Indigenous rule (section 0): not triggered (no First Nations, Métis or Inuit content). Lost Capital rule: not touched.
- Skill: calgary-data-explainer lead (kinetic hook, map dive, route arc, stamp, kinetic translation) + calgary-civic-analyst real map (Eau Claire community boundary, Bow River from OpenStreetMap / City Open Data, north up) + calgary-storyteller drawn plate (a riverside sawmill with logs); calgary-motion-director for direction, sound and QC.
- Length target 18-22 s, 1080x1920. Link: https://calgaryinsight.ca/communities/eau-claire/ (checked this run with curl: HTTP 200, title "Eau Claire, Calgary: population, 311 requests and crime | Calgary Insight"; WebFetch on calgaryinsight.ca was refused by a permission timeout in this unattended run). Personal reason to click: "See Eau Claire's page, then find your own community."

## Five possible topics (one line each)
1. Eau Claire is named after Eau Claire, Wisconsin, home of the lumber men who started its sawmill in 1886 (City of Calgary Newsroom, Volume One): chosen.
2. "Eau Claire" means "clear water" in French (Volume One): folded into 1.
3. The lumber company's 1900s office building was moved for the Eau Claire Plaza rebuild (City Newsroom 2021): a building-move story too close to Heritage Park (Dec 23) and the King Eddy (Dec 27).
4. Calgary's odds of a white Christmas: calendar topic, repeats Dec 23 Right Now.
5. Prince's Island named after Peter Prince: posted Nov 23.

## Hook options
1. **"This Calgary neighbourhood's name came from Wisconsin."** (chosen: points at the lit map, no numbers)
2. "Eau Claire is a town in Wisconsin. So why is it in downtown Calgary?"
3. "This downtown name is American."

## Final narration (spoken; no abbreviations, no digits)
| # | Line | Scene |
|---|---|---|
| 0 | This Calgary neighbourhood's name came from Wisconsin. | S0a frame 0: real map of downtown pushing in, Eau Claire's boundary pulsing gold beside the Bow + S0b whip to a schematic arc from a dot labelled EAU CLAIRE, WISCONSIN to CALGARY |
| 1 | In eighteen eighty-six, lumber businessmen from Eau Claire, Wisconsin, built a sawmill on the Bow. | S1 drawn plate: a wooden sawmill on a riverbank, saw blade turning, logs stacked; stamp 1886 |
| 2 | Their company gave this part of town its name: Eau Claire. | S2 real map, north up: the Eau Claire community lights gold beside the Bow; label EAU CLAIRE |
| 3 | In French, Eau Claire means clear water. | S3 full-bleed drawn clear river; kinetic translation EAU → WATER, CLAIRE → CLEAR |
| 4 | Did you know that? Yes or no? | S4 closer: "Drop your thoughts below 👇" + calgaryinsight.ca (no end card) |

Names: Calgary, Eau Claire ("Checked" list in PRONUNCIATION.md), Wisconsin, Bow (check the heard text in asr_report).

## On-screen text
- Hook (frame 0, over the map): "THIS PLACE'S NAME CAME FROM WISCONSIN" (124 px, highlight WISCONSIN; changed after round 2 because "NEIGHBOURHOOD'S" does not fit the frame at the house hook size; the spoken hook is unchanged); chip "DOWNTOWN CALGARY, ON THE BOW". S0b: dot labels "EAU CLAIRE, WISCONSIN" and "CALGARY", note "schematic, not to scale".
- S1: stamp "1886"; chip "LUMBER BUSINESSMEN FROM EAU CLAIRE, WISCONSIN"; label "SAWMILL ON THE BOW".
- S2: label "EAU CLAIRE" (110 px); label "BOW RIVER"; stamp "NAMED BY THE LUMBER COMPANY"; compass "N ↑".
- S3: "EAU = WATER", "CLAIRE = CLEAR" (kinetic), chip "IN FRENCH".
- S4: "Did you know that? Yes or no?" + "Drop your thoughts below 👇" + calgaryinsight.ca.
- Source line (every scene except S4): "Source: City of Calgary · Heritage Inspires YYC · Volume One (Eau Claire, Wisconsin)". Map scenes add "Map data © OpenStreetMap contributors · City of Calgary Open Data". Drawn plate: "illustration". Arc: "schematic, not to scale".

## Production bible
### 1. Visual direction and continuity bible
- Lead Data Explainer (kinetic hook, map dive, route arc, stamps, kinetic translation, cuts every 1.4-2.5 s). Borrowed: Civic real map (where: the real Eau Claire community polygon and the Bow from the geo pack, north up), Storyteller drawn plate (the 1886 sawmill on the river).
- Continuity anchor: the Eau Claire polygon in gold #F2B632 every time it appears; the Bow always the same blue #3d78ad; the drawn river in S1 and S3 uses the same blue-to-teal water.
- Palette: navy #0b1f3a, gold, river blue, timber brown #7a5236, snow white. Fira Sans 800. Hook 124 px, stamps 84-150, chips 50-58, map label 110, closer from M.closer. North up with "N ↑" on maps.
### 2. Beat list
| Beat | Line | Technique | Explains |
|---|---|---|---|
| B0a | 0 | real map push-in on downtown from frame 0; Eau Claire boundary pulses gold; hook text | which neighbourhood, where |
| B0b | 0 | route arc (schematic): dashed line draws from a Wisconsin dot to a Calgary dot, a travelling dot follows | where the name came from |
| B1 | 1 | drawn plate: sawmill on the riverbank, turning saw, logs; stamp 1886 | what came, when |
| B2 | 2 | real map: Eau Claire polygon fills gold, label lands; stamp | how the area got its name |
| B3 | 3 | kinetic translation over a flowing clear river | what the name means |
| B4 | 4 | closer | question |
### 3. Storyboard cards
- S0a (0-1.4 s): visual hook: at frame 0 the real downtown map (communities, Bow River, Prince's Island Park) already pushing in toward Eau Claire, whose boundary pulses gold. Hook text + chip from frame 0. SFX whoosh_rev + impact.
- S0b (1.4 s to end of line 0): whip to a navy schematic: gold dot "EAU CLAIRE, WISCONSIN" lower right, white dot "CALGARY" upper left, dashed arc drawing between them with a moving dot. SFX whoosh, pop.
- S1 (line 1): dusk riverbank plate: wooden mill with a turning circular saw, log piles, smoke from a stack, the river flowing in front; stamp "1886" slams; chip with who. SFX whoosh, stamp, pop.
- S2 (line 2): real map, slight push; Eau Claire polygon fills gold from the edge; label "EAU CLAIRE"; stamp "NAMED BY THE LUMBER COMPANY". SFX whoosh, pop, stamp.
- S3 (line 3): full-bleed clear river with ripples and pebbles; "EAU" flips to "WATER", "CLAIRE" flips to "CLEAR". SFX pop ×2.
- S4: dimmed map, closing question. SFX soft whoosh.
### 4. AI video prompts (one per scene; not run here)
- S0a: "Top-down animated map of downtown Calgary, north up, the Bow River in blue, one riverside neighbourhood outlined in pulsing gold, fast push-in, flat motion-graphics style, 9:16."
- S0b: "Navy schematic with two glowing dots joined by a dashed arc drawing from the lower right to the upper left, a small dot travelling along it, minimal infographic, 9:16."
- S1: "Stylised flat illustration of an 1880s wooden sawmill on a prairie riverbank at dusk, a circular saw turning, stacked logs, smoke from a stack, river flowing in the foreground, 9:16, no people."
- S2: "Animated map of downtown Calgary, north up, a riverside neighbourhood filling with gold, label appearing, flat infographic style."
- S3: "Clear shallow river water over pebbles, gentle ripples, top-down, bright, motion-graphics overlay space, 9:16."
- S4: "Hold on the darkened map for an end question overlay."
### 5. Image prompts (keyframes and thumbnail)
- Thumbnail/hook plate: "Full-bleed top-down map of downtown Calgary with the Bow River and one neighbourhood glowing gold, high contrast, space in the upper middle for a large headline, 9:16, no border, no frame."
### 6. Sound design
- VO: Kokoro af_heart (studio-probe lane), hook at 1.05, closer at 0.97, line gaps 0.2 s.
- Music: synthesised "pulse" bed, ducked under voice; -14 LUFS final.
- Effects cue sheet (cues.json, times from the measured lines): 0.00 whoosh_rev + impact; split whoosh; pop on the arc arrival; S1 whoosh, stamp on 1886, pop on the chip; S2 whoosh, pop on the fill, stamp; S3 pop on each flip; S4 soft whoosh.
### 7. Editing timeline (EDL; final in/out from durs.json, recorded in the log)
| # | In-out | Scene | Shot | Transition in | Sound | Caption | On-screen text |
|---|---|---|---|---|---|---|---|
| 1 | 0.0-1.4 | S0a | downtown map push-in | cut (frame 0) | whoosh_rev, impact | line 0 | hook, chip |
| 2 | 1.4-end L0 | S0b | schematic arc | whip 0.25 | whoosh, pop | line 0 | hook, EAU CLAIRE, WISCONSIN, CALGARY |
| 3 | L1 | S1 | sawmill plate | zoom 0.3 | whoosh, stamp, pop | line 1 | 1886, LUMBER BUSINESSMEN FROM EAU CLAIRE, WISCONSIN, SAWMILL ON THE BOW |
| 4 | L2 | S2 | map, Eau Claire fills | whip 0.25 | whoosh, pop, stamp | line 2 | EAU CLAIRE, BOW RIVER, NAMED BY THE LUMBER COMPANY |
| 5 | L3 | S3 | clear river, translation | dissolve 0.2 | pop ×2 | line 3 | IN FRENCH, EAU = WATER, CLAIRE = CLEAR |
| 6 | L4 + 1.2 s hold | S4 | closer | dissolve 0.3 | soft whoosh | none (closer text) | question, drop thoughts, calgaryinsight.ca |
### 8. Figure-to-claim map
| On-screen item | Claim |
|---|---|
| hook "THIS PLACE'S NAME CAME FROM WISCONSIN", arc EAU CLAIRE, WISCONSIN → CALGARY | C1, C2 |
| chip "DOWNTOWN CALGARY, ON THE BOW", Eau Claire polygon beside the Bow | C5 |
| "1886", "LUMBER BUSINESSMEN FROM EAU CLAIRE, WISCONSIN" | C2 |
| "SAWMILL ON THE BOW", mill plate | C3 |
| "EAU CLAIRE" label, "NAMED BY THE LUMBER COMPANY" | C1 |
| "EAU = WATER", "CLAIRE = CLEAR", "IN FRENCH" | C4 |
### 9. QC table: filled after the stills and after the final render (below).

## Captions (no numbers)
### Facebook (Facebook-only post)
```
This Calgary neighbourhood's name came from Wisconsin 🌲
Eau Claire is named after a lumber company started by businessmen from Eau Claire, Wisconsin. Their sawmill stood on the Bow, and in French the name means clear water.
Did you know that? Yes or no? Drop your thoughts below 👇
🔗 Link in the first comment
🔔 Follow @calgaryinsight for more Calgary stories
More Calgary stories, studies and analysis: calgaryinsight.ca

#Calgary #yyc #EauClaire #CalgaryHistory #CalgaryInsightFacts
```
First comment (Facebook): `🔗 See Eau Claire's page, then find your own community: https://calgaryinsight.ca/communities/eau-claire/?utm_source=facebook&utm_medium=social&utm_campaign=eau-claire-wisconsin`

### Instagram + YouTube Short
```
You know Eau Claire by the river, Calgary. Its name came from Wisconsin 🌲
Lumber businessmen from Eau Claire, Wisconsin, built a sawmill on the Bow, and their company gave the area its name. In French, it means clear water.
Did you know that? Yes or no? Drop your thoughts below 👇
🔗 Link in the first comment (or in our bio)
🔔 Follow @calgaryinsight for more Calgary stories
More Calgary stories, studies and analysis: calgaryinsight.ca

#yyc #calgary #yycnow #EauClaire #CalgaryInsightFacts
```
First comment (Instagram): `🔗 See Eau Claire's page, then find your own community: https://calgaryinsight.ca/communities/eau-claire/?utm_source=instagram&utm_medium=social&utm_campaign=eau-claire-wisconsin`

YouTube title: `How Calgary's Eau Claire Got Its Name From Wisconsin | Calgary Fun Facts #shorts` · description: the Instagram caption with `🔗 https://calgaryinsight.ca/communities/eau-claire/?utm_source=youtube&utm_medium=social&utm_campaign=eau-claire-wisconsin` in place of "Link in the first comment (or in our bio)" · tags: Eau Claire Calgary, Calgary history, Calgary neighbourhoods, Eau Claire Wisconsin, Calgary facts, CalgaryInsightFacts · category EDUCATION · madeForKids false · isAiGeneratedContent false.

## Thumbnail concept
Full-bleed downtown map at the hook framing with Eau Claire glowing gold beside the Bow; "NAME CAME FROM WISCONSIN" in 3 lines, 130+ px white with WISCONSIN in gold, chip "EAU CLAIRE · CALGARY"; all text inside the centre 1080x1350; small logo top corner. No number.

## Claims table
| # | Claim as worded in the script | Exact figure, unit, period, boundary | Label | Source URL | Where in the source |
|---|---|---|---|---|---|
| C1 | "This Calgary neighbourhood's name came from Wisconsin." / "Their company gave this part of town its name: Eau Claire." / on screen "THIS PLACE'S NAME CAME FROM WISCONSIN", "NAMED BY THE LUMBER COMPANY" / FB caption "This Calgary neighbourhood's name came from Wisconsin", "Eau Claire is named after a lumber company started by businessmen from Eau Claire, Wisconsin" / IG "Its name came from Wisconsin", "their company gave the area its name" / YouTube title "How Calgary's Eau Claire Got Its Name From Wisconsin" | the lumber company (from Eau Claire, Wisconsin) gave the name "Eau Claire" to this part of Calgary; the Calgary Eau Claire takes its name from Eau Claire, Wisconsin | fact | https://newsroom.calgary.ca/historic-eau-claire--bow-river-lumber-co-building-moving-to-temporary-location/ ; https://www.calgary.ca/parks/eau-claire-plaza.html ; https://volumeone.org/articles/2021/04/27/275424-other-eau-claire-five-places-that-share-a-name | City Newsroom (Oct 13, 2021): "The lumber company gave the name "Eau Claire" to this part of town."; City Eau Claire Plaza page: "The Eau Claire area takes its name from the Eau Claire Lumber Company, which once operated a sawmill on the site."; Volume One (Apr 27, 2021): the Calgary Eau Claire "actually takes its name from our Eau Claire" |
| C2 | "In eighteen eighty-six, lumber businessmen from Eau Claire, Wisconsin, ..." / "1886", "LUMBER BUSINESSMEN FROM EAU CLAIRE, WISCONSIN" / FB "started by businessmen from Eau Claire, Wisconsin" / IG "Lumber businessmen from Eau Claire, Wisconsin" | company established in Calgary in 1886 by lumber interests from Eau Claire, Wisconsin | fact | https://newsroom.calgary.ca/historic-eau-claire--bow-river-lumber-co-building-moving-to-temporary-location/ ; https://volumeone.org/articles/2021/04/27/275424-other-eau-claire-five-places-that-share-a-name | City Newsroom: the company "was established in Calgary in 1886 by lumber interests from Eau Claire, Wisconsin interested in the potential value of southern Alberta timber."; Volume One: "entrepreneurs from Eau Claire, Wisconsin, looked north and transplanted their operations to the banks of the Bow River", "founded in 1886" |
| C3 | "... built a sawmill on the Bow." / "SAWMILL ON THE BOW" / FB "Their sawmill stood on the Bow" / IG "built a sawmill on the Bow" | the mill was on the Bow River (between 3 and 4 Streets W), built 1886 | fact | https://newsroom.calgary.ca/historic-eau-claire--bow-river-lumber-co-building-moving-to-temporary-location/ ; https://www.heritageinspiresyyc.org/?p=906 | City Newsroom: "The mill was located along the Bow River between 3 and 4 Streets W."; Heritage Inspires YYC (Eau Claire community page): Peter Prince, the company's manager, "built its mill next to the river in 1886" |
| C4 | "In French, Eau Claire means clear water." / "IN FRENCH", "EAU = WATER", "CLAIRE = CLEAR" / FB "in French the name means clear water" / IG "In French, it means clear water." | French for "clear water" | fact | https://volumeone.org/articles/2021/04/27/275424-other-eau-claire-five-places-that-share-a-name | Volume One: "the French moniker for "Clear Water."" |
| C5 | chip "DOWNTOWN CALGARY, ON THE BOW" / IG "You know Eau Claire by the river"; map shows the Eau Claire community beside the Bow | Eau Claire is a downtown Calgary area on the Bow River (City: the plaza is "centrally located in downtown Calgary along the Bow River"; community boundary from City of Calgary Open Data in the geo pack) | fact | https://www.calgary.ca/parks/eau-claire-plaza.html ; https://newsroom.calgary.ca/historic-eau-claire--bow-river-lumber-co-building-moving-to-temporary-location/ | City Plaza page: "The plaza is centrally located in downtown Calgary along the Bow River" (139 Barclay Parade SW, the sawmill site); Newsroom: mill along the Bow River; map: motion/geo/calgary_base.json community "EAU CLAIRE" |
| C6 | Closing question "Did you know that? Yes or no?" | question, not a fact | n/a | n/a | n/a |

## QC (motion/references/quality-control.md; 0 = blocks posting, 1 = acceptable, 2 = good)
| Item | Stills (before full render) | Final (contact sheet + frames from the MP4) |
|---|---|---|
| 1 Hook at frame 0 (subject moving, hook text on screen, matches thumbnail) | 1 (first pass: hook wrapped to 5 lines with "NEIGHBOURHOOD'S" clipped at the frame edge and the camera framed the polygon under the hook; fixed: hook "THIS PLACE'S NAME CAME FROM WISCONSIN", camera fixed, chip moved) | 2 (downtown map pushing in, Eau Claire pulsing gold, hook + chip at 0.0 s; arc at 1.5 s) |
| 2 Every scene adds information | 2 (map = which place and where; arc = where the name came from; plate = who and when; map fill = how it got the name; river = what it means) | 2 |
| 3 Achievable / engine-built | 2 | 2 |
| 4 Transitions smooth | 2 | 2 (whip, zoom, whip, dissolve, dissolve) |
| 5 Consistent style (Eau Claire always gold, Bow always river blue, north up) | 2 | 2 |
| 6 Labels match claims (C1-C5), source line on every scene, map credited, arc marked schematic | 2 | 2 |
| 7 Professional, not a slideshow (motion throughout; 5 techniques: map dive, route arc, drawn plate, stamps, kinetic translation) | 2 | 2 |
| 7b Type sizes ≥ house style (hook 124, map name 110, stamps 84-150, chips 52-58, closer 92) | 2 | 2 |
| 8 Safe areas / full frame | 1 (BOW RIVER label ran into the right edge; SAWMILL label touched the caption; fixed) | 2 |
| 9 Captions = approved narration | 2 | 2 |
| 10 Sound | n/a | 2 (-14.5 LUFS integrated, -3.3 dBFS peak; voice on top, pulse bed, effects on cues) |
| 11 Ending (question + drop thoughts + calgaryinsight.ca, no end card, ≤ 4 s) | 2 | 2 (closer about 3.6 s incl. hold) |
| Thumbnail at 270 px, text inside centre 1080x1350, full-bleed | 2 | 2 |
Result: PASS (no 0). Length 18.4 s, 1080x1920, 30 fps, 4.6 MB. Narration: asr mean accuracy 1.0, 5 lines, 0 to check; heard text checked for every name (Calgary, Eau Claire, Wisconsin, Bow all heard correctly); one pause closed in line 0 (after "name", 0.22 s).

## Audit log
- Round 1: NOT APPROVED (YouTube title "Named After a Wisconsin Town": Eau Claire, Wisconsin is a city; City sources support "takes its name from the company"). Fixed.
- Round 2 (new auditor): APPROVED, no flags.
- Round 3 (new auditor, after the on-screen hook changed to fit the frame): APPROVED, 6 claims, no flags. Report: audits/2026-12-24-PM.md.

## Posting
- Facebook Reel (Facebook-only caption, Metricool 484949671) and Instagram Reel (Instagram caption, Metricool 484950046), 2026-12-24 18:30 Calgary time (slot time; 150 min after the 16:00 Forest Lawn part, 75 min before the 19:45 Right Now), first comment with the /communities/eau-claire/ link (utm per platform), designed thumbnail, no AI labels.
- YouTube Short NOT posted today: Dec 24 already has 4 YouTube uploads (11:00, 12:00, 14:00, 16:00), PLAYBOOK section 0 max 4 a day (same call as today's MOMENT and RIGHTNOW runs). The YouTube copy was briefly part of the Instagram post and was removed before publishing (updateScheduledPost). It can go up on a day with room: same file, title `How Calgary's Eau Claire Got Its Name From Wisconsin | Calgary Fun Facts #shorts`, description and tags above.

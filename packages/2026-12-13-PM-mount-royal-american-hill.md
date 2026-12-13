# 2026-12-13 PM · Fun fact · "This Calgary neighbourhood was once called American Hill." (Mount Royal)

- Calendar row: 2026-12-13 PM "Stampede pancake breakfasts" (note says swapped to Lake Bonavista on Dec 2).
- **Changed from calendar:** Stampede pancake breakfasts fails PLAYBOOK 0b rule 7b (no twist); Lake Bonavista was already posted on Dec 3 ("This Calgary lake used to be prairie"). Replacement chosen with 0d rule 2 (replicate list, "What it used to be": Chinook Centre drive-in, Lake Bonavista prairie, Lougheed House blood clinic): Mount Royal, a neighbourhood most Calgarians know, was once called "American Hill", and the man whose Montreal community it was renamed after was himself American-born.
- 7b test: twist yes (a famous "Canadian-sounding" name that replaced an American one, given in honour of an American-born man); one-sentence hook yes; no repeat (no Mount Royal story in log.json; nearest neighbourhood-name stories: Mission Dec 1, Bridgeland Nov 30, outside the 7-day window; today's other posts are a ring-road flagship, a 1904 On This Day and a bird count); fits the day (tomorrow PM is the Weaselhead, nature).
- 0d Facebook topic test: PASS (a place most Calgarians know + one plain twist).
- Skill: calgary-data-explainer lead (fast motion graphics), with Storyteller drawn plates and a Civic-style real map; calgary-motion-director for direction.
- Length target 20-24 s, 1080x1920.

## Hook options
1. **"This Calgary neighbourhood was once called American Hill."** (chosen: place + twist, points at the picture)
2. "Mount Royal wasn't always Mount Royal."
3. "Calgary's most Canadian-sounding name has an American twist."

## Final narration (spoken; every number in words; no abbreviations)
| # | Line | Scene |
|---|---|---|
| 0 | This Calgary neighbourhood was once called American Hill. | S0a/S0b hook: map |
| 1 | Most of its first settlers were Americans. | S1 hill + houses |
| 2 | Canadian residents pushed back. | S2 sign objection |
| 3 | So the railway renamed it Mount Royal, after the Montreal community of its former president, William Van Horne. | S3 sign flip + Montreal arrow |
| 4 | The twist? Van Horne was born in the United States. | S4 stamp |
| 5 | Did you know this? Yes or no? Drop your thoughts below. | S5 closer |

Names: Calgary, Mount Royal, Montreal, William Van Horne (not in PRONUNCIATION.md: voice, then check asr_report / phonemes).

## On-screen text
- Hook (frame 0): "THIS WAS 'AMERICAN HILL'" (kinetic, 128 px), map label "UPPER MOUNT ROYAL TODAY"
- S1: chip "FIRST SETTLERS" / stamp "MOSTLY AMERICANS"
- S2: sign "AMERICAN HILL"; chip "CANADIAN RESIDENTS PUSHED BACK"
- S3: sign flips to "MOUNT ROYAL"; chip "RENAMED BY THE CPR · 1910"; arrow "MONTREAL →" (schematic); chip "AFTER VAN HORNE'S MONTREAL COMMUNITY"
- S4: name "WILLIAM VAN HORNE"; chip "CPR PRESIDENT 1888–1899"; stamp "BORN IN ILLINOIS, U.S."
- S5: "Did you know this? Yes or no?" + "Drop your thoughts below 👇" + calgaryinsight.ca
- Source lines: "Source: Mount Royal Community Association · City of Calgary · Heritage Calgary" (S0-S3); "Source: The Canadian Encyclopedia · Dictionary of Canadian Biography" (S4); map credit "Map data © OpenStreetMap contributors · City of Calgary Open Data"; "illustration" on drawn plates; "schematic" on the Montreal arrow.

## Production bible
**Visual direction / continuity bible.** Lead identity Data Explainer: navy #0b1f3a, gold #f2b632, white; Fira Sans 800. One drawn hillside plate (golden hour, big stylised early-1900s houses, no people's faces, no flags of real organisations) reused in S1-S3 so the hill is the same place throughout; the street-sign object (green enamel sign on a post) is the continuity anchor: AMERICAN HILL in S0b-S2, flips to MOUNT ROYAL in S3. Map scenes north-up with "N ↑", Upper Mount Royal lit gold, credited. Everything full frame, nothing boxed (0d rule 7).
**Beat list (technique per beat).**
1. S0a 0-1.3 s HOOK, real map push-in onto Upper Mount Royal lit gold, kinetic hook on screen at frame 0 (map dive, Civic borrow).
2. S0b WHERE: map settles, label UPPER MOUNT ROYAL, street sign AMERICAN HILL pops in (pin/label).
3. S1 WHO: drawn hillside, big houses rise, chip FIRST SETTLERS, stamp MOSTLY AMERICANS (Storyteller plate + stamp).
4. S2 PUSHBACK: sign shakes, red strike-through, chip CANADIAN RESIDENTS PUSHED BACK (kinetic object).
5. S3 WHAT CHANGED: sign flips AMERICAN HILL → MOUNT ROYAL (before/after flip), chip RENAMED BY THE CPR · 1910, schematic arrow east to MONTREAL.
6. S4 TWIST: name card WILLIAM VAN HORNE, chip CPR PRESIDENT 1888–1899, stamp BORN IN ILLINOIS, U.S. slams (counter/stamp slam).
7. S5 QUESTION: dimmed hill, closer, no end card.
**Storyboard cards.** S0a (1.3 s): map of Calgary, camera dives from city view to Upper Mount Royal; purpose: where. S0b (rest of line 0): community glowing, label + sign; purpose: what it was called. S1 (line 1): hillside plate, houses grow; purpose: who lived there. S2 (line 2): sign wobble + strike; purpose: the objection. S3 (line 3): sign flip + arrow to Montreal; purpose: what changed and why. S4 (line 4): stamp slam; purpose: the twist. S5 (line 5): question.
**AI video prompts (path B only, not run).** S0: "Vertical 9:16, top-down stylised map of Calgary at dusk, camera dives toward a glowing gold neighbourhood shape south of downtown, clean motion-graphics look, no text." S1: "Golden-hour illustrated hillside above a young prairie city circa 1905, large wooden and brick houses appear one by one, painterly, no people's faces." S2: "Close-up of a green enamel street sign on a wooden post on a windy hill, the sign shakes, red brush stroke crosses it out." S3: "The same street sign flips over on its post to reveal a new name, golden light, slow push-in." S4: "Paper stamp slams onto aged paper, ink spreads, macro shot." S5: "Dimmed hillside at blue hour, calm, room for text."
**Image prompts.** Thumbnail plate: "Vertical illustrated golden-hour hillside with large early-1900s houses and a green street sign, high contrast, space at the top for large text."
**Sound design.** af_heart; music bed "pulse"; cues: 0.0 whoosh_rev + impact (map dive), 1.3 whoosh + pop (label/sign), S1 pop + stamp, S2 ticks + impact (strike), S3 whoosh + flip pop + whoosh (arrow), S4 stamp, S5 whoosh. Voice on top, -14 LUFS.
**Editing timeline (EDL).** Scene lengths from durs.json (sentence pauses included): S0a 0-1.3; S0b 1.3-L0 end; S1..S5 one line each; transitions whip (S0b), push (S1), dissolve (S2), whip (S3), zoom (S4), dissolve (S5). Captions: approved lines, burned in.
**Figure-to-claim map.** "AMERICAN HILL" → C1; UPPER MOUNT ROYAL label/lit shape → C1, M1; "MOSTLY AMERICANS" → C2; "CANADIAN RESIDENTS PUSHED BACK" → C3; "RENAMED BY THE CPR · 1910" → C4, C5; "MONTREAL →", "AFTER VAN HORNE'S MONTREAL COMMUNITY" → C6; "CPR PRESIDENT 1888–1899" → C7; "BORN IN ILLINOIS, U.S." → C8.
**QC table.** Filled after render (section below).

## Captions
**Facebook (own post):**
```
This Calgary neighbourhood was once called American Hill.

Most of its first settlers were Americans. Canadian residents pushed back, so the railway renamed it Mount Royal, after a Montreal community. The twist: the former railway president who lived in that Montreal community was born in the United States.

Did you know this? Yes or no? Drop your thoughts below 👇

🔗 Link in the first comment
🔔 Follow @calgaryinsight for more Calgary stories
More Calgary stories, studies and analysis: calgaryinsight.ca

#Calgary #yyc #MountRoyal #CalgaryHistory #CalgaryInsightFacts
```
First comment (Facebook): `🔗 See Upper Mount Royal today: https://calgaryinsight.ca/communities/upper-mount-royal/?utm_source=facebook&utm_medium=social&utm_campaign=mount-royal-american-hill`

**Instagram + YouTube Short (one post):**
```
Ever driven through Mount Royal? 👀 It was once called American Hill.

Most of its first settlers were Americans. Canadian residents pushed back, so the railway renamed it Mount Royal, after a Montreal community. The twist: the former railway president who lived in that Montreal community was born in the United States.

Did you know this? Yes or no? Drop your thoughts below 👇

🔗 Link in the first comment (and in our bio)
🔔 Follow @calgaryinsight for more Calgary stories
More Calgary stories, studies and analysis: calgaryinsight.ca

#yyc #calgary #yycnow #MountRoyal #CalgaryInsightFacts
```
First comment (Instagram): same link with utm_source=instagram.
YouTube title: `Why Is It Called Mount Royal? Calgary's "American Hill" | Calgary Fun Facts #shorts` · tags: Mount Royal Calgary, Calgary history, American Hill, Calgary neighbourhoods, Van Horne, CalgaryInsightFacts · category EDUCATION · madeForKids false · isAiGeneratedContent false.
Linked page (checked 200 in this run, title "Upper Mount Royal, Calgary: population, 311 requests and crime | Calgary Insight"): https://calgaryinsight.ca/communities/upper-mount-royal/

## Thumbnail concept
Full-bleed hillside plate with the AMERICAN HILL street sign; hook "IT WAS 'AMERICAN HILL'" in 140 px Fira 800 (AMERICAN HILL in gold), chip "MOUNT ROYAL, CALGARY", logo small. Text inside the centre 1080x1350.

## Claims table
| # | Claim as worded | Exact figure / boundary | Label | Source URL | Where in source |
|---|---|---|---|---|---|
| C1 | "This Calgary neighbourhood was once called American Hill." / on screen "THIS WAS 'AMERICAN HILL'", Upper Mount Royal lit | Upper Mount Royal (community) | fact | https://mrca.ca/?p=63 ; https://www.heritagecalgary.ca/s/Mount-Royal-Walking-Tour-web-jwzc.pdf ; https://www.creb.com/News/CREBNow/2020/June/my_neighbourhood_mount_royal/ | MRCA: "Initially, the community of Upper Mount Royal was called 'American Hill'"; walking tour: "leading the area to be named American Hill"; CREB: "Mount Royal was originally known as American Hill" |
| C2 | "Most of its first settlers were Americans." / "FIRST SETTLERS · MOSTLY AMERICANS" | majority of first settlers | fact | https://mrca.ca/?p=63 ; https://www.calgary.ca/PDA/pd/Documents/Heritage-planning/heritage-resources/calgary-mount-royal-garden-part1.pdf | MRCA: "the majority of first settlers in the area were wealthy Americans"; City report: "known locally as American Hill because of the preponderance of Americans on the first rise of the hill" |
| C3 | "Canadian residents pushed back." / "CANADIAN RESIDENTS PUSHED BACK" | | fact | https://mrca.ca/?p=63 | "the name received backlash from the Canadian residents of Calgary" |
| C4 | "So the railway renamed it Mount Royal" / "RENAMED BY THE CPR" | CPR's J. Lonsdale Doupe | fact | https://mrca.ca/?p=63 | "Doupe agreed, and decided to rename the subdivision 'Mount Royal'" (Doupe of the CPR) |
| C5 | on screen "· 1910" | year the name was given | fact | https://www.calgary.ca/PDA/pd/Documents/Heritage-planning/heritage-resources/calgary-mount-royal-garden-part1.pdf | "Even after the name Mount Royal was given to the district on the hill in 1910" |
| C6 | "after the Montreal community of its former president, William Van Horne" / "MONTREAL →", "AFTER VAN HORNE'S MONTREAL COMMUNITY" | | fact | https://www.creb.com/News/CREBNow/2020/June/my_neighbourhood_mount_royal/ ; https://mrca.ca/?p=63 | CREB: "Its current name is an homage to the Montreal community that was home to CPR president William Cornelius Van Horne"; MRCA: renamed "after the city of Montreal", hometown of CPR president William Van Horne |
| C7 | "its former president" / "CPR PRESIDENT 1888–1899" | president 7 Aug 1888 to 12 June 1899 (so former by 1910, C5) | fact | https://www.biographi.ca/en/bio/van_horne_william_cornelius_14E.html ; https://www.mhs.mb.ca/docs/people/vanhorne_wc.shtml | DCB: president "a position he assumed on 7 Aug. 1888"; "he resigned the presidency on 12 June 1899"; MHS: "President of the line from 1888 to 1899" |
| C8 | "Van Horne was born in the United States." / "BORN IN ILLINOIS, U.S." | born 3 Feb 1843, Chelsea, Illinois | fact | https://thecanadianencyclopedia.ca/en/article/sir-william-cornelius-van-horne ; https://www.biographi.ca/en/bio/van_horne_william_cornelius_14E.html | TCE: "born 3 February 1843 in Chelsea, Illinois"; DCB: "b. 3 Feb. 1843 near Chelsea (Frankfort), Ill." |
| M1 | Map: today's Upper Mount Royal boundary lit on today's Calgary map, labelled UPPER MOUNT ROYAL TODAY (American Hill was the first rise of the hill within it) | City of Calgary community boundary (geo pack) | fact | motion/geo/calgary_base.json (City of Calgary Open Data community boundaries; OpenStreetMap) | community "UPPER MOUNT ROYAL" |
| Q | "Did you know this? Yes or no?" | | question (not a fact) | — | neutral yes/no |
| L | Link page https://calgaryinsight.ca/communities/upper-mount-royal/ | | — | checked 200 | — |

## Audit log
- Round 1 (independent auditor): NOT APPROVED. Required: caption twist line said the name "honoured" Van Horne (unsupported) → rewritten to "the former railway president who lived in that Montreal community". Advisories applied: dropped "wealthy" (City report doesn't support it); map label now "UPPER MOUNT ROYAL TODAY".
- Round 2 (new independent auditor): **APPROVED**, 10 claims checked (C1-C8, M1, Q). Report: audits/2026-12-13-PM.md.

## QC (motion/references/quality-control.md)
| # | Item | Score | Note |
|---|---|---|---|
| 1 | Opening | 2 | Real map with Upper Mount Royal lit and diving at frame 0; hook "THIS WAS AMERICAN HILL" on screen from frame 0; thumbnail = same map frame |
| 2 | Every scene adds information | 2 | where (map), who (settlers stamp), objection (struck sign), what changed (sign flip, CPR 1910, Montreal arrow), twist (Illinois stamp) |
| 3 | Achievable | 2 | all engine-drawn |
| 4 | Transitions | 1 | header briefly overlaps the zoom into the question frame (about 0.3 s) |
| 5 | Consistent style | 2 | one plate, one sign object, navy/gold |
| 6 | Data accuracy | 2 | every chip maps to C1-C8/M1; map credited; "schematic" on the arrow |
| 7 | Not a slideshow | 2 | camera/subject motion throughout; 4 techniques |
| 7b | House type sizes | 2 | hook 128, names 110/120, chips 52-64, question 92 |
| 8 | Safe areas / full frame | 2 | full bleed every scene; nothing boxed |
| 9 | Captions = audited narration | 2 | built from the approved lines |
| 10 | Sound | 2 | -14.5 LUFS integrated, voice on top, cues tied to events |
| 11 | Ending | 2 | 23.6 s, closing question + Drop your thoughts below 👇 + calgaryinsight.ca, no end card |
Narration lane: mean accuracy 0.974 over 6 lines, 0 lines to check after adding "Royal" to the voice list (first take heard "Rile").
Posting: 18:30 was blocked by an 18:00 Facebook+Instagram post and the 17:30 film (60-minute rule), so section 7's fallback gives 20:45: Metricool 466864430 (Facebook Reel) and 466864448 (Instagram Reel + YouTube Short).

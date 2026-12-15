# Fact audit, round 3 (independent auditor): "The Saddledome's last winter" (2026-12-15 FLAGSHIP)

Input: /home/claude/studio/production/2026-12-15-FLAGSHIP/audit_input_r3.md. Every source URL was opened on 2026-12-15. Claim 17 was checked against /home/claude/studio/motion/geo/calgary_base.json.

## Claims

| # | claim | verdict | source checked | note |
|---|---|---|---|---|
| 1 | "This is the Flames' last winter under this roof." / "2026–27: SADDLEDOME FAREWELL SEASON" | PASS | calgary.ca Scotia Place FAQ | Verbatim: "CSEC is marking its final season at the Saddledome through the 2026–27 Saddledome Farewell Season" and "on schedule for a fall 2027 opening, in advance of the 2027/2028 NHL hockey season." |
| 2 | Work began in Victoria Park in July 1981 | PASS | Global News 10018393 | "Construction began in Calgary's Victoria Park in July 1981 on what was then known as The Coliseum." |
| 3 | "first called the Olympic Coliseum" | PASS | NHL.com Flames "Birth of the Saddledome" | "The Olympic Coliseum broke ground in July of 1981". Global calls it "The Coliseum", which is consistent. |
| 4 | Helped win the 1988 Winter Olympics bid that September / "SEPT 1981" | PASS | Global News 10018393 | Verbatim match: "With shovels already in the ground, it helped Calgary win the bid that September for the 1988 Olympic Winter Games." |
| 5 | Saddle of concrete panels hung on a web of steel cables / labels | PASS | CPCI Jan 2013; Global 10018393 | CPCI: "reverse hyperbolic paraboloid", "precast concrete panels suspended by post-tensioned cables", "6 m x 6 m grid network of sagging and hogging cables". Global: "118 kilometers of steel cables". |
| 6 | 391 panels | PASS | CPCI; Global | CPCI: "391 lightweight precast concrete 50 mm thick roof panels". Global: "391 large concrete panels". |
| 7 | 122 m span, no pillars | PASS | CPCI | "unobstructed 122 m span covering 12,000 m2"; "allowing for a pillar free view from all seats". |
| 8 | Roof only 60 cm thick | PASS | CPCI | "only 600 mm thick" = 60 cm. This is the whole roof depth, not the 50 mm panels, so the wording is correct. |
| 9 | World's largest clear-span concrete roof when built | PASS | Global 10018393 (body and editor's note); NHL.com | Global: "would prove to be the world's largest clear span concrete roof"; editor's note: "We have since confirmed the building had the world's largest clear span concrete roof." NHL: "the largest of its kind ever built at the time." |
| 10 | Opened Oct 15, 1983; Flames vs Oilers; Oilers won | PASS | Global 10018393; NHL.com | Global: "On Oct. 15, 1983, the Olympic Saddledome officially opened its doors". After the ribbon cutting, "the Flames took on the Edmonton Oilers in a Battle of Alberta that ended with an Oilers win." NHL: "opened with a Battle of Alberta between the Flames and Oilers". |
| 11 | Built to host Olympic hockey and figure skating in 1988 | PASS | CPCI | Built in 1983 "to replace the Stampede Corral" as the Flames' home and "to host ice hockey and figure skating at the 1988 Winter Olympics". |
| 12 | June 2013 floodwater reached the eighth row of seats / "WATER TO ROW 8" | PASS | CBC 1.1301599; Global 664536 (posted June 22, 2013) | Both say: "reached the eighth row of seats in the lower bowl". The Global post date confirms June 2013. |
| 13 | Reopened that September / "REOPENED SEPT 2013" | PASS | Global 10018393 | "On Sept. 1, 2013, after 650-thousand hours of tireless work, the 'Dome's doors reopened." |
| 14 | Replacement rising at 12 Ave & Olympic Way SE: Scotia Place / "UNDER CONSTRUCTION" | PASS | Global 11887553 (June 2, 2026); Global 11588444 (Dec 22, 2025); calgary.ca FAQ | "at the corner of 12 Avenue and Olympic Way S.E"; "steadily rising from the ground in 2026 ... rounds the halfway point"; FAQ: "currently under construction"; "Scotia Place, which will replace the Scotiabank Saddledome in 2027". |
| 15 | "set to open in fall 2027" / "FALL 2027" | PASS | calgary.ca FAQ; calgary.ca Scotia Place landing page | FAQ: "on schedule for a fall 2027 opening". Landing page: "Opening fall 2027." The narration presents it as a schedule ("set to open"), not as a fact. |
| 16 | City says Saddledome will be taken apart and land handed to the Calgary Stampede | PASS | calgary.ca FAQ | "After Scotia Place opens, the Saddledome will be deconstructed, and the lands will be turned over to the Calgary Stampede". The claim is attributed to the City. The FAQ adds that the timing "will be confirmed", and the script gives no date, so the wording is consistent. |
| 17 | Map pins, Saddledome footprint, downtown footprints, boundary | PASS | calgary_base.json; Global 11588444 | meta: built 2026-11-12. Sources: OSM Overpass (ODbL 1.0) and City of Calgary Open Data. The on-screen credit string matches. Saddledome: lat 51.0374003, lon -114.0520169 (way/4397328). Scotia Place: lat 51.0401334, lon -114.0518635 (way/170773754). Computed separation is 304 m, almost due north, which matches "about 300 m north". buildings_downtown has 11,028 items, including a "Scotiabank Saddledome" footprint. The boundary comes from OSM relation 3227127. |
| 18 | Caption: world's largest clear-span concrete roof when built | PASS | as 9 | Same wording as the narration. |
| 19 | Caption: "built for the Olympics, came back from the flood, and is being replaced by Scotia Place" | PASS | CPCI; Global 10018393; Global 11588444 | "Built for the Olympics" is supported by CPCI's "to host ... at the 1988 Winter Olympics". The building was also built as the Flames' home, so this is a fair simplification, not an error. "Came back from the flood" matches the Sept 1, 2013 reopening. "Is being replaced" matches "will replace" and the construction underway. |
| 20 | IG caption: "This is its last winter of Flames hockey." | PASS | as 1 | |
| 21 | Caption: saddle roof is concrete panels hung on steel cables | PASS | as 5 | |
| 22 | Link line: "Catch a Flames game in the Saddledome's last season" | PASS | as 1 | The source says CSEC's "final season at the Saddledome" (Farewell Season). See advisory A2. |
| 23 | Titles: "The Flames' Last Winter Under This Roof"; "How Calgary's Saddle Roof Was Built" | PASS | as 1, 5-8 | Neither title contains a number. |
| 24 | Chapter titles | PASS | as 2-3, 5, 10, 12-16 | No figures or years in the chapter titles. Timestamps are allowed by the house rule. |

## Required flags

None.

Checks performed:
- **Claims table coverage.** Every factual sentence and every number in the narration, on-screen text, captions, titles, first comments and chapters maps to a row in the table.
- **Numbers in words match the figures:** 1981, 1988, 391, 122 m, 60 cm, Oct 15 1983, June 2013, row 8, Sept 2013, 12 Ave, fall 2027.
- **Periods:** none mismatched.
- **Projections:** the fall 2027 opening is framed as "set to open", and the deconstruction plan is attributed to the City. Neither is stated as fact.
- **Correlation as cause:** none beyond claim 4's "helped win the bid", which is quoted directly from the source.
- **Hook.** "Last winter under this roof" is paid off by L9-L10 in both cuts. The Short keeps L9 and L10.
- **Frame-0 visual hook:** present (kinetic text, chip, night 3D Saddledome with snow).
- **Fairness and closing question.** Nothing unfair or partisan. "Will you miss the Saddledome? Yes or no?" offers both answers and is not leading.
- **End CTA, judged by the house rules.** For videos of 2:00 or less, the closing frame carries the comment prompt and calgaryinsight.ca. The follow prompt is the mid-video pill, and every caption carries the comment prompt, a follow or subscribe line, and calgaryinsight.ca.
- **YouTube widescreen description:** it is the Short text plus chapters, nothing else, as the house rule allows.
- **Caption numbers.** A script check found no digits in the Facebook, Instagram or YouTube Short caption text, the first comments or the titles once URLs and hashtags are removed. The only figures in the widescreen description are chapter timestamps.
- **Hassan:** no mention of a person named Hassan anywhere in the input.

## Advisory notes (non-blocking)

- **A1.** L8 says "the eighth row of seats". Both sources say "the eighth row of seats in the lower bowl". Adding "in the lower bowl" would be more exact, but the current wording is not wrong.
- **A2.** The link line "the Saddledome's last season" could be read as the building's last season. The FAQ supports CSEC's final season there, and says the deconstruction timing "will be confirmed". "The Flames' last season at the Saddledome" would track the source more closely. The current wording is acceptable because it refers to catching a Flames game.
- **A3.** I could not verify the deep-link target (calgaryinsight.ca/visit/after-dark/...): the fetch permission was not answered in time. Before posting, confirm that the page actually helps people catch a Flames game or covers the Saddledome's last season, so the link text matches the destination.
- **A4.** The Short omits L2 and L7, so its narration mentions the Olympics only through the name "Olympic Coliseum". The caption's "built for the Olympics" is still sourced. This is noted only for coherence.
- **A5.** In the base file, the "Scotiabank Saddledome" building has height 14.0 with src "default", which is not a measured height. That is fine because the L0 render is described as stylised, with a schematic roof. Do not present the height as real.
- **A6.** The title "How Calgary's Saddle Roof Was Built" is paid off by L3-L5 (structure) and the build animation. If you want a stronger payoff, a brief build beat (panels lowered onto the cable net, as in Global's account) would help.
- **A7.** The CPCI and CBC pages were served from stored copies. Their content matched the quoted text in the claims table.

VERDICT: APPROVED

# Audit round 2: 2026-12-19 Calgary Right Now, "Is your street on the plow map?"

Independent audit, Sat Dec 19, 2026, 15:33-15:40 Calgary time. Package: packages/2026-12-19-RIGHTNOW-plow-map.md, as saved at 15:28:10.

## Verdict: NOT APPROVED (2 required fixes, both carried over from round 1)
**The round 1 fixes are not in the file.** The package was last saved at 15:28:10, before the round 1 report was written (15:32:24), and I re-checked the timestamp at 15:35. Narration lines 1 and 4 and the S1a, S2a and S4 text are the wording round 1 failed. There is also no audit history in the package. If a corrected version exists, it was not saved here.

Every figure, hour, date, road name and label is correct. The two failures are missing qualifiers.

## What I checked
| Source | How |
|---|---|
| calgary.ca Priority Snow Plan page | Opened with WebFetch (the Agent tool is not available to this auditor). It returned short quotes and a paraphrase that agree with evidence/plan.html and plan.txt, which I used for exact wording |
| City FAQ and status page | evidence/faq.txt, status.txt only (not opened live) |
| City open data 4v8s-3kss, 4dx8-rtm5 | ds_meta.json, streets_meta.json and the raw geometry, re-measured with my own script (not opened live) |
| Environment Canada forecast | evidence/citypage.xml (not opened live) |
| calgaryinsight.ca/communities/ | web/seo_pages.py only (not opened live) |
| alberta.ca/calgary-ring-road, data.calgary.ca/d/surr-xmvs | Not opened. C7 and C8 pass on other evidence |

Where only evidence files were used, this audit relies on the production run's own downloads (logs show HTTP 200, 15:18-15:20 today).

## Claims
| # | Claim | Source actually checked | Verdict | Note |
|---|---|---|---|---|
| C1 | "Snow is forecast tomorrow night." / SNOW, FORECAST, SUN NIGHT, DEC 20 / "issued Sat Dec 19, 2026" / caption / thumbnail | citypage.xml | PASS | Issued 14:14 ABT Dec 19: "Sunday night: Snow. Low minus 11." Dec 20 is a Sunday. Worded as a forecast everywhere. Must be re-read before scheduling |
| C2 | "Gold goes first: the busiest roads, within eighteen hours after the snow stops." / 1ST, 18 HOURS, AFTER THE SNOW STOPS, BUSIEST ROADS | City page (live) + plan.txt; ds_meta.json | **FAIL (wording)** | Figures right: "0 - 18 hours after snowfall stop time (major routes)". The City's dataset calls this a "Snow Clearing Commitment", under its Priority Snow Plan. The reel states it as an outcome. See R1 |
| C3 | "Blue is next, by thirty-six hours: bus routes and major community roads." / 2ND, 36 HOURS, BUS + COMMUNITY ROUTES | same | **FAIL (wording)** | Figures and route types right: "18 - 36 hours after snowfall stop time (major community and transit routes)"; "Bus routes". Same issue, see R1 |
| C4 | "Dark residential street? The City doesn't typically clear it." / NOT TYPICALLY CLEARED / RUTS LEVELLED AS NEEDED / caption | City page (live) + plan.txt; faq.txt | PASS | "The City does not typically clear snow from residential streets and works to maintain a hard snow pack"; "Levelling ruts in residential areas as needed." 93% of City-owned residential street length is on neither list |
| C5 | "And the sidewalk beside your property? Usually yours, within twenty-four hours." / 24 HOURS / YOUR SIDEWALK, USUALLY / caption | City page (live) + plan.txt; faq.txt; status.txt | **FAIL (incomplete)** | "Usually" and 24 hours are right ("typically responsible"). The start of the clock is missing on S4 and in line 4: "within 24 hours of snowfall stop time". See R2. The caption gives no hours and passes |
| C6 | Map: gold = Priority 1, blue = Priority 2, dark = City-owned streets on neither list | routes.geojson.gz, st0.json.gz, build_data.py, snowmap.js | PASS | Raw: Priority 1 1,582.7 km, Priority 2 1,299.7 km; snowmap.js: 1,580.6 and 1,297.3 km. See O2, O3 |
| C7 | PURPLE = THE PROVINCE'S (DEERFOOT, STONEY) | City page (live) + plan.txt; faq.txt; status.txt; geometry | PASS | "Deerfoot Trail and Stoney Trail are maintained by the Province of Alberta." About 99% of both is on neither City list |
| C8 | DOWNTOWN, MEMORIAL DR, MACLEOD TR gold; ACADIA DR blue; TUSCANY | geometry; plan.txt | PASS | See the table below |
| C9 | YouTube title; caption "clears the busiest roads first, then bus routes and major community roads" | as C2, C3 | PASS | Order only, no hours promised |
| C10 | First comment: "Find your community's page" -> /communities/ | web/seo_pages.py | PASS (code only) | It writes communities/index.html, which links to every community page. Live page not confirmed |
| C11 | "Your street: gold, blue or dark?" | n/a | PASS | Neutral question |

### Geometry (share of centreline length near a priority route)
| Place | Priority 1 | Priority 2 | Neither |
|---|---|---|---|
| Memorial Dr, whole / downtown core | 88% / 100% | 1% / 0 | 11% / 0 |
| Macleod Tr, whole / downtown core | 88% / 100% | 0 / 0 | 12% / 0 |
| Downtown core (box, all City streets) | 78% | 10% | 12% |
| Acadia Dr | 5% | 94% | 1% |
| Tuscany, residential streets (names starting "Tusc") | 0 | 5% | 95% |

The "neither" parts of the big roads that I spot-checked are mostly one-way segments at interchanges, consistent with ramps. The main roadways are gold.

## Round 1 fixes
| Round 1 fix | Made? |
|---|---|
| R1 hours described as the City's plan | **No** |
| R2 start of the 24 hours | **No** |
| Claims table updated to match | **No** |

## Required fixes
- **R1 (C2, C3): say the hours are the City's plan.** They are targets. "Priority Snow Plan" appears only in the S3-S4 source line, after the hours have been given.
  - Narration line 1: "In the City's plan, gold goes first: the busiest roads, within eighteen hours after the snow stops." Line 2 can stay.
  - On screen, S1a and S2a: add the chip "CITY'S PLAN" (or name the Priority Snow Plan in the source line of those scenes).
- **R2 (C5): say when the 24 hours starts.**
  - On screen, S4: add the chip "AFTER THE SNOW STOPS", as on S1a and S2a.
  - Narration line 4: "Usually yours, within twenty-four hours after the snow stops."
- Update C2, C3 and C5 in the claims table and the on-screen text list to match.

## Condition before posting
Re-read the newest Environment Canada issue right before scheduling; the one used is from 14:14. If Sunday night no longer says snow, the hook, S0b, caption and thumbnail chip must change.

## Optional
- **O1** Length: the playbook (section 3) asks for a mid-video "Follow @calgaryinsight" pop-up on videos over 25 s. At about 27 s this applies, and the package lists none. It is not an end card or Subscribe prompt. Section 12 also sets 15-25 s for this series, and R1 and R2 add about 8 words to the current 63.
- **O2** C6 wording: ramps at Stoney and Deerfoot interchanges, and highways at the edges (Hwy 1, Hwy 2, Hwy 2A), are drawn as dark "City-owned" streets. I did not verify who maintains them. Avoid close-ups there, or loosen the wording.
- **O3** C6 says "rows updated Dec 18, 2026" for both datasets. That is right for the priority routes; the street centrelines were updated Dec 2 (Dec 1 evening, Calgary time).
- **O4** Caption: "Sunday night" instead of "tomorrow night", since it will be seen after tonight.
- **O5** Keep the plow dots on S1b and S2b clearly decorative. The City has a separate real-time Road Conditions map, and they could read as live plow positions.
- **O6** C7: cite the City FAQ, which names Deerfoot, Stoney and Tsuut'ina Trail directly.
- **O7** Add an audit history section to the package.

## Other checks
- Factual sentences missing from the claims table: none.
- Numbers in words match the figures: eighteen/18, thirty-six/36, twenty-four/24. No "a.m." or "p.m." in the narration.
- Caption: no figures; hook, question, calgaryinsight.ca line and 4 hashtags present.
- Tone neutral, closing question not leading, Hassan's name not present.
- No end card, Subscribe prompt or spoken site line, as required for this length.
- No earlier plow, snow-clearing or sidewalk topic found in log.json; the Dec 18 reel was kind 3, as stated.
- Nothing is rendered yet, so on-screen text and the thumbnail were checked as written only.

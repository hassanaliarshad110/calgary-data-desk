# Audit round 1: 2026-12-19 Calgary Right Now, "Is your street on the plow map?"

Independent audit, Sat Dec 19, 2026, about 15:30 Calgary time. Package: packages/2026-12-19-RIGHTNOW-plow-map.md.
Nothing has been rendered (no scene.js, stills or thumbnail file), so on-screen text and thumbnail were checked as written in the package only.

## Verdict: NOT APPROVED (2 required fixes, both wording)
No figure, date, road name or label is wrong. C2, C3 and C5 fail on wording that drops a qualifier the source gives.

## What I could open
| Source | Result |
|---|---|
| calgary.ca Priority Snow Plan | Opened live (the tool returned a paraphrase). It agrees with evidence/plan.txt, which I used for exact wording |
| weather.gc.ca Calgary page | Opened, but STALE (stored copy from Oct 27, 2026). Used evidence/citypage.xml instead |
| alberta.ca/calgary-ring-road | Opened (copy stored Dec 19). Lists maintenance phone numbers by ring-road segment; does not mention who maintains Deerfoot |
| calgary.ca snow-ice-faqs | NOT opened (permission prompt unanswered). Used evidence/faq.txt |
| data.calgary.ca API 4v8s-3kss, /d/4v8s-3kss, /d/4dx8-rtm5, /d/surr-xmvs | NOT opened (same reason). Used ds_meta.json, streets_meta.json, the raw geometry and the repo's copy of the community boundaries |
| calgaryinsight.ca/communities/ | Not tried, as instructed. Checked web/seo_pages.py |

The evidence files were fetched by the production run at 15:18-15:20 today (logs show HTTP 200). For the sources I could not open, this audit is not independent of those fetches.

## Claims
| # | Claim | Source actually checked | Verdict | Note |
|---|---|---|---|---|
| C1 | Snow forecast tomorrow night / SUN NIGHT, DEC 20 / issued Sat Dec 19 | citypage.xml | PASS | Issued 14:14 ABT Dec 19. "Sunday night: Snow. Low minus 11." Dec 20 is a Sunday. Worded as a forecast everywhere. Subject to the recheck below |
| C2 | Gold first, busiest roads, within eighteen hours after the snow stops | Plan page (live) + plan.txt; ds_meta.json | FAIL (wording) | Figures are right: 0-18 hours after snowfall stop time. The City calls it a "Snow Clearing Commitment" under its Priority Snow Plan; the script states it as an outcome. See R1 |
| C3 | Blue next, by thirty-six hours, bus routes and major community roads | same | FAIL (wording) | Figures and route types are right (18-36 hours). Same issue, see R1 |
| C4 | City doesn't typically clear residential streets / RUTS LEVELLED AS NEEDED / caption | Plan page (live) + plan.txt; faq.txt | PASS | "The City does not typically clear snow from residential streets"; "Levelling ruts in residential areas as needed." |
| C5 | Sidewalk beside your property usually yours, within twenty-four hours | Plan page (live) + plan.txt; faq.txt; status.txt | FAIL (incomplete) | 24 hours and "usually" are right ("typically responsible"). The start of the clock is missing: "within 24 hours of snowfall stop time". See R2 |
| C6 | Gold = Priority 1, blue = Priority 2, dark = neither | routes.geojson.gz, st0.json.gz, build_data.py, snowmap.js | PASS | Two features, priority 1 (1,583 km) and 2 (1,300 km); snowmap.js carries 1,581 and 1,297 km. Priority rows updated Dec 18; street centrelines Dec 2. See O3, O4 |
| C7 | PURPLE = THE PROVINCE'S (DEERFOOT, STONEY) | Plan page (live) + plan.txt; faq.txt; geometry | PASS | "maintained by the Province". The FAQ also names Tsuut'ina Trail. Only 2.75 of 485 km of the purple layer lies on Priority 1 (crossings). See O5 |
| C8 | DOWNTOWN, MEMORIAL DR, MACLEOD TR gold; ACADIA DR blue; TUSCANY | geometry sampled every 25 m or so; plan.txt | PASS | Table below |
| C9 | YouTube title; caption order | as C2, C3 | PASS | Order only, no hours promised |
| C10 | /communities/ page | web/seo_pages.py lines 316-322 | PASS (code only) | The script writes communities/index.html and one page per community. Live page not confirmed |
| C11 | Your street: gold, blue or dark? | n/a | PASS | Neutral question, not a fact |

### Geometry check (share of centreline length within 12 m of a priority route)
| Place | Priority 1 | Priority 2 | Neither |
|---|---|---|---|
| Memorial Dr, whole / core | 89% / 96% | 1% / 0 | 11% / 4% |
| Macleod Tr, whole / core | 88% / 98% | 0 | 12% / 2% |
| Downtown core (box) | 78% | 10% | 11% |
| Acadia Dr | 5% | 94% | 1% |
| Tuscany, all City streets (community boundary) | 3% | 31% | 66% |
| Tuscany, residential streets only | 0% | 1% | 99% (34.5 km) |

## Required fixes
- **R1 (C2, C3): say the hours are the City's plan.** Nothing in S0-S2 says so; "Priority Snow Plan" first appears in the S3-S4 source line.
  - Narration line 1, suggested: "In the City's plan, gold goes first: the busiest roads, within eighteen hours after the snow stops." Line 2 can then stay.
  - On screen, S1a and S2a: add a chip such as "CITY'S PLAN", or add "City of Calgary · Priority Snow Plan" to the source line.
- **R2 (C5): say when the 24 hours starts.** S1a and S2a carry "AFTER THE SNOW STOPS"; S4 does not, and neither does line 4.
  - On screen, S4: add the chip "AFTER THE SNOW STOPS".
  - Narration line 4, suggested: "Usually yours, within twenty-four hours after the snow stops."

Update the claims table to match the new wording.

## Condition before posting (already planned in C1)
Re-read the newest Environment Canada issue right before scheduling. If Sunday night no longer says snow, the hook, S0b, caption and thumbnail chip must change. Also update "issued" if the day changes.

## Optional
- **O1** Caption: "Sunday night" instead of "tomorrow night". The caption has no date, and the post will be seen after tonight.
- **O2** The plow dots on S1b and S2b could read as live plow positions. Keep them clearly decorative.
- **O3** Other provincial highways at the edges (Hwy 1 west, Hwy 2/2A south) are drawn dark, not purple, though purple is keyed to the Province. Crop, leave out or colour them. I did not verify who maintains each one.
- **O4** C6 says "rows updated Dec 18" for both datasets; the street centrelines are Dec 2. Also, build_data.py keeps "Corporate" streets, which in this dataset includes Deerfoot and Stoney, so "City-owned" is loose. Table wording only.
- **O5** C7: cite the City FAQ in place of, or beside, the alberta.ca page. The FAQ covers Deerfoot, Stoney and Tsuut'ina Trail directly.
- **O6** The on-screen hook is 7 words: within section 0b (3-7), over section 12 (3-6).

## Other checks
- Factual sentences missing from the claims table: none found.
- Numbers in words: eighteen/18, thirty-six/36, twenty-four/24 all match. No "a.m." or "p.m." in the narration.
- Caption: no figures. Hook, question, calgaryinsight.ca line and 4 hashtags present.
- Hook, closing question and calgaryinsight.ca on screen: present. No end card, as the length rule requires.
- Tone: neutral; the residential line follows the City's own wording and S3 adds the ruts. Closing question is not leading.
- Hassan's name: not present. Narration is 63 words, about 25 s at the playbook pace; R1 and R2 add about 8.

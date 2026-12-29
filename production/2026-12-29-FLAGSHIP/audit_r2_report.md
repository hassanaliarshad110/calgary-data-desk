# Independent fact audit, round 2: 2026-12-29 FLAGSHIP ("Where the straight streets end")

Auditor: independent; read only `audit_input_r2.md` from the repo. Every source checked on 2026-12-29.

## How the sources were checked
- Fetched directly with curl: Everyday Tourist (HTTP 200 after one 429 retry), U of C SAPL Middle Ring PDF (200, read with pdftotext), Corbet "Calgary's Mount Royal: A Garden Suburb" PDF on calgary.ca (200, read with pdftotext), Scarboro history page (200), Heritage Inspires YYC Mount Royal page (200), Heritage Calgary Mawson blog (200), and data.calgary.ca metadata and SODA queries for 4dx8-rtm5 and surr-xmvs (200).
- **Live 404s:** `heritagecalgary.ca/heritage-calgary-blog/subdivisions` and `heritagecalgary.ca/s/Mount-Royal-Walking-Tour-web-jwzc.pdf` both return HTTP 404 live. A stored copy of each loaded through WebFetch, and the quoted text is in them (details below). Under the audit rules a stored copy that loads counts as loading. Each claim that uses them is also backed by a live source.
- Data checks: 4dx8-rtm5 is "Street Centreline" (The City of Calgary). `count(*)` grouped by built_status gives **Built = 120,627**, matching C18. surr-xmvs ("Community District Boundaries") has the polygons `UPPER MOUNT ROYAL`, `LOWER MOUNT ROYAL`, `SCARBORO` and `SCARBORO/SUNALTA WEST` (the last one is classed 1950s). The input says only UPPER MOUNT ROYAL and SCARBORO are highlighted, which is correct.

## Claims table

| # | verdict | what the source says | fix |
|---|---|---|---|
| C1 | PASS | Everyday Tourist: "its downtown, City Centre and established communities (i.e. those built before 1960) are mostly based on a grid". Street Centreline geometry exists as cited (120,627 built segments). | none |
| C2 | PASS (interpretation, worded as "a clue") | ET: "established communities (i.e. those built before 1960) are mostly based on a grid"; "Calgary's post-1960 suburbs are full of curved street and cul-de -sacs". SAPL slide "Zoning Map - 1934": "for the first 75 years, Calgary spread block by block in a grid pattern". | none |
| C3 | PASS (stored copy; live URL 404) | Heritage Calgary "subdivisions": "In 1884 when the CPR surveyors were laying out streets and avenues, real estate activity became feverish". | none required. Optional: replace with a live URL. |
| C4 | PASS | Corbet p. 1: the Dominion Land Survey "surveyed the entire prairie region, from Manitoba to the Rocky Mountains, into square townships. This grid spatial pattern was rigidly applied, regardless of the topography"; CPR townsite plans "were all of a grid configuration". | none |
| C5 | PASS | SAPL: "for the first 75 years, Calgary spread block by block in a grid pattern". "About seventy-five" = 75. | none |
| C6 | PASS | Corbet p. 1: the company "departed so dramatically from the grid system when it came to development of its residential subdivisions in the south west area of the city"; Scarboro "was also designed by the CPR". ET: "Two exceptions are Mount Royal and Scarboro". | none |
| C7 | PASS | Walking Tour (stored copy): "The Mount Royal neighbourhoods were founded by Canadian Pacific Railway between 1910 and 1911." Scarboro page: "Scarboro's design was commissioned by Canadian Pacific Railway (CPR)". Corbet independently confirms CPR for both. | none |
| C8 | PASS | Scarboro: "planned … from 1909 to 1910"; designer "John Charles Olmsted … of the famous Olmsted Brothers firm of Brookline, Mass."; "CPR retained the Olmsted Brothers firm … in Bridgeland, Mount Royal, and Scarboro". Walking Tour (stored): Doupe "contracted the Olmsted Brothers of Brookline, Massachusetts". Corbet: "Doupe sought the advice of Olmstead Bros. in Brookline, Massachusetts in this final plan" (South Mount Royal, 1911; Olmsted advised on re-subdivision in November 1910). Heritage Inspires: "American design firm". "Around 1910", "plan Scarboro" and "help plan Mount Royal" all match. (ET wrongly calls the firm "New York City-based", but the video does not use ET for this point.) | none |
| C9 | PASS | surr-xmvs has `UPPER MOUNT ROYAL` and `SCARBORO`. Heritage Inspires: Lower Mount Royal is "on flat terrain" and about half of the 1906 plan was a grid, so highlighting only Upper Mount Royal is correct. | none |
| C10 | PASS | Walking Tour (stored): "followed the natural topographical contours of the area", "gracefully curving streets". Scarboro: "Curvilinear streets trace the contours of the land". Corbet: "the streets followed the contours of the topography". Heritage Inspires: "streets laid out in gracious curves following the area's natural topography". "Follow the hills" is a fair plain-language version. | none |
| C11 | PASS | Mawson blog: "On February 4, 1913, The City of Calgary decided to hire Mawson to prepare a plan for the city's future development." Also: "a British town planner and landscape architect". | none |
| C12 | PASS | Mawson blog: "He was fond of boulevards and curvilinear streets rather than the predominant grid-iron pattern." Subdivisions (stored): his plan "made use of curved and diagonal streets rather than the grid system we are familiar with". | none |
| C13 | PASS | Mawson blog: "The First World War brought the city's early population and economic boom to an end, along with the funding required to realize Mawson's grand vision". Subdivisions (stored): "The war arrived in August of 1914 and Mawson's plan never went further". "Calgary almost went further" is fair framing: the City commissioned a city-wide plan built on curving streets. | none |
| C14 | PASS | SAPL slide "Suburban expansion post WW2": "period of prosperity", "population boom", "huge surge in car ownership", "adoption of 'modern' planning techniques". | none (see observation 2) |
| C15 | PASS | SAPL "Middle Ring Neighbourhood Characteristics": "'Neighbourhood unit' planning module defined as the area served by the average elementary school (Perry, 1929)"; "Warped grid and crescents block pattern organized around a central school and recreation fields". Slide "The Middle Ring": "neighbourhoods developed between the 1950s and 1970s". "Bent streets" matches "warped grid". | none |
| C16 | PASS | ET: "Calgary's post-1960 suburbs are full of curved street and cul-de -sacs." | none required. Clerical: the claims table puts this quote in the section "Grid & Infill Development", but it is in "Calgary's Grid vs Curved". The Grid & Infill section has a similar line: "post-1960s suburbs with their irregular pie-shaped lots, curved streets and cul-de-sacs". |
| C17 | PASS (attributed opinion) | ET, "Curvilinear Street Bad For Transit": "Neil McKendrick, a retired City of Calgary Transit Planner"; "non-grid neighbourhoods allow developers to create more saleable land since there is less land devoted to roadways and alleys". The quote card's ellipsis stands for "since there is", which keeps the meaning. The narration attributes it ("says") and "also" correctly signals one reason among several he gives. | none |
| C18 | PASS (data + method note) | 4dx8-rtm5 is "Street Centreline", attributed to The City of Calgary. A live SODA count gives built_status "Built" = 120,627. The colour rule is the producer's own stated geometry test, in metric. | none |
| C19 | PASS | Neutral two-option question; it does not lead. | none |

## Flags (checked against every category in the brief)

**No blocking flags.**

- Factual sentences missing from the claims table: none. Every narration line (L0 to L13), every on-screen fact chip or stamp, and every factual caption or description sentence maps to C1 to C19. The caption line "after the Second World War new suburbs filled with crescents and cul-de-sacs" is covered by C14 to C16. The description line "most of Calgary's older inner-city streets a straight grid" is covered by C1 ("downtown, City Centre and established communities … mostly based on a grid"). Map and relief credits are attributions, not claims.
- Numbers in words against figures: all match (eighteen eighty-four = 1884, seventy-five = 75, nineteen ten = 1910, nineteen thirteen = 1913, nineteen sixty = 1960).
- Mismatched periods or places: none. "Around 1910" covers both Scarboro (1909 to 1910) and the Mount Royal Olmsted work (November 1910 to 1911). About 75 years of grid lines up with the roughly 1960 break and the 1950s start of the middle ring. Only the correct polygons are highlighted.
- Opinions stated as fact: none. L1 is hedged ("a clue"), L13 is attributed by name and role, and "big exception" and "big change" are mild framing that the sources support.
- Correlation as cause: none asserted (see observation 2).
- Hook paid off: yes. The L0 map hook ("where the streets stop being straight") is paid off by the map and the L4, L11 and L12 story. The L1 "clue" is paid off by L4 and L12.
- Partisan or unfair content: none.
- Leading closing question: no. Q and C are neutral.
- Opening hook, closing question and visual hook: all present (L0 spoken by 0.3 s, kinetic text at frame 0, Q + C, closer with calgaryinsight.ca).
- Numbers in captions: none. The only digits in sections 6 and 7 are the "0:00" chapter timestamp in the YouTube widescreen description, which the series rules allow. "Second World War" is a proper name, not a figure.
- Mention of Hassan: none in the narration, on-screen text, captions, titles, tags or descriptions. The only occurrence is the series-rule line of the audit input itself.

## Observations (non-blocking; recommended housekeeping)
1. Two cited URLs return 404 live: the Heritage Calgary "subdivisions" blog and the Mount Royal Walking Tour PDF. Stored copies load and contain the quoted text, so C3, C7, C8, C10, C12 and C13 pass under the audit rules. Every point except the C3 wording "1884 … CPR surveyors … streets and avenues" also has a live source (Corbet, Scarboro, Heritage Inspires, Mawson blog). If a live replacement for C3 can be found before publishing, swap it in.
2. L10 ("The big change came after the Second World War, with a huge surge in car ownership") puts the street-pattern change next to the rise in cars. "With" signals that they happened together, not that one caused the other, and the source lists car ownership as one condition of post-war suburban growth. This is acceptable as worded. Do not reword it to "because of".
3. C16 "where" field: correct the section name to "Calgary's Grid vs Curved" (see table).
4. calgaryinsight.ca/communities/ (the caption and description link) returns HTTP 200.

## Final verdict: **APPROVED**

All 19 claims pass, and nothing in the flag categories was found. No fixes are required. The three observations above are optional housekeeping.

# 2026-12-12 · YTLONG · Calgary Facts Most Locals Don't Know: 8 Surprising Stories (Vol. 1)

**Status: BLOCKED BY AUDIT GATE (not narrated, not rendered, not posted).** Every source page refused to open in this unattended run: all 32 page fetches came back "PROVENANCE_REQUIRED" (a permission prompt went unanswered), so the sources could not be re-opened today and the independent fact audit could not run. Script, claims table and YouTube package below are ready for a re-run once page fetching is approved.

Section 13 YouTube long video, volume 1. YouTube only (type video, 1920x1080), never Facebook or Instagram.

## 1. Story choice (Metricool, Nov 28 – Dec 12, 2026; Facebook reels FBRE10 views; Instagram reels returned one row only)
Ranked in code by Facebook + Instagram reel views. Excluded: The Lost Capital (stopped Dec 8), news/moments (chinook moment, Glenbow, police budget), On This Day, process/electoral-map stories, the downtown time-lapse (no single fact to retell). All eight picked stories have audit APPROVED in log.json and none was used in an earlier YTLONG volume (this is volume 1).

| Ch | Story | Original | FB views | Audit |
|---|---|---|---|---|
| 1 | The Bow ends up in Hudson Bay | 2026-12-05 PM | 144,411 | APPROVED (1) |
| 2 | Chinook Centre was a drive-in | 2026-11-28 PM | 30,356 | APPROVED (1) |
| 3 | Big Rock came from Jasper | 2026-12-04 PM | 49,266 | APPROVED (2) |
| 4 | Lake Bonavista used to be prairie | 2026-12-03 PM | 17,558 | APPROVED (2) |
| 5 | Soldiers made the Signal Hill numbers | 2026-12-10 PM | 10,383 | APPROVED (2) |
| 6 | The Red Mile | 2026-12-06 PM | 11,962 | APPROVED (1) |
| 7 | Calgary's zoo is on an island | 2026-12-05 FLAGSHIP | 41,375 | APPROVED (2) |
| 8 | Nose Hill was almost a suburb | 2026-12-01 FLAGSHIP | 34,069 | APPROVED (2) |
Reserve: Centre Street Bridge lions (2026-12-02 PM, 8,619), Lougheed House (2026-11-27 PM, 7,117 + 1,476 IG).
Order: strongest story first (pays off the hook at once), flagships last to hold watch time.

## 2. Promise, title, hook
- Promise: things most Calgarians don't know about their city and the land around it (Big Rock is near Okotoks, so the title says "Calgary Facts", not "About Their City").
- YouTube title (86 chars): `Calgary Facts Most Locals Don't Know: 8 Surprising Stories (Vol. 1) | Calgary Insight`
- Frame-0 hook (0–2 s): night map of Calgary with the Bow glowing, line racing north-east off the frame toward Hudson Bay; on screen "8 THINGS MOST CALGARIANS DON'T KNOW" + "This river ends up in Hudson Bay"; voice by 0.3 s: "The river through Calgary ends up in Hudson Bay."
- Counter chip on every chapter: "HOW MANY DID YOU KNOW? n/8".

## 3. Narration (50 lines, ~750 words, est. 5:50–6:20 with chapter cards; Kokoro af_heart, studio-probe lane)
Exact lines are in `production/2026-12-12-YTLONG-calgary-facts-vol-1/lines.json` (narration_check.py: OK, 50 lines). Chapter starts: line 2 (1), 6 (2), 11 (3), 16 (4), 21 (5), 27 (6), 32 (7), 40 (8); close 48–49.
Names: Banff, Saskatchewan, Macleod Trail, Okotoks (voice list); Bonavista (checked); Sarcee (checked); Oldman, Nelson, Lake Winnipeg, Manitoba, Jasper, Vancouver, Saint George, Zoolights, John Laurie, Blackfoot (plain; to check in asr_report after voicing).
If the run time comes in under 6:00 after voicing, add the reserve story (Centre Street lions, audited claims only) as chapter 9.

## 4. YouTube package
**Description:**
```
The Bow River's water ends up in Hudson Bay, Chinook Centre was a drive-in, and Big Rock rode a glacier from Jasper to near Okotoks.
Plus Lake Bonavista, the Signal Hill numbers, the Red Mile, the zoo's island and how Nose Hill was saved.

More Calgary stories, studies and analysis: https://calgaryinsight.ca/visit/explore/?utm_source=youtube&utm_medium=social&utm_campaign=youtube_long

Chapters (fill from measured durs.json after voicing)
0:00 The river that ends in Hudson Bay
… 1 Where the Bow River goes
… 2 Chinook Centre was a drive-in
… 3 Big Rock came from Jasper
… 4 Lake Bonavista used to be prairie
… 5 Soldiers made the Signal Hill numbers
… 6 How the Red Mile got its name
… 7 Calgary's zoo is on an island
… 8 Nose Hill was almost a suburb
… How many did you know?

Sources: every URL in the claims table below (one per line).

#CalgaryInsight
```
**Tags (14):** Calgary facts, Calgary history, things to know about Calgary, Calgary fun facts, Bow River, Hudson Bay, Chinook Centre, Big Rock Okotoks, Lake Bonavista, Battalion Park, Red Mile, Calgary Zoo, Nose Hill Park, CalgaryInsight
**Post:** Metricool blogId 7089421, provider youtube only, type video, public, madeForKids false, isAiGeneratedContent false, category EDUCATION, 15:00 America/Edmonton (or section 7 fallback), videoThumbnailUrl = 1280x720 thumb (Bow/Hudson Bay map, hook "8 THINGS YOU DIDN'T KNOW", number badge "8").

## 5. Production plan (motion engine, 1920x1080, not started: blocked at the audit gate)
None of the eight scene.js files supports `--param format=wide` (the two flagships support `cut=wide`, the six fun facts are vertical only), so the film is rebuilt as one widescreen scene.js from these audited packages: chapter card per story (number, title, counter chip), map scenes from motion/geo/calgary_base.json (Bow/Elbow, Chinook Centre on Macleod Trail, Lake Bonavista, Battalion Park, 17 Avenue SW, St. George's Island, Nose Hill) credited "Map data © OpenStreetMap contributors · City of Calgary Open Data"; schematic maps (Bow → Hudson Bay, Jasper → Okotoks) labelled schematic; drawn illustrations (drive-in, glacier rock, stone numerals, Red Mile crowd, flood gauge) labelled illustration; burned-in captions; story music bed + cues ducked, -14 LUFS; end card (video over 2:00) with Comment / Follow + Subscribe / calgaryinsight.ca.

## 6. Claims table (every narrated line; to be re-checked from the sources by the independent auditor)
All claims below were APPROVED in each story's earlier audit (audits/<date>-<slot>.md). They were NOT re-opened today (fetch blocked), so they are unverified for this run.

| # | Line | Claim as worded | Label | Source URL(s) | Where (from the original audited package) |
|---|---|---|---|---|---|
| 1 | 0, 5 | The river through Calgary ends up in Hudson Bay | fact | https://thecanadianencyclopedia.ca/en/article/bow-river ; https://thecanadianencyclopedia.ca/en/article/south-saskatchewan-river | Bow River: "which ultimately flows into Hudson Bay"; SSR: "ultimately discharging to Hudson Bay" |
| 2 | 1, 48 | "eight things most Calgarians don't know" | framing / interpretation | — | promise of the video, not a statistic |
| 3 | 2 | The Bow begins in Banff National Park, fed by a glacier | fact | https://thecanadianencyclopedia.ca/en/article/bow-river | "begins at Bow Lake. It's fed by the Bow Glacier in Banff National Park" |
| 4 | 3 | It flows through Calgary; past the city it joins the Oldman to form the South Saskatchewan | fact | https://thecanadianencyclopedia.ca/en/article/bow-river ; https://thecanadianencyclopedia.ca/en/article/south-saskatchewan-river | "through Calgary"; "formed by the junction of the Bow and Oldman rivers" |
| 5 | 4 | The water crosses Saskatchewan and Manitoba to Lake Winnipeg | fact | https://thecanadianencyclopedia.ca/en/article/saskatchewan-river ; https://www.britannica.com/place/Saskatchewan-River | across the Saskatchewan-Manitoba border into Cedar Lake; "to enter Lake Winnipeg (Manitoba) via Cedar Lake" |
| 6 | 5 | The Nelson River carries it to Hudson Bay | fact | https://prod-front.thecanadianencyclopedia.ca/en/article/lake-winnipeg ; https://thecanadianencyclopedia.ca/en/article/drainage-basin | "discharges its waters into the Nelson River, which flows to Hudson Bay" |
| 7 | 6, 9 | This Calgary mall (Chinook Centre) was once a drive-in movie theatre; opened in 1960 on that spot | fact | https://dailyhive.com/calgary/calgary-chinook-drive-in-theatre ; https://en.wikipedia.org/wiki/Chinook_Centre ; https://cinematreasures.org/theaters/36063 | Wikipedia: first section opened August 16 (1960) "on the site of the Chinook Drive-In Theatre"; Cinema Treasures: "built on the site" |
| 8 | 7 | 1949, Chinook Drive-In opened on Macleod Trail, room for hundreds of cars | fact | https://dailyhive.com/calgary/calgary-chinook-drive-in-theatre ; https://cinematreasures.org/theaters/36063 | "opened on May 12, 1949", "along MacLeod Trail", 650 / 600 cars |
| 9 | 8 | Last movie 1958; six days later torn down | fact | same | Sept 13, 1958 final screening; demolished Sept 19, 1958 ("only six days later") |
| 10 | 10 | The mall's site also took in a neighbouring drive-in and a driving range | fact | https://en.wikipedia.org/wiki/Chinook_Centre | "on the site of the Chinook Drive-In Theatre and the adjacent Skyline drive-in and driving range" |
| 11 | 11 | Big Rock, near Okotoks, came from Jasper | fact | https://www.alberta.ca/okotoks-erratic-big-rock ; https://alberta.preserve.ucalgary.ca/sites/okotoks-erratic-big-rock/ | "originally part of a mountain formation in what is now Jasper National Park"; "just west of the Town of Okotoks" |
| 12 | 12 | About the size of a three-storey apartment building | fact | https://www.alberta.ca/okotoks-erratic-big-rock | "about 9-metres tall, 41-metres long and 18-metres wide, or about the size of a 3-storey apartment building" |
| 13 | 13 | About 16,500 tonnes | fact | https://www.alberta.ca/okotoks-erratic-big-rock | "The 16,500-tonne (18,200-ton) boulder" |
| 14 | 14 | In the last ice age a rockslide dropped it onto a glacier | fact | https://www.alberta.ca/okotoks-erratic-big-rock | "Big scree" section |
| 15 | 15 | Ice carried it nearly 400 km, left it on the prairie | estimate (distance) / fact | https://alberta.preserve.ucalgary.ca/sites/okotoks-erratic-big-rock/ ; https://www.alberta.ca/okotoks-erratic-big-rock | "estimated ... nearly 400km"; deposited across the prairies as the glacier retreated |
| 16 | 16 | This Calgary lake used to be prairie | fact | https://avenuecalgary.com/calgarys-best-neighbourhoods-2022/best-lake-community ; https://en.wikipedia.org/wiki/Lake_Bonavista,_Calgary | "What used to be prairies in the 1960s"; "originally flat treeless prairie" |
| 17 | 17 | Human-made; finished in 1968 | fact | https://www.creb.com/News/CREBNow/2017/June/the_good_life_by_the_lakeside/ ; https://creb.com/News/CREBNow/five-things-you-might-not-know-about-calgary-and-area-lakes | "finished in 1968 by Keith Construction"; "Completed in 1968" |
| 18 | 18 | Calgary's first lake community; Canada's first built around a man-made lake | fact | same CREB 2017 | "Calgary's first lake community"; "Canada's first development built around a manmade lake" |
| 19 | 19 | The story goes: dug without all the permits, filled from nearby Fish Creek | reported anecdote | https://creb.com/News/CREBNow/five-things-you-might-not-know-about-calgary-and-area-lakes | "The story goes that not only was the lake dug without all the necessary permits ..." |
| 20 | 20 | The community borders Fish Creek Provincial Park to the south | fact | https://www.creb.com/News/CREBNow/2017/June/the_good_life_by_the_lakeside/ | "borders on Fish Creek Provincial Park to the south" |
| 21 | 21 | Giant white numbers on a hill in southwest Calgary were made by soldiers | fact | https://calgary.ca/parks/battalion-park.html ; https://www.parks.canada.ca/culture/designation/evenement-event/sarcee-camp | "hillside of the Signal Hill community in southwest Calgary"; "soldiers from Sarcee Camp constructed large-scale rock markers" |
| 22 | 22 | During the First World War they trained nearby at Sarcee Camp | fact | https://www.parks.canada.ca/culture/designation/evenement-event/sarcee-camp | "First World War training at Sarcee Camp"; "nearby hillside" |
| 23 | 23 | Hauled thousands of stones up the hill in sacks; spelled out battalion numbers | fact | https://calgary.ca/parks/battalion-park.html | "hauled 16,000 stones in sacks onto the hill" (VAC: more than 20,000) |
| 24 | 24 | Numbers 137, 113, 151 and 51; stones placed 1915 and 1916 | fact | https://calgary.ca/parks/battalion-park.html ; https://www.veterans.gc.ca/en/node/158362 | "the numbers 137, 113, 151, and 51"; "created ... during 1915 and 1916" |
| 25 | 25 | One original number and several recreated ones, in Battalion Park | fact | https://www.parks.canada.ca/culture/designation/evenement-event/sarcee-camp | "One original rock numeral and several other recreated numbers are still found nearby today at Calgary's Battalion Park." |
| 26 | 27, 29 | Fans named 17 Avenue SW the Red Mile, after the sea of red jerseys | fact | https://en.wikipedia.org/wiki/Red_Mile ; https://globalnews.ca/news/10379980/calgary-flames-red-mile-anniversary | "a stretch of 17 Avenue SW"; "The sea of red jerseys ... is how the Red Mile got its name." |
| 27 | 28 | 2004, Flames knocked out Vancouver; fans poured onto 17 Avenue SW | fact | https://globalnews.ca/news/10379980/calgary-flames-red-mile-anniversary | "knocked the Vancouver Canucks out in Round 1"; "filed out of bars along 17th Avenue Southwest" |
| 28 | 29 | Tens of thousands strong | fact | same; https://en.wikipedia.org/wiki/Red_Mile | "grew to tens of thousands of people"; "upwards of 55,000 fans" |
| 29 | 30 | One win short of the Stanley Cup; the name stuck | fact | https://en.wikipedia.org/wiki/Red_Mile ; https://amp.cbc.ca/news/canada/calgary/throwback-thursday-2004-flames-fever-1.3034394 | lost the Final to Tampa Bay in seven games (Game 7, 2–1) |
| 30 | 31 | Fans came back to the Red Mile in 2006 and 2022 | fact | https://en.wikipedia.org/wiki/Red_Mile | 2006 Game 1 "over 10,000 fans packed the Red Mile"; 2022 "once again returned to the Red Mile" |
| 31 | 32 | Calgary's zoo is on an island in the Bow | fact | https://calgaryzoo.com/?p=15201 ; https://www.calgary.ca/content/dam/www/csps/parks/documents/history/parks-100-book.pdf | "Situated on St. George Island" |
| 32 | 33 | 1890, the Town leased three river islands from the federal government, named the lower one for Saint George | fact | parks-100-book.pdf | p.23 and timeline |
| 33 | 34 | 1917, two deer penned on the island; start of an animal park | fact | https://dailyhive.com/calgary/calgary-st-georges-island-history-zoo ; https://calgaryheritage.org/wp/the-calgary-zoo-past-and-present/ | "two deer were corralled"; "An animal park popped up in 1917" |
| 34 | 35 | 1929, Calgary Zoological Society founded; became the Calgary Zoo | fact | https://www.calgaryzoo.com/wp-content/uploads/2026/05/SOC-Financial-Statements-2025-Final-Signed.pdf ; https://calgaryheritage.org/wp/the-calgary-zoo-past-and-present/ | incorporated Jan 9, 1929; "became the Calgary Zoo in 1929" |
| 35 | 36 | June 2013, river rose; more than a hundred animals moved off in hours | fact | https://www.theglobeandmail.com/news/national/calgary-zoo-animals-torn-out-of-their-home/article12796852/ ; https://www.canadahelps.org/en/giving-life/featured-series/crisis-in-calgary-a-zoo-underwater/ | 160 animals over ~10 hours; 158 animals |
| 36 | 37 | Water reached four metres in low-lying areas; a young hippo roamed the building | fact | Globe and Mail (above) | "as high as four metres in low-lying areas"; young bull Lobi |
| 37 | 38 | About $50 million damage; fully reopened late November | fact | https://amp.cbc.ca/lite/story/1.2443719 ; https://globalnews.ca/news/990885/calgary-zoo-set-to-reopen-after-flooding | "$50 million in damage"; fully reopened Nov 28, 2013 |
| 38 | 39 | This season Zoolights celebrates its 30th anniversary | fact (2026-27 season) | https://www.calgaryzoo.com/zoolights/ | "celebrating its 30th anniversary"; runs Nov 13, 2026 – Jan 3, 2027 |
| 39 | 40, 47 | This hill was almost a suburb; now a park surrounded by twelve communities | interpretation / fact | https://www-prd.calgary.ca/content/dam/www/csps/parks/documents/programs/school-programs/nose-hill-park-kit.pdf ; https://www.calgary.ca/csps/parks/locations/nw-parks/nose-hill-park.html | "much of the park was destined for residential development"; "surrounded by 12 residential communities" |
| 40 | 41 | More than 11 km²; largest City of Calgary park | fact | https://www.calgary.ca/csps/parks/locations/nw-parks/nose-hill-park.html ; https://www.calgary.ca/parks-rec-programs/at-home/park-of-the-week-nose-hill.html | "covers over 11 square kilometres"; "the largest City of Calgary park" |
| 41 | 42 | Blackfoot Confederacy landmark sign; Blackfoot name means Look Out Hill | fact | https://www.calgary.ca/content/dam/www/csps/parks/documents/locations/nose-hill-park-landmark-interpretive-sign.pdf | "Ootssapi'tomowa (Look Out Hill), also known as Nose Hill" |
| 42 | 43 | Much of the land privately owned; 1972 Council turned down a plan to develop it | fact | https://fonhs.org/xhistory.html ; https://www.edgemont.ab.ca/back-in-the-day-nose-hill-park/ | 1972: "City Council turned down the development proposal" |
| 43 | 44 | 1979, landowners asked to rezone land on the hill | fact | https://fonhs.org/xhistory.html | 1979 "proposed a zoning reclassification" |
| 44 | 45 | Thousands signed a petition, marched along John Laurie Boulevard; Council voted against any rezoning | fact | https://fonhs.org/xhistory.html ; https://www.edgemont.ab.ca/back-in-the-day-nose-hill-park/ | "over 5,000 signatures"; "march along John Laurie Blvd"; "voted against any rezoning" |
| 45 | 46 | 1989, City and Province shared the cost of buying the land; public land | fact | https://fonhs.org/xhistory.html ; https://www.creb.com/News/CREBNow/2018/January/an_uphill_battle/ | "shared the cost of the $26.6 million dollar purchase from the landowners" |
| Q | 26, 48 | "How many have you known so far?" / "how many ... did you already know? ... which one surprised you most?" | question | — | neutral, not a claim |
| CTA | 49 | Subscribe line + calgaryinsight.ca | CTA | — | — |

## 7. Audit
Not run. The independent auditor must re-open every source URL; in this run no page could be opened (fetch permission prompt unanswered), so the gate cannot pass. See audits/2026-12-12-YTLONG.md.

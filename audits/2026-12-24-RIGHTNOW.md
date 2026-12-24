# Fact audit, round 2: 2026-12-24 RIGHTNOW, Christmas tree drop-off
Auditor: independent; did not write the package. Round 2 was triggered by the changed caption sentence.
Audited sections: Narration, On-screen text, Instagram caption, YouTube, First comment, Thumbnail, Claims table.
Date of audit: Thu Dec 24, 2026 (Calgary).

## Sources re-opened today (curl)
| Source | Result |
|---|---|
| https://www.calgary.ca/waste/residential/christmas-tree-composting.html | HTTP 200. Normalized text is identical to evidence/christmas-tree-composting.html; the bytes differ only in markup whitespace. calgary.ca/christmastree redirects here (200). |
| https://newsroom.calgary.ca/put-holiday-waste-in-the-right-place-recycle-more-this-season/ | HTTP 200. Dateline "Calgary, 22 December 2026 \| 11:00 America/Edmonton". Text identical to the saved evidence. |
| https://calgarycitizen.com/p/calgary-whats-open-closed-christmas-new-years-2026 (browser User-Agent) | HTTP 200. "Calgary Citizen Team", "Dec 22, 2026" (datePublished 2026-12-22T11:20Z). Text identical to the new saved copy evidence/calgarycitizen-whats-open-2026.html, so round-1 N4 is fixed. |
| https://calgaryinsight.ca/news/2026-12-23-city-urges-calgarians-to-check-the-new-blue-bin-rules-and-keep-batteri/ | HTTP 200 with and without the UTM string. Text identical to the saved evidence. |
| evidence/trees.kml | 16 Placemarks (not re-fetched; it is used for positions only). |

## Focus: the changed caption sentence
"From Boxing Day, The City takes real trees for free at drop-off sites and landfill Eco Centres, or cut up in your green cart. Take every decoration and the stand off first, and don't bag it for drop-off."

| Part | Verdict | Source text |
|---|---|---|
| "From Boxing Day" | PASS | Newsroom: "Take your undecorated tree to a designated site from Dec. 26, 2026, to Jan. 31, 2027". City: "Open Dec. 26 to Jan. 31". Boxing Day is Dec 26 (Citizen: "Boxing Day is on a Saturday"). The phrase also covers the green-cart option, which has no start date in the sources ("two options available during the holiday season"; newsroom: "Once the holidays wind down..."). Saying the City takes trees from Boxing Day is still true, so this is not an error (see nit R1). |
| "takes real trees for free at drop-off sites and landfill Eco Centres" | PASS | City: "Take your Christmas tree to a temporary drop-off location or Eco Centre for free." The three listed sites are "Spyhill landfill and Eco Centre", "East Calgary Landfill and Eco Centre" and "Shepard Landfill and Eco Centre". "Landfill Eco Centres" names exactly those three, so the round-1 concern about general free dumping at landfills (N1) is fixed. It leaves out "residential use only", which is fine for a caption. |
| "or cut up in your green cart" | PASS | City: "Put your cut up tree in your green cart ... Cut the tree into smaller pieces so they can fit inside your green bin." Newsroom: "Green cart: Cut the tree into pieces small enough to fit in the cart with the lid closed." |
| "Take every decoration and the stand off first" | PASS | City (green cart): "Take off all lights, ornaments, tinsel and the tree stand." City (drop-off): "Remove all ornaments, lights, garland, tinsel and tree stands." Newsroom: "Take off the stand, lights and decorations first, then choose the option..." This applies to both options, and the sentence does not limit it to one. |
| "and don't bag it for drop-off" | PASS | City, drop-off "Special instructions": "Do not wrap, tie or bag your tree, even if the bag is labelled as compostable or biodegradable." The rule is now limited to drop-off. That is correct, because the green-cart steps allow paper yard waste bags for overflow ("If your green cart is full, use paper yard waste bags"). |

## Claims
| # | Verdict | Source text checked (exact) | Notes |
|---|---|---|---|
| C1 "sixteen free places" / 16 / FREE TREE DROP-OFFS / thumbnail / title "...for Free" / caption "for free at drop-off sites and landfill Eco Centres" | PASS | City: "Take your Christmas tree to a temporary drop-off location or Eco Centre for free." Then 16 locations listed (I counted them). Citizen (Dec 22, 2026): "You can drop off a real tree for free at 16 sites around the city from Dec. 26 to Jan. 31, and most of them are open 24 hours." | sixteen = 16. |
| C2 13 TEMPORARY SITES / + 3 LANDFILLS & ECO CENTRES | PASS | City list: Auburn Bay Off-Leash Area, Bottomlands Park, Bowness, Braeside Park, Confederation Park, Huntington Hills Athletic Park, IKEA, Marda Loop Communities Association, North Glenmore Park, Park 96, Pop Davies/ Ogden Athletic Park, Prairie Winds Park, Sacramento Parks Depot (13) + Spyhill, East Calgary and Shepard Landfill and Eco Centre (3). | 13 + 3 = 16. |
| C3 map pins (16 dots) | PASS (positions only) | evidence/trees.kml: 16 Placemarks, from the map embedded on the City page. | The claims table now says "the same 16 sites" and notes the "North Glenmore Weaselhead Depot" name (round-1 N2 fixed). The KML's 2025-26 dates must not reach sites.js. The build isn't done yet (the production folder only has evidence/), so round-1 N3 is still open as a build check. |
| C4 Boxing Day to January thirty-first / SAT DEC 26 · BOXING DAY / SUN JAN 31 / OPEN DEC 26 – JAN 31 / caption "From Boxing Day" | PASS | Newsroom: "from Dec. 26, 2026, to Jan. 31, 2027". City: "Open Dec. 26 to Jan. 31". Citizen: "from Dec. 26 to Jan. 31". | Python datetime check: Dec 26, 2026 = Saturday; Jan 31, 2027 = Sunday. "January thirty-first" = Jan 31. |
| C5 MOST SITES OPEN 24 HOURS A DAY / Eco Centres keep their regular hours | PASS | City: "Most drop-off sites are accessible 24 hours a day. City Eco Centres follow their regular hours." | |
| C6 "strip off the lights, ornaments and stand, and don't bag it" / LIGHTS ORNAMENTS TINSEL STAND / DON'T BAG IT / NOT EVEN A COMPOSTABLE BAG / caption "Take every decoration and the stand off first, and don't bag it for drop-off." | PASS | City: "Remove all ornaments, lights, garland, tinsel and tree stands. Do not wrap, tie or bag your tree, even if the bag is labelled as compostable or biodegradable." | In the narration the no-bag line comes before the green-cart line ("Or cut it up..."), so it reads as a drop-off rule. The caption now says so explicitly. |
| C7 "cut it up to fit your green cart" / CUT IT TO FIT / LID CLOSED / caption "or cut up in your green cart" | PASS | City: "Cut the tree into smaller pieces so they can fit inside your green bin." "Make sure the cart lid can close." Newsroom: "...small enough to fit in the cart with the lid closed." | |
| C8 "Never the black cart." / BLACK CART: NOT COLLECTED | PASS | City FAQ: "Can I put my tree in my black cart? No. ... Black carts containing real Christmas trees will not be collected." | |
| C9 "Either way, your tree becomes compost." / IT BECOMES COMPOST | PASS | City: "Christmas tree composting program · Help keep real Christmas trees out of the landfill by composting them instead. There are two options..."; "turn your tree into nutrient-rich compost". Newsroom: "give your real Christmas tree a second life as compost ... choose the option that works for you: Green cart ... Drop-off ..." | |
| C10 "Drop-off or green cart? Drop your thoughts below." | PASS | n/a (viewer question) | Neutral, with two options the City endorses. Includes "Drop your thoughts below" (caption adds 👇). |
| C11 First comment "Holiday recycling, battery and Christmas tree rules" → calgaryinsight.ca Dec 23 page | PASS | HTTP 200. Headline: "City urges Calgarians to check the new blue-bin rules and keep batteries out of the trash over the holidays" (December 23, 2026). Body: "Christmas trees can be cut up and put in the green compost bin or taken to a city drop-off site, but lights must be removed first". | The description matches the page. |

## Checklist
- Caption has no digits: regex over the full caption block found 0 matches.
- Caption includes "🔗 Link in bio", "More Calgary stories, studies and analysis: calgaryinsight.ca" and "#yyc #calgary #yycnow #CalgaryRightNow". #yycnow is the single now-tag, as PLAYBOOK allows.
- Question is neutral and includes "Drop your thoughts below".
- YouTube title "Where to Drop Off Your Christmas Tree in Calgary for Free | Calgary Right Now #shorts" is 85 characters and ends " | Calgary Right Now #shorts". The description's first two lines answer the title.
- Narration has no a.m. or p.m. and no digits. The only digits are the line-index prefixes 0. to 5.
- No mention of Hassan anywhere in the package.
- Tone is neutral and practical: no crime, tragedy or politics.
- Numbers in words match the figures: sixteen = 16; January thirty-first = Jan 31; Boxing Day = Dec 26.
- Weekdays: Dec 26, 2026 = Saturday and Jan 31, 2027 = Sunday (Python datetime). Today, Dec 24, 2026, is a Thursday, matching the package header.
- Every factual sentence in the caption, title, narration, on-screen text, first comment and thumbnail maps to C1–C11.

## Flags
Blocking: none.

Non-blocking (optional, no change required):
- R1 (caption): "From Boxing Day" grammatically covers the green-cart option too. The sources give no start date for the green-cart option, but the statement is true from Boxing Day onward and nobody needs a tree option before Christmas, so it is not misleading. If you want it fully precise: "From Boxing Day, The City takes real trees for free at drop-off sites and landfill Eco Centres, or you can cut yours up for your green cart." This is optional.
- R2 (build check, carried from round-1 N3): when build_data.py runs, sites.js must carry only names, coordinates and category from trees.kml, never the KML description with its Dec. 26, 2025 to Jan. 31, 2026 dates.

VERDICT: APPROVED
(All 11 claims pass. The changed caption sentence is accurate, fixes round-1 N1, and still has no digits. R1 and R2 are optional and don't block publication.)

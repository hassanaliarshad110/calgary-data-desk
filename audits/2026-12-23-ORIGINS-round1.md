# Fact audit, round 1: Calgary Insight Origins, "The Town of Forest Lawn"

Auditor: independent. Every source URL was opened during this audit. PDFs were downloaded and their text extracted. The City ARP history is s. 1.1, printed pp. 6-9; the draft ARP history is s. 1.1, p. 5; Foran's Table 1 is on printed p. 4.

**URL status**
- City ARP PDF: 200.
- Draft ARP PDF: 200.
- Foran PDF: 200.
- UCalgary Foodways page: 200.
- CREB page: 200.
- City newsroom page: 200.
- CBC lite and CBC amp: 200.
- Wikipedia: 200.
- **https://intlave.ca/our-community/: 404.** It failed on two curl attempts (with and without a browser user-agent). WebFetch returned only an undated "stored copy". The BRZ homepage (intlave.ca) now links its history to **https://www.intlave17se.ca/community-history**. That page loads (200), and I checked the BRZ quotes below against it word for word.
- mycalgary.com heritage page (supporting source only): 404 live; WebFetch returned only a stored copy.
- **https://data.calgary.ca/d/surr-xmvs: blocked.** The permission request for the URL was not answered, and the tool said not to retry, so I could not open it.

## 1. Claims

| id | verdict | what the source says (short exact quote) | fix if needed |
|---|---|---|---|
| C1 | PASS | ARP p. 8: "The villages were reorganized in 1935 as the Village of Forest Lawn … in 1952, Forest Lawn was re-incorporated as a town. Calgary annexed Forest Lawn in 1961." | none |
| C2 | PASS | ARP p. 8: "An elected three-member council replaced the official administrator in 1946" | none |
| C3 | PASS | ARP p. 8: "Town police started patrolling speed on 17 Avenue in 1957"; Fig. 3: "Forest Lawn police and fire department buildings and vehicles, 17 Avenue SE, 1958." | none |
| C4 | PASS | ARP p. 8: "Seventeenth Avenue developed as part of Highway #1 and as the main street of Albert Park, Forest Lawn, and Hubalta." | none |
| C5 | PASS | ARP p. 7: "The line traced by 17 Avenue SE originated as a section line when this area was surveyed in 1883." | none |
| C6 | PASS | ARP p. 7: "Calgary was incorporated as a town in 1884 and as a city in 1894." | none |
| C7 | PASS | ARP p. 7: "The plan area lay outside of the city limits until 1961." | none |
| C8 | PASS | ARP p. 7: "Between 1906 and 1912, promoters registered subdivisions like Albert Park …" | none |
| C9 | PASS | ARP p. 7: "Albert Park (evidently named for its owner, Albert J. Smyth)" | none |
| C10 | PASS | ARP p. 7: "Forest Lawn (named by owner C.T. Gilbert, reportedly for the Los Angeles cemetery)" | none |
| C11 | PASS | ARP p. 7: "reportedly for the Los Angeles cemetery"; CREB, 22 Oct 2014: "Named after the infamous Hollywood cemetery" | none |
| C12 | PASS | ARP p. 7: "expected routing of the Grand Trunk Pacific Railway line into Calgary through Hubalta, as the proposed railway townsite was named in 1910." | none |
| C13 | PASS | ARP p. 7: "The line was constructed in 1913, and passenger service to Hubalta and Calgary stations began in 1914." | none |
| C14 | PASS | ARP Fig. 1: "later became a Canadian National Railways station. Passenger service to Hubalta continued into the early 1950s." | none |
| C15 | PASS | ARP p. 7: "In 1911, the Chestermere Calgary Suburban Railway Co. proposed building an inter-urban railway line, presumably through the plan area." The on-screen quote is exact. | none |
| C16 | PASS | ARP p. 7: "advanced as far as placement of trolley poles and stockpiling of railway ties, but the line was never built." | none |
| C17 | PASS (narration). See flag F7 for the on-screen sub. | ARP p. 7: "This evidently informed the myth that promoters of the plan area had tricked investors by placing railway ties and claiming, falsely, that a streetcar line would soon connect …" | on-screen sub: see F7 |
| C18 | PASS | ARP p. 8: "Calgary's real estate boom ended in 1913" | none |
| C19 | PASS | CREB: "Forest Lawn's initial growth was stalled by the outbreak of the First World War." The BRZ history agrees: "With the coming of World War I the area was in a serious economic depression". | Optional: add the BRZ page as corroboration. The same CREB paragraph has errors ("Alberta Park", "became a town in 1935"). |
| C20 | PASS | ARP p. 8: "the subdivisions evolved as the unincorporated hamlets of Albert Park, Forest Lawn, and Hubalta" | none |
| C21 | PASS | ARP p. 8: "all located within and administered by the Municipal District of Shepard No. 220". Draft ARP p. 5: "first settled in the early 1900 as a part of the Municipal District of Shepard." | Optional: cite the ARP p. 8 sentence as the main support. |
| C22 | PASS (fact). See F2 for wording. | ARP p. 8: "Low taxation and living costs attracted residents, although the hamlets lacked most municipal infrastructure." | wording: see F2 |
| C23 | PASS (fact). See F3 for fairness. | UCalgary: "Its first families were from Eastern Canada and Eastern Europe, looking for the "last best west."" | wording: see F3 |
| C24 | UNSUPPORTED (cited URL 404) | Text confirmed at the BRZ's current page: "A school, the one-room Bow River School, had already been constructed in 1904" | Replace the URL with https://www.intlave17se.ca/community-history. The wording then passes. |
| C25 | PASS | UCalgary: "After the First World War, Forest Lawn was a vibrant community with its own general stores, groceries, and school." | none |
| C26 | PASS | ARP p. 8: "A horse-and-buggy service, followed by a motorized service, briefly provided public transportation to Calgary in the early 1920s." | none |
| C27 | UNSUPPORTED (the "provincial" part rests on the 404 URL) | ARP p. 8: "A single appointed official administered both … An elected three-member council replaced the official administrator in 1946". The ARP does not say "provincial". The BRZ's current page says: "amalgamated into the Village of Forest Lawn, under provincial control." | Replace the BRZ URL with https://www.intlave17se.ca/community-history. The wording then passes. |
| C28 | PASS | ARP p. 8: "An elected three-member council replaced the official administrator in 1946" | none |
| C29 | PASS | ARP p. 8: "In 1930, a family from India settled in Forest Lawn." | none |
| C30 | **FAIL** | ARP p. 8: "By the early years of the Great Depression, a substantial portion of the municipality's population, and most of its relief recipients, **lived in the hamlets**." The source is about where people lived. It does not say a large share of the people depended on relief. The claims table cut the sentence off before the verb. | L27 narration/caption: "Then came the Great Depression. By its early years, many of the municipality's people, and most of those on relief, lived in the hamlets." On-screen sub: "most relief recipients lived here". Also correct the claims-table quote. |
| C31 | PASS | ARP p. 8: "In 1934, in an apparent effort to ease the municipality's relief burden, the province withdrew the hamlets and reorganized them into two villages, Albert Park and Forest Lawn." | After the C30 fix, "that burden" still reads correctly. Optional: "the municipality's relief burden". |
| C32 | PASS | ARP p. 8: "The villages were reorganized in 1935 as the Village of Forest Lawn." Draft ARP p. 5: "amalgamated a year later on August 1, 1935." | none |
| C33 | UNSUPPORTED (cited URL 404) | BRZ current page: "By 1946 the Village of Forest Lawn felt confident enough to assume self-government." The on-screen quote is exact. | Replace the URL. The quote then passes. |
| C34 | PASS | ARP p. 8: "in 1952, Forest Lawn was re-incorporated as a town." Draft p. 5: "In 1952, Forest Lawn incorporated as a Town." The BRZ 1953 conflict is logged. | Also log that UCalgary gives "village status in 1931". The film uses 1934/35 from the City. |
| C35 | PASS | ARP p. 8: "Seventeenth Avenue developed as part of Highway #1 and as the main street of Albert Park, Forest Lawn, and Hubalta." | none |
| C36 | PASS | ARP p. 8: "Each of these settlements had a post office and general store, presumably along 17 Avenue." | none |
| C37 | PASS | ARP p. 8: "In the 1950s, commercial, retail, and other development along 17 Avenue increased in tandem with municipal improvements" | none |
| C38 | PASS | ARP p. 8: "Beginning in 1953, residents organized an annual parade along 17 Avenue." | none |
| C39 | PASS | ARP p. 8: "In 1956, Highway #1 shifted northward as part of the emerging Trans-Canada Highway, and 17 Avenue became Highway #1A." | none |
| C40 | PASS | ARP p. 8: "That year, Forest Lawn adjusted its street numbers to align with Calgary's" | none |
| C41 | UNSUPPORTED (cited URL 404) | BRZ current page: "The town also operated its own power company and bus service into Calgary." | Replace the URL. Also see F6, the bus-service conflict. |
| C42 | PASS | ARP p. 8: "Town police started patrolling speed on 17 Avenue in 1957" | none |
| C42b | PASS | ARP p. 8: "the first traffic light was installed at the 36 Street SE intersection in 1959." | none |
| C43 | UNSUPPORTED (primary URL 404). The only live support is Wikipedia, which itself relies on the BRZ. | BRZ current page: "In 1958 the Town applied for city status, but this was never acted on." Wikipedia: "pursued city status in 1958 although the application was never carried through." The on-screen quote is exact against the BRZ page. | Replace the URL. |
| C44 | PASS | ARP p. 8: "Calgary's first mosque opened in the former St. Luke's Anglican Church (3027–17 Avenue SE) in 1960." | The supporting mycalgary URL is 404 live, so drop it or replace it. The ARP is enough. |
| C45 | PASS | ARP p. 8: "(3027–17 Avenue SE)" | none |
| C46 | PASS (a deduction from sourced facts) | ARP p. 7: "The plan area lay outside of the city limits until 1961". The address 3027 17 Ave SE is east of 26 St SE, so inside the plan area (s. 1.2 boundary). Mosque opened 1960. | none |
| C47 | PASS (figures). See F5 for the boundary caveat. | Foran, Table 1 "Calgary Population 1944–1980": "1950 114,000"; "1961 241,675"; source line: "The City of Calgary Municipal Handbook and Census of Canada". 241,675 / 114,000 = 2.12. | see F5 |
| C48 | PASS | Wikipedia infobox: "Annexed (by Calgary): December 30, 1961" (citing the 1971 Census of Canada). ARP p. 8: "Calgary annexed Forest Lawn in 1961." The BRZ current page has the same date. | Replace the dead BRZ URL. |
| C49 | UNSUPPORTED (cited URL 404) | BRZ current page: "the Town of Forest Lawn, with a population of 12,000, was annexed by the City of Calgary on December 30, 1961." | Replace the URL. The attributed wording then passes. |
| C50 | UNSUPPORTED (cited URL 404) | BRZ current page: "The last mayor of Forest Lawn, Harry Akkerman, handed over the key to the town to Calgary Mayor Harry Hays" | Replace the URL. Also see F8, the Part 4 reel's dangling "It also says". |
| C51 | PASS | ARP p. 8: "The privately-owned Forest Lawn Bus Service commenced operation in 1961, and the Calgary Transit System was extended to Forest Lawn following annexation." | none |
| C52 | PASS | UCalgary: "As a part of Calgary, Forest Lawn boasted affordable real estate … Because of its affordability, Forest Lawn became the first home for many newcomers." | none |
| C53 | **FAIL** (wording; the 1967 fact and the quote card are correct) | UCalgary: "Migration patterns changed after Canadian immigration policy removed race as an immigration criteria in 1967 and Forest Lawn became more diverse." The source says patterns "changed" and the area "became more diverse". It does not say the newcomer flow "grew", and "That grew" implies a causal increase. | L56: "After nineteen sixty-seven, when Canada removed race as a criterion for immigration, Forest Lawn became more diverse." |
| C54 | PASS | ARP p. 8: "By the 1990s, the area's increased population comprised immigrants from countries around the world." | none |
| C55 | PASS against the ARP, but an unlogged source conflict exists (F4) | ARP p. 8: "In 1993, area businesses formed the International Avenue Business Revitalization Zone (BRZ) and fostered a new identity for 17 Avenue as International Avenue." BRZ timeline: "October 1992 By-Law 41M92: Establishment of Eastside17 BRZ passed by City Council"; "July 14, 1993 Name officially changed to International Avenue Business Revitalization Zone". | see F4 |
| C56 | UNSUPPORTED (cited URL 404) | BRZ current page: "September 11, 1993 First International Avenue Parade and Festival held from 5115 to 3012 17 Avenue SE." | Replace the URL. |
| C57 | PASS | City newsroom, 15 Nov 2018: "Service on MAX Orange, MAX Purple and MAX Teal begins on November 19" | none |
| C58 | PASS | CBC, 17 Nov 2018: "A new transitway of dedicated bus lanes was constructed along the middle of 17th Avenue S.E."; caption: "The new Max Purple bus route serves downtown, East Village, Inglewood, Forest Lawn …" | none |
| C59 | PASS (see note N2) | CBC (May 24, 2019): "Residents are proud of that heritage, and the older ones from the pre-Calgary days still go by "townies."" | none required |
| M1 | UNSUPPORTED (portal URL not opened) | data.calgary.ca/d/surr-xmvs was blocked: the permission request was not answered and the tool said not to retry. Partial corroboration: ARP Map 1 labels the City communities "ALBERT PARK/RADISSON HEIGHTS" and "FOREST LAWN". The repo file /home/claude/studio/motion/geo/calgary_base.json contains both outlines and cites surr-xmvs and OSM. Note that the claims table gives the repo path as motion/geo/calgary_base.json, and it is not in calgary-data-desk. | Re-verify the portal page with access, or add ARP Map 1 (p. 9) as a citation for the community names. Correct the repo path. |

## 2. Flags

**Required changes**

- **F1. L27 relief claim.** C30 fails; see the C30 fix above. The Part 2 reel uses L27, so fix the reel and its caption too.

- **F2. L21, "Life was cheap."** In English this idiom means human life was held to be worthless. That is unfair to the residents, and it is not what the source says. Change it to "Living was cheap." The caption follows the narration word for word, so it changes too.

- **F3. L22, "The first families came from Eastern Canada and Eastern Europe".** Stated without qualification, this erases the people who lived here before settlers. The ARP's own wording is "The first non-Indigenous settlers…".
  - Change it to "The first settler families came from Eastern Canada and Eastern Europe, looking for what was called the last best west."
  - This avoids adding First Nations content, so the Nation-naming rule is not triggered. If Indigenous content is added instead, it must name the Nations with a source. ARP s. 1.1, p. 6 names the Treaty 7 Nations and the Métis Nation of Alberta, Region 3.

- **F4. L58, BRZ founding year conflict.** The BRZ's own timeline says the BRZ was established by City bylaw in October 1992 (as "Eastside17 BRZ") and renamed International Avenue BRZ on July 14, 1993. The ARP says it was "formed" in 1993. The conflict is not logged.
  - Reword so the line is true under both sources: "In nineteen ninety-three, the area's business revitalization zone took a new name, and gave Seventeenth Avenue a new identity: International Avenue."
  - The chip "1993" stays.
  - Log the conflict in the claims table.

- **F5. L50, comparison across different boundaries.** Calgary's 1950 and 1961 populations were counted within different city limits. Foran's Table 2 on the same pages shows the city's area grew sharply between 1954 and 1962, through annexations. So part of the "more than doubled" comes from added territory.
  - Add "within its growing city limits" to the narration: "Its population, within its growing city limits, more than doubled, from about a hundred and fourteen thousand in nineteen fifty, to more than two hundred and forty thousand in nineteen sixty-one."
  - Add an on-screen note under the chart: "city limits changed between these years". Do not show the square-mile figures.
  - Also note that 1950 is a rounded Municipal Handbook figure and 1961 is a census count. "about" already covers this.

- **F6. L41 and L54 bus-service conflict (not logged).**
  - L41 says, from the BRZ, that the town "ran its own … bus service into Calgary".
  - L54 says, from the ARP, that the "privately-owned Forest Lawn Bus Service commenced operation in 1961".
  - Played together, these could contradict each other.
  - Attribute L41 ("The business association's history says the town also ran its own power company, and a bus service into Calgary"), or drop the bus from L41. Log the conflict.

- **F7. L15 on-screen sub drops the source's hedge.** The narration keeps "evidently", but the sub says "traced to the real 1911 railway plan".
  - Change it to "evidently linked to the real 1911 railway plan".
  - Also log that the BRZ history tells the tracks-and-promise story as fact ("the speculators laid their own tracks … and promised the railroad would soon be coming"). The film follows the City's framing that it is a "myth". That is acceptable with the hedge, but the conflict should be logged.

- **F8. Reel cuts leave lines that point back to nothing.**
  - **Part 1:** L6 leads straight into L8, "Another was Forest Lawn…", but L7 ("One was Albert Park…") is not in the reel, so "Another" has nothing before it. Either add L7, or add a reel-only variant: "One was Forest Lawn, named by its owner, C T Gilbert."
  - **Part 4:** L51 leads into L53, "It also says the last mayor…", but L52 (the business association's history) is not in the reel. "It" therefore reads as "the City of Calgary", which misattributes the claim. Either add L52, or add a reel-only variant: "The area's business association says the last mayor of Forest Lawn, Harry Akkerman, handed over the key to the town to Calgary's mayor, Harry Hays."
  - **Part 2 (lesser):** L21 and L27 mention "the hamlets" and "the municipality" without L20, which introduces them. This is acceptable if L27 is rewritten per F1. Optional: add "east of Calgary".

- **F9. Film closing question (L64), and the mosque framing.** The mosque chapter itself (L34, L45–L48, Part 3 caption and title, illustration) is neutral and respectful. It sticks to the sourced facts (year, former St. Luke's Anglican Church, address, outside the city limits), shows no worship imagery, and makes no value judgement.
  - However, L64 lists "the first mosque" as a thing that "surprised" the viewer. That can read as if a mosque is itself surprising.
  - Change it to: "Which surprised you most: the cemetery name, the town police, or where Calgary's first mosque opened?" Update the on-screen sub to match.
  - The question is otherwise open, not leading.

- **F10. Numbers in post text.** The YouTube film description's first lines say "Its main street, 17 Avenue SE, is now International Avenue." That puts a number in a caption.
  - Change it to "Seventeenth Avenue SE".
  - The chapter timestamps are covered by the stated house rule.
  - Tag "17 Avenue SE": tags are neither caption nor title, but consider "Seventeenth Avenue SE" for consistency.
  - No other caption or title contains numbers beyond "Part n of 4". The UTM slugs already use "part-one" and so on.

- **F11. Source URLs.**
  - Replace every https://intlave.ca/our-community/ citation with https://www.intlave17se.ca/community-history. This covers C21 (support), C24, C27, C33, C41, C43, C48, C49, C50 and C56.
  - The on-screen source line "intlave.ca" (L32, L44, L52) is acceptable, because the homepage loads and links to the history.
  - Drop or replace the dead mycalgary URL under C44.

**Checks passed (no flag)**
- **Opening hooks:** film L0, and the reels L0, L19, L34 and L49 are all present. Each storyboard has motion from frame 0 ("MOVES FROM FRAME 0", text at frame 0).
- **Hook payoff:** film yes; Part 2 yes (L28–L31); Part 3 yes; Part 4 yes, once F8 is fixed; Part 1 yes, with L1 and the closing question.
- **Closing questions:** present in the film (L64) and in every reel (L18, L33, L48, L65). They are yes/no or open, and none is one-sided apart from the F9 wording.
- **End CTA:**
  - Film narration (END) has the comment prompt, the follow prompt and calgary insight dot c a.
  - The end card has the comment prompt, SUBSCRIBE plus bell, Follow @calgaryinsight and calgaryinsight.ca.
  - The film description and all four reel captions have "Drop your thoughts below", "Follow @calgaryinsight" and calgaryinsight.ca.
- **Numbers spoken in words:** every one matches its on-screen figure (1883, 1884, 1894, 1906–1912, 1910, 1913/1914, 1911, 1904, early 1920s, 1930, 1934, 1935, 1946/3, 1952, 1953, 1956, 1957, 1959/36 St SE, 1958, 1960, 3027, 114,000/241,675, Dec 30 1961, about 12,000, 1967, 1990s, 1993, Sept 1993, Nov 2018).
- **No mention of anyone named Hassan.**
- **No First Nations, Métis or Inuit content** in the film or the post text (but see F3).
- **No imperial units** are shown or spoken.
- **Nothing partisan.** The 1967 immigration-policy line is neutral, once F-C53 is fixed.
- **No uncovered factual sentences.** Every factual sentence in the narration, on-screen text, captions, titles and thumbnails maps to a claim id. The two exceptions are the L13/L31 source line "ARP (proposed 2018)", which is verified (the PDF cover says "Proposed 2018" and was created Oct 25, 2018), and the transition and CTA lines, which make no claims.

**Advisory (not blocking)**
- **N1.** UCalgary says Forest Lawn "gained village status in 1931" and calls it the "north-east quadrant". CREB says "became a town in 1935". Log these as conflicts or reliability notes. The film correctly uses the City ARP dates.
- **N2.** In L61, "still call themselves townies" restates a 2019 CBC report in the present tense. Consider "In twenty nineteen, CBC reported that some older residents … still call themselves townies."
- **N3.** The 1934 map (L28) labels today's community outlines as the 1934 villages. The "community outlines are today's" credit covers this. The BRZ notes the 1934 Village of Forest Lawn "included Hubalta", so the historic limits differed.

## 3. Verdict

VERDICT: NOT APPROVED

**Changes required:**

1. **L27 narration, caption and sub (C30 FAIL).**
   - Narration and caption: "Then came the Great Depression. By its early years, many of the municipality's people, and most of those on relief, lived in the hamlets."
   - Sub: "most relief recipients lived here".
   - Correct the C30 quote in the claims table.
   - Apply in the film and in the Part 2 reel.
2. **L56 (C53 FAIL).** "After nineteen sixty-seven, when Canada removed race as a criterion for immigration, Forest Lawn became more diverse."
3. **L21.** "Life was cheap." becomes "Living was cheap."
4. **L22.** "The first families" becomes "The first settler families".
5. **L58.** "In nineteen ninety-three, the area's business revitalization zone took a new name, and gave Seventeenth Avenue a new identity: International Avenue." Log the 1992/1993 BRZ conflict.
6. **L50.** Add "within its growing city limits", plus an on-screen chart note "city limits changed between these years".
7. **L41.** Attribute it to the business association's history, or drop the bus service. Log the L41/L54 bus conflict.
8. **L15 sub.** "traced to the real 1911 railway plan" becomes "evidently linked to the real 1911 railway plan". Log the BRZ "myth vs fact" conflict.
9. **Part 1 reel.** Insert L7 before L8, or use the variant "One was Forest Lawn, named by its owner, C T Gilbert."
10. **Part 4 reel.** Insert L52 before L53, or use the variant "The area's business association says the last mayor of Forest Lawn, Harry Akkerman, handed over the key to the town to Calgary's mayor, Harry Hays."
11. **L64 and its sub.** "…or where Calgary's first mosque opened?"
12. **YouTube film description.** "17 Avenue SE" becomes "Seventeenth Avenue SE".
13. **Claims table, BRZ URL.** Replace https://intlave.ca/our-community/ (404) with https://www.intlave17se.ca/community-history for C21, C24, C27, C33, C41, C43, C48, C49, C50 and C56. Remove or replace the dead mycalgary URL under C44.
14. **M1.** Re-verify https://data.calgary.ca/d/surr-xmvs, which this audit could not open, or add ARP Map 1 (p. 9) as the citation for the community names. Correct the repo path to /home/claude/studio/motion/geo/calgary_base.json.

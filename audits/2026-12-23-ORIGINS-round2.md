# Fact audit, round 2: Calgary Insight Origins, "The Town of Forest Lawn"

Auditor: independent. Every source URL in the claims table was downloaded and read for this round (via curl; PDFs extracted with pdftotext). All 12 URLs loaded (HTTP 200):
- City ARP, proposed 2018 (66 pp.; cover says "Status: Proposed 2018"; s. 1.1 is on printed pp. 6–8)
- Draft SE17 ARP
- Foran, AU Press PDF (Table 1, p. 4)
- CREB, Oct 22 2014
- International Avenue BRZ "Our Community & History" (intlave17se.ca)
- UCalgary "Forest Lawn Foodways"
- Wikipedia, Forest Lawn, Calgary
- City newsroom, 15 Nov 2018
- CBC Lite 1.4908826
- CBC 1.5148335
- Open Calgary dataset surr-xmvs: the API returns the communities "FOREST LAWN" and "ALBERT PARK/RADISSON HEIGHTS"
- Repo file `motion/geo/calgary_base.json` on branch `content-studio`: it contains both names

## 1. Claims

| id | verdict | what the source says (short exact quote) | fix if needed |
|---|---|---|---|
| C1 | PASS | ARP p. 8: "The villages were reorganized in 1935 as the Village of Forest Lawn" … "in 1952, Forest Lawn was re-incorporated as a town. Calgary annexed Forest Lawn in 1961." | none |
| C2 | PASS | ARP p. 8: "An elected three-member council replaced the official administrator in 1946" | none |
| C3 | PASS | ARP p. 8: "Town police started patrolling speed on 17 Avenue in 1957"; Fig. 3: "Forest Lawn police and fire department buildings and vehicles, 17 Avenue SE, 1958." | none |
| C4 | PASS | ARP p. 8: "Seventeenth Avenue developed as part of Highway #1 and as the main street of Albert Park, Forest Lawn, and Hubalta." | none |
| C5 | PASS | ARP p. 7: "The line traced by 17 Avenue SE originated as a section line when this area was surveyed in 1883." | none |
| C6 | PASS | ARP p. 7: "Calgary was incorporated as a town in 1884 and as a city in 1894." | none |
| C7 | PASS | ARP p. 7: "The plan area lay outside of the city limits until 1961." | none (claims-table line ref L46 should be L47) |
| C8 | PASS | ARP p. 7: "Between 1906 and 1912, promoters registered subdivisions like Albert Park …" | none |
| C9 | PASS | ARP p. 7: "Albert Park (evidently named for its owner, Albert J. Smyth)" | none |
| C10 | PASS | ARP p. 7: "Forest Lawn (named by owner C.T. Gilbert, …" | none |
| C11 | PASS | ARP p. 7: "reportedly for the Los Angeles cemetery". CREB: "Named after the infamous Hollywood cemetery" | none |
| C12 | PASS | ARP p. 7: "expected routing of the Grand Trunk Pacific Railway line into Calgary through Hubalta, as the proposed railway townsite was named in 1910." | none |
| C13 | PASS | ARP p. 7: "The line was constructed in 1913, and passenger service to Hubalta and Calgary stations began in 1914." | none |
| C14 | PASS | ARP Fig. 1: "the Grand Trunk Pacific Railway station at Hubalta later became a Canadian National Railways station. Passenger service to Hubalta continued into the early 1950s." | none (the caption is on printed p. 6, not p. 7) |
| C15 | PASS | ARP p. 7: "In 1911, the Chestermere Calgary Suburban Railway Co. proposed building an inter-urban railway line, presumably through the plan area." "To Chestermere" is a fair reading of the company name and the Chestermere-resort context in the same sentence group. The card quote is verbatim. | none |
| C16 | PASS | ARP p. 7: "advanced as far as placement of trolley poles and stockpiling of railway ties, but the line was never built." | none |
| C17 | PASS | ARP p. 7: "This evidently informed the myth that promoters of the plan area had tricked investors by placing railway ties and claiming, falsely, that a streetcar line would soon connect …" | none |
| C18 | PASS | ARP p. 8: "Calgary's real estate boom ended in 1913" | none |
| C19 | PASS | CREB: "Forest Lawn's initial growth was stalled by the outbreak of the First World War." | none (see advisory A8) |
| C20 | PASS | ARP p. 8: "the subdivisions evolved as the unincorporated hamlets of Albert Park, Forest Lawn, and Hubalta" | none |
| C21 | PASS | Draft ARP p. 5: "first settled in the early 1900 as a part of the Municipal District of Shepard". Final ARP p. 8 is stronger: "all located within and administered by the Municipal District of Shepard No. 220". BRZ: "appeared within the Municipality of Shepard around 1910" | none (consider citing final ARP p. 8) |
| C22 | PASS | ARP p. 8: "Low taxation and living costs attracted residents, although the hamlets lacked most municipal infrastructure." | none |
| C23 | PASS | UCalgary: "Its first families were from Eastern Canada and Eastern Europe, looking for the "last best west."" | none (unlogged source conflict, see A4) |
| C24 | PASS | BRZ: "A school, the one-room Bow River School, had already been constructed in 1904" | none |
| C25 | PASS | UCalgary: "After the First World War, Forest Lawn was a vibrant community with its own general stores, groceries, and school." | none |
| C26 | PASS | ARP p. 8: "A horse-and-buggy service, followed by a motorized service, briefly provided public transportation to Calgary in the early 1920s." | none |
| C27 | PASS | BRZ: "amalgamated into the Village of Forest Lawn, under provincial control." ARP p. 8: "A single appointed official administered both … replaced the official administrator in 1946" | none (see A3 on "1930s") |
| C28 | PASS | ARP p. 8: "An elected three-member council replaced the official administrator in 1946" | none |
| C29 | PASS | ARP p. 8: "In 1930, a family from India settled in Forest Lawn." | none |
| C30 | PASS | ARP p. 8: "By the early years of the Great Depression, a substantial portion of the municipality's population, and most of its relief recipients, lived in the hamlets." | none |
| C31 | PASS | ARP p. 8: "In 1934, in an apparent effort to ease the municipality's relief burden, the province withdrew the hamlets and reorganized them into two villages, Albert Park and Forest Lawn." | none |
| C32 | PASS | ARP p. 8: "reorganized in 1935 as the Village of Forest Lawn". Draft ARP: "amalgamated a year later on August 1, 1935." | none |
| C33 | PASS | BRZ: "By 1946 the Village of Forest Lawn felt confident enough to assume self-government." (verbatim) | none |
| C34 | PASS | ARP p. 8: "in 1952, Forest Lawn was re-incorporated as a town". UCalgary: "became a town in 1952". Wikipedia: "On December 29, 1952". The BRZ's "In 1953 … received town status" conflict is logged. | none |
| C35 | PASS | ARP p. 8 (as C4) | none |
| C36 | PASS | ARP p. 8: "Each of these settlements had a post office and general store, presumably along 17 Avenue." | none (see A6 on the visual) |
| C37 | PASS | ARP p. 8: "In the 1950s, commercial, retail, and other development along 17 Avenue increased in tandem with municipal improvements" | none |
| C38 | PASS | ARP p. 8: "Beginning in 1953, residents organized an annual parade along 17 Avenue." | none |
| C39 | PASS | ARP p. 8: "In 1956, Highway #1 shifted northward as part of the emerging Trans-Canada Highway, and 17 Avenue became Highway #1A." | none |
| C40 | PASS | ARP p. 8: "That year, Forest Lawn adjusted its street numbers to align with Calgary's" | none |
| C41 | PASS | BRZ: "The town also operated its own power company and bus service into Calgary." | none |
| C42 | PASS | ARP p. 8: "Town police started patrolling speed on 17 Avenue in 1957" | none |
| C42b | PASS | ARP p. 8: "the first traffic light was installed at the 36 Street SE intersection in 1959." | none |
| C43 | PASS | BRZ: "In 1958 the Town applied for city status, but this was never acted on." (verbatim). Wikipedia: "pursued city status in 1958 although the application was never carried through" | none |
| C44 | PASS | ARP p. 8: "Calgary's first mosque opened in the former St. Luke's Anglican Church (3027–17 Avenue SE) in 1960." | none |
| C45 | PASS | same; "three thousand and twenty-seven" = 3027 | none |
| C46 | PASS (sound interpretation) | Mosque 1960 (ARP p. 8). "The plan area lay outside of the city limits until 1961" (p. 7); the plan area starts at 26 St SE, west of 3027. Annexation on Dec 30, 1961 (BRZ). | none |
| C47 | PASS | Foran Table 1, p. 4: "1950 114,000", "1961 241,675", source "The City of Calgary Municipal Handbook and Census of Canada". Table 2 shows the area grew from 40.1 to 151.5 sq mi between 1954 and 1962; the film discloses this ("within its growing city limits"). 241,675 / 114,000 = 2.12. | none |
| C48 | PASS | BRZ: "annexed by the City of Calgary on December 30, 1961." Wikipedia infobox: "Annexed (by Calgary) December 30, 1961" (cites the 1971 Census) | none |
| C49 | PASS | BRZ: "the Town of Forest Lawn, with a population of 12,000, was annexed" | none |
| C50 | PASS | BRZ: "The last mayor of Forest Lawn, Harry Akkerman, handed over the key to the town to Calgary Mayor Harry Hays" | none |
| C51 | PASS | ARP p. 8: "The privately-owned Forest Lawn Bus Service commenced operation in 1961, and the Calgary Transit System was extended to Forest Lawn following annexation." | none |
| C52 | PASS | UCalgary: "As a part of Calgary, Forest Lawn boasted affordable real estate …" "Because of its affordability, Forest Lawn became the first home for many newcomers." | none |
| C53 | PASS | UCalgary: "Migration patterns changed after Canadian immigration policy removed race as an immigration criteria in 1967 and Forest Lawn became more diverse." (The card quote is verbatim.) | none |
| C54 | PASS | ARP p. 8: "By the 1990s, the area's increased population comprised immigrants from countries around the world." | none |
| C55 | PASS | BRZ timeline: "July 14, 1993 Name officially changed to International Avenue Business Revitalization Zone". ARP: "In 1993, area businesses formed the International Avenue Business Revitalization Zone (BRZ) and fostered a new identity for 17 Avenue as International Avenue." The conflict is logged. | none (the ARP sentence is on printed p. 8, not p. 9) |
| C56 | PASS | BRZ timeline: "September 11, 1993 First International Avenue Parade and Festival held from 5115 to 3012 17 Avenue SE." | none |
| C57 | PASS | City newsroom (datePublished 2018-11-15): "Service on MAX Orange, MAX Purple and MAX Teal begins on November 19" | none |
| C58 | PASS | CBC, Nov 17 2018: "A new transitway of dedicated bus lanes was constructed along the middle of 17th Avenue S.E."; caption: "The new Max Purple bus route serves … Forest Lawn" | none |
| C59 | PASS | CBC: "the older ones from the pre-Calgary days still go by "townies."" | none |
| M1 | PASS | Open Calgary "Community District Boundaries" (surr-xmvs) API returns "FOREST LAWN" and "ALBERT PARK/RADISSON HEIGHTS". The repo file on origin/content-studio contains both names. ARP Map 1 (p. 9) labels both communities. | none (see A12) |

**Number checks.** Every number spoken in words matches its on-screen figure: 1883, 1884/1894, 1906–1912, 1910, 1913/1914, early 1950s, 1911, 1913, 1904, early 1920s, 1930, 1934, 1935, 1946/3, 1952, 1953, 1956, 1957, 1959/36 St SE, 1958, 1960, 3027, 114,000/241,675, Dec 30 1961, 12,000, 1967, 1990s, 1993, Sept 1993, Nov 2018. No imperial units are shown or spoken; Foran's square-mile figures are not used.

## 2. Flags

### Blocking

**B1. Part 4 reel: "also" with nothing before it.** The reel runs L49 → L51 → L53. L53 says "The business association **also** says the last mayor…". But L52, the first "business association's history says" line, is not in the reel, and "the business association" is never introduced. This is the same problem raised in round 1, and it is still unfixed. Fix, either way:
- insert L52 between L51 and L53 (about 16 words; Part 4 becomes roughly 64–70 s); or
- use a reel-only variant of L53: "The area's business association says the last mayor of Forest Lawn, Harry Akkerman, handed over the key to the town to Calgary's mayor, Harry Hays."

**B2. Part 2 reel: "the hamlets" and "the municipality" have no antecedent.** The reel runs L19 → L21 → L27 → L28 …. L21, L27 and L28 refer to "the hamlets", and L27 and L28 to "the municipality". L20 introduces both (the hamlets as part of the MD of Shepard), and it is not in the reel. The only place named before these lines is "this part of Calgary" (L19). So "the province took the hamlets out of the municipality" can be heard as "out of Calgary", which is false: they were outside Calgary until 1961. Fix:
- insert L20 after L19;
- to stay within 60–75 s, drop L30, which largely repeats the L19 hook. That gives about 167 words, roughly 67–73 s.

**B3. Part 3 reel: the hook's twist is never paid off.** The hook text "Calgary's first mosque was outside Calgary" and the line "in a town that wasn't part of Calgary yet" are never established in the reel's narration. The reel never says when the mosque opened (only the 0–3 s chip shows 1960), and never says that Forest Lawn joined Calgary only in 1961. L47 is the payoff line, and it is not in the reel. Fix:
- insert L47 after L46, giving L34 → L46 → L47 → L35 → L36 → L42 → L43 → outro → L48;
- this adds about 19 words and brings the reel to roughly 57–62 s.

### Advisory (does not block)

- **A1. Part 1 reel: "Then" points the wrong way.**
  - L1 describes the town's council, police and main street (1946–61). L6 follows with "**Then** came a land boom… between 1906 and 1912". "Then" implies the boom came after the town.
  - The dates spoken straight after limit the confusion.
  - Suggest inserting L2 ("So how did a few lots on the open prairie become a town…?") between L1 and L6. It works as a flashback bridge and also lengthens the reel (see A2).
- **A2. Reel lengths.**
  - Word counts (narration plus outro) are about 127 for Part 1, 157 for Part 2, 123 for Part 3 and 144 for Part 4.
  - At a synthetic voice's 140–150 wpm, Parts 1 and 3 come out around 50–55 s, below the stated 60–75 s.
  - Check against the rendered audio. The fixes in A1 and B3 add length.
- **A3. "In the nineteen thirties and forties" (L19 and the "1930s–1940s" chip; Part 2 caption "For years").**
  - The administrator ran the villages only from 1934 to 1946. Before 1934 the hamlets were administered by the MD of Shepard.
  - This is acceptable as loose decade phrasing. More precise: "From the mid-nineteen thirties until nineteen forty-six…", with the chip "1934–1946".
- **A4. L22 / C23: unlogged source conflict on the first settlers.**
  - UCalgary: "Eastern Canada and Eastern Europe".
  - ARP p. 8: "The first non-Indigenous settlers were largely Anglo-Saxon, but the area soon attracted newcomers from a variety of European backgrounds, many of them Polish and Ukrainian".
  - BRZ: "Immigrants from America and eastern and central Europe homesteaded here".
  - Not contradictory, but different. Log the conflict, or attribute the line as L24 does ("…says a University of Calgary atlas project").
- **A5. L25, "Getting to Calgary was the hard part."**
  - This is an interpretive sentence that is not in the claims table.
  - It also sits awkwardly with the film's own L11–L12: passenger trains served Hubalta from 1914 into the early 1950s.
  - Soften it (e.g. "Getting into the city wasn't easy.") or log it as framing tied to C26.
- **A6. L36 visual.**
  - The illustration places the post office and general store on a 1950s main street.
  - The ARP hedges the location ("presumably along 17 Avenue") and gives no date.
  - A generic, undated small-town scene would match the source better.
- **A7. Single-source anecdote shown as fact in promotional text.**
  - The key handover comes only from the BRZ.
  - It is attributed in the narration (L53), but stated flatly in the Part 4 hook, title, thumbnail and caption ("It handed Calgary the key").
  - Acceptable because the body attributes it. Optionally add "says the area's business association" to the Part 4 caption's second line.
- **A8. C19 rests on a weak source.**
  - It relies only on the CREB blog, whose same paragraph contains errors ("became a town in 1935", "Alberta Park").
  - The claim is consistent with the ARP (boom ended 1913).
  - Add the BRZ as corroboration: "With the coming of World War I the area was in a serious economic depression and many of the lots reverted back to the Municipality of Shepard."
- **A9. Claims-table bookkeeping (no effect on the film).**
  - Line references in the claims table are shifted from C34 onward: C34 cites L34 but the line is L35, and so on to C59, which cites L59 instead of L61. C7's "L46" should be L47. The narration table's claim column is correct.
  - Page cites: C14's Fig. 1 caption is on printed p. 6, not p. 7. C55's ARP 1993 sentence is on p. 8, not p. 9.
  - C21 would be better cited to final ARP p. 8 ("administered by the Municipal District of Shepard No. 220").
- **A10. On-screen source line "intlave.ca" (L32, L44, L52).**
  - The domain redirects to the BRZ homepage (www.intlave17se.ca), and the cited page is www.intlave17se.ca/community-history (heading "Our Community & History").
  - Acceptable; "intlave17se.ca" would match the citation exactly.
- **A11. Chapter timestamps in the film description.** The "0:00 …" timestamps contain numbers. The input says the house rules allow chapters in the full YouTube description. I could not verify that rule independently. No other caption or title contains numbers beyond "Part n of 4".
- **A12. Maps show today's outlines.**
  - The 1934 and 1935 maps label today's community outlines as the historic villages.
  - The credit "community outlines are today's" discloses this.
  - The BRZ notes that the 1934 Village of Forest Lawn "included Hubalta", and that newer communities sit in the area "once part of the Town of Forest Lawn", so the historic limits were larger than the two lit outlines.

### Checks passed
- **Opening hooks:** film L0; reels L0, L19, L34 and L49. All storyboards move from frame 0.
- **Closing questions:** film L64, reels L18, L33, L48 and L65. All are open or yes/no and not leading. L64 now asks "where Calgary's first mosque opened", which is neutral.
- **End CTA:** film narration END, the end card and all captions and the description have a comment prompt, a follow/subscribe prompt and calgaryinsight.ca.
- **Mosque chapter (L34, L45–L48, Part 3 title, caption, thumbnail, illustration):** neutral and respectful. It sticks to the sourced year, building, address and location outside the city limits, uses no value language, shows no worship imagery and doesn't name the congregation.
- **Correlation and causation:** no cause is asserted beyond what the sources say ("drew residents", "apparently to ease", "because of its affordability"). The 1950–1961 population comparison discloses the changing city limits.
- **Nothing partisan.**
- **No First Nations, Métis or Inuit content** in the film or the post text, so the Nation-naming rule does not apply. The ARP's Treaty 7 paragraph is not used.
- **No mention of a person named Hassan** in the narration, on-screen text, captions, titles or thumbnails. The only occurrence is the GitHub owner handle in the internal claims-table note for M1. Keep that out of any published text.
- **No imperial units.**
- **No numbers in captions or titles** other than "Part n of 4", apart from the timestamps in A11. The UTM slugs use words.

## 3. Verdict

All 61 claims (C1–C59, C42b, M1) PASS. Three blocking reel-order and payoff problems remain.

VERDICT: NOT APPROVED

Required changes:
1. **Part 4 reel:** insert L52 between L51 and L53, or replace L53 in the reel with "The area's business association says the last mayor of Forest Lawn, Harry Akkerman, handed over the key to the town to Calgary's mayor, Harry Hays." Update the reel captions to match.
2. **Part 2 reel:** insert L20 ("For years, the hamlets had no local government of their own. They were part of a rural municipality, the Municipal District of Shepard.") after L19. Drop L30 if needed to stay within 75 s. Update the reel captions to match.
3. **Part 3 reel:** insert L47 ("At the time, Forest Lawn was still its own town. So Calgary's first mosque opened outside the city limits.", with its chip "OUTSIDE CALGARY · 1960" and the sub "Forest Lawn joined Calgary at the end of 1961") after L46. Update the reel captions to match.

The advisory items A1–A12 are recommended but not required.

# Fact audit, round 2: 2026-12-31 FLAGSHIP "Tom Campbell's Hill"

Independent auditor. I didn't draft the script and haven't read earlier audits. On 2026-12-31 I downloaded all four source pages fresh with curl and checked the raw HTML text, not paraphrases. I checked the map claims with Python against `/home/claude/studio/motion/geo/calgary_base.json`. Rules applied: PLAYBOOK section 0 "Explain it properly", section 3 "Length rule for the ending" and section 3b "Fact audit".

Sources (all loaded, HTTP 200):
- CITY = https://www.calgary.ca/parks/locations/ne-parks/tom-campbells-hill.html
- HERITAGE = https://calgaryheritage.org/wp/celebrating-calgary-150-booms-and-busts-part-one/
- JOURNAL = https://calgaryjournal.ca/2015/03/03/calgary-s-best-kept-secret-in-the-city-s-core-of-urban-dwelling/
- EAGLE = https://www.cochraneeagle.ca/local-news/thursday-tack-and-tales-from-stockmens-memorial-foundation-2124029
- GEO = motion/geo/calgary_base.json (OSM + City of Calgary Community District Boundaries surr-xmvs)

## Claims

| # | Verdict | What the source actually says | URL |
|---|---|---|---|
| C1 | PASS | CITY, About the park: "The name originates from a large sign that stood on the hill for many years advertising Tom Campbell's Hats." JOURNAL: "Tom Campbell was a well-known hat maker who had an advertising billboard on this hill." HERITAGE photo caption: "Billboard advertising Tom Campbell's 'Smile' hat shop … [ca. Christmas, early 1940s]". So "billboard" is supported. This is a naming origin the City states, not a legend. | CITY; JOURNAL; HERITAGE |
| C2 | PASS | CITY: "sits along St. George's Drive and overlooks Memorial Drive and the converging Bow River and Nose Creek"; "overlooks the Bow River in the northeast part of the city"; address "25 St. George's Dr. N.E." | CITY |
| C3 | FAIL (building layer only) | The hill outline, Bow River, Nose Creek and Memorial Drive are verified in GEO. The OSM park polygon "Tom Campbell's Hill" has 16 vertices and is about 22.2 ha. The Bow centre line runs south of the hill (y ≈ -190 m at the hill's x) and Nose Creek runs to its east (x ≈ 3,666 m). The building layer is wrong. The row still says "downtown towers", which is out of date: r2 removed the towers. Also, `buildings_downtown` is a bounding box, not downtown. Of its 11,028 footprints, only about 590 have their centre in DOWNTOWN COMMERCIAL CORE (346), CHINATOWN (72), DOWNTOWN WEST END (64), EAU CLAIRE (60) or DOWNTOWN EAST VILLAGE (49). 1,349 are in BRIDGELAND/RIVERSIDE and 634 in RENFREW, which are the hill's own neighbourhoods. Most of the rest are in Hillhurst, Ramsay, Beltline, Bankview, Sunnyside, etc. Correct wording: "downtown building footprints (OSM), filtered to the downtown community districts". | GEO |
| C4 | PASS | HERITAGE: "Tom Campbell's Hats, a men's hat shop dating back to 1910". EAGLE: Tom Campbell's "Smile" Hat Shop in Calgary; "The illustrious store focused on mens hats". JOURNAL: "hat maker". | HERITAGE; EAGLE |
| C5 | PASS (single secondary source, labelled as such) | HERITAGE: "a men's hat shop dating back to 1910". "Nineteen ten" matches the 1910 stamp. No other source gives a founding year. | HERITAGE |
| C6 | PASS | CITY sentence as in C1, word for word ("large sign", "for many years", "advertising Tom Campbell's Hats"). The drawing is labelled as an illustration. | CITY |
| C7 | PASS | The on-screen quote matches the CITY sentence character for character, and the attribution to the City is correct. | CITY |
| C8 | PASS | CITY, History: "for a short period, as home to many exotic species from the Calgary Zoo. Following its use as a zoo pasture…". "For a time" is a fair neutral wording. Other accounts give longer spans: HERITAGE "for a couple decades the Calgary Zoo kept hoofed animals up there"; JOURNAL "From 1950 to 1985 … a paddock for zebras, camels and other hoofed animals". The video gives no duration, which avoids that conflict. | CITY (HERITAGE, JOURNAL) |
| C9 | PASS | CITY, History: "Following its use as a zoo pasture, a proposal was made to convert the area to an industrial park." Other accounts differ: JOURNAL says "proposed hotels and townhouses"; HERITAGE says "slated for development". The City is named on screen as the source, which is acceptable. | CITY |
| C10 | PASS | CITY: "This proposal was strongly opposed and the area was changed from an industrial park to a natural park." | CITY |
| C11 | PASS | CITY: "The park was created in 1991"; "changed … to a natural park". HERITAGE: "local residents fought for a park instead, which was established in 1991". EAGLE: "In 1991 this hill would honour the hatter and take the name Tom Campbell's Hill." "Nineteen ninety-one" matches the 1991 stamp. | CITY; HERITAGE |
| C12 | PASS | CITY: "The park has a small, but good example of Rough Fescue Grassland, which is one of this area's major ecosystems." "Protects" is a mild but fair reading of "natural park". | CITY |
| C13 | PASS | CITY: grassland "is home to a small mammal that's becoming increasingly difficult to find in the city, the Richardson's Ground Squirrel." | CITY |
| C14 | PASS | CITY: "The park features an interpretive exhibit …" "From the exhibit, there is an excellent view of the city skyline." JOURNAL: "The 270-degree skyline frames downtown to the west." | CITY; JOURNAL |
| C15 | PASS (interpretation, labelled) | Follows from CITY: the proposal was opposed and the area was changed to a natural park, created in 1991. | CITY |
| C16 | PASS (claim); the evidence note needs a correction | GEO, my own point-in-polygon test: the outline's centroid (x 3,023, y 720) is in BRIDGELAND/RIVERSIDE. A 5 m grid gives 78.3% of the outline's area in BRIDGELAND/RIVERSIDE and 21.7% in RENFREW. So "where most of the hill sits" and #Bridgeland pass. The table's note "about a fifth of the outline's corner points fall in RENFREW" is wrong: it is 5 of 16 distinct vertices (about a third). About a fifth of the **area** is in Renfrew. | GEO |
| C17 | PASS (fact); the zoo pin needs moving | JOURNAL: "Straight across, the south side of memorial drive, I'm looking over the tips of many trees on the zoo's property." In GEO, the "Calgary Zoo" landmark is 190 m east and 428 m south of the hill's centroid, so it is "just south". The bearing from the hill to downtown's origin is about 257° (west-southwest), 3.1 km away, and that sightline crosses the Bow. So "downtown to the west, across the Bow" passes. The problem: the zoo landmark point (x 3,213, y 292) sits **between Memorial Drive NE's two carriageways** (y ≈ 273 and ≈ 316 at that x). A pin placed at the landmark point is drawn on the road, not across it. | JOURNAL; GEO |
| C18 | n/a (removed) | Nothing to check. Downtown is covered by C3 (see the fix there). | — |
| C19 | PASS (question framing) | CITY, Park features: "Off-leash area". JOURNAL: "this park is reserved for citizens and their dogs." | CITY; JOURNAL |

## Flags

1. **Map: the building footprints labelled as downtown aren't downtown** (C3, storyboard beats 2 and 12, continuity bible). Several places treat the whole `buildings_downtown` layer as "downtown's real building footprints":
   - the pull-back to "downtown's building footprints to the west";
   - the L11 view cone sweeping "to downtown's footprints, which brighten";
   - "Downtown = the real OSM building footprints … warm glow".

   Unfiltered, the layer lights up about 2,000 houses in Bridgeland/Riverside and Renfrew, right next to the hill, plus Hillhurst, Ramsay, Sunnyside and others, as if they were downtown. Fix: anything labelled, glowing or brightening as "downtown" must be limited to footprints whose centre falls in DOWNTOWN COMMERCIAL CORE, DOWNTOWN WEST END, EAU CLAIRE, DOWNTOWN EAST VILLAGE and CHINATOWN (add BELTLINE only if you want to call it "downtown and Beltline"). Draw other footprints, if at all, in a neutral dim tone. Change C3's wording from "downtown towers" to "downtown building footprints (OSM, filtered to downtown community districts)".
2. **Map: the zoo pin sits on Memorial Drive** (C17, L1 pins, beat 7). The OSM landmark point lies between the road's carriageways, so it doesn't show "across Memorial Drive". Fix: move the pin anchor south of the southern carriageway and north of the Bow centre line, for example around x ≈ 3,210, y ≈ 100–150 (local metres). Note the offset in C17.
3. **Ending is too long and the hold is too short** (PLAYBOOK section 3, Length rule for the ending). The rule says to hold "about 1.5 s after the voice stops", with 4 s at most from the closing question to the last frame. The package plans a 1.1 s hold. Its spoken close, "Did you know? Yes or no? Drop your thoughts below.", is 10 words. At the package's own rate of 2.5 words a second that is about 4.0 s of voice, so the ending comes to about 5.1 s, not "within 4 s". Fix: speak only "Did you know? Drop your thoughts below." and keep "Yes or no?" in the big on-screen closer text if you like. Captions must then match the shortened spoken line word for word. Hold about 1.5 s. Measure the rendered Kokoro clip and confirm the ending is 4.0 s or less. If it is still over, the measured voice line must be about 2.5 s or less.
4. **The C16 evidence note is wrong** (see the table). Change it to "about a fifth of the outline's area (5 of 16 vertices) falls in RENFREW".

Checks that passed (not flagged):
- **Opening hook:** spoken L0 plus the 6-word on-screen hook "Its name came from a billboard", on screen from frame 0. Visual hook named in storyboard beat 1: push-in, outline pulse, drawn billboard from frame 0.
- **Closing question:** "Did you know? Yes or no?" is neutral and two-sided, and it is spoken and shown big.
- **End CTA for a video under 2:00:** closing question, "Drop your thoughts below 👇" and calgaryinsight.ca on the closer frame. No end card or spoken follow line. Mid-video follow pill plus a 🔔 follow line in every caption.
- **Numbers:** "nineteen ten" = 1910 and "nineteen ninety-one" = 1991. No digits in the Facebook, Instagram or YouTube Short captions, the titles or the tags. The film description's chapters will hold timestamps, which PLAYBOOK allows for chapters.
- **Hassan:** no mention in the narration, on-screen text, storyboard or captions.
- **Neutrality:** the opposition is reported as the City states it. Nothing partisan.
- **Attribution and labels:** the name origin is attributed ("The City says…" plus an on-screen quote). No resemblance claim, so no photo is required. All drawings are labelled as illustrations.
- **Indigenous history:** the topic isn't Indigenous history (the video doesn't cover pre-ranch use), so that rule doesn't apply.
- **First-time viewer:** gets what the hill is, the surprise (a billboard) and why (the sign stood there for years, per the City).

Notes (don't block approval; worth doing):
- The beat-7 hoofprints imply hoofed animals. That is supported by HERITAGE ("kept hoofed animals") and JOURNAL ("zebras, camels and other hoofed animals"). Add that support to the C8 row.
- A real archival photo of the billboard exists: Glenbow, "Billboard advertising Tom Campbell's 'Smile' hat shop, ca. early 1940s", shown on the HERITAGE page. If it is reuse-licensed, it would make the hook stronger than a drawing. Note the real sign said "'Smile' hat shop", while the drawing says "TOM CAMPBELL'S HATS"; the "Illustration, not the real sign" label covers this.
- "That plan was strongly opposed" doesn't say by whom. HERITAGE says "local residents fought for a park"; "strongly opposed by local residents" would answer the obvious viewer question. Optional.
- Doubter test: the audit input doesn't include it. The likely comment is "It was hotels and townhouses, not an industrial park" (JOURNAL). The video answers it with "Source: City of Calgary" on the L7/L8 screens.
- Don't state the park's area from the OSM outline (about 22 ha). The City says about 18 ha.
- Caption format: PLAYBOOK wants `More Calgary stories, studies and analysis: calgaryinsight.ca` on one line. The captions split it over two lines. The follow line reads "for more Calgary Insight Origins stories", where the playbook says "for more Calgary stories".

VERDICT: NOT APPROVED. Fixes needed:
1. Limit every footprint drawn, labelled or brightened as "downtown" (L1 pull-back, L11 view cone, continuity bible) to the downtown community districts listed in flag 1, and change C3's wording to match.
2. Move the CALGARY ZOO pin off Memorial Drive to south of the southern carriageway (around x 3,210, y 100–150) and note it in C17.
3. Shorten the spoken close to "Did you know? Drop your thoughts below." (keep "Yes or no?" on screen only, if wanted). Hold about 1.5 s after the voice, and confirm from the measured audio that the ending is 4.0 s or less.
4. Correct the C16 evidence note to "about a fifth of the area (5 of 16 vertices) in RENFREW".

All fact claims C1–C2 and C4–C19 pass against their sources. Only the map-data presentation, the ending timing and one note in the claims table need fixing.

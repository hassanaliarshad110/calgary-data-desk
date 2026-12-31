# Fact audit, round 3 (independent auditor) · 2026-12-31 FLAGSHIP · Tom Campbell's Hill

Inputs: audit_input_r3.md (doubter test, narration L0-L12 + Q, on-screen text, storyboard, captions, claims table C1-C19), PLAYBOOK.md sections 0 ("Explain it properly"), 3 (ending length rule) and 3b.
All four source pages were downloaded fresh today (HTTP 200) and read as raw text. Map claims were recomputed with shapely from /home/claude/studio/motion/geo/calgary_base.json.

## Claims

| # | Verdict | What the source actually says | URL |
|---|---|---|---|
| C1 | PASS | City, About the park: "The name originates from a large sign that stood on the hill for many years advertising Tom Campbell's Hats." Journal: "Tom Campbell was a well-known hat maker who had an advertising billboard on this hill." Heritage page also shows a Glenbow photo captioned "Billboard advertising Tom Campbell's 'Smile' hat shop". So "billboard" for the City's "large sign" is fair. The origin of the name comes from the City's official page, so it is a documented account and not a legend. The hook is answered with attribution in L4. | https://www.calgary.ca/parks/locations/ne-parks/tom-campbells-hill.html ; https://calgaryjournal.ca/2015/03/03/calgary-s-best-kept-secret-in-the-city-s-core-of-urban-dwelling/ |
| C2 | PASS | City: "sits along St. George's Drive and overlooks Memorial Drive and the converging Bow River and Nose Creek"; "overlooks the Bow River in the northeast part of the city". | https://www.calgary.ca/parks/locations/ne-parks/tom-campbells-hill.html |
| C3 | PASS (map data) | The geo pack has the "Tom Campbell's Hill" park polygon (OSM), the Bow River and Nose Creek centre lines, and Memorial Drive NE/SE (trunk and primary). All five named districts are in communities.items (City Community District Boundaries): DOWNTOWN COMMERCIAL CORE, DOWNTOWN WEST END, EAU CLAIRE, DOWNTOWN EAST VILLAGE, CHINATOWN. 591 of the 11,028 buildings_downtown footprints have their centroid inside those five districts. | calgary_base.json |
| C4 | PASS | Heritage: "a sign that used to stand on the hill and advertise for Tom Campbell's Hats, a men's hat shop dating back to 1910". Eagle: "Tom Campbell's "Smile" Hat Shop in Calgary. The illustrious store focused on mens hats". | https://calgaryheritage.org/wp/celebrating-calgary-150-booms-and-busts-part-one/ ; https://www.cochraneeagle.ca/local-news/thursday-tack-and-tales-from-stockmens-memorial-foundation-2124029 |
| C5 | PASS | Heritage: "a men's hat shop dating back to 1910". "nineteen ten" = 1910. Only one source gives this date (a heritage society), and the table labels it that way. | https://calgaryheritage.org/wp/celebrating-calgary-150-booms-and-busts-part-one/ |
| C6 | PASS | City: "a large sign that stood on the hill for many years advertising Tom Campbell's Hats". The drawing is labelled "Illustration, not the real sign". | https://www.calgary.ca/parks/locations/ne-parks/tom-campbells-hill.html |
| C7 | PASS | The on-screen quote matches the City's sentence word for word, and the attribution is correct. | https://www.calgary.ca/parks/locations/ne-parks/tom-campbells-hill.html |
| C8 | PASS | City, History: "for a short period, as home to many exotic species from the Calgary Zoo. Following its use as a zoo pasture…". The hoofprint icons are supported by Heritage ("the Calgary Zoo kept hoofed animals up there") and the Journal ("paddock for zebras, camels and other hoofed animals"). The sources disagree on how long: the City says "short period", Heritage "a couple decades", the Journal "1950 to 1985". The script's neutral "for a time" avoids that conflict. | City page; Heritage; Journal |
| C9 | PASS | City: "Following its use as a zoo pasture, a proposal was made to convert the area to an industrial park." The Journal mentions proposed hotels and townhouses. That does not contradict the City, and the City is named on screen as the source. | https://www.calgary.ca/parks/locations/ne-parks/tom-campbells-hill.html |
| C10 | PASS | City: "This proposal was strongly opposed…". No side is named or judged. | City page |
| C11 | PASS | City: "The park was created in 1991"; "the area was changed from an industrial park to a natural park". Heritage: "local residents fought for a park instead, which was established in 1991". "nineteen ninety-one" = 1991. | City page; Heritage |
| C12 | PASS | City: "The park has a small, but good example of Rough Fescue Grassland, which is one of this area's major ecosystems." Saying a natural park "protects" it is a fair paraphrase. | City page |
| C13 | PASS | City: the grassland "is home to a small mammal that's becoming increasingly difficult to find in the city, the Richardson's Ground Squirrel." | City page |
| C14 | PASS | City: "The park features an interpretive exhibit…" and "From the exhibit, there is an excellent view of the city skyline." | City page |
| C15 | PASS (interpretation, supported) | City: the proposal "was strongly opposed and the area was changed from an industrial park to a natural park". The park has been a natural park since 1991, and no source mentions any industrial construction, so "never built" follows directly from the account. | City page |
| C16 | PASS (map data) | Recomputed: the park centroid (x 3023, y 720) is in BRIDGELAND/RIVERSIDE. 78.5% of the area is in BRIDGELAND/RIVERSIDE and 21.5% in RENFREW, and 5 of 16 outline vertices are in RENFREW. "Where most of the hill sits" and #Bridgeland hold. | calgary_base.json |
| C17 | PASS (map data) | OSM "Calgary Zoo" point is at x 3213.5, y 291.7. At x 3210, Memorial Drive's two carriageways cross at y 315.5 and y 273.6, so the OSM point sits between them, and the Bow crosses at y -227.7. The drawn pin (3210, 120) is 171.7 m south of the OSM point, south of the southern carriageway and north of the Bow. It is also directly below the hill (hill x 2761-3222, y 375-1176), so "just south, across Memorial Drive" is correct. Journal: "Straight across, the south side of memorial drive, I'm looking over the tips of many trees on the zoo's property." From the hill centroid, a straight line to the downtown districts crosses the Bow. | calgary_base.json; Journal |
| C18 | n/a | Removed (no 3D skyline). | — |
| C19 | PASS | City, Park features: "Off-leash area". The Journal also says the park is "reserved for citizens and their dogs". | City page |

Captions and descriptions also checked against these sources and they PASS: "stood on this hill above the Bow River for many years", "a pasture for zoo animals for a time", "a plan to make it an industrial park was strongly opposed", "before it became a natural park", "named after a large sign that once stood on the hill". The YouTube titles ("Named After a Hat Seller's Billboard") are covered by C1 and C4.

## Flag checklist

- Factual sentences missing from the claims table: none. L5 ("the billboard isn't the only surprise") is a transition, not a claim.
- Numbers in words: "nineteen ten" = 1910 and "nineteen ninety-one" = 1991, both matching the stamps. No other numbers.
- Interpretation stated as fact: only C15 is an interpretation, and the source supports it directly (see above). No estimates or projections.
- First-time viewer: the narration explains what the hill is, who Tom Campbell was (a hat seller), that his sign stood there, and that the City says the name comes from it. The Short cut (without L9-L11) still makes sense going into L12. Nothing needs prior knowledge.
- Resemblance, legend or intention as fact: none. The name origin is the City's documented account, and L4 attributes it. The drawn billboard is labelled as an illustration. There is no looks-like claim, so no photo is needed.
- Partisan or unfair content: none. The opposition is reported as the City states it, with no side named.
- Closing question: "Did you know? Yes or no?" is open and neutral.
- Opening hook: present, spoken and on screen ("Its name came from a billboard", 6 words, from frame 0).
- Visual hook in the storyboard: present and specific. Beat 1 has the push-in from 1.0 to 0.85 m/px, the outline pulse, the drawn billboard from frame 0, and the hook words from -0.12 s.
- End CTA (under 2:00, no end card): present. The closing question is spoken and on screen, with "Drop your thoughts below 👇" and calgaryinsight.ca in the same frame and a ~1.5 s hold. A mid-video Follow pill is planned, and every caption has the "🔔 Follow @calgaryinsight for more Calgary stories" line above the calgaryinsight.ca line.
- The name Hassan: does not appear anywhere in the audit input.
- Numbers in captions: none (FB, IG/YT Short, YouTube description, titles and tags checked). The only placeholder is "Chapters <filled from the measured EDL>", which the rules allow in the long description.
- Indigenous content: none in the video, so the section 0 Indigenous rule does not apply.
- Timing: the plan states that the ending must be ≤ 4.0 s, measured after voicing. That is a render check, not an audit blocker.

## Non-blocking notes (for the render pass; not audit flags)

1. Storyboard beat 13 says "three chips stack beside the hill", but the on-screen text for L12 lists four chips (SIGN · ZOO PASTURE · NEVER BUILT · PARK). Make the storyboard match the on-screen list.
2. The C17 note says downtown is "west-southwest". Measured from the hill centroid, the Commercial Core is about 9° south of due west (Chinatown and Eau Claire are just north of west), so "west" is the better word. Nothing on screen or in the narration states a direction, so no change is needed in the video.
3. Render checks: measure the ending (start of "Did you know?" to the last frame) at ≤ 4.0 s, and use the standard wording for the mid-video pill, "🔔 Follow @calgaryinsight for more Calgary stories".

VERDICT: APPROVED

# Independent fact audit, round 3: 2027-01-01 FLAGSHIP (Beltline: houses and warehouses to towers)

Auditor: independent. I read only `audit_input_r3.md`, then opened every source myself on 2027-01-01.

## Sources opened

| # | Source | Result |
|---|---|---|
| S1 | City of Calgary, Beltline ARP Part 1 PDF (26.6 MB) | Loaded. Cover says "Status DRAFT V3 - 2023 June". Section 3.1/3.2 (printed pp. 15-16) and Appendix A: Beltline History (printed pp. 79-97) read in full. |
| S2 | Heritage Inspires YYC, Communities: Beltline | Loaded. Text read in full. |
| S3 | City of Calgary, Connaught-Beltline Heritage Walking Tour PDF | Loaded. Says "c 1986 / Reprinted 2003". Introduction read. |
| S4 | City of Calgary Community Profile, Beltline PDF (2021 Census; "The City of Calgary. (2023)") | Loaded. Snapshot, Population, Housing and Mobility and Glossary read. HTML profile page returns 200. |
| S5 | Open Data cchr-krqg (3D Buildings - Citywide) | Metadata and columns confirmed: `height_max`, `min_space_ayoc`. Data updated 2026-12-18. |
| S6 | Open Data 4bsw-nn7w (Current Year Property Assessments) | Columns confirmed: `year_of_construction` ("Account AYOC"), `roll_year`. Live query: every row is `roll_year` = 2026, so the "2026 assessment" label is correct. |
| S7 | Open Data b7du-6647, 4dx8-rtm5, surr-xmvs | All resolve. surr-xmvs has a BELTLINE polygon (comm_code BLN). |

I also checked the data independently. I pulled cchr-krqg buildings in a bounding box and tested each building's rooftop point against the surr-xmvs BELTLINE polygon, using an approximate projection. That gave 898 buildings, against the 901 claimed. The gap fits the point-versus-footprint method, so the figure is consistent. The earliest `min_space_ayoc` is 1896, which matches a counter starting in the 1890s. 20 buildings carry the 1900 placeholder and 215 have no year, which matches "grey: year not recorded". The first-comment link calgaryinsight.ca/communities/beltline/ returns 200.

## Claims table

| # | Verdict | What the source says | Source checked |
|---|---|---|---|
| C1 | PASS | The summary is borne out by App. A. Pre-WWI boom: "single-family homes, duplexes, and small apartment buildings". "a new warehouse district emerged". 1960s: "large apartment buildings. Condominium towers followed in the 1970s". Recent: "high-rise developments ... highrise construction on former longtime parking lots". | S1 App. A (printed pp. 84-85, 96-97) |
| C2 | PASS | 3.1: "The northern boundary is the CPR tracks". 3.2: the north-south streets "serve as the connections or 'bridges' into Downtown as they physically breach the CPR tracks via the railway underpasses". surr-xmvs has the BELTLINE polygon. | S1 pp. 15-16; S7 |
| C3 | PASS | "Beltline's name and distinctive identity derive from the establishment in 1909 of the Calgary Municipal Railway (the forerunner of Calgary Transit) and its belt line, a circle streetcar route around a portion of the neighbourhood, that year." S2: "The name Beltline comes from Calgary Municipal Railway's Route No. 5, the 'belt line', a streetcar line that once connected the area to downtown." The table's quote cuts S2 off after "a streetcar line". No contradiction, but S2 gives no date and does not call it a loop. | S1 App. A (start, printed p. 79/80); S2 |
| C4 | PASS | "the roads that lined the original Beltline route (12 Avenue SW, 17 Avenue SW, 1 Street SW and 14 Street SW)". The exact track path is correctly labelled "schematic". | S1 App. A "Roads and Transportation" (printed p. 85); S7 4dx8-rtm5 |
| C5 | PASS | S1: "Extensive construction of single-family homes, duplexes, and small apartment buildings followed during the pre-First World War boom beginning around 1906". S3: "Calgary experienced a period of intense development from 1905 to 1914. Most of the older buildings in Connaught-Beltline were built during this pre-World War One boom" and "Wood-frame houses and small brick apartment blocks were built in large numbers". The 1905-1914 stamp is supported by S3. | S1 App. A (printed p. 85); S3 Introduction |
| C6 | PASS | "a new warehouse district emerged along the northern edge of the eastern Beltline. Railway spurs and leads connected the CPR tracks to warehouse shipping and receiving platforms in the lane between 10 and 11 avenues." S2: "warehouses sprang up south of the ... CPR tracks along 10th and 11th Avenues". | S1 App. A (printed p. 85); S2 |
| C7 | PASS | "Beltline began to change after the Second World War. The eclipse of railway freight services by trucking made the warehouse district redundant." The cause is stated by the source, so this is not correlation presented as cause. | S1 App. A "Transformation of Beltline" (printed p. 96) |
| C8 | PASS | "In Connaught, this trend reversed beginning in the 1960s when family homes were replaced on a wide scale by large apartment buildings." 3.2: "Connaught: located between 14 Street SW and 4 Street SW." App. A: "West of 4 Street SW, Beltline lies within Section 16 and became known as Connaught." | S1 pp. 16, 84, 96 |
| C9 | PASS (narration). See blocking flag B1 for the on-screen chip. | "Condominium towers followed in the 1970s, and Connaught became Calgary's first high-rise neighbourhood." The narration is correctly attributed ("the City says") and correctly limited to Connaught. | S1 App. A (printed p. 96) |
| C10 | PASS | "The Beltline Community District was officially formed in 2003 when the former communities of Connaught and Victoria Park were amalgamated." "Victoria Park: located between 4 Street SW and the Elbow River." S2: "created in 2003 after the amalgamation of the Connaught and Victoria Park districts". | S1 pp. 15-16; S2 |
| C11 | PASS | Dwellings by Period of Construction, Beltline: occupied private dwellings 16,985; "2016 to 2021" 3,345, 20% (3,345/16,985 = 19.7%, so "one in five" holds). 2021 Census, Beltline community. | S4 Housing and Mobility (printed p. 19) |
| C12 | PASS | "Population in private households in 2021: 25,880". "About twenty-six thousand" is a fair rounding, and the wide-cut note discloses "population in private households". | S4 Snapshot p. 1, p. 2 |
| C13 | PASS | Dwellings by Structure Type: Beltline 14,660, 86% (14,660/16,985 = 86.3%, so "more than eight in ten" holds); Calgary 40,700, 8% (40,700/502,315 = 8.1%, so "fewer than one in ten" holds). The table reads "more than 5 storeys", but the glossary defines the category as "a high-rise apartment building that has five or more storeys", so the wording is correct. Citation nit: the table is on printed p. 20, not p. 19, and the glossary starts on p. 25. | S4 Housing (printed p. 20), Glossary |
| C14 | PASS | "the Hester, Lorraine, and Moxam apartment buildings remain extant". "Kipling Square (601-10 Avenue SW), an extant retail complex in a converted 1914 warehouse". "the late 1980s and early 1990s saw a rejuvenation of the warehouse district as old warehouse buildings were restored and adapted to new uses". S3 agrees: "there are still many distinctive buildings left between the towers." | S1 App. A (printed pp. 85, 96-97); S3 |
| C15 | PASS | The datasets exist, with the fields named: HEIGHT_MAX and MIN_SPACE_AYOC in cchr-krqg, YEAR_OF_CONSTRUCTION in 4bsw-nn7w, and roll year 2026. My independent count was 898 buildings against the 901 claimed (consistent). The earliest year, 1896, supports the "1890s" counter start. The 1900 placeholder and missing years support the "grey: year not recorded" note. The notes "Only buildings standing today are shown" and "Buildings standing today, by year built" are present. | S5, S6, S7 (live API queries, 2027-01-01) |
| C16 | PASS | Closing question, not a factual claim. It is neutral and balanced between two options, with no leading framing. | n/a |
| C17 | PASS | "its fleet was converted in 1946-50 to buses and to trackless, rubber-wheeled electric trolley coaches that spanned the neighbourhood until they too were withdrawn from service in 1974." So "long gone" and "old streetcar loop" are supported. | S1 App. A (printed p. 96) |

All 17 claims pass against their sources.

## Blocking flags

**B1. On-screen boundary mismatch at L7: the "first high-rise neighbourhood" chip drops "Connaught".**
The source (S1 p. 96) says **Connaught**, the western part west of 4 St SW, became Calgary's first high-rise neighbourhood. The narration gets this right. The L7 on-screen chip, however, reads only "CALGARY'S FIRST HIGH-RISE NEIGHBOURHOOD", over a 3D orbit in which "1970s towers rise" with no limit to Connaught. In a video about the Beltline, the label on its own tells the viewer that the whole Beltline, Victoria Park included, was the first high-rise neighbourhood. That is a geographic boundary error in on-screen text.
Exact fix:
- Change the chip to **"CONNAUGHT: CALGARY'S FIRST HIGH-RISE NEIGHBOURHOOD"**. Keep the note "City of Calgary, Beltline ARP Part 1 (draft, 2023)".
- In the L7 storyboard card and the beat list, either keep the 1970s tower highlight inside Connaught (west of the 4 St SW divide line already drawn in L6), or keep the "CONNAUGHT" name label on screen through L7.
- Update the L7 storyboard card text from "1970s, FIRST HIGH-RISE NEIGHBOURHOOD" to "1970s, CONNAUGHT: CALGARY'S FIRST HIGH-RISE NEIGHBOURHOOD".

No other blocking issues were found. The other required checks:
- **Opening hook:** present. L0 is spoken by 0.3 s, with kinetic text from frame 0.
- **Visual hook in the storyboard:** present. The 3D time-lapse with a year counter runs from frame 0.
- **Hook paid off:** yes, by L3-L4 and L6-L9 in the wide cut, and by L4 and L6-L9 in the Short.
- **Closing question:** present, neutral and not one-sided.
- **End CTA under the house rule (both cuts under 2:00):** compliant. There is no end card or subscribe button. The closing frame carries "Old or new?", "Drop your thoughts below 👇" and calgaryinsight.ca, and there is a mid-video follow pill.
- **Captions:** all three sets (Facebook, Instagram/YouTube Short, YouTube film) carry the question, a follow or subscribe line, and calgaryinsight.ca. The "Subscribe" line in the YouTube description is text, not a button, so it does not break the rule.
- **Channel owner's personal name:** none anywhere. Credit is calgaryinsight.ca and @calgaryinsight only.
- **Imperial units:** none.
- **Indigenous content:** not touched, so nothing needs a named Nation.
- **Partisan or unfair content:** none. The ARP's critical view of the 1970s towers ("not conducive to community-building") is left out, which keeps the piece even-handed.
- **Numbers in words against figures:** all match. 1909, 2003, 2021, 2016, "twenty-six thousand" = 26,000 (25,880), "one in five" = 20%, "more than eight in ten" = 86%, "fewer than one in ten" = 8%.
- **Estimates stated as facts:** none. Census counts are stated as counts, and 26,000 is flagged "about".
- **Correlation as cause:** none. The one causal link (trucking made the warehouses redundant) is stated by the source.
- **Resemblance, nickname, legend or opinion stated as fact:** none. "First high-rise neighbourhood" is attributed to the City in the narration.
- **Factual caption sentences missing from the claims table:** none. The caption sentences map to C3, C6, C8, C10, C14 and C17.

## Optional suggestions (non-blocking)

1. **L11 wording, mainly for the Short.** The Short cuts L3, so "old apartment blocks" is never introduced there. After L6, a viewer could take it to mean the 1960s blocks, while the glow shows buildings from 1914 or earlier. Suggested wording for both cuts: "Yet between the towers, some apartment blocks and warehouses from more than a century ago are still standing." This matches the note "Glow: built 1914 or earlier". It is supported by the Hester, Lorraine and Moxam apartments (boom era) and the 1914 Kipling Square warehouse (S1 p. 85).
2. **L9 visual period.** The storyboard has "2010s towers rise fast" under the chip "HOMES BUILT 2016-2021". Consider highlighting buildings with a year of 2016 or later so the picture and the stat share one period. Alternatively, add S1 p. 97 ("highrise construction on former longtime parking lots") to C11 as the source for "the towers kept coming".
3. **L0 hook and time-lapse.** The cumulative reveal shows only survivors, so the houses that were replaced never appear. The note "Only buildings standing today are shown" discloses this. Consider keeping that note on screen during L0 itself, not only in the legend scenes.
4. **Citation housekeeping.**
   - C13: the structure-type table is on printed p. 20 and the glossary on p. 25.
   - C3: quote Heritage Inspires in full ("...a streetcar line that once connected the area to downtown").
   - C6 and the L4 storyboard: the ARP's "eastern Beltline" refers to its Part 1 planning area. Surviving warehouses such as Kipling Square (601-10 Ave SW) sit west of 4 St SW, so do not limit the lane highlight to the far east.
5. **Source status.** Source 1 is a draft (V3, June 2023), and the on-screen note already says "draft". No change needed; just keep the label.

## Verdict

All 17 claims pass. One blocking flag remains: B1, the L7 on-screen chip and storyboard boundary.

Exact fix: change the L7 chip to "CONNAUGHT: CALGARY'S FIRST HIGH-RISE NEIGHBOURHOOD". Keep the 1970s tower highlight or the "CONNAUGHT" label confined to Connaught (west of 4 St SW) for the length of L7. Update the L7 storyboard card to match.

VERDICT: NOT APPROVED

# Independent fact audit, round 2: 2027-01-01 FLAGSHIP (Beltline, Calgary Insight Origins)

Auditor: independent. I opened and read every source myself on 2027-01-01. Working copies were kept in the session scratchpad.

Sources opened:
- S1: Beltline ARP Part 1 PDF. Loads. It is "DRAFT V3 - 2023 June". I read section 3.1 and Appendix A in full.
- S2: Heritage Inspires YYC, Communities: Beltline. Loads.
- S3: Connaught-Beltline Heritage Walking Tour PDF. Loads, marked "c 1986, Reprinted 2003".
- S4: Community Profile, Beltline PDF (2021 Census). Loads. The HTML profile page also returns 200.
- S5 to S7: open datasets cchr-krqg, 4bsw-nn7w, b7du-6647, 4dx8-rtm5 and surr-xmvs. Metadata and columns for all of them load.

## Claims

| # | Verdict | What the source says | Source checked |
|---|---|---|---|
| C1 | PASS | App. A: "single-family homes, duplexes, and small apartment buildings"; "a new warehouse district emerged"; "family homes were replaced on a wide scale by large apartment buildings. Condominium towers followed in the 1970s"; "high-rise developments"; "highrise construction on former longtime parking lots". The houses, warehouses, towers arc is a fair summary. | S1 |
| C2 | PASS | 3.1: "The northern boundary is the CPR tracks"; 3.2: north-south streets are "bridges" into Downtown "as they physically breach the CPR tracks via the railway underpasses". surr-xmvs has a BELTLINE polygon (comm_code BLN, sector CENTRE). | S1, surr-xmvs |
| C3 | PASS | App. A: "Beltline's name and distinctive identity derive from the establishment in 1909 of the Calgary Municipal Railway (the forerunner of Calgary Transit) and its belt line, a circle streetcar route around a portion of the neighbourhood, that year." Heritage Inspires: name "comes from Calgary Municipal Railway's Route No. 5, the 'belt line', a streetcar line". | S1, S2 |
| C4 | PASS | App. A: "the roads that lined the original Beltline route (12 Avenue SW, 17 Avenue SW, 1 Street SW and 14 Street SW)". The on-screen label correctly calls the path schematic. Street Centreline dataset exists (full_name, line). | S1, 4dx8-rtm5 |
| C5 | PASS | ARP: "Extensive construction of single-family homes, duplexes, and small apartment buildings followed during the pre-First World War boom beginning around 1906". Walking Tour: "Calgary experienced a period of intense development from 1905 to 1914. Most of the older buildings in Connaught-Beltline were built during this pre-World War One boom ... Wood-frame houses and small brick apartment blocks were built in large numbers." (See blocking flag B1 on the storyboard year.) | S1, S3 |
| C6 | PASS | ARP: "a new warehouse district emerged along the northern edge of the eastern Beltline. Railway spurs and leads connected the CPR tracks to warehouse shipping and receiving platforms in the lane between 10 and 11 avenues." Heritage Inspires: "warehouses sprang up south of the ... CPR tracks along 10th and 11th Avenues". | S1, S2 |
| C7 | PASS | App. A: "Beltline began to change after the Second World War. The eclipse of railway freight services by trucking made the warehouse district redundant." The cause is the source's own. | S1 |
| C8 | PASS | App. A: "In Connaught, this trend reversed beginning in the 1960s when family homes were replaced on a wide scale by large apartment buildings"; "West of 4 Street SW, Beltline lies within Section 16 and became known as Connaught". 3.2: "Connaught: located between 14 Street SW and 4 Street SW." | S1 |
| C9 | PASS | App. A: "Condominium towers followed in the 1970s, and Connaught became Calgary's first highrise neighbourhood." Correctly attributed to the City. | S1 |
| C10 | PASS | 3.1: "The Beltline Community District was officially formed in 2003 when the former communities of Connaught and Victoria Park were amalgamated." 3.2: "Victoria Park: located between 4 Street SW and the Elbow River." Heritage Inspires: "created in 2003 after the amalgamation of the Connaught and Victoria Park districts". | S1, S2 |
| C11 | PASS | "Dwellings by Period of Construction", Beltline: 2016 to 2021 = 3,345 of 16,985 occupied private dwellings, 20% (exactly 19.7%). "One in five" and "since 2016" match. The Calgary comparison (9%) is not used. | S4 |
| C12 | PASS | "Population in private households in 2021: 25,880" (snapshot and Population and Dwellings). "About twenty-six thousand" is correct rounding, and the on-screen note discloses the private-household basis. | S4 |
| C13 | PASS | Structure type table: "Apartment in a building that has more than 5 storeys": Beltline 14,660 (86%); Calgary 40,700 (8%, exactly 8.1% of 502,315). Glossary: "Apartment, five or more storeys: A dwelling unit in a high-rise apartment building that has five or more storeys." "More than eight in ten" and "fewer than one in ten" match. Boundaries: Beltline community vs City of Calgary. | S4 |
| C14 | PASS | App. A: "the Hester, Lorraine, and Moxam apartment buildings remain extant"; "Kipling Square (601–10 Avenue SW), an extant retail complex in a converted 1914 warehouse"; "the late 1980s and early 1990s saw a rejuvenation of the warehouse district as old warehouse buildings were restored and adapted to new uses". The Walking Tour also says "there are still many distinctive buildings left between the towers". | S1, S3 |
| C15 | PASS | cchr-krqg ("3D Buildings - Citywide") has height_max and min_space_ayoc. 4bsw-nn7w has year_of_construction, and roll_year = 2026 for all 605,774 rows, so "2026 assessment" is correct. I rebuilt the count: 3D buildings whose centroid falls inside the surr-xmvs BELTLINE polygon = **901** (890 CONSTRUCTED, 8 NEW, 3 CHANGED). Recorded years run from 1896, and BLN assessment years reach the 2020s, so the 1890s to 2020s counter holds. b7du-6647 (Tracks - Non LRT Centre Line) exists. | cchr-krqg, 4bsw-nn7w, b7du-6647, surr-xmvs |
| C16 | PASS | Neutral closing question: two balanced options, no loaded wording. | n/a |
| C17 | PASS | App. A: "its fleet was converted in 1946–50 to buses and to trackless, rubber-wheeled electric trolley coaches ... until they too were withdrawn from service in 1974." "A streetcar loop that's long gone" and "an old streetcar loop" are supported. | S1 |

## Checklist results (no issue found)
- **Numbers in words vs figures:** nineteen oh nine = 1909; twenty twenty-one; twenty sixteen; about twenty-six thousand = 25,880; more than eight in ten = 86%; fewer than one in ten = 8%; one in five = 20%. All consistent.
- **Periods and boundaries:** census items are all 2021, Beltline community vs City of Calgary. Connaught and Victoria Park are placed correctly (4 St SW divide). The surr-xmvs BELTLINE polygon runs east to the Elbow River, so it matches "Connaught + Victoria Park".
- **Causal claim:** L5's cause (trucking made the warehouses redundant) is taken directly from the source.
- **Attribution:** L7 is attributed ("the City says"). There are no unattributed nicknames or legends, and the name origin is sourced to two bodies.
- **Accessibility and balance:** Connaught (L6) and Victoria Park (L8) are introduced for first-time viewers, and "belt line" is explained as a loop. Nothing is partisan.
- **Hook and close:** the opening hook is at L0 (spoken by 0.3 s, text at frame 0). The visual hook (3D time-lapse with year counter) is in the storyboard, and the video pays it off (houses L3, warehouses L4, towers L6 to L9). The closing question is neutral.
- **Short cut (minus L3, L5, L10):** still reads coherently. "In the twenty twenty-one census" first appears in L9, so L10's "In that census" is only in the wide cut, where it follows L9.
- **House CTA rule:** both cuts are declared under 2:00. There is no end card or subscribe button. The closing frame has "Drop your thoughts below 👇" and calgaryinsight.ca, and there is a mid-video follow pill. Both captions carry the question, a follow line and calgaryinsight.ca. The subscribe line is only in the YouTube film description, which is fine. I could not measure runtimes (no EDL supplied), so I accepted them as declared.
- **Channel owner name, units, Indigenous content:** no personal name of the channel owner appears; credit is calgaryinsight.ca and @calgaryinsight only. No imperial units. The script does not touch Indigenous history, so no Nation attribution is needed.
- **Claims table coverage:** every factual sentence in the narration, on-screen text and captions maps to a claim. "And the towers kept coming" is covered by C1 (ARP "high-rise developments", "highrise construction").

## Blocking flags

**B1. L3 period mismatch inside the production spec.** The on-screen text (section 4) and the change log say the L3 stamp is **"1905–1914"**, but the storyboard card for L3 still reads **"PRE-WAR BOOM, 1906–1914"**. The same scene also defines the glow set three ways:
- section 4: "buildings of 1905-1914 still standing glow warm"
- beat list: "pre-1915 survivors light warm"
- legend: "1914 and earlier"

The render must not pick up 1906, and the highlighted set has to match the legend band the viewer sees.

**Exact fix:**
1. Change the L3 storyboard card text to "PRE-WAR BOOM, 1905–1914".
2. Define the L3 glow as "buildings standing today built 1914 or earlier" (matching the legend band "1914 and earlier") in section 4 and in the beat list.
3. Keep the 1905–1914 stamp, which is sourced to the Walking Tour.

Going by min_space_ayoc, only about 4 surviving buildings predate 1905, so the visual barely changes. This is a spec-consistency fix, not a research one.

## Optional suggestions (non-blocking)
1. **Draft source label.** S1 is "DRAFT V3 - 2023 June". Consider changing the L7 note to "City of Calgary, Beltline ARP Part 1 (draft, 2023)" and the sources list to "(draft, June 2023)", so the citation is exact. The history text is City-authored, so "the City says" remains fair.
2. **L11 glow cut-off.** The beat list says "the pre-1930 buildings glow", which matches no legend band (1915–1959). Either glow "1914 and earlier" or add a small note "glow: built before 1930". Pre-1930 is defensible, since the ARP says several surviving smaller apartment blocks date from the late 1920s.
3. **L5 truck dots.** These are illustrative like the L4 spurs. Consider adding them to the "schematic" list or giving them a tiny "illustrative" tag.
4. **Time-lapse reading.** The hook says "go from houses ... to towers", but the time-lapse can only show survivors, not the houses that were demolished. The notes "Buildings standing today, by year built" and "Only buildings standing today are shown" handle this. Keep them legible at Short size, in the y 300–1420 safe band.
5. **Year 1900 treated as "year not recorded".** This is a reasonable placeholder rule (20 buildings in the boundary carry 1900). Keep it documented in the method note.
6. **Claims table order.** C17 sits above C16. Cosmetic only.

VERDICT: NOT APPROVED. All 17 claims pass. The only fix needed is B1: make L3 consistent by changing the storyboard card to "PRE-WAR BOOM, 1905–1914" and defining the L3 glow as "built 1914 or earlier" (matching the legend) in both section 4 and the beat list.

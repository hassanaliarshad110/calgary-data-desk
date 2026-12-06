# Fact audit (round 2, independent): 2026-12-06 HISTORY

Package: packages/2026-12-06-HISTORY-1907-phones.md, "Calgary, On This Day". Source item: Edmonton Daily Bulletin, Dec 6, 1907, p. 1, col. 3, "TELEPHONES FOR CALGARY" (Internet Archive EDH_1907120601). I did not write this package. I read the round-1 audit, but every result below comes from my own reading of the sources.

## What I checked myself
- **Article scan (assets/item.jpg, 590x2350).** I cut it into five overlapping strips and read every line from the headline to "...will be installed here." The package's transcription is accurate. Key wording:
  - "A very satisfactory conference was held yesterday between the fire department and the minister of public works, Hon. W. H. Cushing"
  - "an agreement has been arrived at and will be submitted to the council at an early date"
  - "By it the city permits the province to use the streets for the purpose of putting in a telephone system"
  - "$30 for business houses and $15 for house telephones". The scan shows "$30", and OCR line 130 reads "$30" too.
  - "he was very much adverse to that system and would have all the lines underground in the central portion of the city at least"
  - The omitted section (prices hold five years, the city can take over the line at cost, long-distance plans, the cost to Bell subscribers) is not narrated.
- **Crops.** item.jpg shows only column 3. Unreadable single letters from columns 2 and 4 appear at its edges. masthead.jpg (4200x448) shows the nameplate, the "PROBS. Fine and Mild" box, the temperatures box and the date line, and no headline. page1_small.jpg confirms page 1, column 3. "AWFUL TRAGEDY IN SOUTHERN MINE" is in column 5, outside both crops. No crime, death or tragedy is visible.
- **Date.** The masthead reads "VOL. V. NUMBER 286 · EDMONTON, ALBERTA FRIDAY, DECEMBER 6, 1907". OCR page headers read "EDMONTON BULLETIN, FRIDAY, DECEMBER 6, 1907". The metadata JSON gives date 1907-12-06, title "The Edmonton daily bulletin (1907-12-06)", and collections peel_newspapers and university_of_alberta_libraries, so the scan credit is right. Python confirms that 1907-12-06 was a Friday. Today is 2026-12-06, so the calendar date matches. 1907 is within 1900-1969. 2026 - 1907 = 119.
- **Background sources.** I read the local copies, and also fetched these live:
  - historicplaces.ca (live): 1311 - 9 Avenue SE; Provincial Historic Resource, 2009/04/02; built 1909; "In 1908, the government purchased Bell's infrastructure..."; "In 1909, the government built an automated sub-station in the Inglewood neighbourhood"; the facade has a centred door under a brick arch with two windows. It also says the original building had no windows.
  - HeRMIS (local): "Built 1909", "In 1908 Alberta Government Telephones purchased the system for Bell", current function a club.
  - albertashistoricplaces blog (local): "opened in 1909"; sold to the Inglewood Community Association in 1972; Provincial Historic Resource since April 2009.
  - Wikipedia AGT (live): "In 1908, AGT acquired the Bell Telephone Company's Alberta operations for $675,000." It gives AGT's founding as 1906, which the package correctly does not claim.
  - Calgary Journal, Nov 24, 2025 (live): the exchange "built in 1909" is now a provincial historic resource used by a seniors' group. This independently confirms "still stands".
- **First-comment link.** The live fetch of calgaryinsight.ca/visit/explore/ was blocked (PROVENANCE_REQUIRED: the permission request was not answered). I read the repo copy instead (/home/claude/calgary-data-desk/web/visit/explore/index.html and explore.js). The title is "Explore Calgary: trip planner, map and ideas". The words "historic" and "heritage" appear only in the day-trip code for places outside Calgary (UNESCO badges, Head-Smashed-In, Blackfoot Crossing). Nothing presents it as a guide to Calgary's historic places.
- **Rules.**
  - I grepped the package for "Hassan" (no hits) and "youtu" (one hit, the header's series note "no YouTube", which is not published copy).
  - log.json: no entry mentions telephone, Telus, AGT, exchange or Inglewood. Cushing appears only in the Dec 4 entry, and he is not named in this narration.
  - HISTORY years Nov 29 to Dec 5: 1900, 1883, 1910, 1909, 1908, 1905, 1901. 1907 is clear.
  - calendar.csv line 89: the Dec 7 FLAGSHIP is "Inglewood: Calgary's oldest neighbourhood and the railway decision that nearly erased it".
  - The caption has no digits except 1907. #CalgaryOnThisDay is present.

| Claim # | Result | Note |
|---|---|---|
| C1 | PASS | Paper, Friday Dec 6, 1907, p. 1 and the masthead date line are all confirmed on the scan, in the OCR and in the metadata. The credit (Peel's Prairie Provinces, U of A Libraries / Internet Archive) matches the metadata collections. |
| C2 | PASS | "Got word of a deal" dates the report, not the Dec 5 meeting. "Deal" = "an agreement has been arrived at", which was still to go to council. The hook "$15 for a house phone" = "$15 for house telephones". |
| C3 | PASS | 119 is correct. The Bulletin reported it on Dec 6 ("Bulletin Special. Calgary, Dec. 6."). |
| C4 | PASS | A fair paraphrase of the streets sentence plus the subhead "Government Exchange". "Would" keeps it prospective. |
| C5 | PASS | $30 business / $15 house, checked on the scan and in the OCR. No billing period is printed and none is stated. |
| C6 | PASS | "Downtown" = "central portion of the city"; "wanted" = "would have"; "not on poles" = "very much adverse to that system". The on-screen key line and the HIS PLAN label keep it as the minister's wish. |
| C7 | PASS | 1908 purchase of Bell's Alberta operations/infrastructure: historicplaces (live), HeRMIS, Wikipedia (live). |
| C8 | PASS | Built and opened 1909 by the government/AGT as an automated sub-station: historicplaces, HeRMIS, blog. "Its" refers back to the province in line 5. Advisory: section 3 has the chip "1909 · AUTOMATIC EXCHANGE" but C8 has "BUILT 1909 · AUTOMATIC EXCHANGE". Both are supported; use one wording. |
| C9 | PASS | 1311 - 9 Avenue SE; Provincial Historic Resource, 2009/04/02. Still standing and in use: HeRMIS current function, and Calgary Journal, Nov 2025. |
| C10 | PASS | Attributed ("a paper reported", "the minister wanted") and limited to downtown. Its only number is 1907. |
| C11 | PASS | Supported by C4, C8 and C9. Advisory: the row cites "C3", which should read C4. |
| C12 | PASS | Light, two-sided yes/no questions; neutral. Advisory: "$15" is a printed rate with no period, so a viewer may read it as a purchase price. That is not false, but the swinging "price tag" drawing leans toward a purchase reading. "$15 · HOUSE RATE" on the tag would be more exact. Optional. |
| C13 | PASS | Generic drawings with labels. The windowed facade is tied to the TODAY pin, which matches the present building; the 1909 original had no windows. |
| C14 | PASS | "DEC 1907 DEAL REPORTED" is supported by C1-C3. The points light in turn, with no causal arrow. |
| C15 | PASS | Schematic labelled "drawn, not to scale". Inglewood is east of downtown near the Bow-Elbow confluence. |
| C16 | UNSUPPORTED | "Find more of Calgary's historic places to explore" describes the page as a guide to Calgary historic places. The page is "Explore Calgary: trip planner, map and ideas". Its only historic or heritage content I could find is day trips outside Calgary. **Corrected:** "🔗 Plan your own day exploring Calgary: https://calgaryinsight.ca/visit/explore/?utm_source=social&utm_medium=reel&utm_campaign=calgary_on_this_day" (or any wording that matches the page title). |

## Flags
1. **Required (C16):** the first-comment link text overstates what the linked page is. Use the corrected wording above, or point to a page that really lists Calgary historic places.
2. **Advisory (Inglewood overlap):** tomorrow's FLAGSHIP is about Inglewood the neighbourhood (its age and the railway decision). Today's reel mentions Inglewood once, only as the location of the exchange, with no Inglewood tag or link. The subjects differ, so I judge this acceptable. The Dec 7 flagship should avoid featuring the telephone exchange, so viewers do not see the same building two days running.
3. **Advisory:** use one chip wording for C8 ("1909 · AUTOMATIC EXCHANGE" or "BUILT 1909 · AUTOMATIC EXCHANGE"). Fix the C11 cross-reference to C4. Optionally relabel the hook's price tag "$15 · HOUSE RATE".

Series rules that passed:
- Frame 0 shows ON THIS DAY IN CALGARY + DEC 6, 1907 + a concrete hook ($15 house phone).
- Line 0 begins "On this day in nineteen oh seven, Calgary...".
- The date chip is on every scene.
- There is one Calgary story, a today beat (pin, address, facade, Provincial Historic Resource chip) and a neutral yes/no close.
- The crops are clean.
- The caption's first line starts "On this day in Calgary, 1907:" and has no other figures.
- #CalgaryOnThisDay is present. There are no YouTube links and no "Hassan".
- 1907 has not been used within 7 days, and the topic is new in log.json.
- Tone is neutral and nonpartisan. The political Bell-subscriber passage is not used, and the minister is not named or drawn.

VERDICT: NOT APPROVED
Fix needed:
1. First comment (and C16): replace "🔗 Find more of Calgary's historic places to explore: ..." with "🔗 Plan your own day exploring Calgary: https://calgaryinsight.ca/visit/explore/?utm_source=social&utm_medium=reel&utm_campaign=calgary_on_this_day" (or link text that matches the page title "Explore Calgary: trip planner, map and ideas").
All other claims pass. Once this one line is changed, the package can be approved without another full audit.

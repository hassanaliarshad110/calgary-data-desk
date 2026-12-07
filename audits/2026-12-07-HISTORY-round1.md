# Fact audit (independent): 2026-12-07 HISTORY

Package: packages/2026-12-07-HISTORY-1900-midsummer-fair.md ("Calgary, On This Day", Dec 7, 2026). Source item: *Edmonton Bulletin* (semi-weekly), Friday, Dec 7, 1900, p. 2, col. 2, "INTER-WESTERN PACIFIC EXHIBITION." (Internet Archive EDD_1900120701). I did not write this package. This is a pre-render audit: the QC table (section 9) is empty, so I checked the frame-0, chip and closing-frame requirements against the storyboard, not against a render.

## What I checked myself
- **Article crop (assets/item.jpg).** I read every line. The package transcription matches the print word for word, including "took place in Calgary on Wednesday, Nov. 28th", "It was decided ... Also to hold future exhibitions at mid-summer.", "J. R. Sutherland, was elected president: A. E. Cross, M. L. A., vice-president" and "the fair of 1901". The crop runs from the rule above the headline to the rule below the last line. Only column 2 is legible. There is no crime, death or tragedy in it.
- **Running-head crop (assets/masthead.jpg).** It reads "EDMONTON BULLETIN, EDMONTON, ALBERTA, DECEMBER 7 1900". It contains no headline.
- **Whole page (evidence/page2_small.jpg).** The item sits at the foot of column 2, which matches the crop's coordinates. Column 1 has the editorial dateline "EDMONTON BULLETIN, DEC. 7th, 1900." and the box "Semi-Weekly. Printed Monday and Friday evenings." Python confirms that 1900-12-07 was a Friday and 1900-11-28 was a Wednesday, which matches "Wednesday, Nov. 28th".
- **Metadata (evidence/EDD_1900120701_metadata.json).** It gives identifier EDD_1900120701, title "Edmonton bulletin (1900-12-07)", date 1900-12-07, publisher Bulletin Pub. Co., and collections including peel and university_of_alberta_libraries. It has no volume or issue fields.
- **Live checks that worked.**
  - SAM Centre chapter 1: the 1886, 1889, 1899 and 1901 lines are all confirmed verbatim.
  - Wikipedia, Alfred Ernest Cross: the lead, "In office 1898–1902", East Calgary, and the $100,000 for the first Stampede in September 1912.
  - Wikipedia, Calgary Stampede: "Founded 1886 ... (Exhibition)"; "first Friday of July"; "first fair two years later"; "Weadick convinced businessmen ... A. E. Cross to put up $100,000"; "southeast of Downtown Calgary in the Beltline District"; "The park remains at its original location".
  - Wikipedia, The Big Four (Calgary): the lead, "In the summer of 1912", "$25,000 each ... first Calgary Stampede held in September 1912".
- **Live checks that were blocked.** archive.org/metadata, calgarystampede.com and calgaryinsight.ca/visit/stampede/ were not fetched because the permission request was not answered. For those I used the local copies: the evidence metadata JSON, calgarystampede_home.txt ("JULY 9-18, 2027") and calgaryinsight_visit_stampede.txt (title "The Calgary Stampede: a visitor's guide"; "Every July the whole city dresses western for ten days").
- **PDFs (local text extractions).**
  - Foran 2008, Dempsey chapter: the "annual fall fair ... In 1886 the first fair was held" passage is on p. 48, as cited. The page continues onto p. 49, where Dempsey says the date moved "from autumn to mid-summer" in 1899.
  - Foran 2008, "More than partners" chapter: the Victoria Park and 1901 city-ownership passage is on **p. 150**, not p. 153 as the package cites (the running heads read 150 and 151 around it).
  - English thesis: the first exhibition was held on October 19 [1886]; "late September dates were chosen for both the 1887 and 1888 fall exhibitions"; the fall exhibition reappeared in September 1899; the 1900 fair is footnoted to the Herald of 13 Sept 1900 and the Albertan of 15 Sept 1900, so it was still a fall fair; "in 1903, the fair's dates were indefinitely shifted to the month of July. Thus, the fall exhibition had become a summer celebration."

## Claims

| Claim | Verdict | Source checked | Note |
|---|---|---|---|
| C1 Edmonton Bulletin, Fri Dec 7, 1900, p. 2; tags, credit, running head | PASS | Running-head crop; editorial dateline on page2_small; metadata JSON (local; live archive.org blocked) | The date has two independent sources (the paper itself and the IA/Peel metadata). Credit wording matches the record. The header's "Vol. XXIII, No. 11" is not verifiable from page 2 or the metadata, but it is not on screen. |
| C2 Line 0 "On this day in 1900, Calgary's fair made the news: it planned a move to summer." | PASS | Article crop; English thesis (1900 fair held in September) | Dates the report, not the meeting. "Planned a move" = "decided ... to hold future exhibitions at mid-summer". It was a real move, because the 1900 fair was held in September. |
| C3 Line 1 / chip 126 YEARS AGO TODAY | PASS | Article crop; arithmetic | 2026 - 1900 = 126. The item is in the Dec 7, 1900 issue. |
| C4 Line 2 / IT STARTED AS A FALL FAIR | PASS | Foran p. 48 (Dempsey); English ch. 1 | "Annual fall fair"; Oct 1886, then late September in 1887 and 1888. Quotes verified. |
| C5 Chip 1886 · FIRST FAIR | PASS | SAM Centre (live); Wikipedia Calgary Stampede (live); Foran p. 48 | Three sources agree. |
| C6 Line 3 / FUTURE FAIRS: MIDSUMMER | PASS | Article crop | Verbatim support. Dempsey (p. 49) dates the switch to 1899, but English's primary-source footnotes (September 1899 and 1900 fairs) and this scan contradict that. The package rightly gives no year for the actual switch. |
| C7 Line 4 / NEW VICE-PRESIDENT: A. E. CROSS | PASS | Article crop; Wikipedia AE Cross (live; MLA 1898-1902 matches "M. L. A.") | "New" = elected at this annual meeting. Advisory: no source says whether he held the post before (see flag 3). |
| C8 Line 5 / 1900 VICE-PRESIDENT OF THE FAIR · 1912 ONE OF THE BIG FOUR WHO BACKED THE FIRST STAMPEDE | PASS | Wikipedia AE Cross, Big Four, Calgary Stampede (all live) | "Backed" = financed or guaranteed ($100,000). The line does not say the first Stampede was in July. |
| C9 Line 6 "Today, those grounds are Stampede Park" / pin, TODAY | PASS on substance; citation FAIL | SAM Centre (live); Wikipedia Stampede Park section (live); Foran | The fair's Victoria Park grounds, bought by the city in 1901, are still the site ("remains at its original location"). **The Foran citation is wrong: the passage is p. 150, not p. 153.** "Those grounds" has no antecedent in the narration (flag 2). |
| C10 "...the show runs every July" / EVERY JULY | PASS | Wikipedia infobox (live: first Friday of July); calgarystampede.com (local: July 9-18, 2027); calgaryinsight page (local) | Two or more sources. Present tense only. |
| C11 Hook "Calgary's big fair was once a fall fair" | PASS | As C4 and C5 | Fair, and paid off by lines 2, 3 and 6 (fall start, the midsummer decision, every July today). |
| C12 Closing question "Summer or fall: when would you hold Calgary's big fair?" | PASS | n/a | Light, two-sided and neutral. |
| C13 Drawn calendar, bunting, leaves, sun, hats, Bow/Elbow map, Stampede Park pin, grandstand | PASS | Wikipedia (southeast of downtown, Beltline); calgaryinsight page ("by the Elbow") | Labelled schematics. No logos and no likeness of Cross. |
| C14 Caption line 1 | PASS | As C1, C2, C6 | The only number is 1900. "City" is correct (Calgary was a city from 1894, and the item says "city council"). |
| C15 Caption line 2 | PASS | As C4, C7, C8 | No numbers. |
| C16 First comment link to calgaryinsight.ca/visit/stampede/ | PASS | Local copy (live fetch blocked) | The page title "The Calgary Stampede: a visitor's guide" matches "Plan your Stampede visit". UTM parameters present. Not a YouTube link. The link was last used Nov 18 (Origins). |

## Checks 2-7
- **Date and year (2).** The issue is dated Dec 7, 1900, from two sources (running head plus editorial dateline, and the IA/Peel metadata). 1900 is in the 1900-1969 range. PASS.
- **Coverage (3).** Every factual line in the narration, on-screen text (hook, key lines, chips, dated points, map labels, tags, credit) and caption maps to C1-C16. Nothing is missing.
- **Dating and overstatement (4).** No line says the decision was made on Dec 7. Line 0 dates the report ("made the news"), and the meeting date is not narrated. Nothing says the fair moved to summer in 1901, and nothing says the first Stampede was in July (line 6 is present tense only). The frame-0 calendar flip shows the change in general and has no year on it. PASS.
- **No-repeat (5).** I checked log.json. The HISTORY years from Nov 30 to Dec 6 were 1883, 1910, 1909, 1908, 1905, 1901 and 1907. 1900 was last used Nov 29, which is 8 days before and outside the window. PASS. No previous post covers the Exhibition's dates or the move to midsummer. Overlaps, all advisory:
  - The Nov 18 Origins (Ranch Era) covered A. E. Cross and the Big Four's $100,000 for the 1912 Stampede, 19 days ago.
  - The Stampede was the today beat of the Dec 2 HISTORY (heavy horses) and the subject of the Dec 3 flagship (Scotsman's Hill).
  - This is the third Stampede-adjacent post in six days. That is acceptable because the subject is different, but schedule-watchers may notice.
- **Tone and rules (6).**
  - No crime, death or tragedy in the narration, the text or either crop.
  - The question is two-sided and neutral.
  - Per the storyboard, frame 0 has ON THIS DAY IN CALGARY, DEC 7, 1900 and the hook, and the close has the question plus "Drop your thoughts below 👇". Confirm in render QC.
  - The caption's only number is 1900.
  - No "Hassan" (grep of the package found none).
  - No party is named. "M. L. A." appears only on the scan.
  - No units are used.
  - PASS.
- **Hook (7).** Fair (fall dates from 1886 through 1900 are documented) and paid off. PASS.

## Flags
1. **Required (claims table):** C9 cites "Foran 2008 p. 153". The quoted passage ("first order of business was to petition the city to redeem the mortgage. In 1901 ... the city took ownership of the exhibition grounds") is on **p. 150**. Correct the citation to p. 150 (chapter "More than partners: the Calgary Stampede and the City of Calgary", Max Foran).
2. Advisory (wording): in narration line 6, "those grounds" has no antecedent, because grounds are never mentioned earlier in the voice-over (the lease line on the clipping is not highlighted or narrated). The claim is true either way, since the 1912 Stampede was held on the same grounds. Clearer: "Today, the fair's grounds are Stampede Park, and the show runs every July."
3. Advisory: C7 "new vice-president". The scan supports "elected ... vice-president" at this meeting, and no source says whether Cross had held the post before. "New" is a reasonable reading. "Its newly elected vice-president" would be airtight if a re-record is happening anyway.
4. Advisory: the package header's "(Vol. XXIII, No. 11)" could not be verified from page 2 or the metadata. It is not on screen. Verify it against page 1 or drop it.
5. Note: Dempsey (Foran p. 49) dates the switch to midsummer to 1899. That conflicts with English's primary-source footnotes and this 1900 scan. The package handles this correctly by giving no year for the switch. Keep it that way.
6. Note: live fetches of archive.org, calgarystampede.com and calgaryinsight.ca were blocked (the permission request was not answered), so I relied on the local evidence copies for those. The Wikipedia pages and the SAM Centre page were confirmed live.

VERDICT: NOT APPROVED. Required fix: in section 6, C9, change "Foran 2008 p. 153" to "Foran 2008 p. 150". No narration, on-screen or caption change is required. Flags 2-4 are recommended, not required. Once the citation is corrected, the package is approvable as written.

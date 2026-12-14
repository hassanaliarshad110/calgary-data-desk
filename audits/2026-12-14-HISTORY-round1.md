# Audit (round 1) — 2026-12-14 HISTORY (Edmonton Daily Bulletin, Tue Dec 14, 1909, p. 5, "UNION DEPOT IN CALGARY.")
Independent auditor (fresh subagent; did not write the package). Package: packages/2026-12-14-HISTORY-1909-union-depot.md, sections 1-3, 6, 7 (section 8 only for the no-repeat statements).

## Primary source checks
- **Item crop (assets/item.jpg)** viewed. Reads, whole item: "UNION DEPOT IN CALGARY. / G.T.P. Willing to Join With C.P.R. and C.N.R. / Calgary, Dec. 14.—The Grand Trunk Pacific railroad is willing to consider a proposition to join with the Canadian Pacific and Canadian Northern in the construction of a union depot here, providing it can be shown that the plan is feasible. A. E. Cross, president of the Calgary Board of Trade, was given to understand this at a conference he had with J. E. Dalrymple, assistant freight traffic manager, and other members of the Grand Trunk party that was in the city yesterday." Matches the package transcription. Dateline "Calgary, Dec. 14." confirmed.
- **Crop provenance:** downloaded the live page image https://archive.org/download/EDH_1909121401/page/n4.jpg (HTTP 200, 4404x5676). Cropping it at the stated box (x 768-1336, y 2040-2625) reproduces item.jpg (mean pixel difference 0.25/255). Running head of that page: "EDMONTON BULLETIN  TUESDAY, DECEMBER 14, 1909.  PAGE FIVE." So page 5 is confirmed by the printed page (the IA page_numbers.json guesses leaf 2 = "5" at confidence 50; the printed head on leaf 4 governs).
- **Masthead crop (assets/masthead.jpg)** viewed: "Edmonton Daily Bulletin." / "EDMONTON, ALBERTA, TUESDAY, DECEMBER 14, 1909". Live page n0.jpg cropped at x 950-3700, y 260-720 reproduces it (mean difference 0.72/255). Full page 1 also shows "5 P.M. EDITION" and "VOL. VII. NUMBER 257". The year is 1909 on the image (the djvu OCR "1900" is a misread).
- **Metadata** (local copy and live https://archive.org/metadata/EDH_1909121401): title "The Edmonton daily bulletin (1909-12-14, 5 P.M. EDITION)", date "1909-12-14", collections include peel and university_of_alberta_libraries.
- Dec 14, 1909 was a Tuesday (computed). 1909 is within 1900-1969. Today is Dec 14, 2026: the calendar date matches.

## Web sources (opened this session)
- Wikipedia, Alfred Ernest Cross: "as president of the Calgary Board of Trade (now Calgary Chamber of Commerce) in 1909"; "known as one of the Big Four who founded the Calgary Stampede in 1912"; Stampede "held in September 1912".
- The Canadian Encyclopedia, Alfred Ernest Cross: "one of the 'Big Four' founders of the Calgary Stampede."
- Wikipedia, The Big Four (Calgary): "The Big Four were the wealthy Alberta cattlemen Patrick Burns, George Lane, A. E. Cross and Archibald J. McLean." "They each put up $25,000 to finance the first Calgary Stampede held in September 1912."
- Parks Canada DFHD id=906 (Alfred Ernest Cross, national historic person): "was also one of the founders of the Calgary Stampede."
- Wikipedia, Calgary station: "a railway station in Calgary, Alberta of the Canadian Pacific Railway that operated from 1908 to 1965." "The center block of the station was completed and operational by the fall of 1908." "In 1965, the station closed, and in 1969 it was demolished to make way for the Calgary Tower." (The 1969 date conflicts with the tower's 1968 opening; the package rightly does not claim a demolition year.)
- Wikipedia, Calgary Tower: "The chosen site housed Canadian Pacific's Calgary passenger station which was demolished a year after the announcement" (announcement Dec 10, 1965).
- https://calgaryinsight.ca/visit/downtown/?utm_source=social&utm_medium=reel&utm_campaign=calgary_on_this_day: HTTP 200, title "Downtown Calgary: a visitor's guide · Calgary Insight".

## Claims
| # | Verdict | Note |
|---|---|---|
| C1 paper, date, credit, chips | PASS | Nameplate and date line on page 1 image; page-5 running head; IA metadata; Tuesday confirmed; Peel/U of A/IA credit matches the collections. |
| C2 line 0 / hook / small line / UNION DEPOT? stamp | PASS (note) | Item reports a Calgary conference on a union depot for G.T.P., C.P.R. and C.N.R.; the paper itself says "the plan". "Calgary talked of" is labelled as interpretation (the paper reported a discussion, not a decision) and the "?" stamp keeps it open. Not an overstatement, as long as nothing says the other two railways agreed (nothing does). |
| C3 line 1, 117 YEARS AGO TODAY, PAGE 5 · DATELINE CALGARY, DEC. 14 | PASS | 2026 − 1909 = 117; Edmonton paper; page 5 confirmed by the printed page head; dateline confirmed. |
| C4 line 2 + three chips | PASS | Faithful compression of "is willing to consider a proposition to join with the Canadian Pacific and Canadian Northern in the construction of a union depot here". Framed by line 1 ("an Edmonton paper printed the news"). See advisory A2 on "here". |
| C5 line 3, ONLY IF FEASIBLE | PASS | "providing it can be shown that the plan is feasible." |
| C6 line 4, A. E. CROSS · BOARD OF TRADE PRESIDENT | PASS | Paper names "A. E. Cross, president of the Calgary Board of Trade"; Wikipedia confirms Alfred Ernest Cross was president in 1909, so "Alfred Cross" is a sound identification. "The word came to" fairly renders "was given to understand this at a conference". |
| C7 line 5, 1912 · FIRST CALGARY STAMPEDE, "one of the Big Four" | PASS | 1909 + 3 = 1912; Wikipedia (two articles), The Canadian Encyclopedia, Parks Canada all agree. |
| C8 line 6, pin CPR STATION, 1908-1965, TODAY: THE CALGARY TOWER | PASS | Station operated 1908-1965 and was operating by fall 1908, so it was "the station of that day" in Dec 1909; demolished for the Calgary Tower (both Wikipedia articles). |
| C9 closing question | PASS | Neutral yes/no; rests on C8. |
| C10 drawn illustrations | PASS | Generic, labelled "drawn illustration"; no photos, logos, emblems or people. |
| C11 caption line 1 | PASS | "On this day in Calgary, 1909: one train station for three railways? 🚂" (question form; correct format). |
| C12 caption line 2 | FAIL (wording) | "The station of that day stood where the Calgary Tower is now." comes right after the sentence about the proposed shared union depot, so it can be read as the union depot having been built and standing on the tower site (the package explicitly does not claim a union depot was built). The narration says "Canadian Pacific's station of that day"; the caption must match. Correct wording: "Canadian Pacific's station of that day stood where the Calgary Tower is now." |
| C13 first comment | PASS | Link loads (200), utm_campaign=calgary_on_this_day, /visit/downtown/ fits a places story. |

## Missing claims / overstatement
- No factual sentence in narration, on-screen text or caption is missing from the table.
- Hook "ONE STATION FOR THREE RAILWAYS" / "Calgary talked of…": fair, see C2.

## Tone and rules
- No crime, death or tragedy on screen: PASS. Item crop holds only the heading and item; the neighbouring columns ("CHARGED WITH INSANITY" on the left, "INQUEST ON MYSTERIOUS DEATH" on the right) and "Martin to Lead Liberals" below are outside it. Masthead crop holds only the nameplate and date line; "TENEMENT FIRE IN CINCINNATI" and the election photos lie outside (below y 720 and left of x 950). Thumbnail is the drawn frame-0 design.
- Opening line "On this day in nineteen oh nine, Calgary…": PASS. Frame 0 has ON THIS DAY IN CALGARY + DEC 14, 1909 + hook: PASS. Visual hook named (three tracks converging on a drawn depot, UNION DEPOT? stamp): PASS. Date chip from frame 0, "years ago today" said once, a today beat: PASS.
- Closing question neutral yes/no: PASS. Caption first line format: PASS. #CalgaryOnThisDay present (plus #Calgary #yyc #CalgaryHistory + topic tag #CalgaryTower): PASS. No Hassan name; no YouTube links: PASS. Narration has no dotted abbreviations and no "a.m./p.m.": PASS.

## No-repeat (log.json)
- HISTORY years Dec 7-13, 2026: 1900, 1903, 1911, 1913, 1902, 1916, 1904. No 1909 (last used Dec 2, 12 days ago). PASS; section 8 statement accurate.
- Last 30 days (Nov 14-Dec 13): no post had a railway station or a union depot as its subject (station/depot hits are only the Dec 11 RIGHTNOW Holiday Train stop at Anderson CTrain Station and a dropped "Fernie depot of Calgary stone" note in the Dec 13 HISTORY research). PASS.

## Flags
1. **(Required) C12 caption wording**: ambiguous "The station of that day" after the union-depot sentence; change to "Canadian Pacific's station of that day stood where the Calgary Tower is now."

## Advisories (non-blocking)
- A1: Line 0 is 14 words and the storyboard runs it past 3.0 s; section 10 asks for a first spoken line under 3 s. Same as approved series practice; measure after voicing.
- A2: Line 2 "a union depot here" follows straight after "an Edmonton paper" in line 1, so a listener could hear "here" as Edmonton. Consider "a union depot in Calgary". (The highlighted heading "UNION DEPOT IN CALGARY." on screen softens this.)
- A3: The Calgary Tower was the subject of the Dec 9 FLAGSHIP (5 days ago); here it is only the today beat, but the closing question and #CalgaryTower lean on it. Not a rule breach (that episode never mentioned the station site).
- A4: masthead.jpg's left edge carries the cut fragment "ecast—Fair and Mild." (weather line). Harmless; trim the left edge if a cleaner nameplate is wanted.

VERDICT: NOT APPROVED — fix required: in the caption (section 7, and C12), replace "The station of that day stood where the Calgary Tower is now." with "Canadian Pacific's station of that day stood where the Calgary Tower is now." Everything else passes.

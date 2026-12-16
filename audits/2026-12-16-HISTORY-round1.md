# Audit: 2026-12-16 HISTORY, round 1 ("A railway to Chestermere, never finished")

Auditor: independent fact audit (did not write the package). Package: packages/2026-12-16-HISTORY-1910-chestermere-railway.md. Date of audit: 2026-12-16.

## What I checked
- Scan crops assets/masthead.jpg, head.jpg, bill.jpg and the whole page evidence/page1_small.jpg (looked at each image); local OCR and metadata in evidence/; live IA metadata (curl https://archive.org/metadata/EDH_1910121601: title "The Edmonton daily bulletin (1910-12-16)", date 1910-12-16).
- Every source URL in the claims table opened (WebFetch): Wyatt paper-railways list, Airdrie City View (Chestermere Historical Foundation), The Anchor 2012, City of Chestermere history, Wikipedia Chestermere, Wikipedia Chestermere Lake, Airdrie Today, Kay Clarke talk notes PDF.
- Extra sources found during the audit:
  - Legislative Assembly of Alberta, Bill No. 61 of 1910 (Second Session) as introduced: https://docs.assembly.ab.ca/LADDAR_files/docs/bills/bill/legislature_2/session_2/19101110_bill-061.pdf. Section 4: power to build a railway "from a point at or within the limits of the corporation of the said City of Calgary; thence extending easterly to a point at or near Chestermere Lake". The Assembly dashboard (legl=2, session=2) lists "Bill 61 An Act to Incorporate Chestermere and Calgary Suburban Railway", sponsor Roberts.
  - Edmonton Capital, Dec 16, 1910 (IA EDC_1910121601): "The Lieut-Governor prorogued the house at 2 o'clock this afternoon"; it gives the count as 53 bills assented that day plus 2 earlier, "making the total of fifty-five", out of 84 bills.
  - Edmonton Capital, Sat Dec 17, 1910 (IA EDC_1910121701): "FIFTY FIVE BILLS RECEIVE ASSENT ... the legislature that prorogued yesterday, only 55 were passed", with "Bill No. 61.—An act to incorporate Chestermere and Calgary suburban railway company." in its list.
  - The Anchor 2013, "Chestermere Station — Lost then Found" (submitted story, no byline or date): 1910-12 drawings of a line from Calgary to Chestermere Lake as a holiday and getaway destination for day-trippers; after the 1912 bust "a few telegraph poles and the drawings" were all that was left.

## Claims table
| # | Claim (as worded) | Verdict | Source checked | Note |
|---|---|---|---|---|
| C1 | Edmonton Daily Bulletin, Friday, Dec 16, 1910; tag, key line, date chip, credit | PASS | Page-1 date line in masthead.jpg ("EDMONTON, ALBERTA, FRIDAY, DECEMBER 16, 1910."); live IA metadata date 1910-12-16 | Two sources for the date. Today is Dec 16 and 1910 is within 1900-1969. The credit wording matches the collections (peel, university_of_alberta_libraries). |
| C2 | Line 0: "On this day in nineteen ten, Alberta approved a railway company to link Calgary and Chestermere Lake." / "Approved by Alberta on this day in 1910" | PASS | Page 1 (prorogued "this afternoon", "assented to", Bill No. 61); Edmonton Capital Dec 16 and Dec 17, 1910 (prorogued "this afternoon" / "yesterday", Bill 61 assented); Bill 61 text s. 4 (Calgary "thence extending easterly to a point at or near Chestermere Lake"); Wyatt (Calgary, Chestermere Lake); Airdrie City View ("incorporated by the provincial government in 1910") | Two contemporary papers confirm that assent was given on Dec 16, 1910. The bill text is the strongest source for "to link Calgary and Chestermere Lake", so add it to the table. |
| C3 | Line 1: "A hundred and sixteen years ago today, an Edmonton paper listed the fifty-seven bills that became law." / chip 57 BILLS BECAME LAW | FAIL | Page 1 deck and paragraph ("fifty-seven bills"); Edmonton Capital Dec 16 and Dec 17, 1910 ("fifty-five", "only 55 were passed") | 2026 − 1910 = 116 is correct, and "an Edmonton paper" is correct. The count is not settled, though: another Edmonton paper of the same day gives 55, and the Bulletin's own list goes past Bill No. 82. The line states 57 as fact ("the fifty-seven bills that became law"). It has to be attributed to the paper or dropped. Fixes below. |
| C4 | Line 2: "Bill sixty-one created the Chestermere and Calgary Suburban Railway Company." / BILL No. 61 | PASS | bill.jpg ("Bill No. 61—An Act to incorporate Chestermere and Calgary Suburban Railway Company."); Edmonton Capital Dec 17 list; Assembly bill record | Assent to an Act of incorporation means the bill created the company. |
| C5 | Line 3: "Chestermere Lake was an irrigation reservoir just east of the city." / IRRIGATION RESERVOIR | PASS | City of Chestermere (balancing pool for the Western Irrigation Block; "By 1907, a dam and canal system had been built ... farmers began using the water for irrigation"); Airdrie City View ("local irrigation reservoir in 1906"); Wikipedia Chestermere Lake ("man-made reservoir", irrigation); The Anchor ("the little lake just east of the city of Calgary") | Sources give different dates for when the lake was made (1880s, 1906, by 1907), but every one is before 1910, so "was" in 1910 holds. "Just east" quotes The Anchor's wording. The 1910 city limits were several kilometres away, so the phrase is loose but sourced. |
| C6 | Line 4: "The railway was meant to bring picnickers out to the lake." / FOR PICNICKERS; caption "meant to bring picnickers out to the lake" | FAIL (attribution) | The Anchor 2012 ("which would bring picnickers and yachters"); The Anchor 2013 (holiday and getaway destination, day-trippers) | The only support is two unbylined community "submitted stories". The 2012 one says it in a guess ("For sure this must be the station intended for..."). The package's own table labels this "reported purpose", yet the narration and caption state it as plain fact. Airdrie City View ties the scheme to a real-estate boom. Attribute it. Fixes below. |
| C7 | Line 5: "Local historians say part of the rail bed was built, but the line was never finished." / NEVER FINISHED stamp, PART OF THE RAIL BED BUILT, hook "A railway to Chestermere, never finished" | PASS | Airdrie City View, historian Eileen McElroy ("A portion of the grade was eventually constructed..." / "It never was finished."); Kay Clarke notes, Feb 21, 2017 (slide 25 "The line to Chestermere was started."; slide 33 "The streetcar rail line to Chestermere was never finished."); The Anchor 2012 and 2013 (station never built; only telegraph poles left) | Attributed correctly and backed by two local historians. "Grade" is the same thing as "rail bed". The hook's "never finished" is supported by every source. |
| C8 | Line 6: "Today, Chestermere is a city of its own, right next to Calgary." / TODAY: A CITY OF ITS OWN; "city since 2015"; CITY OF CHESTERMERE beside CALGARY with the shared edge drawn | PASS | City of Chestermere ("On January 1, 2015, the community officially became the City of Chestermere."); Wikipedia ("18th city on January 1, 2015"; "adjacent to Calgary to the west"); Airdrie Today (city status) | The shared boundary is also confirmed by the City of Calgary interface page (cited as C17 in the Nov 24 package). |
| C9 | "Would you take a train to Chestermere Lake? Yes or no?" | PASS | n/a | Light, hypothetical, two-sided. |
| C10 | Drawn map, rail car, boats labelled "drawn map, not to scale" / "drawn illustration" | PASS | Bill 61 s. 4 (easterly line) | Schematic only and labelled. Sailboats match "yachters" (The Anchor). |
| C11 | Caption line 1: "On this day in Calgary, 1910: Alberta approved a railway to Chestermere Lake. It was never finished 🚂" | PASS | As C2 and C7; Bill 61 s. 4 | The Act authorised the railway itself, so "approved a railway" holds. |
| C12 | Caption line 2 | FAIL (only "meant to bring picnickers") | As C3, C4, C6, C7, C8 | "List of new laws" is fine because it gives no count. Attribute the picnickers clause (see C6). |
| C13 | First comment link calgaryinsight.ca/visit/explore/ | PASS | curl: HTTP 200 on 2026-12-16 | |

## Scan crops and on-screen safety
- masthead.jpg: nameplate plus the date line, with "Forecast: Fair and Mild" and "FOURTEEN PAGES". The price and "VOL VIII, NUMBER 137" are outside the crop. PASS.
- head.jpg: the PROROGUES HOUSE headline, deck and first paragraph, inside its own column. Nothing from the mine-fire box, the Winnipeg strike or the Puffer/Bennett item. PASS. Cosmetic: the right edge clips the last letters of some lines ("HOUSE", "to in", "Members", "Homes"), and a thin diagonal scan streak crosses the upper right.
- bill.jpg: the end of Bill 59, then Bills 60, 61 and 62. Nothing sensitive. PASS. Cosmetic: the top line (Bill 59) is cut through the middle of the letters.
- Whole page: "TEN MINERS ARE STILL IMPRISONED" (lower centre-left), "A STRANGE ACCIDENT" (homesteader wounded), "Winnipeg Street Railway Tied Up" and the Puffer rumours item are all outside the crop boxes. No crime, death or tragedy on screen. PASS.

## Date and year rules
- Issue date: Dec 16, 1910, from two sources (scan date line and IA metadata). PASS. The assent event date is confirmed by a second paper (Edmonton Capital, Dec 16 and Dec 17, 1910).
- Years used for HISTORY Dec 9-15: 1911, 1913, 1902, 1916, 1904, 1909, 1906. 1910 is not among them. PASS. (1910 was last used Dec 1, outside the window.)

## No-repeat (log.json, last 30 days)
- 2026-11-19 FLAGSHIP "Calgary's Forgotten Streetcars": about the City's municipal street railway (1909-1950), Bowness Park and the CTrain. Neither the package nor its narration mentions Chestermere, any suburban railway company or the lake. **Distinct topic.**
- 2026-12-01 HISTORY "Calgary's lost college name?": Mount Royal College. Its card already said "DEC 16, 1910 / The province granted its charter", which is the same assent day from the same bill list. Today's story uses only Bills 59-62 and never names Mount Royal or Calgary College. **Distinct topic.** Note: regular viewers will see "Dec 16, 1910" and the same prorogation for a second time in 15 days. This is acceptable, but the shared date is visible.
- 2026-11-24 FLAGSHIP-EXTRA closed on "Should Airdrie or Chestermere ever join Calgary?". There Chestermere was an annexation candidate; here its 1910 railway is the subject. Distinct.
- Context only, not a rule breach: today's ORIGINS (2026-12-16, "The Ogden Shops") is also a railway story, so two railway stories run on the same day.
- No log entry mentions a Chestermere railway, a suburban railway or an interurban line.

## Tone and format
- The frame-0 hook "A RAILWAY TO CHESTERMERE, NEVER FINISHED" is a concrete claim, not a riddle, and does not open on the paper's name or price. PASS.
- The visual hook is described in the storyboard (0a: map push-in, dashed line stops short, NEVER FINISHED stamp at 1.6 s). PASS.
- The closing question is light and two-sided, with "Drop your thoughts below 👇" and calgaryinsight.ca on the closing frame (scene 7). PASS.
- No "Hassan", no a.m./p.m. in the narration, no imperial units (no units at all). Neutral tone. PASS.

## Facts missing from the claims table
- The Bill 61 text (route from Calgary easterly to Chestermere Lake) should be added to C2 as the primary source.
- The Edmonton Capital, Dec 16-17, 1910, should be added as the second source for the assent date, and as the source of the conflicting count of 55 (C3).
- The scene 5 chip "PART OF THE RAIL BED BUILT" and the stamp "NEVER FINISHED" carry no attribution on screen. The narration attributes them at the same moment, which is acceptable; a small "LOCAL HISTORIANS" tag on the chip would make it airtight (optional).
- Every other on-screen text item is covered.

## Flags
1. C3: the count "fifty-seven bills that became law" is stated as fact, but a same-day Edmonton paper gives 55. Attribute it or drop it.
2. C6 / C12: "meant to bring picnickers" rests only on unbylined community submissions, and the package labels it "reported purpose" while stating it as fact. Attribute it.
3. Cosmetic, not a blocker: head.jpg clips the right-edge letters and shows a thin scan streak; bill.jpg cuts the Bill 59 line in half at the top.

## Exact fixes
- Narration line 1: "A hundred and sixteen years ago today, an Edmonton paper said fifty-seven bills had just become law." (or, without the count: "A hundred and sixteen years ago today, an Edmonton paper listed the bills that had just become law.")
- Scene 1 chip: "57 BILLS BECAME LAW" → "57 BILLS, THE PAPER SAID" (or "THE NEW LAWS"). The highlighted printed deck "Fifty-Seven Bills Are Assented to" can stay, because it is the paper's own words on the scan.
- Narration line 4: "Local accounts say the railway was meant to bring picnickers out to the lake." (The chip FOR PICNICKERS can stay under the attributed line.)
- Caption line 2: "...included the Chestermere and Calgary Suburban Railway Company, which local accounts say was meant to bring picnickers out to the lake. Local historians say part of the rail bed was built, but the line was never finished. Today Chestermere is a city of its own, next door to Calgary."
- Claims table: in C3, record the Edmonton Capital count of 55 and change the wording. In C6, change the label to "attributed (local accounts)" and add The Anchor 2013. In C2, add the Bill 61 text (docs.assembly.ab.ca, 19101110_bill-061.pdf, s. 4) and the Edmonton Capital, Dec 17, 1910 (IA EDC_1910121701).
- Optional: in head.jpg, nudge the right edge to about x 3072 so the end letters show (the Winnipeg story starts after x 3080); in bill.jpg, start the top edge just below the Bill 59 line, or just above it.

VERDICT: NOT APPROVED. Fix C3 (attribute or drop the count of 57) and C6/C12 (attribute "meant to bring picnickers"), then re-audit.

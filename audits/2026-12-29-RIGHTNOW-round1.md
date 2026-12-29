# Audit round 1: 2026-12-29 RIGHTNOW, avalanche warning extended to Jan 4

- Package: packages/2026-12-29-RIGHTNOW-avalanche-warning.md
- Auditor: independent (did not write the package). Audited Tue Dec 29, 2026.
- Method: every source URL in the claims table opened this run. avalanche.ca fetched raw with curl (HTTP 200) and the release body read in full; einpresswire, CKPG Today, Fernie, 102.9 Rewind Radio read via WebFetch; calgaryinsight.ca checked with curl.
- Calendar check: Dec 29, 2026 is a Tuesday, so Jan 4, 2027 is a Monday (6 days later). "Into next week" is correct.

## Claims

| # | Claim as worded | Source text checked (exact) | Verdict |
|---|---|---|---|
| C1 | "Avalanche Canada's special warning now runs through Monday, January fourth." / JAN 4 / EXTENDED · THROUGH MON JAN 4 / THROUGH MON JAN 4, 2027 / caption "has extended ... into next week" / title "Extended to January 4" | avalanche.ca (dated "Monday, December 28, 2026"): "has extended the Special Public Avalanche Warning ... This special warning went into effect on December 23 and remains in place through Monday, January 4, 2027." CKPG: "due to expire Monday (Dec. 28)", "has been extended another week to Jan. 4, 2027." BC release (einpresswire): through Monday, January 4, 2027. | PASS |
| C2 | "Avalanche Canada's special warning" / SPECIAL AVALANCHE WARNING / AVALANCHE CANADA / WITH PARKS CANADA · ALBERTA PARKS · B.C. | avalanche.ca: "Avalanche Canada, in partnership with Parks Canada, Alberta Parks, and the Province of British Columbia, has extended the Special Public Avalanche Warning". Same partners in the BC release, Fernie and Rewind Radio. | PASS |
| C3 | IN EFFECT SINCE DEC 23 | avalanche.ca: "went into effect on December 23". Fernie: first issued December 23. | PASS |
| C4 | "It covers the backcountry in British Columbia's Interior and western Alberta" / B.C. INTERIOR / WESTERN ALBERTA / BACKCOUNTRY / caption "for the backcountry" | avalanche.ca headline: "Special Public Avalanche Warning Extended for BC and Western Alberta Backcountry"; body: "for recreational backcountry users in the Interior regions of British Columbia and Alberta"; meta: "applies to the BC Interior and Rocky Mountains including the Alberta mountain parks". BC release title: "B.C. Interior and western Alberta backcountry". Fernie: "much of interior BC and western Alberta". | PASS (matches the official framing. Optional: "much of" is more exact, since avalanche.ca says "The warning covers the areas where these weak layers are the most widespread and reactive.") |
| C5 | "including Kananaskis Country" / INCLUDES KANANASKIS COUNTRY / caption "Heading to Kananaskis or the mountain parks this week?" / title "Is There an Avalanche Warning in Kananaskis?" | CKPG: "In the east, it includes Kananaskis Country and all the national mountain parks, including Waterton and Jasper." avalanche.ca names only "the Alberta mountain parks" (meta), plus the "Kananaskis Visitor Information Centre" as a place to ask about trail conditions. | PASS (Kananaskis named only by CKPG, which is credited in the S2 source line. That is enough.) |
| C6 | "A slab of snow up to about a metre thick sits on weak layers buried below." / SLAB · UP TO ~1 M / WEAK LAYERS / caption "A thick slab of snow sits on buried weak layers" | avalanche.ca: "A cohesive slab of snow approximately up to 100 centimetres thick sits over several prominent weak layers that formed in November and early December and are now buried in the middle and lower snowpack." 100 cm = 1 m. | PASS |
| C7 | "Avalanches can even be set off from a distance." / Triggered from a distance / caption "slides can be set off from a distance" | avalanche.ca: "Avalanches may be triggered remotely, meaning they could be set off from a distance." | PASS as a fact. See problem 1: the advice that goes with it is missing. |
| C8 | "Stick to slopes under thirty degrees" / UNDER 30° / caption "Stick to gentle slopes" | avalanche.ca: "Sticking to lower-angle slopes (less than 30 degrees) in clearings, open trees, and alpine terrain" followed at once by "Avoiding the runout zones below large slopes, since avalanches can be triggered from a distance". Fernie: "Choose slopes under 30 degrees with no steeper terrain above." | FAIL (oversimplified in a misleading way, problem 1). The figure (30) is correct. |
| C9 | "carry a transceiver, probe and shovel" / TRANSCEIVER / PROBE / SHOVEL / caption "carry your rescue gear" | avalanche.ca: "Everyone in a backcountry party needs the essential rescue gear—transceiver, probe, and shovel—and the training to use it." Also: "Don't let the promise of powder lure you past the rope if you don't have the training and gear." | FAIL (the training half of the official advice is dropped, problem 2). The gear list is correct. |
| C10 | "Riding at a resort? There's no avalanche control once you go out of bounds." / OUT OF BOUNDS / No avalanche control / RESORT BOUNDARY | avalanche.ca: "If you're riding at a resort, remember there's no avalanche control once you go out of bounds." Rewind Radio: avalanche control does not extend beyond resort boundaries. | PASS (near-verbatim) |
| C11 | Hook "Heading to the mountains this week? Read this first." / "Mountains this week? Read this." / JAN 4 | The warning is in force all of this week (C1). The video pays it off: dates, area, slab, advice. | PASS |
| C12 | "Are you heading out this week? Yes or no? Drop your thoughts below." | Neutral yes/no question in the house style (same as earlier approved RIGHTNOW closers). Not leading. | PASS |
| C13 | First comment: https://calgaryinsight.ca/visit/mountains/?utm_source=instagram&utm_medium=social&utm_campaign=calgary_right_now, "Planning a mountain day? Our guide" | curl: HTTP 200, `<title>The mountains: a visitor's guide · Calgary Insight</title>`. The page covers Kananaskis Country. | PASS |
| C14 | YouTube tag "Banff National Park" | CKPG: "all the national mountain parks". avalanche.ca meta: "Rocky Mountains including the Alberta mountain parks". | PASS (Banff is a national mountain park in the Rockies) |

## Other checks

- Numbers in words vs figures: "January fourth" = JAN 4; "Monday" = MON; "about a metre" = ~1 M (100 cm); "thirty degrees" = 30°. The year 2027 is on screen only, which is fine. All consistent.
- Ambiguous references: none found. "It" in L2 clearly means the warning.
- Overstated scope: C4 follows the official headline wording (acceptable). C5 comes from CKPG. No area is claimed that the sources do not cover.
- Hook payoff: yes.
- Incidents, deaths or victims: none in the package. Note: the avalanche.ca release mentions "serious incidents and close calls", a "deadly avalanche" quote and photo captions of specific remote-triggered slides (including one in Banff National Park on Dec 28). Keep all of these out, as the package currently does.
- Partisan content: none. The release includes a quote from a BC minister, and it is not used. Keep it out.
- Closing question: present, neutral, not leading.
- Logos and photos: no photos and no third-party logos. The only logo called for is the house Calgary Insight header from 3 s and on the thumbnail, which PLAYBOOK section 5 requires. Not a problem. (Line 9's "No logos" means third-party logos.)
- Person named Hassan: none in the package or the evidence notes.
- Numbers in the caption: none. No digits or number words outside hashtags. Passes the series rule.
- Tone: calm and practical, no scare language. Good.
- Source line on screen: "Source: Avalanche Canada · Dec 28, 2026" matches the release date. "· CKPG Today" on S2 credits the Kananaskis line correctly.
- Minor note: the avalanche.ca URL slug reads "20281228", but the page loads (HTTP 200) and is dated Monday, December 28, 2026. It is only cited in the claims table, so no change is needed.

## Non-fact observations (for the producer, outside the fact gate)
- Target length is ~27 s. PLAYBOOK section 12 says 15–25 s. The fixes below add about 2 s, so look for a trim elsewhere (for example L2 could drop "the backcountry in").
- Caption hashtags: section 12 allows #yyc #calgary + one "now" tag + #CalgaryRightNow. #Kananaskis is extra. Keep it or drop it as you choose.

## Problems

VERDICT: NOT APPROVED

1. **Slope advice is oversimplified in a misleading way (C8, together with C7).** S4 shows a person on flat ground triggering the slope above them. L5 then tells viewers only to "stick to slopes under thirty degrees". The official advice pairs the 30-degree line directly with "Avoiding the runout zones below large slopes, since avalanches can be triggered from a distance" (Fernie: "with no steeper terrain above"). As written, a viewer could think a gentle slope under a big one is safe, which is exactly the hazard S4 shows.
   Fix:
   - L4: "Avalanches can even be set off from a distance, so stay out from under big slopes."
   - S4 on-screen: keep "Triggered from a distance" and add a second kinetic line "Stay out from under big slopes".
   - Caption sentence: "Stick to gentle slopes, stay out from under big ones, and carry rescue gear you're trained to use." (no numbers)
   - Claims table C7/C8: add the source text "Avoiding the runout zones below large slopes, since avalanches can be triggered from a distance" (avalanche.ca advice list).

2. **The rescue-gear advice drops the training requirement (C9).** Official: "Everyone in a backcountry party needs the essential rescue gear—transceiver, probe, and shovel—and the training to use it." Carrying gear without knowing how to use it is the misreading this invites.
   Fix:
   - L5: "Stick to slopes under thirty degrees, and carry a transceiver, probe and shovel, with the training to use them."
   - S5 on-screen: add chip "+ THE TRAINING TO USE THEM" after TRANSCEIVER · PROBE · SHOVEL.
   - Caption: use the sentence in fix 1 ("...carry rescue gear you're trained to use.").
   - Claims table C9: update "Claim as worded" to match.

3. **The YouTube description does not answer the title as the package says it does.** The title asks "Is There an Avalanche Warning in Kananaskis?". The package says the first two lines answer it ("which includes Kananaskis Country"), but caption line 2 only says "for the backcountry". It never says the warning includes Kananaskis.
   Fix: caption line 2 should read "Avalanche Canada has extended its special avalanche warning for the backcountry, including Kananaskis Country, into next week." Add this caption string to C5's "Claim as worded" (source: CKPG coverage sentence).

4. **Claims table gaps: YouTube tags.** "Rocky Mountains", "Alberta backcountry" and "Kananaskis Country" are factual scope tags that are not mapped in the claims table. Only Banff (C14) is.
   Fix: add a row C15: tags "Rocky Mountains" / "Alberta backcountry" / "Kananaskis Country". Sources: avalanche.ca meta "applies to the BC Interior and Rocky Mountains including the Alberta mountain parks" and headline "Extended for BC and Western Alberta Backcountry"; CKPG "it includes Kananaskis Country". All are supported, so this is a documentation fix only.

After these fixes, every other claim (C1–C7, C10–C14), every on-screen date and figure, the title, the first comment and the caption rules pass as checked above. Round 2 should re-check only the changed lines L4 and L5, the S4 and S5 strings, the caption, and the new and updated claims rows.

# Audit: Calgary Right Now, Tue Dec 29, 2026 (19:45), avalanche warning extended, round 2

Independent auditor, Tue Dec 29, 2026. Files checked:
- packages/2026-12-29-RIGHTNOW-avalanche-warning.md (narration, on-screen text, caption, YouTube title/tags, first comment, claims table)
- production/2026-12-29-RIGHTNOW-avalanche-warning/evidence/sources.md (writer's leads)
- production/2026-12-29-RIGHTNOW-avalanche-warning/scene.js (S.script, M.text, M.kinetic, chipIn, M.chip, M.closer, M.source; motion.js M.closer defaults checked)
- production/2026-12-29-RIGHTNOW-avalanche-warning/tts_lines.json

Every source URL in the claims table was opened this run (WebFetch; calgaryinsight.ca by curl).

## Sync checks
- tts_lines.json equals the six narration lines exactly (scripted comparison: True).
- scene.js S.script lines equal the package narration word for word; burned-in captions come from the same text.
- Every on-screen string in scene.js matches the package list: "JAN 4"; kinetic "Mountains this week? Read this." / "Extended" / "Backcountry" / "Slab on weak layers" / "Triggered from a distance" / "Stay out from under big slopes" (rendered in capitals); chips "SPECIAL AVALANCHE WARNING", "EXTENDED · THROUGH MON JAN 4", "IN EFFECT SINCE DEC 23", "AVALANCHE CANADA", "WITH PARKS CANADA · ALBERTA PARKS · B.C.", "B.C. INTERIOR", "WESTERN ALBERTA", "INCLUDES KANANASKIS COUNTRY", "+ NATIONAL MOUNTAIN PARKS", "WEAK LAYERS", "SLAB · UP TO ~1 M", "RUNOUT ZONE", "TRANSCEIVER", "PROBE", "SHOVEL", "+ THE TRAINING TO USE THEM"; M.text "THROUGH MON JAN 4, 2027", "UNDER 30°", "STEEPER"; closer "Heading out this week? Yes or no?" plus the M.closer defaults "Drop your thoughts below 👇" and "calgaryinsight.ca"; source lines "Source: Avalanche Canada · Dec 28, 2026" (S1-S4b), "+ · CKPG Today" (S2), "+ · Drawn, illustrative" (S3a-S4b). No extra or missing strings.
- Weekdays (date command): Dec 23, 2026 = Wednesday; Dec 28, 2026 = Monday; Dec 29, 2026 = Tuesday; Jan 4, 2027 = Monday. "MON JAN 4" and "Monday, January fourth" are correct.
- Numbers in words match figures: "January fourth" = JAN 4; "thirty degrees" = 30°.
- Caption: no digits outside the hashtags (scripted check: none).
- Default durations add up to about 26.3 s (under the 30 s cap).

## Claims table

| # | Claim (where) | Source text checked (exact quote) | Result |
|---|---|---|---|
| C1 | "Avalanche Canada's special warning now runs through Monday, January fourth." / JAN 4 / EXTENDED · THROUGH MON JAN 4 / THROUGH MON JAN 4, 2027 / kinetic "Extended" / caption "has extended ... into next week" / title "Extended to January 4" | avalanche.ca (dated Monday, December 28, 2026): "This special warning went into effect on December 23 and remains in place through Monday, January 4, 2027." CKPG (Dec 29): "the warning which was due to expire on Monday (Dec. 28), has been extended another week to Jan. 4, 2027." EIN/BC release (Dec 28): in effect since December 23, runs through Monday, January 4, 2027. | PASS |
| C2 | "Avalanche Canada's special warning" / SPECIAL AVALANCHE WARNING / AVALANCHE CANADA / WITH PARKS CANADA · ALBERTA PARKS · B.C. | avalanche.ca: "Avalanche Canada, in partnership with Parks Canada, Alberta Parks, and the Province of British Columbia,"; the page calls it "This special warning" (title "Special Public Avalanche Warning..."). EIN release: same partners. | PASS (the chip shortens the official name "Special Public Avalanche Warning". That is accurate, and CKPG's headline uses "Special avalanche warning") |
| C3 | IN EFFECT SINCE DEC 23 | avalanche.ca: "went into effect on December 23"; Fernie (Dec 28): originally issued December 23, 2026. | PASS |
| C4 | "It covers the backcountry" / Backcountry / B.C. INTERIOR / WESTERN ALBERTA / caption "for the backcountry" | avalanche.ca: "This special warning applies to the BC Interior and Rocky Mountains including the Alberta mountain parks,"; EIN headline: "Special Public Avalanche Warning extended for B.C. Interior and western Alberta backcountry"; Fernie: "much of interior British Columbia and western Alberta". | PASS. The narration doesn't name the region, but L2 names Kananaskis and the parks right away, and the chips B.C. INTERIOR / WESTERN ALBERTA are on screen during that line, so the scope is clear |
| C5 | "including Kananaskis Country and the national mountain parks" / INCLUDES KANANASKIS COUNTRY / + NATIONAL MOUNTAIN PARKS / caption Kananaskis lines / title "Is There an Avalanche Warning in Kananaskis?" | CKPG: "In the east, it includes Kananaskis Country and all the national mountain parks, including Waterton and Jasper." avalanche.ca: "Rocky Mountains including the Alberta mountain parks"; it also points visitors to "the Kananaskis Visitor Information Centre". | PASS |
| C6 | "A thick slab of snow sits on buried weak layers" / SLAB · UP TO ~1 M / WEAK LAYERS / "Slab on weak layers" / caption same | avalanche.ca: "A cohesive slab of snow approximately up to 100 centimetres thick" sits over "several prominent weak layers that formed in November and early December and are now buried in the middle and lower snowpack" (writer's note; the page fetch confirms the first part verbatim and the weak layers and their timing). CKPG: "up to 100 cm thick". | PASS. "UP TO ~1 M" = "approximately up to 100 centimetres"; "thick" is the source's own word |
| C7 | "and it can be set off from a distance" / "Triggered from a distance" / caption same | avalanche.ca: "Avalanches may be triggered remotely, meaning they could be set off from a distance." | PASS |
| C8 | "Stay out from under big slopes, keep to slopes under thirty degrees" / "Stay out from under big slopes" / RUNOUT ZONE / UNDER 30° / STEEPER / caption "Stay out from under big slopes, stick to gentle ones" | avalanche.ca advice bullets: "Sticking to lower-angle slopes (less than 30 degrees) in clearings, open trees, and alpine terrain"; "Avoiding the runout zones below large slopes, since avalanches can be triggered from a distance". EIN: same two items. | PASS. These are the first two official bullets, in the right order of importance. Putting runout zones first means the under-30° advice is not presented as enough by itself. Leaving out the remaining bullets (thin rocky areas, one at a time, and so on) shortens the advice but doesn't misstate it |
| C9 | "and carry rescue gear you're trained to use" / TRANSCEIVER / PROBE / SHOVEL / + THE TRAINING TO USE THEM / caption same | avalanche.ca: "Everyone in a backcountry party needs the essential rescue gear—transceiver, probe, and shovel—" "and the training to use it." | PASS |
| C11 | Hook "Mountains this week? Read this first." / kinetic "Mountains this week? Read this." / caption "Read this first" | The warning is in force for all of this week (C1). The video delivers what the hook promises: dates, where it applies, why, and what to do. | PASS |
| C12 | Closer "Heading out this week? Yes or no? Drop your thoughts below." | Neutral yes/no question about the viewer's own plans. Doesn't steer the answer and isn't partisan. | PASS |
| C13 | First comment https://calgaryinsight.ca/visit/mountains/?utm_... "Planning a mountain day? Our guide:" | curl: HTTP 200; `<title>The mountains: a visitor's guide · Calgary Insight</title>`; the page covers Kananaskis Country. | PASS |
| C14 | Tag "Banff National Park" | CKPG: "all the national mountain parks". Banff is a national mountain park in the Rockies. | PASS |
| C15 | Tags "Rocky Mountains", "Alberta backcountry", "Kananaskis Country", "Kananaskis" | avalanche.ca: "BC Interior and Rocky Mountains including the Alberta mountain parks"; EIN headline "western Alberta backcountry"; CKPG "includes Kananaskis Country". | PASS |
| (other) | Source line "Source: Avalanche Canada · Dec 28, 2026" | avalanche.ca notice is dated Monday, December 28, 2026. | PASS |
| (other) | Tags "avalanche warning", "Avalanche Canada", "avalanche safety", "Calgary", "CalgaryRightNow" | Descriptive or brand tags; each is supported by C1/C2. | PASS |

## Flag checklist
- Factual sentences or on-screen figures missing from the claims table: none. Every string listed above maps to C1-C9 or C11-C15.
- Numbers in words vs figures: match.
- Overstated scope: none (see C4 and C5).
- Safety advice: correct and not misleadingly simplified (C8, C9). It follows the official order (runout zones, under 30°, gear plus training).
- Hook paid off: yes. Closing question present, neutral and not leading.
- Incidents, deaths, victims: none. Partisan content: none.
- Third-party logos or photos: none. All visuals are drawn shapes and type, plus the Calgary Insight header logo.
- Person named Hassan: not mentioned anywhere in the package, scene.js or tts_lines.json (grep).
- Caption numbers outside hashtags: none.
- Tone: calm, practical, public-service. No alarmism.

## Housekeeping notes (not factual, nothing on screen or in the narration; no change needed before posting)
- The package's figure-to-claim map still lists C10 ("OUT OF BOUNDS / No avalanche control / RESORT BOUNDARY") and quotes a narration phrase that is no longer used ("backcountry in British Columbia's Interior and western Alberta"). The Format line and AI prompts S6/S7 still mention an out-of-bounds rope, and the scene.js header comment mentions a "rope line". None of these strings render. Tidy up when convenient.
- The avalanche.ca URL slug reads "20281228" while the page is dated December 28, 2026. The URL loads and has the right content, so this is just a slug quirk.

VERDICT: APPROVED

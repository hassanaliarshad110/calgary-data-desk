# Fact audit · Calgary Right Now · Dec 13, 2026 · Christmas Bird Count / magpies (round 2)

Auditor: independent; did not write the package and had not seen it before. Package: packages/2026-12-13-RIGHTNOW-christmas-bird-count.md (read in full; not edited). Round 1 report read for context only; the current package was judged from scratch.
Scope: Narration, On-screen text, storyboard on-screen labels, Instagram caption, YouTube (title, tags), First comment, Thumbnail, Claims table. The opening bullet list's reasoning was ignored.

Method: every source URL re-fetched live today (Sun Dec 13, 2026) with curl.
- Audubon page, results PDF, NatureCounts AB compilers page, calgaryinsight.ca river page: HTTP 200, **byte-identical** to the saved evidence copies. `pdftotext -layout` of the live PDF is identical to evidence/results.txt.
- The four birdscalgary.com pages: HTTP 406 (Mod_Security) with a browser User-Agent, HTTP 200 with curl's default one. Bytes differ from the evidence only in a rotating header image and form nonces. The **visible text is identical** to the saved copies (tag-stripped diff empty).
- Extra (not cited in the package): Nature Calgary event page https://naturecalgary.com/event/calgary-christmas-bird-count-3/ returns 403 to default curl but HTTP 200 with a browser User-Agent: "This event has passed." / "December 14, 2025". The saved evidence/naturecalgary_cbc_event.html is only a 403 error page. Audubon high-count table https://www.audubon.org/news/126th-christmas-bird-count-high-counts-of-species-canada: "Black-billed Magpie 3716" (Calgary).

Calendar (computed): Sun Dec 13, 2026 (today, Sunday) · Sun Dec 20, 2026 (Sunday) · Sun Dec 14, 2025 (Sunday). So "next Sunday" = Dec 20, 2026 and "last December" = December 2025. Both are correct for today.

## Claim-by-claim
| # | Claim as worded (where) | Verdict | Exact quote checked | URL |
|---|---|---|---|---|
| C1a | Narration 0 / caption: "Calgary's bird count topped North America in magpies." | PASS | "As in recent years, the highest North American totals for Black-billed Magpie (3716; Calgary, AB), American Crow (127,339; St. Clair N.W.A., ON), and Common Raven (2851; Whitehorse, YT) came from circles in Canada." | https://www.audubon.org/news/126th-christmas-bird-count-canada |
| C1b | S0 hook "3,716" + "TOP MAGPIE COUNT IN NORTH AMERICA" + chip "CALGARY · CHRISTMAS BIRD COUNT" | PASS | as C1a | as C1a |
| C1c | S4 "#1 IN NORTH AMERICA" + "HIGHEST MAGPIE TOTAL OF ANY COUNT" | PASS | as C1a | as C1a |
| C1d | Caption "Calgary's Christmas Bird Count found more magpies than any other count in North America last December" | PASS | as C1a; "December 14, 2025 - January 5, 2026" (season); PDF "74th Annual Calgary Christmas Bird Count - December 14, 2025" | Audubon; https://birdscalgary.com/wp-content/uploads/2026/01/CBC_YYC-2025-Results.pdf |
| C1e | YouTube title "Calgary Christmas Bird Count: Most Magpies in North America \| Calgary Right Now #shorts" | PASS | as C1a | as C1a |
| C1f | Thumbnail "3,716" "MAGPIES" + chip "TOP COUNT IN NORTH AMERICA" | PASS | as C1a | as C1a |
| C2a | Narration 1 "Last December, it found three thousand, seven hundred and sixteen." | PASS | PDF "74th Annual Calgary Christmas Bird Count - December 14, 2025"; row "Black-billed Magpie 3,716 3,342 374 - 3,716 2025 3,129"; results post "68 species, 43,631 birds counted on December 14th, 2025." Second publisher: Nature Calgary "Calgary Christmas Bird Count · December 14, 2025 · This event has passed." | PDF; https://birdscalgary.com/calgary-christmas-bird-count-results-3/; https://naturecalgary.com/event/calgary-christmas-bird-count-3/ |
| C2b | S1 chips "CALGARY CHRISTMAS BIRD COUNT" + "LAST DECEMBER"; S2 "3,716" "BLACK-BILLED MAGPIES" "IN ONE DAY" | PASS | as C2a. Count Week column is "-", so the whole 3,716 is from count day (field 3,342 + feeders 374). | PDF |
| C3 | Narration 2 "A record for the Calgary count"; S3 "PREVIOUS CALGARY COUNT HIGH 3,129" / "2025 COUNT 3,716" / "NEW CALGARY COUNT RECORD" | PASS | "New Record High Counts … Black-billed Magpie (3,716 vs. prior 3,129)"; row "… 3,716 2025 3,129" (Record, Record Year, Prior Record) | PDF |
| C4 | Narration 2 "and the most of any count in North America."; S4 chip "126TH CHRISTMAS BIRD COUNT · AUDUBON / BIRDS CANADA" | PASS | as C1a; page title "126th Christmas Bird Count in Canada"; byline "By Yousif Attia, Canada CBC Coordinator, Birds Canada", "Published October 29, 2026" | Audubon |
| C5 | Narration 3 "Plus a first for the count: a mockingbird, in Rotary Park."; S5 "NORTHERN MOCKINGBIRD" "FIRST EVER ON THE CALGARY COUNT" "ROTARY PARK · NE CALGARY"; caption "plus its first-ever mockingbird" | PASS | "The Northern Mockingbird which is (or was?) in Rotary Park in NE Calgary was a new bird species for the Count, bringing our cumulative species total to 147 in all the Calgary CBC's since 1952."; PDF "New Species this year 1 Northern Mockingbird"; row "Northern Mockingbird 1 1 - - 1 2025" | results post; PDF |
| C6 | Narration 4 "The next count is Sunday, December twentieth."; S6 "SUN DEC 20" + "NEXT SUNDAY"; caption line 1 "Next Sunday, you can help Calgary count its birds 🐦"; thumbnail "NEXT COUNT: SUN DEC 20" | PASS (two independent sources) | Birds Calgary (Nov 5, 2026): "The 75th annual Calgary CBC will take place all day on Sunday December 20th."; Birds Canada NatureCounts: "Calgary / Matt Wallace / 20-Dec-2026"; also Birds Calgary (Dec 10, 2026): "including the Calgary Count on December 20th" | https://birdscalgary.com/calgary-christmas-bird-count-2026/; https://naturecounts.ca/apps/cbc/compilers.jsp?lang=EN&prov=AB; https://birdscalgary.com/first-winter-birds-update-2026-27/ |
| C7 | S6 "75TH CALGARY COUNT" | PASS | "The 75th annual Calgary CBC"; registration page "our 75th annual Count on December 20th!"; PDF "74th Annual … December 14, 2025" | birdscalgary.com/calgary-christmas-bird-count-2026/; https://birdscalgary.com/calgary-christmas-bird-count-registration/; PDF |
| C8 | Narration 5 "Register, and you can count from your own yard."; S7 "IN THE FIELD OR FROM YOUR YARD" "REGISTER: BIRDS CALGARY"; caption "Register with Birds Calgary to count in the field or from your own yard." | PASS | "we will need hundreds of birders taking part, either out in the field, or counting birds in their yards"; "We need everyone to register, even if you took part in previous years."; registration page (modified Dec 10) "If you haven't yet joined us, please Register Here to take part…" (no deadline stated); results post "Our Community Feeder Watchers (outside the official Count Circle but in the city)" | birdscalgary.com/calgary-christmas-bird-count-2026/; …-registration/; …-results-3/ |
| C9 | Drawn dusk skyline with Calgary Tower (S0, S1, S8); no map | PASS | illustration only; no geography is implied for the count area | n/a |
| C10 | Species drawings and names (Black-billed Magpie, Northern Mockingbird) | PASS | species names as in PDF and Audubon | as C2, C5 |
| C11 | Closing "Would you count? Yes or no?" (spoken, on screen, caption) | PASS | n/a: neutral, two-sided, answerable in one word | n/a |
| C12 | On-screen source line "Sources: Birds Calgary (Calgary CBC results, Jan 18, 2026; CBC 2026, Nov 5, 2026) · Audubon / Birds Canada (126th CBC in Canada) · Birds Canada NatureCounts" | PASS | "This entry was posted on January 18, 2026"; "This entry was posted on November 5, 2026" | results post; CBC 2026 post |
| C13 | YouTube tags (11) | PASS | all on topic (the 2026 count is in the video) | n/a |
| C14 | First comment "🔗 Where to see Calgary's wild side, from Fish Creek to Nose Hill: https://calgaryinsight.ca/visit/river/?utm_source=social&utm_medium=reel&utm_campaign=calgary_right_now" | PASS | HTTP 200; title "River & pathways: a visitor's guide · Calgary Insight"; Fish Creek Provincial Park "deer, owls and beavers close to the suburbs"; Nose Hill Park listed | https://calgaryinsight.ca/visit/river/ |

## Rule checks
- Narration: 66 words, 0 digits, no "a.m."/"p.m.", no plain "one" (checked by script). Number words match the figures (3,716; 20th).
- "Last December" (Dec 14, 2025) and "next Sunday" (Dec 20, 2026) are correct for Sun Dec 13, 2026.
- Hook: spoken line 0 (~2 s) + moving visual hook at frame 0 (number slam, flock, kinetic type) in S0. Closing question spoken and shown big with "Drop your thoughts below 👇" and calgaryinsight.ca. Not leading.
- Instagram caption: line 1 is about "you"/next Sunday; 0 digits, no % or $; question + "Drop your thoughts below 👇"; "🔗 Link in bio"; "More Calgary stories, studies and analysis: calgaryinsight.ca" on its own line; 5 hashtags: #yyc #calgary #yycwildlife (a "now" tag on PLAYBOOK §12's list) #CalgaryRightNow #ChristmasBirdCount.
- YouTube title: 87 characters (under 100), starts with the search phrase, ends " | Calgary Right Now #shorts".
- "Hassan": 0 matches in the package. No crime, tragedy or politics.
- Round-1 required fixes are all resolved: line 0 names the count; frame-0 hook and thumbnail carry "COUNT"; the exact 2025 date is off screen; the city map is gone.

## Other flags (advisory, not blocking)
- A1 **"Magpies" vs "Black-billed Magpie":** the source's superlative is for Black-billed Magpie. The only other North American magpie (Yellow-billed, California only) is not covered by the source. The risk of being wrong is negligible, and S2 names the species, so this is not blocking. The strictest form would be "the most Black-billed Magpies" in the caption.
- A2 **Claims-table drift:** C4 still quotes "126TH CHRISTMAS BIRD COUNT · AUDUBON" (the screen now says "AUDUBON / BIRDS CANADA"). C10 cites caption "Black-billed Magpies" (the caption now says "magpies"). The thumbnail's "3,716 MAGPIES" isn't listed explicitly under C1/C2. Tidy these up.
- A3 **Second date source:** the Nature Calgary page *can* be read (it needs a browser User-Agent: HTTP 200, "December 14, 2025"). The saved evidence/naturecalgary_cbc_event.html is a 403 error page, so re-save it and add it to C2. This is not needed now that no exact day is shown.
- A4 **Leftover map references:** the "never run" AI prompts still describe S1 as a "Top-down stylised dusk map of Calgary with rivers and reservoir" and S2 as "over a dark map", and the visual direction says "North up on the map." Remove them so a later paid version doesn't bring back the round-1 count-circle-vs-city problem.
- A5 **Length:** 66 words is about 27 s of voice plus a ~1.5 s hold, so roughly 28 s. That is over §12's 15–25 s and the package's 22–25 s, so the Follow-pill rule for videos over 25 s will apply. This is a production matter, not a fact issue.
- A6 **"Next Sunday" in the caption** has no date, because the caption can't use numerals. Viewers who see it later in the week may read it as Dec 27. The video and thumbnail show "SUN DEC 20", so this is acceptable.
- A7 **Hook about today/you:** §12 asks for a frame-0 hook "about today/you". "TOP MAGPIE COUNT IN NORTH AMERICA" is about last year's result. It is accurate, but it is a style deviation, not a fact issue.
- A8 **Caption length:** about 440 characters before the hashtags, against §3's "about 300".
- Noted for later, not used in the script: the PDF's record box gives American Crow "259 vs. prior 219", while its table gives different figures. Audubon gives Calgary 69 species; Birds Calgary gives 68. Don't quote either.

VERDICT: APPROVED
Required fixes: none. Advisories A1–A8 are optional; A2 and A4 are recommended before the package is archived.

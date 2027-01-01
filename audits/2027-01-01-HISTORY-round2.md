# Audit round 2: 2027-01-01 HISTORY · Calgary, On This Day · Jan 1, 1903: a Wetaskiwin paper dared Calgary's skaters to race

Independent auditor, round 2 (a fresh subagent that did not write the package or the round 1 audit). Package: studio/packages/2027-01-01-HISTORY-1903-calgary-skaters-dared.md. I read sections 0, 1, 3, 6, 7 and 8, plus 6b. I re-opened every source myself rather than relying on round 1.

## Sources re-checked this round
- **Full-resolution page 2** (archive.org page/n1.jpg, 4972x6768, downloaded again). I cropped x 1120-1880, y 3450-6450 and read it by eye. The article text matches the package's transcription word for word: "SOMETHING ABOUT CHAMPIONSHIP." / "The following clipping and comment appeared in a recent issue of the Calgary Albertan:— As will be seen elsewhere K. A. Blatchford, of Edmonton, has challenged M. E. [P/B]ick, of town to skate for the championship of the Territories and either a $50 or$100 purse. Mr. Bick has accepted ... championship of Canada.—Wetaskiwin Times." / "What is the championship of the Territories? Who gave it? Who cam [sic] claim it? There are skaters in Calgary who can easily defeat any of these bombastic men who are talking of championships." / "While making an apology to the Albertan for allowing this race to be arranged and run without submitting the matter to it for approval we would take the liberty of informing that sheet that it does not know what it is talking about. We would also take this opportunity of extending a challenge to the men referred to in the Albertan to skate against Mr. Bick at Wetaskiwin at any time they may wish to name, and it is very desirable that the bombastic editor accompany his sprinters. Now, Mr. Albertan trot along your men or crawfish." The column continues directly with "EDITORIAL NOTES", which includes Senator Primrose's death.
- **Full-resolution page 1** (page/n0.jpg, 4992x6890) and the cMast crop: nameplate "The Wetaskiwin Times."; "VOL. II. NO. 41."; date line "WETASKIWIN, ALBERTA, THURSDAY, JANUARY1, 1, 1903." (stray numeral; 1903 is clear); "V. C. FRENCH, Editor and Proprietor".
- **archive.org/metadata/WKT_1903010101** (fetched again): date "1903-01-01", title "The Wetaskiwin times (1903-01-01)". The local metadata JSON matches, and its description lists "Something About Championship" on page 2.
- **Calendar check:** Jan 1, 1903 was a Thursday and Jan 1, 1902 a Wednesday (Python). 2027 - 1903 = 124.
- **On-screen crops** (assets/cMast, cTitle, cBoast, cDare), each inspected:
  - cMast: nameplate and date line only.
  - cTitle: headline plus the first paragraph down to "$50 or$100".
  - cBoast: "What is the championship ... championships." exactly.
  - cDare: "While making an apology ... or crawfish." It ends above "EDITORIAL NOTES".
  - No crime, death or tragedy text appears in any crop. The only things at the crop edges are illegible 1-3-letter slivers of the neighbouring columns.
- **oval.ucalgary.ca/about/38** (HTTP 200, title "39 Years of Excellence | Olympic Oval | University of Calgary"): "the Oval still holds onto its trademark — The Fastest Ice in the World™"; "An important and integral part of the University of Calgary's Faculty of Kinesiology".
- **Wikipedia, Olympic Oval** (action=raw, 200 after one 429): "The Oval became known as "The Fastest Ice in the World"".
- **visitcalgary.com** Olympic legacy page (200): "the Oval gained a reputation as "The Fastest Ice in the World"".
- **merriam-webster.com/dictionary/crawfish** (200): intransitive verb, "to retreat from a position : back out".
- **dictionary.com/browse/crawfish** (200): "Informal. to back out or retreat from a position or undertaking."
- **Wikipedia, Alberta** (action=raw, 200 after one 429): "The District of Alberta was created as part of the North-West Territories on May 8, 1882 ... on September 1, 1905, the District of Alberta was enlarged and given provincial status".
- **Wikipedia, District of Alberta** (raw, 200): "a regional administrative district of Canada's North-West Territories ... from 1882 until the creation of the province of Alberta in 1905".
- **Wikipedia REST coordinates:** Wetaskiwin 52.969 N, 113.377 W; Calgary 51.048 N, 114.063 W; Edmonton 53.534 N, 113.490 W. The package gives Edmonton as 53.55 N, which is close enough for a simplified map.
- **calgaryinsight.ca/visit/explore/**, with and without the UTM string: both HTTP 200, title "Explore Calgary: trip planner, map and ideas · Calgary Insight".
- **studio/log.json** (every entry from 2026-12-18 to 2026-12-31) and **calendar.json** (Jan 1-9).

## Round 1 flags: were they fixed?
| Round 1 flag | Status |
|---|---|
| C7 chip "NO ALBERTA YET" was false | FIXED. It now reads "'CHAMPIONSHIP OF THE TERRITORIES'" / "ALBERTA WAS STILL PART OF THE NORTH-WEST TERRITORIES", which is true and consistent with the dateline "WETASKIWIN, ALBERTA". The Picture and On-screen columns now agree. |
| C15 "If they had raced" implied no race happened | FIXED in narration line 6, the scene 6 on-screen text, the caption, C15 and the section 0 doubter test. It now reads "Would Calgary's skaters have beaten Mr. Bick? Yes or no?" |
| Line 0 too long (est. 4.2 s) | FIXED in the script: "On this day in nineteen oh three, Calgary's skaters got a dare." (est. 3.6 s). Confirm it at or under 4.0 s once durs.json is measured (section 9 is still pending). |
| Caption sentences missing from the claims table | FIXED. The caption sentences now appear in C6, C8 and C10, and the hook chip wording is in C2. |

## Claims table
| # | Verdict | Note |
|---|---|---|
| C1 Wetaskiwin Times, Thu Jan 1, 1903; chips "ON THIS DAY · JAN 1, 1903", "PAGE 1 · JAN 1, 1903", "Wetaskiwin Times · p. 2"; credits | PASS | Two independent date sources: IA metadata 1903-01-01 and the page 1 date line (1903). January 1 is today, and 1903 is within 1900-1969. The 1902 misprint in the page 2 masthead box is explained by four internal checks and is not shown on screen. |
| C2 line 0 "On this day in nineteen oh three, Calgary's skaters got a dare." / hook "NEW YEAR'S DAY, 1903:" + "Calgary's skaters were DARED TO RACE by a rival town's paper" / stamp "CHALLENGE!" / caption line 1 | PASS | The dare ("extending a challenge to the men referred to in the Albertan [the skaters in Calgary] to skate against Mr. Bick") was printed in this Jan 1 issue. "Race" is fair: the challenge is to skate against Bick, and the reply calls the Calgary men "sprinters". "Rival town's paper" is a fair description of a paper in an open war of words with the Albertan. |
| C3 "A hundred and twenty-four years ago today" / "124 YEARS AGO TODAY" | PASS | 2027 - 1903 = 124, and the words match the figure. |
| C4 "the Wetaskiwin Times answered a Calgary paper, the Albertan." / "The Albertan: a Calgary paper" | PASS | The print says "a recent issue of the Calgary Albertan", and the reply addresses "the Albertan" / "that sheet" / "Mr. Albertan". |
| C5 "An Edmonton skater had challenged Wetaskiwin's Mr. Bick for a championship." / "EDMONTON SKATER" → "WETASKIWIN'S M. E. BICK", arc "CHALLENGE" | PASS | "K. A. Blatchford, of Edmonton, has challenged M. E. Bick, of town [the item is signed Wetaskiwin Times] to skate for the championship of the Territories". |
| C6 "The Albertan said skaters in Calgary could easily defeat these bombastic men." / note "The Albertan, as quoted by the Wetaskiwin Times" / caption "A Calgary paper, the Albertan, said skaters in Calgary could easily beat the "bombastic" men talking of a skating championship." | PASS | This matches the printed comment, and "bombastic" is attributed to the Albertan each time. "Easily beat" is a fair rendering of "easily defeat", and "a skating championship" of "championships". |
| C7 chip "'CHAMPIONSHIP OF THE TERRITORIES'" / "ALBERTA WAS STILL PART OF THE NORTH-WEST TERRITORIES" | PASS | The phrase is exactly as printed. Alberta was a district of the NWT from 1882 until the province was created on Sept 1, 1905 (Wikipedia, Alberta and District of Alberta). |
| C8 "The reply: race Mr. Bick at Wetaskiwin, any time." / stamp "ANY TIME" / caption "On New Year's Day, the Wetaskiwin Times fired back: race our man at Wetaskiwin any time, or "crawfish."" | PASS | The print: "skate against Mr. Bick at Wetaskiwin at any time they may wish to name". "Our man" = Bick, "of town". New Year's Day = the issue date. |
| C9 "And bring the bombastic editor too." / quote card "it is very desirable that the bombastic editor accompany his sprinters" | PASS | The card is exact, and the narration paraphrase keeps the meaning. |
| C10 "Then: trot along your men, or crawfish." / quote "trot along your men or crawfish" / caption "... or "crawfish."" | PASS | Exact: "Now, Mr. Albertan trot along your men or crawfish." |
| C11 "In other words, back down." / card "crawfish (verb): to back out · Merriam-Webster" | PASS | Merriam-Webster: "to retreat from a position : back out". Dictionary.com agrees. |
| C12 "Today, Calgary's Olympic Oval calls its ice the fastest in the world." / "OLYMPIC OVAL" · "University of Calgary" · "The Fastest Ice in the World" + tag "the Oval's own slogan" | PASS | Attributed, not stated as fact. It is the Oval's trademark, and the Oval is part of the University of Calgary (Oval page). Wikipedia and Visit Calgary agree. |
| C13 simplified map with pins on Edmonton, Wetaskiwin and Calgary | PASS | The coordinates match Wikipedia, and the map is labelled "simplified map". The outline is today's province, but the map is used only for location and the chip says Alberta was then part of the NWT, so this is acceptable. |
| C14 drawn ice scenes and oval, each labelled "drawn illustration" | PASS | Generic drawings, labelled. |
| C15 closing question "Would Calgary's skaters have beaten Mr. Bick? Yes or no?" (narration, on screen, caption) | PASS | Neutral yes/no question. It does not say whether a race took place, and it invents no outcome. |
| C16 first comment "Plan your next Calgary outing" + link | PASS | HTTP 200, with the correct title, both with and without the UTM string. |

## Other checks
- **Is every factual sentence in the claims table?** PASS. Narration lines 0-6 map to C2, C3/C4, C5/C6, C8/C9, C10/C11, C12 and C15. Every on-screen text item in scenes 0a-6 maps to a claim. The caption's first line, both body sentences and the question map to C2, C6, C8/C10 and C15. The follow pill and calgaryinsight.ca are calls to action, not facts.
- **Quotes and paraphrases match the print, with no invented outcomes:** PASS. Every on-screen quote is exact. Nothing says whether the Blatchford-Bick race or any Calgary-Wetaskiwin race took place, or who won.
- **Numbers in words:** PASS. "nineteen oh three"; "a hundred and twenty-four" = 124.
- **Series rules:**
  - First spoken line starts "On this day in nineteen oh three, Calgary..." and is short (est. 3.6 s): PASS.
  - Frame 0 shows "ON THIS DAY IN CALGARY", "JAN 1, 1903" and a concrete hook ("Calgary's skaters were DARED TO RACE by a rival town's paper"), over drawn ice. The paper's nameplate does not appear until 3.0 s, and its price is never shown: PASS.
  - One clear Calgary story (a Calgary paper's boast and the dare it drew): PASS.
  - Today beat (the Olympic Oval): PASS.
  - Neutral yes/no closing question: PASS.
  - No crime, death or tragedy in any crop: PASS. I inspected all four crops. cDare stops above "EDITORIAL NOTES", and the page 1 crop is cut above the railroad-disaster headline.
  - Caption first line "On this day in Calgary, 1903: a rival town's paper dared Calgary's skaters to race ⛸️": PASS. #CalgaryOnThisDay is present, no numbers appear other than the year in the required first line, and there are no YouTube links.
- **Explain it properly:** PASS. A first-time viewer learns who challenged whom, what the Calgary paper boasted, what Wetaskiwin dared, what "Territories" refers to and what "crawfish" means. Slogans and opinions are attributed: "bombastic" to the Albertan, "Fastest Ice" to the Oval.
- **No-repeat:** PASS.
  - HISTORY years used Dec 25-31: 1913, 1907, 1901, 1900, 1906, 1904, 1908. 1903 was last used Dec 17, 15 days ago.
  - In the last 7 days, no entry in any slot covers this challenge, Bick, the Albertan-Wetaskiwin exchange or the Olympic Oval. A keyword hit for "oval" in the Dec 31 RIGHTNOW entry was "APPROVED", a false positive.
  - Adjacent subjects, none a repeat: Dec 26 RIGHTNOW (current outdoor rink status), Dec 26 HISTORY (1907 road race) and Dec 31 HISTORY (1908 bowling title).
  - Calendar.json for Jan 1-9 has no skating or Oval topic.
- **Tone and neutrality:** PASS. Light and good-humoured, and it takes no side between the papers.
- **No Hassan name:** PASS (grep count 0).

## Flags
None.

## Non-blocking notes (optional, not required for approval)
1. **Line 0 timing:** when durs.json is measured, confirm line 0 is at or under 4.0 s (estimated 3.6 s; section 9 is still pending).
2. **"Pick" in the cTitle crop:** the first instance of the name, visible in cTitle (scene 1), prints as "M. E. Pick" because of a broken capital B. The scene 2 label says "M. E. BICK". The two later instances, in cDare, clearly read "Mr. Bick", so the spelling is right. If you want, don't highlight the first instance.
3. **Caption and "Mr. Bick":** the caption reaches "Mr. Bick" in the question without naming him earlier; it calls him only "our man". Optional clarity edit: "race our man, Mr. Bick, at Wetaskiwin any time, or "crawfish."" The video itself explains who Bick is.
4. **Carried over from round 1:** the crops have illegible edge slivers of the neighbouring columns, so the package's "clipped to the article's own column" is not literally true. This is harmless.

VERDICT: APPROVED

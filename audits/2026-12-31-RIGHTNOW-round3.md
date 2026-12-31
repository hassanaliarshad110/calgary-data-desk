# Audit round 3 · RIGHTNOW · Thu Dec 31, 2026 · Backyard fireworks tonight? It could cost you $1,000

Auditor: independent, fresh (no earlier reviews seen). Package: /home/claude/studio/packages/2026-12-31-RIGHTNOW-fireworks-fine.md
Sections audited: Narration, On-screen text, Instagram caption, YouTube title + description, First comment, Thumbnail, Claims table.
Sources re-opened Dec 31, 2026 (WebFetch + curl).

## Source quotes (verbatim where the reader allowed it)
- CFD / City newsroom, Dec 29, 2026 (14:10 MT), celebrate-safely-this-new-years-eve: "Personal fireworks are not permitted in Calgary because they can cause fires, property damage and serious injuries." · "These rules apply regardless of the event or season and include fireworks purchased outside of Calgary." · "...fines starting at $1,000 for openly displaying, possessing or discharging fireworks without a permit." (page also says penalties increased in September 2026) · "Small birthday cake sparklers are permitted when used responsibly." · "The City is hosting a free fireworks show at midnight on Dec. 31 at Eau Claire Plaza and Prince's Island Park."
- City newsroom, Sept 22, 2026, stronger-fireworks-enforcement: "Council approved amendments to the Fire Operations and Fees Bylaw that will come into effect on September 22, 2026." · "increase fines for discharging fireworks without a permit from $500 to $1,000"
- Daily Hive, Sep 22, 2026 7:08 pm: amendments "came into effect today"; discharging without a permit "from $500 to $1,000".
- CTV, Dec 29, 2026 (body not served; image caption): "The City of Calgary is hosting a free fireworks show at midnight on Dec. 31 at Eau Claire Plaza and Prince's Island Park."
- City newsroom, June 30, 2021, fireworks bylaw: "This includes consumer fireworks that have been purchased or ordered outside Calgary."
- calgaryinsight.ca/visit/downtown/: HTTP 200, `<title>Downtown Calgary: a visitor's guide · Calgary Insight</title>`.

## Claim table
| # | Claim (where) | Check | Result |
|---|---|---|---|
| C1 | L0 "It could cost you a thousand dollars" / $1,000 slam / hook / thumbnail / caption hook | CFD: "fines starting at $1,000 for ... discharging fireworks without a permit". "Could cost you" = minimum fine, consistent. Spoken "a thousand dollars" = $1,000 on screen. | PASS |
| C2 | L1 "Personal fireworks aren't allowed in Calgary, even if you bought them outside the city" / NOT ALLOWED · PERSONAL FIREWORKS · EVEN IF BOUGHT OUTSIDE CALGARY / caption / description | CFD Dec 29 "not permitted" + "include fireworks purchased outside of Calgary"; 2021 release same. | PASS |
| C3 | L2 "In September, the City raised the fine for setting them off without a permit to a thousand dollars" / $1,000 ticket · FINE RAISED · SINCE SEPT 22, 2026 / caption "has gone up" / description | City + Daily Hive: effective Sept 22, 2026 (two sources); discharging without permit raised to $1,000. Old amount correctly omitted. | PASS |
| C4 | L3 "So tonight is the first New Year's Eve with the bigger fine" / DEC 31 · FIRST NEW YEAR'S EVE WITH THE NEW FINE | Interpretation; follows from Sept 22, 2026 effective date (two sources) and CFD "penalties increased in September 2026". Labelled interpretation. | PASS |
| C5 | CUT (sparklers) | Absent from narration, on-screen text, caption, YouTube title/description, first comment, thumbnail. | PASS (cut confirmed) |
| C6 | L4 free show at midnight, Prince's Island Park and Eau Claire Plaza / pin + chip / caption / description | CFD + CTV caption verbatim match. | PASS (wording issue, see F1) |
| C7 | "A thousand dollars: fair, or too much?" / caption "Fair, or too much?" / description "Is the higher fine fair, or too much?" | Two-sided, not leading. Caption version lacks a referent (see F2). | PASS (clarity issue, see F2) |
| C8 | First comment + description link to /visit/downtown/ | HTTP 200, title matches "Downtown Calgary: a visitor's guide". | PASS |
| Other | Source line "Sept 22 & Dec 29, 2026"; YouTube title; description "No." | Release dates match sources. "No." is qualified immediately by CFD's own "personal fireworks" wording. | PASS |

## Checklist
- Opening hook: present (L0 question + $1,000 slam at frame 0). OK
- "Drop your thoughts below": narration, screen, caption, description. OK
- calgaryinsight.ca line in caption: present. OK
- "a.m." / "p.m." in narration: none. OK
- Numbers or dollar amounts in caption / YouTube description: none (no digits, no $; URL has none). OK
- Tone: neutral, no preachy/crime/victim framing. OK
- Anyone named Hassan: none. OK
- Factual sentences missing from claims table: none in viewer-facing text.
- Sparklers wording in audited sections: none. Leftovers elsewhere in package (F3).

## Flags
- F1 (narration, clarity; blocking): L4 now opens with "Or catch the City's free fireworks show..." directly after L3 "So tonight is the first New Year's Eve with the bigger fine." The "Or" was the contrast to the cut sparklers line and now has no alternative to attach to; it reads as a non sequitur. Fix: "Instead, catch the City's free fireworks show at midnight, at Prince's Island Park and Eau Claire Plaza." (matches the description's "Instead"; re-voice L4 only, length roughly unchanged; update burned-in captions).
- F2 (Instagram caption, clarity; blocking): "Fair, or too much?" follows the free-show sentence, so its subject is ambiguous (the fine? the show?). Fix: "Is the higher fine fair, or too much? Drop your thoughts below 👇" (same wording as the YouTube description; no number added).
- F3 (package housekeeping; leftover sparklers wording; fix before filing): Sound design cue sheet still says "sparkle fizz (noise) on S4" (S4 no longer exists); Narration header says "7 lines" (there are 6); Visual bible "green #2fa866 = allowed" no longer used. Remove/correct.
- F4 (claims table housekeeping): C6 "Where"/claim column quotes the caption as "the City's free show lights up Prince's Island Park at midnight"; the caption actually names both sites. Update the quote to the current caption.

VERDICT: NOT APPROVED. Fixes: (1) L4 "Or catch" -> "Instead, catch" and re-voice that line + captions; (2) caption "Fair, or too much?" -> "Is the higher fine fair, or too much?"; (3) delete "sparkle fizz on S4" cue, fix "7 lines" -> "6 lines", drop unused green "allowed"; (4) update C6 caption quote. All facts PASS; no factual changes needed.

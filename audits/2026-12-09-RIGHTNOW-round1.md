# Fact audit, round 1: 2026-12-09-RIGHTNOW-backlund-passes-nieuwendyk

Auditor: independent (did not write the package). Audited Wed Dec 9, 2026 (Calgary). Every source URL in the claims table was re-opened with WebFetch today. The author's evidence.md was not relied on.

Package: packages/2026-12-09-RIGHTNOW-backlund-passes-nieuwendyk.md

## Claims

| Claim | Verdict | Source checked | Note |
|---|---|---|---|
| C1 "Backlund just passed Nieuwendyk" / "#4 ALL-TIME · FLAMES POINTS" / caption / YT "fourth place on the Flames' all-time points list" | PASS | TSN/CP; ABC/AP; ESPN (AP); Flamesnation; CBS Sports; Hockey-Reference | CP/AP: "moves him two ahead of Joe Nieuwendyk and into fourth spot on the Flames' all-time scoring list". H-R: #4 Backlund 618, #5 Nieuwendyk 616. |
| C2 "Last night at the Saddledome" / "LAST NIGHT · TUE DEC 8" / YT "at the Saddledome on Tuesday night" | PASS | NHL.com recap; ESPN recap | NHL.com: "defeated the Nashville Predators 6-5 at Scotiabank Saddledome on Tuesday". ESPN: Dec 8, 2026, Scotiabank Saddledome, 8:00 PM. Two sources for the date. Dec 8, 2026 is a Tuesday (calendar checked). The post goes out Dec 9, so "last night" is correct. |
| C3 "a goal and two assists" / "1 GOAL" "+ 2 ASSISTS" | PASS | NHL.com; TSN; ABC; ESPN; CBS; EverythingGP | All say one goal and two assists (CBS: "scored a goal on three shots, added two assists"). |
| C4 "six to five win over Nashville" / "FLAMES 6 · PREDATORS 5" / "the win over Nashville" | PASS | NHL.com; ESPN | 6-5. ESPN linescore CGY 3-2-1, NSH 2-2-1 shows three periods, no OT or shootout. The winning goal came at 7:47 of the third period: a regulation win. |
| C5 "six hundred and eighteen points as a Flame" / "618" | PASS | TSN; ABC; ESPN; CBS; Hockey-Reference | "618 career points (236 goals, 382 assists)". H-R franchise list: 618. "six hundred and eighteen" = 618. |
| C6 "two more than Nieuwendyk" / "NIEUWENDYK 616" / "+2" | PASS | Hockey-Reference; EverythingGP (CP); TSN "two ahead" | Nieuwendyk 616; 618 - 616 = 2. |
| C6b S4 on-screen counter "616 → 618" under "POINTS AS A FLAME" | FAIL | arithmetic from C3 + C5 | The counter comes right after the Backlund stat chips (S3), so viewers will read it as Backlund's own tally rolling up last night. Backlund had 618 - 3 = 615 before the game (Flamesnation: "tying and then passing" Nieuwendyk). 616 was never his pre-game total, so the roll implies a two-point night, which contradicts "a goal and two assists". Fix: roll 615 → 618 and add a claims row (618 minus 3 points = 615), or roll from a neutral start such as 600 → 618, or label the 616 clearly as Nieuwendyk's (as S5 already does). |
| C7 thumbnail / YT title "4th in Flames All-Time Points" | PASS | as C1 | |
| C8 "Only three players in Flames history have more: Jarome Iginla, Theoren Fleury and Al MacInnis" / bars "IGINLA 1,095" "FLEURY 830" "MACINNIS 822" / caption | PASS | TSN; ABC; ESPN; EverythingGP; Flamesnation; Hockey-Reference | Iginla 1,095, Fleury 830, MacInnis 822 in every source. H-R top 5 is Iginla, Fleury, MacInnis, Backlund, Nieuwendyk, with Gaudreau 6th at 609. |
| Spellings: Jarome Iginla, Theoren Fleury, Al MacInnis, Joe Nieuwendyk, Mikael Backlund | PASS | CP/AP text; H-R | CP/AP spell it "Theoren Fleury". H-R and Flamesnation use "Theo". "Theoren" is correct. |
| C9 caption "you saw a bit of history at the Saddledome" | PASS (interpretation) | as C1 | Fair framing of a franchise-list milestone. |
| Pin "SCOTIABANK SADDLEDOME" | PASS | NHL.com; ESPN | |
| Source line "NHL.com, The Canadian Press, AP, Hockey-Reference · Dec 9, 2026" | PASS | | Each source was opened and supports what the video takes from it. |
| YT description lines 1-2, tags | PASS | as above | The tags are names and topics only and make no figure claims. |
| First-comment wording "Flames nights at the Saddledome and more Calgary after dark" | PASS (wording) | web/visit_content.py slug 'after-dark' | The page desc covers "the Flames' last season at the Saddledome". |
| Q "Is Backlund a Flames legend? Yes or no?" | PASS | n/a | Two-sided and not leading. |

## Other checks
- Numbers in words: "six to five" and "six hundred and eighteen" match 6-5 and 618. The narration has no other figures. PASS.
- Factual sentences missing from the claims table: the S4 counter's "616" as a Backlund figure (above), and the pin "SCOTIABANK SADDLEDOME". The pin is covered by C2. Everything else is mapped.
- Hook line present ("Backlund just passed Nieuwendyk.") and under 2 s. The closing question is present. PASS.
- Tone is neutral. The package uses no logos, team colours, game footage or player photos, and nothing implies them: names appear as type and the arena is a drawn silhouette. Hassan is not mentioned, and Facebook is not mentioned or targeted. PASS.
- The caption uses no digits for figures. PASS.

## Flags
1. S4 counter "616 → 618 POINTS AS A FLAME" implies Backlund stood at 616 before last night. He stood at 615, since one goal and two assists is three points. Change it to 615 → 618 (and add a claims row derived from C3 + C5), use a neutral start such as 600 → 618, or label 616 as Nieuwendyk's. Also update the storyboard and figure map (616 → C6 becomes 615 → derived, or similar).

VERDICT: NOT APPROVED. Fix needed: correct the S4 counter start value or its label as above, then re-audit. Every other claim passes.

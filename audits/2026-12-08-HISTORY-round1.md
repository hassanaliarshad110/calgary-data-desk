# Fact audit, round 1 (independent): 2026-12-08 HISTORY · "Calgary, On This Day" · Dec 8, 1903 (Ramsay acclaimed mayor)

Package: packages/2026-12-08-HISTORY-1903-ramsay-acclaimed.md. Auditor had not seen the work before this audit.

## Primary source (scan + metadata)
- masthead.jpg reads "Daily Edmonton Bulletin · VOL. 1. · EDMONTON, ALBERTA, TUESDAY, DECEMBER 8 1903 · NO 284". Metadata EDE_1903120801 has `date: 1903-12-08` and title "Daily Edmonton bulletin (1903-12-08)". Its collections include peel, peel_newspapers and university_of_alberta_libraries. The date is today's calendar date, and 1903 falls within 1900-1969. **PASS.**
- page1_small.jpg shows that the item is on the front page, column 1, under "TELEGRAPHIC". **PASS.**
- item.jpg (column 1, "TELEGRAPHIC" to "him.") prints these words exactly: "CALGARY NOMINATIONS", "RAMSAY FOR MAYOR BY ACCLAMATION", "Calgary, Dec. 8.—The result of the nominations yesterday is as follows: Mayor, Ald. Ramsay, by acclamation.", "Ward three, Mayor Underwood". The transcription in the package matches the image. **PASS.**
- The crop ends at the rule below "him." Nothing from "NEWS OF THE WORLD" (deaths, accidents) is visible. Column 2 is not in the crop. **PASS.**
- Event date: the paper reports the nominations of "yesterday", which was **Dec 7, 1903** (Wikipedia, Silas Alexander Ramsay: "On December 7, 1903, municipal nominations day…"). The acclamation itself was **not** on Dec 8. See F1.

## Claims
| # | Verdict | Note / correct wording |
|---|---|---|
| C1 | PASS | Paper, date, page and credit confirmed by the masthead, the page image and the IA metadata (two sources for the date). |
| C2 | **FAIL (date framing)** | The facts are right: acclaimed, no opposing nominees, no vote count for mayor on the 1903 election page, took office Jan 5, 1904, so "next mayor" fits. The problem is "On this day in 1903, Calgary got its next mayor…": it dates the acclamation to Dec 8. It happened at nominations on **Dec 7**, and the Dec 8 paper *reported* it. The same issue is in the frame-0 hook and the thumbnail, which sit under "ON THIS DAY IN CALGARY / DEC 8, 1903". This follows the Dec 3 and Dec 5 precedent ("reported", "printed"). Fix in F1. |
| C3 | PASS | 2026 − 1903 = 123. "Edmonton Bulletin printed the news" is true of the Dec 8 issue. "Edmonton Bulletin" is an acceptable short form of *Daily Edmonton Bulletin*. |
| C4 | PASS | Scan: "Mayor, Ald. Ramsay, by acclamation". Wikipedia (live): alderman Jan 6, 1902 – Jan 5, 1904; "no opposing nominees for the office" on nominations day. |
| C5 | PASS | All highlighted phrases are printed as listed. "Ward three, Mayor Underwood" (scene 4) is also printed. Add it to C5 for completeness. |
| C6 | PASS (minor note) | Live Elections Calgary page: "when only one candidate is officially nominated by the close of nominations… declared elected without [the need for] a vote." The card text "only one candidate nominated · declared elected without a vote" condenses it. If the card shows it in quotation marks, use the exact words or drop the quote marks and keep the "Elections Calgary definition" label. |
| C7 | PASS | Scan: "Councillors;— … Ward three, Mayor Underwood". The live 1903 election page says the vote was "to elect a Mayor and nine Aldermen", and its Ward 3 table lists Thomas Underwood (165), so "running for alderman" is supported. Underwood's mayoral term ended Jan 5, 1904, so "outgoing" is right. Underwood's own page does not mention the 1903 run, so the election page carries this claim. |
| C8 | PASS | Two sources: Underwood infobox, Jan 6, 1902 – Jan 5, 1904, and "two years as mayor from 1902-1904"; List of mayors row 13, same dates. |
| C9 | PASS | The live 2025 election page lists nine mayoral candidates (Farkas, Sharp, Gondek, Davison, Thiessen, Elder, Prior, Heather, Gustafson). The date is Oct 20, 2025 (Wikipedia + newsroom). No candidate is named in the video. |
| C10 | PASS | Newsroom (Oct 24, 2025): "The overall voter turnout… was 349,815, or 39.04%". Elections Calgary: "Total voters - 349,815*" (marked as an estimate as of Oct 24). "Nearly three hundred and fifty thousand" and "~350,000" are fair. |
| C11 | **FAIL (on-screen overstatement)** | The 1903 card "1 NAME · 0 VOTES" reads as if nobody voted in 1903. In fact Wards 1 and 3 were contested (headline "Contests in Two Wards"; vote tables on the 1903 page). Fix: "MAYOR: 1 NAME · 0 VOTES FOR MAYOR" (or "MAYOR: 1 NAME · NO VOTE NEEDED"). |
| C12 | PASS | Two-sided and nonpartisan. No candidate or party. Not leading. |
| C13 | PASS | Generic drawn props labelled "drawn illustration". Nothing photoreal and no likeness. |
| C14 | **FAIL (date framing, same as C2)** | Caption line 1 dates the win to Dec 8. Fix in F1. |
| C15 | PASS | Matches C4, C6 and C7. |
| C16 | PASS (local copy only) | The live WebFetch of calgaryinsight.ca/wards/ was blocked (permission prompt not answered). The local copy fetched today has the title "Calgary wards and councillors… | Calgary Insight", "Calgary's 14 wards", and every ward with its councillor, so "Find your ward and councillor today" fits. The UTM has utm_campaign=calgary_on_this_day. |

Uncovered caption lines: "Follow @calgaryinsight for a new Calgary, On This Day story every day" and "More Calgary stories, studies and analysis: calgaryinsight.ca" are promotional, not factual. Fine.

## Other flags
- **F1 (required): date framing in line 0, the frame-0 hook, the thumbnail and caption line 1.** Tie the date to the report, not the acclamation, without saying Calgary read the Edmonton paper. Suggested wording:
  - Line 0: "On this day in nineteen oh three, Calgary's next mayor made the news: he won without a single vote." (or "…Calgary's next mayor was reported elected without a single vote.")
  - Frame-0 hook and thumbnail: "REPORTED: CALGARY'S NEXT MAYOR WON WITHOUT A SINGLE VOTE" (or "CALGARY'S NEXT MAYOR WAS REPORTED ELECTED WITHOUT A SINGLE VOTE").
  - Caption line 1: "On this day in Calgary, 1903: the paper reported the city's next mayor had won without a single vote 🗳️"
  - Update C2 and C14 in the claims table to say "nominations Dec 7; reported Dec 8".
- **F2 (required):** the 1903 comparison card needs "FOR MAYOR" (see C11).
- A1 (advisory, rules): the brief requires line 0 to be under 3 s. The current 15-word line at speed 0.9 will run about 5-6 s. Check the measured duration and shorten if the rule is enforced; the hook text on screen at frame 0 already carries it.
- A2 (advisory): scene 1 sets the chip "123 YEARS AGO TODAY" next to "RAMSAY FOR MAYOR BY ACCLAMATION". The narration ties it to "printed the news", which is fine. Do not put it next to the ballot-box stamp.
- A3 (note): Wikipedia's Silas Ramsay page now says the Ramsay neighbourhood is "named in his honour", while the Ramsay, Calgary article names William Thomson Ramsay. The package rightly does not claim this. Keep it out.
- A4 (note): the 1903 election page gives Dec 14 (text) and Dec 13 (infobox) for election day. It is not claimed, so keep it out.

## Rules check
- Opening: line 0 starts "On this day in nineteen oh three, Calgary…". "ON THIS DAY IN CALGARY" + "DEC 8, 1903" + the hook are at frame 0. It does not open on the paper's name or price. PASS (wording fix per F1).
- Closing question present. PASS.
- No crime, death or tragedy in the story or the crops. PASS.
- Nonpartisan: no 2025 candidate is named on screen or in narration. PASS.
- No "Hassan" anywhere in the package or tts_lines.json. PASS.
- Year rule: HISTORY years Dec 1-7 were 1910, 1909, 1908, 1905, 1901, 1907, 1900. 1903 is unused. PASS.
- No repeat: no log.json entry covers a Calgary mayor, an acclamation, Silas Ramsay or Thomas Underwood. The Nov 26 wards-history post covered ward structure (1894 three wards, etc.), not this election. The Ramsay neighbourhood (Scotsman's Hill flagship) is a different subject and is not mentioned. PASS.
- No "Today in Calgary History" wording. PASS.

VERDICT: NOT APPROVED. Required fixes: (1) F1: reword line 0, the frame-0 hook, the thumbnail and caption line 1 so Dec 8 is the date of the report (the acclamation was at nominations on Dec 7), and update C2/C14; (2) F2: change the 1903 card to "0 VOTES FOR MAYOR". Everything else passes. Re-audit the reworded lines only.

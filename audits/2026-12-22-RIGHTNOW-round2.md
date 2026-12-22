# Audit: 2026-12-22 RIGHTNOW, Christmas parking and transit (round 2)

- Package audited: `packages/2026-12-22-RIGHTNOW-christmas-parking-transit.md` (narration L0-L4, on-screen text S0a-S4 and source lines, storyboard strings, figure-to-claim map, Instagram caption / YouTube description, YouTube title and tags, thumbnail, first comment, claims table C1-C9).
- Auditor: independent subagent, round 2. I did not write the package or the round 1 audit. I read round 1 (`audits/2026-12-22-RIGHTNOW-round1.md`) only to see what it required, then checked everything again from the live pages. I edited no file other than this report.
- Post date: Tuesday Dec 22, 2026, Calgary time. Weekdays checked by calendar (Python `datetime`): Dec 22, 2026 = Tuesday; Dec 25, 2026 = Friday; Dec 26, 2026 = Saturday; Jan 1, 2027 = Friday.
- **How and when the sources were fetched:** every page re-opened Tue Dec 22, 2026 at 21:36:50 UTC (14:36 Calgary time) with `curl -s -L -A "Mozilla/5.0"`, HTML converted to text locally and searched. All returned HTTP 200:
  - https://www.calgaryparking.com/home.html (200)
  - https://www.calgaryparking.com/find-parking/on-street.html (200)
  - https://www.calgarytransit.com/news/new-years-eve-2026.html (200; `<title>Holiday Service 2026</title>`, dated December 15, 2026)
  - https://calgarycitizen.com/p/calgary-whats-open-closed-christmas-new-years-2026 (200; "What's open and closed in Calgary over Christmas and New Year's", published 2026-12-22T11:20Z)
  - https://www.culturealberta.com/articles/christmas-and-boxing-day-2026-in-alberta-whats-open-whats-closed-and-whether-you-get-paid (200; published 2026-12-08)
  - https://calgaryinsight.ca/news/2026-12-19-new-bus-routes-snow-detours-and-holiday-schedules-all-arrive-for-trans/ (200), and the same URL with `?utm_source=instagram&utm_medium=social&utm_campaign=calgary_right_now` (200, byte-identical page)
- Evidence copies: the live Calgary Parking (home, on-street) and Calgary Transit HTML differ from `evidence/` (saved 21:31:04 UTC) only in random element IDs (`global-alert-…`, `in-page-nav-…`). The holiday text is identical.

## Claims table

| # | Claim (as worded) | Live source says | Verdict |
|---|---|---|---|
| C1 | On-street parking free on Christmas Day and Boxing Day. L0 "Parking on the street this Friday, Calgary? It's free."; L1 "street parking costs nothing"; hook "STREET PARKING THIS FRIDAY?" + FREE + DEC 25; S0b "ON-STREET PARKING", "$0"; S1a FRI DEC 25 / SAT DEC 26 FREE + "ON-STREET PARKING"; thumbnail "STREET PARKING THIS FRIDAY? FREE DEC 25"; caption "Street parking is free on Christmas Day and Boxing Day"; title "Is Street Parking Free on Christmas Day in Calgary?" | Calgary Parking home (Holiday parking banner): "On-street parking is free on December 25, 26 and January 1. Holiday rates apply at our parkades and surface lots on those days…". On-street page: "On-street parking is free on the following holidays: … Christmas Day Boxing Day … Please note free parking applies on the exact date of the Holiday only". Citizen: "On-street ParkPlus parking is free on Christmas Day, Boxing Day and New Year's Day". | **PASS.** Round 1's scope fix is in every string: hook, thumbnail and title now all say "street". No string says or implies parkades or lots are free. |
| C2 | "this Friday" = Christmas Day; FRI DEC 25, SAT DEC 26 | Transit table: "Friday, Dec 25", "Saturday, Dec 26"; "Christmas Day , Friday, Dec 25", "Boxing Day , Saturday, Dec 26". Culture Alberta: "Christmas Day is Friday, Dec. 25, 2026. Boxing Day is Saturday, Dec. 26". Citizen: "Christmas Day and New Year's Day are both on a Friday this year, and Boxing Day is on a Saturday." Calendar agrees. Posted Tue Dec 22, so "this Friday" = Dec 25. | **PASS** |
| C3 | "Other parking signs still apply." / OTHER SIGNS STILL APPLY / caption same | On-street page: "All other parking restrictions are still in effect on holidays. Check signage to verify what parking restrictions are in effect for that area." Citizen: "you still have to follow the other signs." | **PASS** |
| C4 | S1b small line "Calgary Parking parkades and lots: holiday rates · some partner lots differ" | Home banner: "Holiday rates apply at our parkades and surface lots on those days, with exceptions at select third-party lots (Calgary Zoo, Telus Spark, etc.)." | **PASS** ("some partner lots differ" fairly renders "exceptions at select third-party lots") |
| C5 | Buses and CTrains on a Sunday level of service Dec 25 and Dec 26 (L2; SUNDAY SERVICE · FRI DEC 25 · SAT DEC 26; BUSES + CTRAINS; caption; title "Holiday Transit Too") | Transit: "On Christmas Day and Boxing Day, buses, CTrains, and On Demand will be operating on a Sunday level of service." Table, Friday, Dec 25 and Saturday, Dec 26: "Buses and CTrains operating on a Sunday level of service." Citizen agrees. | **PASS** |
| C6 | "at the regular fare" / REGULAR FARE / caption, for Dec 25 and Dec 26 | Transit, same paragraph: "Transit will be regular price." Citizen: "and you pay the regular fare". | **PASS** (L3 does not stretch the fare line to Jan 1. Citizen would support that too.) |
| C7 | New Year's Day: free street parking and Sunday service; FRI JAN 1 / NEW YEAR'S DAY / FREE STREET PARKING / SUNDAY SERVICE; caption "New Year's Day gets free street parking and Sunday service too." | Parking: "free on December 25, 26 and January 1". The on-street holiday list includes "New Year's Day". Transit table: "Friday, Jan 1, 2027 … Buses and CTrains operating on a Sunday level of service." Culture Alberta: "Next holiday: New Year's Day, Friday, Jan. 1, 2027." | **PASS** (the package's Culture Alberta quote is a paraphrase; see suggestion 1) |
| C8 | Closing question "Getting around this Christmas: bus or car?" / caption "Bus or car this Christmas?" | Not a fact | **PASS**: neutral and two-sided, with a one-word answer. Followed by "Drop your thoughts below" (spoken) / "Drop your thoughts below 👇" (screen, caption). |
| C9 | First comment "🔗 New bus routes, snow detours and holiday schedules for transit riders: …/2026-12-19-new-bus-routes-…/?utm_source=instagram&utm_medium=social&utm_campaign=calgary_right_now" | HTTP 200, with and without the utm string. Title: "New bus routes, snow detours and holiday schedules all arrive for transit riders this week" (Transit and roads, December 19, 2026). Key facts include "Sunday-level service December 25, December 26 and January 1". Body: "Regular fares apply on Christmas Day and Boxing Day". | **PASS** (the page loads and the description fits. This is the most specific site page for the reel. UTM is in the 0b.5 form with utm_campaign=calgary_right_now per section 12.) |

Claims checked: 9. PASS 9, FAIL 0, UNSUPPORTED 0.

## Line-by-line checks

**Narration** (`/tmp/claude-0/rightnow_r2_lines.json`, the 5 package lines word for word; `narration_check.py`: "narration check: OK (5 lines)", exit 0)
- L0 "Parking on the street this Friday, Calgary? It's free.": PASS. The hook question is spoken at the start and says "on the street". "this Friday" is right for a Tuesday Dec 22 post.
- L1 "On Christmas Day and Boxing Day, street parking costs nothing. Other parking signs still apply.": PASS (C1, C3).
- L2 "Buses and CTrains run a Sunday level of service both days, at the regular fare.": PASS (C5, C6).
- L3 "New Year's Day gets the same: free street parking and Sunday service.": PASS (C7). The colon spells out "the same" as parking plus service.
- L4 "Getting around this Christmas: bus or car? Drop your thoughts below.": PASS (C8).
- No digits, no "a.m."/"p.m.", no dotted abbreviations. Names: Calgary, CTrains (the package says both are covered in PRONUNCIATION / the voice list).
- 62 words. Production note only (see suggestion 6).

**On-screen text**
- S0a "STREET PARKING THIS FRIDAY?" (4 words, first word at frame 0) + "FREE" stamp + "DEC 25": PASS (C1, C2). The visual hook is named in the storyboard: push-in, word-by-word kinetic type, stamp slam at 0.3 s.
- S0b "ON-STREET PARKING", "$0": PASS (C1).
- S1a "FRI DEC 25" "CHRISTMAS DAY" / "SAT DEC 26" "BOXING DAY", each "FREE", chip "ON-STREET PARKING": PASS (C1, C2).
- S1b "OTHER SIGNS STILL APPLY" + small line: PASS (C3, C4).
- S2a "SUNDAY SERVICE" · "FRI DEC 25 · SAT DEC 26": PASS (C5).
- S2b "BUSES + CTRAINS", "REGULAR FARE": PASS (C5, C6).
- S3 "FRI JAN 1" "NEW YEAR'S DAY" · "FREE STREET PARKING" · "SUNDAY SERVICE": PASS (C7).
- S4 "GETTING AROUND THIS CHRISTMAS:" / "BUS OR CAR?" · "Drop your thoughts below 👇" · "calgaryinsight.ca": PASS. No end card (correct for a video under 2:00).
- Source lines "Source: Calgary Parking · holiday parking" and "Source: Calgary Transit · Holiday Service 2026": PASS. They match the publishers and page titles.
- Every on-screen figure and label in the figure-to-claim map traces to C1-C7. No unmapped strings.

**Instagram caption / YouTube description**
- Line 1 hook about the viewer and today ("Heading out this Christmas, Calgary?"): PASS.
- Every factual sentence maps to a claim. "Street parking is free on Christmas Day and Boxing Day" (C1). "Buses and CTrains … at the regular fare" (C5, C6). "New Year's Day gets free street parking and Sunday service too" (C7). "Other parking signs still apply" (C3). All parking sentences say "street": PASS.
- No numbers, figures, dollar amounts, percentages or digits anywhere in the caption (checked by regex): PASS.
- Neutral question + "Drop your thoughts below 👇": PASS. The "🔔 Follow @calgaryinsight…" line sits directly above the calgaryinsight.ca line, which is on its own line: PASS. Hashtags #yyc #calgary #yycnow #CalgaryRightNow (4; the "now" tag and series tag are both there): PASS.
- Length: 325 characters for hook + facts + question (guide: about 300). Minor, not blocking.

**YouTube**
- Title "Is Street Parking Free on Christmas Day in Calgary? Holiday Transit Too | Calgary Right Now #shorts": **99 characters (100 or fewer: PASS)**. It is searchable, has "street" in it (C1 scope), and carries the section 7c/12 suffix and #shorts: PASS.
- Description = the caption. Its first two lines answer the title ("Street parking is free on Christmas Day and Boxing Day", then transit): PASS.
- Tags (10, 172 characters, no claims): PASS. "Calgary holiday hours" is only loosely related (suggestion 4).
- Category EDUCATION, madeForKids false, isAiGeneratedContent false, type short: as section 12.

**Thumbnail**
- "STREET PARKING THIS FRIDAY?" / huge "FREE" / "DEC 25", same street and sign as frame 0, full bleed: PASS (C1, C2). It matches frame 0, and the Friday/Saturday mismatch from round 1 is gone.

**First comment**
- Loads (200), description fits, specific page, correct UTM form: PASS (C9).

**Other checks**
- Opening hook: spoken (L0) and on screen at frame 0. Visual hook named in the storyboard. Closing question: spoken, shown big at the end, and in the caption.
- The name Hassan appears nowhere in the package: not in the narration, on-screen text, caption, title, tags, thumbnail or first comment (grep, case-insensitive).
- Neutrality: no partisan, crime, tragedy, victim or ward content. The question is two-sided. Plain vehicles, no logos or wordmarks.
- Scope of the Culture Alberta source: its "City of Calgary" paragraph describes **last year** ("Last year, buses and CTrains ran Sunday service… On-street ParkPlus parking was free on Dec. 25, Dec. 26 and Jan. 1"). The package uses Culture Alberta only for weekdays and dates (C2, C7), never for 2026 service or parking. That is correct. The 2026 service and parking claims rest on the City pages and the Dec 22, 2026 Citizen article.

## Required fixes (blocking)
None.

## Optional suggestions (not blocking)
1. **Claims-table housekeeping (C7):** the Culture Alberta quote "New Year's Day is Friday, Jan. 1, 2027" is a paraphrase. The verbatim text is "Next holiday: New Year's Day, Friday, Jan. 1, 2027."
2. **Evidence folder:** `evidence/` holds only the two Calgary Parking pages and the Calgary Transit page. The Citizen, Culture Alberta and Dec 19 Calgary Insight pages cited in C1/C2/C5-C7/C9 are not saved. Consider saving them. This audit's fetches (21:36:50 UTC) are at `/tmp/claude-0/r2src/` (citizen.html, culture.html, ci.html and .txt).
3. **First comment at post time:** post only the 🔗 line as `firstCommentText`, not the parenthetical note under it. PLAYBOOK 0b.5 also asks for a WebFetch 200 check just before posting. I confirmed 200 by curl only.
4. **Tags:** "Calgary holiday hours" is loosely related (the video gives no opening hours). "Calgary street parking" or "Calgary Christmas parking" would fit better.
5. **Shared text on YouTube:** "🔗 Link in bio" and "Follow @calgaryinsight" read oddly in a YouTube description. Fine if that is house practice. The title is at 99/100 characters, so any title edit must stay within the limit.
6. **Runtime and ending (QC, not facts):** 62 words is about 22-25 s. The storyboard puts the S4 closer at 16.6-21.5 s (about 4.9 s from the start of the closing line to the last frame). Section 3 caps the ending at about 4 s. Check this against durs.json at the QC gate. Any trim to the wording needs a new audit round.
7. **Trial reel shelf life:** TRIAL_REEL may reach non-followers after Christmas. "THIS FRIDAY" then goes stale, but "DEC 25" on screen anchors it, so no change is needed.

VERDICT: APPROVED

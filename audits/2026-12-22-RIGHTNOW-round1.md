# Audit: 2026-12-22 RIGHTNOW, Christmas parking and transit (round 1)

- Package audited: `packages/2026-12-22-RIGHTNOW-christmas-parking-transit.md` (narration, on-screen text, storyboard strings, Instagram caption, YouTube title/description/tags, thumbnail, first comment, claims table C1-C9).
- Auditor: independent subagent that did not write the package. Did not edit the package or any other file.
- Post date: Tuesday Dec 22, 2026, Calgary time. Weekdays checked by calendar: Dec 22, 2026 = Tuesday; Dec 25, 2026 = Friday; Dec 26, 2026 = Saturday; Jan 1, 2027 = Friday.
- **How and when the sources were fetched:** all live pages re-opened Tue Dec 22, 2026, 21:32 UTC (14:32 Calgary time), using `curl -s -L -A "Mozilla/5.0"`. All returned HTTP 200:
  - https://www.calgaryparking.com/home.html (200)
  - https://www.calgaryparking.com/find-parking/on-street.html (200)
  - https://www.calgarytransit.com/news/new-years-eve-2026.html (200, page title "Holiday Service 2026", dated December 15, 2026)
  - https://calgarycitizen.com/p/calgary-whats-open-closed-christmas-new-years-2026 (200, Dec 22, 2026)
  - https://www.culturealberta.com/articles/christmas-and-boxing-day-2026-in-alberta-whats-open-whats-closed-and-whether-you-get-paid (200, Dec 8, 2026)
  - https://calgaryinsight.ca/news/2026-12-21-pre-christmas-storm-adds-10-to-20-cm-of-snow-to-calgary-as-crews-focus/ (200 by curl, with and without the utm string; WebFetch also returned it, and the headline and description matched)
  - Also checked: https://calgaryinsight.ca/news/2026-12-19-new-bus-routes-snow-detours-and-holiday-schedules-all-arrive-for-trans/ (curl 200, with and without a user agent). My WebFetch request for this one was blocked by a permission prompt, not by the site.
- The live Calgary Parking and Calgary Transit HTML matches the saved evidence copies apart from random element IDs. The holiday text is the same.

## Claims table

| # | Claim (as worded) | Live source says | Verdict |
|---|---|---|---|
| C1 | On-street parking free Dec 25 and Dec 26. Narration L0/L1, chips "ON-STREET PARKING", "$0", "FRI DEC 25 / SAT DEC 26 FREE", caption "Street parking is free on Christmas Day and Boxing Day"; **also** frame-0 hook "PARKING THIS FRIDAY? FREE DEC 25", thumbnail "PARKING THIS FRIDAY? FREE DEC 25 + 26", YouTube title "Is Parking Free on Christmas Day in Calgary?" | Calgary Parking home and on-street banner: "On-street parking is free on December 25, 26 and January 1. Holiday rates apply at our parkades and surface lots on those days…". On-street page lists "Christmas Day", "Boxing Day" under "On-street parking is free on the following holidays". Citizen: "On-street ParkPlus parking is free on Christmas Day, Boxing Day and New Year's Day". | **FAIL (scope, in three strings only).** The narration, chips and caption PASS. The frame-0 hook, the thumbnail and the YouTube title say "parking" with no "street". The source limits the free parking to on-street. Parkades and surface lots charge holiday rates on those same days. Correct wording: "STREET PARKING THIS FRIDAY? FREE · DEC 25"; thumbnail "STREET PARKING THIS FRIDAY? FREE · DEC 25" (or "FREE STREET PARKING · DEC 25 + 26"); title "Is Street Parking Free on Christmas Day in Calgary? Holiday Transit Too \| Calgary Right Now #shorts". |
| C2 | "this Friday" = Christmas Day; FRI DEC 25, SAT DEC 26 | Transit table: "Friday, Dec 25", "Saturday, Dec 26", "Christmas Day , Friday, Dec 25", "Boxing Day , Saturday, Dec 26". Culture Alberta: "Christmas Day is Friday, Dec. 25, 2026. Boxing Day is Saturday, Dec. 26." Citizen: "Christmas Day and New Year's Day are both on a Friday this year, and Boxing Day is on a Saturday." Calendar check agrees. Posted Tue Dec 22, so "this Friday" = Dec 25. | **PASS**. Note: the package's Citizen quote is a paraphrase, not verbatim (see suggestions). |
| C3 | "Other parking signs still apply." / OTHER SIGNS STILL APPLY / caption same | On-street page: "All other parking restrictions are still in effect on holidays. Check signage to verify what parking restrictions are in effect for that area." | **PASS** |
| C4 | Small line "Calgary Parking parkades and lots: holiday rates" | Home banner: "Holiday rates apply at our parkades and surface lots on those days, with exceptions at select third-party lots (Calgary Zoo, Telus Spark, etc.)." | **PASS**. The line leaves out the third-party-lot exceptions (optional fix below). |
| C5 | Buses and CTrains on a Sunday level of service on Dec 25 and Dec 26 (L2, SUNDAY SERVICE · FRI DEC 25 · SAT DEC 26, BUSES + CTRAINS, caption, title "Holiday Transit Too") | Transit: "On Christmas Day and Boxing Day, buses, CTrains, and On Demand will be operating on a Sunday level of service." Table rows for Friday, Dec 25 and Saturday, Dec 26: "Buses and CTrains operating on a Sunday level of service." Citizen agrees. | **PASS** |
| C6 | "at the regular fare" / REGULAR FARE / caption, for Dec 25 and Dec 26 | Transit, in the same paragraph: "Transit will be regular price." Citizen: "and you pay the regular fare". | **PASS** (scope is right: the fare line is only tied to Christmas Day and Boxing Day. L3 does not extend it to Jan 1.) |
| C7 | New Year's Day: free street parking and Sunday service; FRI JAN 1 | Parking: "free on December 25, 26 and January 1". The on-street holiday list includes "New Year's Day". Transit: "Friday, Jan 1, 2027 … Buses and CTrains operating on a Sunday level of service." Culture Alberta: "New Year's Day, Friday, Jan. 1, 2027". | **PASS** |
| C8 | Closing question "Getting around this Christmas: bus or car?" / caption "Bus or car this Christmas?" | Not a fact | **PASS**: neutral, two-sided, one-word answer (section 3, section 12) |
| C9 | First comment "This week's storm, roads and transit detours" → Dec 21 Calgary Insight news page | HTTP 200 today. Headline: "Pre-Christmas storm adds 10 to 20 cm of snow to Calgary as crews focus on main roads" (Dec 21, 2026). Description: "…slowed the Monday commute, led to dozens of cancelled flights and put more than 40 Calgary Transit snow detours in place." | **PASS** (the link loads and the description fits). See suggestion 1: a more specific page exists and loads. |

Claims checked: 9. PASS 8, FAIL 1 (C1, scope wording in the hook, thumbnail and title), UNSUPPORTED 0.

## Line-by-line checks

**Narration** (`narration_check.py`: OK, 5 lines; no digits; no a.m./p.m.; no dotted abbreviations)
- L0 "Parking on the street this Friday, Calgary? It's free.": PASS. It is a hook question that says "on the street". The date is right for a Tue Dec 22 post.
- L1: PASS (C1, C3).
- L2: PASS (C5, C6).
- L3: PASS (C7). "the same" is spelled out after the colon as parking + service only. It does not claim the fare for Jan 1.
- L4: PASS. The closing question is neutral, followed by "Drop your thoughts below."
- 62 words. At about 2.5 words a second that is about 25 s, above the 20-23 s target and the storyboard's 21.5 s (still inside section 12's 15-25 s). Production note only, not a fact issue.

**On-screen text**
- S0a "PARKING THIS FRIDAY?" + "FREE" + "DEC 25": **flag (blocking).** With the sound off, frame 0 says "parking … free" with no "street". The "P" sign is drawn like a generic parking sign. The "ON-STREET PARKING" chip only arrives at about 1.6 s. Parkades are not free on these days (C4). Fix: "STREET PARKING THIS FRIDAY?" (4 words, still within the 3-6-word hook rule).
- S0b "ON-STREET PARKING", "$0": PASS.
- S1a, S1b, S2a, S2b, S3: PASS (C1-C7).
- S1b small line: PASS. Optional wording below.
- S4 closer: PASS. Question, "Drop your thoughts below 👇", calgaryinsight.ca. No end card (correct for a video under 2:00).
- Source lines: PASS. They name the right publishers and page titles.

**Instagram caption / YouTube description**
- Hook first line about "you"/today: PASS. No numbers, figures, dollar amounts or percentages: PASS. Every factual sentence maps to C1/C3/C5/C6/C7, and all say "street": PASS.
- Neutral question + "Drop your thoughts below 👇": PASS. The Follow line sits just above the calgaryinsight.ca line, which is on its own line: PASS. Hashtags #yyc #calgary #yycnow #CalgaryRightNow (4, series tag present): PASS.
- Length is 325 characters before the link lines (the rule says about 300). Minor.

**YouTube**
- Title: **flag (blocking)**, part of the C1 scope fix. "Is Parking Free on Christmas Day in Calgary?" sits next to a thumbnail that says "FREE", so it reads as all parking. The answer is free for street parking only, and parkades charge holiday rates.
- Tags: no claims. "Calgary holiday hours" is loosely related (the video covers no opening hours). Optional.
- Description = the caption. Its first two lines answer the title with "Street parking": PASS.

**Thumbnail**
- "PARKING THIS FRIDAY?" / "FREE" / "DEC 25 + 26": **flag (blocking).** (a) The same "street" omission as frame 0, on a still image with no narration at all. (b) It says "this Friday" but shows "DEC 25 + 26", and Dec 26 is Saturday. It also does not match frame 0, which shows "DEC 25" only. Fix: match the corrected frame 0, "STREET PARKING THIS FRIDAY? FREE · DEC 25". Or drop "this Friday" and use "FREE STREET PARKING · DEC 25 + 26".

**First comment**
- Link loads (200) and the description is accurate: PASS. See suggestion 1.

**Other checks**
- Opening hook spoken and on screen at frame 0: present. Visual hook named in the storyboard (push-in, FREE stamp slam at 0.3 s): present. Closing question spoken and shown big: present.
- The name Hassan does not appear in any posted text, narration or on-screen string.
- Neutrality: no partisan, crime, tragedy or ward content. The question is two-sided. Plain vehicles, no logos.

## Required fixes (blocking)
1. **Frame-0 hook (S0a):** change "PARKING THIS FRIDAY?" to "STREET PARKING THIS FRIDAY?" (keep "FREE" / "DEC 25"). As written, frame 0 suggests all parking is free, and parkades and lots charge holiday rates on Dec 25/26 (C1 scope, C4).
2. **Thumbnail:** match the fixed frame 0, "STREET PARKING THIS FRIDAY? FREE · DEC 25". Or, if both days are wanted, drop "this Friday": "FREE STREET PARKING · DEC 25 + 26". The current "THIS FRIDAY … DEC 25 + 26" pairs Friday with a Saturday date and does not match frame 0.
3. **YouTube title:** "Is Street Parking Free on Christmas Day in Calgary? Holiday Transit Too | Calgary Right Now #shorts".
4. Update the C1 row of the claims table to the new hook, thumbnail and title wording, then send to a new auditor for round 2 (section 3b.3).

## Optional suggestions (not blocking)
1. **First comment, a more specific page exists.** https://calgaryinsight.ca/news/2026-12-19-new-bus-routes-snow-detours-and-holiday-schedules-all-arrive-for-trans/ loads today (curl 200). Its key facts include "Sunday-level service December 25, December 26 and January 1", and it says "Regular fares apply on Christmas Day and Boxing Day". Section 0b rule 5 asks for the most specific page that loads. The package's note says it "could not be opened with WebFetch", but it does load (my WebFetch attempt was stopped by a permission prompt, not a site error). Consider re-checking it with WebFetch and switching to it, with a line like "🔗 Holiday transit service and this week's bus changes: …". The storm story is accurate but only loosely tied to a parking/holiday-service reel.
2. **S1b small line:** "Most Calgary Parking parkades and lots: holiday rates" would reflect the source's "exceptions at select third-party lots".
3. **UTM:** the link uses `utm_source=social&utm_medium=reel`. PLAYBOOK 0b.5 says `utm_source=<instagram|youtube>&utm_medium=social`. Recent RIGHTNOW packages mostly use the same form as this one, so this is a house-consistency call.
4. **Shared caption on YouTube:** "🔗 Link in bio" and "Follow @calgaryinsight" read oddly on YouTube. Fine if this is house practice.
5. **Housekeeping in the claims table:** the header says the evidence was saved "~22:30 UTC". `evidence/fetched_at.txt` says 21:31 UTC, and 22:30 UTC had not yet happened when this audit ran (21:32 UTC). Correct it to 21:31 UTC. The C2 Citizen quote is a paraphrase. The verbatim text is "Christmas Day and New Year's Day are both on a Friday this year, and Boxing Day is on a Saturday."
6. **Runtime:** 62 words is about 25 s at the house pace. If durs.json comes back over 23 s, trim L1's "costs nothing" sentence or L3's "gets the same:". Any wording change needs re-audit.

VERDICT: NOT APPROVED

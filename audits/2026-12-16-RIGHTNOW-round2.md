# Fact audit · Calgary Right Now · Wed Dec 16, 2026 (19:45 Calgary) · round 2

Package: /home/claude/studio/packages/2026-12-16-RIGHTNOW-late-sunrise.md
Auditor: fresh independent reviewer (did not write the package or the round 1 audit). Every source re-opened live on Dec 16, 2026, 21:23–21:30 UTC (15:23–15:30 Calgary). Working copies: scratchpad only; nothing in the package or evidence was changed.

## Sources re-opened
- ECCC city page, newest Calgary file at check time (folders 22, 23 empty): https://dd.weather.gc.ca/today/citypage_weather/AB/21/20261216T210144.522Z_MSC_CitypageWeather_s0000047_en.xml. Location "Calgary" 51.05N 114.06W. riseSet: sunrise "Wednesday December 16, 2026 at 09:34 ABT" (UTCOffset −6; 15:34 UTC); sunset "17:30 ABT" (23:30 UTC). Every zone block in the file is ABT/−6.
- USNO rstt/oneday, coords 51.046,−114.057, tz −6, all 46 dates Dec 1, 2026 – Jan 15, 2027: Rise/Set identical to evidence/usno_calgary_dec2026_jan2027.json (0 mismatches). Sunrise 09:34 Dec 16 → 09:40 Dec 28–Jan 1 (max) → 09:33 Jan 15. Sunset 17:29 Dec 10–14 (min), 17:30 Dec 15–18, 17:31 Dec 19–20, rising after. day_of_week: Dec 16 Wednesday, Dec 21 Monday.
- USNO seasons 2026 (tz −6, dst false): Solstice Dec 21, 14:50.
- timeanddate Calgary sun pages Dec 2026 and Jan 2027 (HTTP 200, browser UA). Header: "Sunrise Today 9:34 am", "Sunset Today 5:29 pm", "Next Solstice: Dec 21, 2026 2:50 pm (Winter)", "Current Time: Dec 16, 2026 at 3:23:44 pm" (fetched 21:23 UTC, so UTC−6). Zone data: MST −25200 from Jan 1, 2026; MDT −21600 from Mar 8, 2026; CST −21600 from t=1793520000 = Nov 1, 2026 08:00 UTC. Sunset 5:29 pm Dec 8–16, 5:30 pm Dec 17–19. Sunrise 9:34 am Dec 16–17, max 9:39 am Dec 26–Jan 4. Day length Dec 20 7:54:22, Dec 21 7:54:19 (minimum), Dec 22 7:54:21; Jan 2027 ≥ 8:00:37.
- System tzdata: 21:23 UTC Dec 16 = 15:23 CST America/Edmonton (UTC−6).
- Cross-check (context only): USNO tz −7 for last winter: Dec 12, 2025 sunset 16:29 MST; Jan 1, 2026 sunset 16:41 MST.
- First-comment link https://calgaryinsight.ca/visit/explore/?utm_source=social&utm_medium=reel&utm_campaign=calgary_right_now: HTTP 200, no redirect, title "Explore Calgary: trip planner, map and ideas · Calgary Insight". The page is a JS shell; I also fetched what it renders: explore.js (200), daytrips.js (200), data/calgary.json (200), daytrips/daytrips.json (200). No sunrise/sunset times, no day-length, solstice or "dark by" wording anywhere. Only sun mentions: Calgary Tower tip "Go at sunset: the mountains turn pink…", "skyline at blue hour, just after sunset", and the road name "Going-to-the-Sun Road". Nothing contradicts the video.
- https://calgaryinsight.ca/ (homepage, named in caption and S7): HTTP 200, no sun-time content.
- https://calgaryinsight.ca/visit/ (not linked, checked because explore's breadcrumb "← Visit Calgary" points there): still writes a hard-coded "4:30 pm (approx.)" for December into "Sunset today".

## Claims table check

| # | Wording | Source checked | What the source says | Verdict |
|---|---|---|---|---|
| C1 | "The sun didn't rise in Calgary until nine thirty-four this morning." / "9:34 AM" / "YOUR SUNRISE TODAY" / chart "TODAY 9:34" / caption "Sunrise came late today" / YT title "Calgary Sunrise at 9:34 AM" | ECCC riseSet; USNO Dec 16; timeanddate Dec 16 row and header | ECCC 09:34 ABT (UTC−6); USNO Rise 09:34; timeanddate 9:34 am. Three sources agree. | PASS |
| C2 | "sunrise keeps getting later, to about nine forty around New Year's" / clock 9:34→9:40 / "ABOUT 9:40 AM · AROUND NEW YEAR'S" / caption "keeps getting later until around New Year's" / YT title "Mornings Are Still Getting Darker" | USNO Dec 16–Jan 15; timeanddate Dec, Jan | USNO latest 09:40 Dec 28–Jan 1; timeanddate latest 9:39 am Dec 26–Jan 4. Never earlier on any day from today to the plateau (flat for a day here and there at minute resolution). "About" and "around" cover the one-minute disagreement; New Year's sits inside both plateaus. | PASS |
| C3 | "Our earliest sunsets, at five twenty-nine, have already come and gone." / "EARLIEST 5:29 PM" / "ALREADY PASSED ✓" / "SUNSETS NOW GETTING LATER" / caption "our earliest sunsets have already passed" | USNO; timeanddate; ECCC (today) | Minimum 17:29 in both series: USNO Dec 10–14, timeanddate Dec 8–16. ECCC today 17:30. Today's sunset (5:29/5:30) is over before the 19:45 post, so every 5:29 day is past. From here sunsets are 17:30+ (USNO) / 5:30 pm+ from Dec 17 (timeanddate). The corrected claims-table row now matches USNO exactly. Wording does not say "of the year" (see flag 3). | PASS |
| C4 | "Monday is the solstice" / "MON DEC 21" / "WINTER SOLSTICE" / caption "Monday is the solstice" | USNO seasons; timeanddate "Next Solstice" line; USNO day_of_week; Python calendar | USNO Solstice Dec 21, 2026 14:50 (tz −6); timeanddate "Dec 21, 2026 2:50 pm (Winter)". Dec 21, 2026 = Monday. "Monday" said on Wed Dec 16 = Dec 21, 2026. | PASS |
| C5 | "the shortest day of the year" / "SHORTEST DAY OF THE YEAR" | timeanddate day length; USNO solstice date | Dec 21 7:54:19 is the minimum (Dec 20 +3 s, Dec 22 +2 s); it is also the solstice day (USNO). Every other day of 2026 is longer. Day length is from timeanddate only (USNO minutes cannot resolve it); the date itself has two sources. | PASS |
| C6 | Sunrise/sunset charts Dec 1 → Jan 15, axis "DEC 1", "JAN 1", "JAN 15" | USNO, 46 dates live | Live values identical to the evidence JSON. | PASS |
| C7 | "WED DEC 16" | ECCC riseSet; USNO day_of_week | ECCC day name="Wednesday" 16 December 2026; USNO "Wednesday". | PASS |
| C8 | "local time, UTC−6" | ECCC; timeanddate zone data and current time; tzdata | ECCC ABT UTCOffset −6; timeanddate CST −21600 from Nov 1, 2026 and 3:23 pm at 21:23 UTC; tzdata CST. | PASS |
| Q | "Dark mornings or dark evenings: which bothers you more?" | n/a | Not a fact; two options, no side taken, no policy content. | PASS |

Claims checked: 8 (C1–C8), plus the closing question. All PASS.

## Coverage check (statements not in the claims table)
Every figure and factual phrase on screen, in the narration, caption, YouTube title and tags maps to C1–C8 (figure-to-claim map checked line by line). Non-claims: "Up before the sun this morning, Calgary?" (question), "Make the most of the daylight" (first comment, no figure), tag "Alberta" (Calgary is in Alberta; not a place claim in the video). Nothing missing.

## Rules check
- Hook in the first line: OK ("The sun didn't rise in Calgary until nine thirty-four this morning."). Storyboard names the 0–2 s visual hook (pre-dawn sky, sun rim, "9:34 AM" slam at frame 0, hook words from 0.0 s, chip at 0.45 s): OK.
- Spoken narration: no digits, no a.m./p.m. (checked by script): OK. Words match figures: nine thirty-four = 9:34, nine forty = 9:40, five twenty-nine = 5:29: OK. Chips use AM/PM: allowed.
- Closing question neutral and two-sided: OK.
- Caption: no digits (checked by script); has "Drop your thoughts below 👇", "🔗 Link in bio", "More Calgary stories, studies and analysis: calgaryinsight.ca", #yyc #calgary, one now tag (#yycnow), #CalgaryRightNow: OK.
- YouTube title ends " | Calgary Right Now #shorts", 93 characters: OK.
- Nothing political; no opinion on time-zone policy: OK. No person's name in any published text (the "Reported to Hassan" note is internal only, not in the comment or caption): OK.
- First-comment link: HTTP 200, relevant (daylight → plan an outing), nothing on the page or its data files contradicts the video: OK.

## Flags

Required (blocking): none.

Advisory (not blocking, recommended before posting):
1. **YouTube title promises a "Why" the video never answers.** "Why Mornings Are Still Getting Darker" sets up an explanation (Earth's tilt and orbit shift solar noon later through December), but the video and the description give only what happens (sunrise later, sunsets already past their earliest, solstice Monday), not why. Not false, but it reads as an unanswered promise. Suggested: "Calgary Sunrise at 9:34 AM: Mornings Keep Getting Darker | Calgary Right Now #shorts" (84 characters), or "Calgary Sunrise at 9:34 AM, and the Catch | Calgary Right Now #shorts". The package's note that the description "answers the title" should be dropped or reworded.
2. **/visit/ still shows "Sunset today 4:30 pm (approx.)"** and is one click from the linked explore page (breadcrumb "← Visit Calgary"). Not linked from the post, so not blocking, but the site fix reported after round 1 is still outstanding.
3. **Do not upgrade C3 to "of the year".** On the clock, last winter's sunsets (MST, UTC−7) were earlier: 4:29 pm on Dec 12, 2025 and 4:41 pm on Jan 1, 2026. "Our earliest sunsets" is true for this season; "earliest sunset of the year" would be false in clock time for calendar 2026. Keep the wording as is and do not add "of the year" in replies. Same for the time-zone change itself: no comment-reply claims about the policy.
4. **"Monday is the solstice"** is relative to Dec 16. The "MON DEC 21" chip anchors it for later viewers; keep the chip.
5. **Record keeping:** evidence/urls.txt still lists /visit/ as the linked page and omits the explore URL and its fetch time; add the explore URL (HTTP 200, Dec 16) so the evidence matches the package. The ECCC URL sits only in eccc_citypage_url.txt; list it in urls.txt too.
6. **Nits:** the S0 AI prompt says the sun breaks "the eastern horizon"; Calgary's sunrise today is at 128° (southeast). Prompts are not run, but if the paid version is made, say "south-eastern". Package says "about 21 s" against a 20-second slot; fine if the measured narration lands there.
7. **QC still open:** production folder has only evidence/ (no durs.json, cues.json or render). Scene timings, burned-in captions word for word, and the 0–2 s hook must be checked at QC on the rendered file.

## Required fixes
None. Advisory 1 (title) and 5 (urls.txt) are recommended before posting.

VERDICT: APPROVED

# Fact audit · Calgary Right Now · Wed Dec 16, 2026 (19:45 Calgary) · round 1

Package: /home/claude/studio/packages/2026-12-16-RIGHTNOW-late-sunrise.md
Auditor: independent (did not write the package). Every source re-opened live on Dec 16, 2026, 21:19–21:25 UTC (15:19–15:25 Calgary).

## Sources re-opened
- ECCC city page, newest Calgary file: https://dd.weather.gc.ca/today/citypage_weather/AB/21/20261216T210144.522Z_MSC_CitypageWeather_s0000047_en.xml (HTTP 200; folders 22 and 23 empty at check time; byte-identical to the evidence copy). Location "Calgary", 51.05N 114.06W. riseSet: sunrise "Wednesday December 16, 2026 at 09:34 ABT" (UTCOffset −6; 15:34 UTC); sunset "17:30 ABT" (23:30 UTC). ECCC JSON API (ab-52) gives the same: 15:34Z / 23:30Z.
- USNO rstt/oneday, coords 51.046,−114.057, tz −6, every date Dec 1, 2026 – Jan 15, 2027 (46 calls, all match evidence/usno_calgary_dec2026_jan2027.json for Rise and Set, 0 mismatches).
- USNO seasons 2026 (tz −6, dst false, and UTC): Solstice Dec 21 14:50 (UTC 20:50).
- timeanddate Calgary sun pages, Dec 2026 and Jan 2027 (HTTP 200, browser UA). Header: "Sunrise Today 9:34 am", "Sunset Today 5:29 pm", "Next Solstice: Dec 21, 2026 2:50 pm (Winter)". Time-zone data: offset −21600 (CST) from t=1793520000 (Nov 1, 2026 08:00 UTC).
- System tz database: America/Edmonton switches MDT → CST (both −21600) on Nov 1, 2026, so UTC−6 all winter.
- https://calgaryinsight.ca/visit/ and the UTM link (both HTTP 200).

Key series (local, UTC−6):
- USNO sunset: 17:29 on Dec 10–14; 17:30 Dec 15–18; 17:31 Dec 19; rising after. Sunrise: 09:34 Dec 16; 09:40 Dec 28–Jan 1 (max); 09:39 Dec 24–27 and Jan 2–5.
- timeanddate sunset: 5:29 pm Dec 8–16; 5:30 pm Dec 17–19. Sunrise max 9:39 am Dec 26–Jan 4. Day length Dec 20 7:54:22, Dec 21 7:54:19 (minimum), Dec 22 7:54:21; all Jan 2027 days 8:00:37 or longer.

## Claims table check

| # | Wording | Source checked | What the source says | Verdict |
|---|---|---|---|---|
| C1 | "The sun didn't rise in Calgary until nine thirty-four this morning." / "9:34 AM" / "YOUR SUNRISE TODAY" / caption "Sunrise came late today" (also YouTube title "9:34 AM") | ECCC riseSet; USNO Dec 16; timeanddate Dec 16 | ECCC 09:34 ABT (UTC−6), USNO Rise 09:34, timeanddate 9:34 am. All three agree. | PASS |
| C2 | "sunrise keeps getting later, to about nine forty around New Year's" / clock 9:34→9:40 / "ABOUT 9:40 AM · AROUND NEW YEAR'S" / caption "keeps getting later until around New Year's" | USNO Dec 16–Jan 15; timeanddate Dec, Jan | USNO latest 09:40 Dec 28–Jan 1; timeanddate latest 9:39 am Dec 26–Jan 4. Later (or flat for a day at minute resolution) every day from today to the plateau. "About" and "around" cover the one-minute disagreement. | PASS |
| C3 | "Our earliest sunsets, at five twenty-nine, have already come and gone." / "EARLIEST 5:29 PM" / "ALREADY PASSED ✓" / "SUNSETS NOW GETTING LATER" / caption "our earliest sunsets have already passed" | USNO; timeanddate; ECCC (today only) | Earliest 17:29: USNO Dec 10–14, timeanddate Dec 8–16. ECCC today 17:30. At 19:45 Dec 16 today's sunset is over, so every 5:29 day in both series is past. Sunsets after today: USNO 17:30 (Dec 17–18) then 17:31+; timeanddate 5:30+ from Dec 17. Public wording passes. Claims-table text is wrong for USNO: it says "later from Dec 17 in both", but USNO already shows 17:30 on Dec 15 and 16 (see fix 2). | PASS (public wording); claims-table row needs correcting |
| C4 | "Monday is the solstice" / "MON DEC 21" / "WINTER SOLSTICE" / caption | USNO seasons (tz −6); timeanddate "Next Solstice" line | USNO: Solstice Dec 21, 2026 14:50 (UTC−6), 20:50 UTC. timeanddate: "Dec 21, 2026 2:50 pm (Winter)". Dec 21, 2026 is a Monday (USNO day_of_week, Python). Two independent sources agree on the date. "Monday" read on Wed Dec 16 = Dec 21. | PASS |
| C5 | "the shortest day of the year" / "SHORTEST DAY OF THE YEAR" | timeanddate daylength | Dec 21 7:54:19 is the December minimum (Dec 20 7:54:22, Dec 22 7:54:21); Jan 2027 all ≥ 8:00:37; consistent with the Dec 21 solstice (USNO). | PASS |
| C6 | Sunrise and sunset charts Dec 1 → Jan 15 (USNO daily values) | USNO, 46 dates live | Live values identical to the evidence JSON (0 mismatches). | PASS |
| C7 | "WED DEC 16" | ECCC riseSet; USNO | ECCC day name="Wednesday" 16 December 2026; USNO "Wednesday". | PASS |
| C8 | "local time, UTC−6" | ECCC; timeanddate tz data; system tz | ECCC ABT UTCOffset −6 (09:34 ABT = 15:34 UTC); timeanddate CST offset −21600 from Nov 1, 2026; tzdata America/Edmonton CST −0600. | PASS |
| Q | "Dark mornings or dark evenings: which bothers you more?" | n/a | Not a fact; two options, no side taken. | PASS |

## Flags

Required (blocking):
1. **First-comment link shows a wrong sunset time.** The first comment says "🌇 Check today's sunset time … https://calgaryinsight.ca/visit/?utm_…". The page loads (HTTP 200), but its "Calgary right now" strip never shows the live time: the script fetches ECCC riseSet, computes `ss`, and discards it; the only write to `#px-s` is a hard-coded monthly table `['5:00 pm','5:40 pm','6:30 pm','8:15 pm','9:10 pm','9:50 pm','9:35 pm','8:50 pm','7:35 pm','6:15 pm','4:55 pm','4:30 pm'][month] + ' (approx.)'`. In December every viewer sees **"Sunset today 4:30 pm (approx.)"**, one hour earlier than the video's 5:29 PM and ECCC's 17:30. (The winter values are old UTC−7 times; Calgary is UTC−6 this winter.) The link is therefore not usable as "check today's sunset time" and directly contradicts the video. The saved evidence/visit.html is byte-identical to the live page, so the package's link check missed it.
2. **Claims-table C3 row is inaccurate (record only).** "later from Dec 17 in both (5:30 pm and up)" is wrong for USNO, which is 17:30 on Dec 15–18 (last 17:29 on Dec 14). Correct to: "Earliest 17:29: USNO Dec 10–14 (17:30 Dec 15–18, 17:31 Dec 19), timeanddate 5:29 pm Dec 8–16 (5:30 pm from Dec 17); ECCC today 17:30."

Advisory (not blocking):
3. "SUNSETS NOW GETTING LATER" (S5): the trend is right (the minimum was Dec 8–16), but at minute resolution USNO stays at 17:30 through Dec 18, and timeanddate gains one minute tomorrow. Acceptable as worded. Do not add a specific "tomorrow is later" figure.
4. The YouTube title ("Calgary Sunrise at 9:34 AM: Why Mornings Are Still Getting Darker") is not listed in the claims table. Its facts are covered by C1 and C2; add the title to the C1/C2 "claim as worded" cells for completeness.
5. The C4 citation for timeanddate points at the day-length table. Cite the explicit line instead: "Next Solstice: Dec 21, 2026 2:50 pm (Winter)".
6. Day length must stay credited to timeanddate (seconds). USNO minute values give Dec 18 and Dec 20 as 7:54 and Dec 21 as 7:55, so never derive "shortest day" from USNO rise and set times.
7. Now tag: #yycweather is on the allowed list, but the package itself says this is "not a weather reading". #yycnow fits better. Optional.
8. Topic sensitivity: the late sunrise exists because Calgary stays on UTC−6 this winter, and "dark mornings or dark evenings" is the centre of the time-zone debate. The package correctly says nothing about the policy. Keep it that way in replies to comments (no side taken, no policy claims).
9. The production folder has only evidence/ (no durs.json or cues.json yet). Scene timings could not be checked against the audio. Voice by 0.3 s and burned-in captions matching the narration word for word must be checked at QC.

## Rules check
- Hook in the first line ("The sun didn't rise in Calgary until nine thirty-four this morning."): OK. On-screen hook "YOUR SUNRISE TODAY" (3 words) plus "9:34 AM" at frame 0: OK.
- Closing question neutral and two-sided: OK.
- Spoken narration has no digits and no a.m./p.m.: OK. Chips use "AM/PM": allowed.
- Caption has no numbers or figures: OK. It contains "Drop your thoughts below 👇", "🔗 Link in bio", the calgaryinsight.ca line, #yyc #calgary, one now tag (#yycweather), and #CalgaryRightNow. 5 tags (within 4–5): OK.
- YouTube title ends " | Calgary Right Now #shorts" (93 characters): OK.
- Nothing political or partisan. No person's names (only the @calgaryinsight handle): OK.
- First-comment link: HTTP 200, but it fails on relevance and accuracy (flag 1).
- Storyboard names a visual hook at 0–2 s (pre-dawn sky, sun rim, "9:34 AM" slam at frame 0, hook words from 0.0 s, chip at 0.45 s): OK.

## Required fixes
1. Fix the first comment before posting. Either:
   - (a) Fix the /visit/ "Sunset today" strip through the Calgary Insight site procedure, by showing the fetched ECCC sunset converted to America/Edmonton time, or by correcting the winter fallback values to UTC−6 (December ≈ 5:30 pm). Then re-check that the page shows today's sunset as 5:29 or 5:30 pm.
   - (b) Change the first comment to a calgaryinsight.ca page that shows no sun time and is relevant. Drop the "Check today's sunset time" wording.
   Do not link to the page while it shows "4:30 pm".
2. Correct the C3 row of the claims table as in flag 2.

VERDICT: NOT APPROVED

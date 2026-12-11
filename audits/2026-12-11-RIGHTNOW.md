# Audit round 2: 2026-12-11 RIGHTNOW "Missed the Holiday Train? Its next stops near Calgary"

Independent auditor. Audited on Fri Dec 11, 2026 (Calgary time). The reel is due to post at 19:45 today.
Package: packages/2026-12-11-RIGHTNOW-holiday-train-next-stops.md. I did not rely on the evidence notes. I checked every claim against the live pages below.

## Sources opened in this round
- Calgary Transit, https://www.calgarytransit.com/news/CPKC-holiday-train-2026.html. The fetcher served a stored copy taken 2026-12-11 01:43 UTC. The article is dated Dec 4, 2026.
- Tourism Calgary, https://www.visitcalgary.com/events/cpkc-holiday-train
- Narcity, https://www.narcity.com/cpkc-holiday-train-canada-2026-schedule-stops. Stored copy taken 2026-12-11 04:14 UTC. Published Oct 14, 2026.
- CFWE Radio, https://cfweradio.ca/2026/10/15/cpkc-holiday-train-releases-schedule/. Published Oct 15, 2026. Headline: "CPKC Holiday Train releases 2026 Alberta schedule".
- Daily Hive, https://dailyhive.com/calgary/cpkc-holiday-train-alberta-stops-2026. The page shows no headline or date. Its intro says "2025 Holiday Train", but every weekday in its list matches 2026.
- Banff & Lake Louise Tourism, https://www.banfflakelouise.com/events/cp-holiday-train
- Extra check for C9: the CPKC press release (PRNewswire, Calgary, Oct 13, 2026), as republished at https://www.webull.com/news/15742236243551232. It says: "For 28 years, the CPKC Holiday Train has brought communities together..."; "Since 1999...". I also checked https://www.todocanada.ca/illuminated-cp-holiday-train-returns-in-2026-schedule/ (Oct 13, 2026): "Dec. 14 – Innisfail, Olds, Didsbury and Airdrie"; "Dec. 15 – Cochrane, Stoney Nakoda, Canmore and Banff"; "Each event is free".
- calgaryinsight.ca, checked with curl, results below under C14.

Weekdays, checked with python:
- 2026: Dec 11 is a Friday, Dec 14 a Monday, Dec 15 a Tuesday. Dec 8 is a Tuesday and Dec 12 a Saturday.
- 2025: Dec 11 was a Thursday, Dec 14 a Sunday, Dec 15 a Monday. So Daily Hive's weekday headers ("Tuesday, Dec. 8", "Friday, Dec. 11", "Monday, Dec. 14", "Tuesday, Dec. 15") fit 2026, and its "2025" is a typo.

## Claim verdicts

| Claim | Verdict | Short quote + URL | Correction |
|---|---|---|---|
| C1: Calgary tonight, Anderson Station, Fri Dec 11, 7 PM | PASS | Calgary Transit: "Friday, December 11th", "Anderson CTrain Station", 30-minute show "scheduled to start at 7 p.m." (calgarytransit.com/news/CPKC-holiday-train-2026.html). Tourism Calgary: "December 11, 2026", "7:00 PM - 7:30 PM" (visitcalgary.com/events/cpkc-holiday-train). Narcity: "Calgary, Alberta — December 11 from 7 p.m. to 7:30 p.m. at Anderson C-Train Station". CFWE: "Calgary: 7:00 PM – 7:30 PM (Anderson C-Train Station)". Four sources. | None. "Tonight" holds only if the reel posts on Dec 11. |
| C2: Airdrie, Mon Dec 14, Nose Creek Park, 5:30 PM | PASS | Narcity: "Airdrie, Alberta — December 14 from 5:30 p.m. to 6 p.m. at Nose Creek Park". CFWE: "Airdrie: 5:30 PM – 6:00 PM (Nose Creek Park, Main St.)" under Dec 14. Daily Hive: "Monday, Dec. 14", "Arrives in Airdrie at 5:30 p.m." | None |
| C3: Cochrane, Tue Dec 15, 3:00 PM | PASS | Narcity: "Cochrane, Alberta — December 15 from 3 p.m. to 3:30 p.m. behind the provincial building...". CFWE: "Cochrane: 3:00 PM – 3:30 PM (Behind Provincial Bldg)" under Dec 15. Daily Hive: "Tuesday, Dec. 15", "Arrives in Cochrane at 3 p.m." | None |
| C4: Stoney Nakoda 4:25 PM, Morley Trading Post Station | PASS | Narcity: "Stoney Nakoda, Alberta — December 15 from 4:25 p.m. to 4:45 p.m. at Morley Trading Post Station". CFWE: "Stoney Nakoda Nation: 4:25 PM – 4:45 PM (Morley Trading Post Station)". Daily Hive: "Arrives in Stoney Nakoda at 4:25 p.m." | None |
| C5: Canmore 6:00 PM | PASS | Narcity: "Canmore, Alberta — December 15 from 6 p.m. to 6:30 p.m.". CFWE: "Canmore: 6:00 PM – 6:30 PM (Behind Save-On-Foods)". Daily Hive: "Arrives in Canmore at 6 p.m." | None |
| C6: Banff 7:15 PM, and the title | PASS | Banff & Lake Louise Tourism: "Dec. 15, 2026", "From 7:15 - 7:45 pm", "Banff Train Station" (banfflakelouise.com/events/cp-holiday-train). Narcity: "Banff, Alberta — December 15 from 7:15 p.m. to 7:45". CFWE: "Banff: 7:15 PM – 7:45 PM (CPKC Train Station)". | None |
| C7: "The shows are free" / "FREE" "EVERY SHOW" | PASS | Narcity: "It's free to attend the CPKC Holiday Train events in Canada". Daily Hive: "free concerts at every stop". Banff: "Free Event". Calgary Transit: the concert is free. Tourism Calgary: tagged "Free". | None |
| C8: "Bring food or cash for the local food bank." | PASS | Narcity: "you're asked to bring a food or monetary donation" for the local food bank. Calgary Transit: "cash or non-perishable food donations are encouraged!" Daily Hive: "raising food and cash donations for local food banks". | None |
| C9: "twenty-eighth year raising food and money for food banks" / "28TH" "YEAR" | PASS | Calgary Transit: "This is the Holiday Train's 28th year raising money, food, and awareness for local food banks". The CPKC press release of Oct 13, 2026 (webull.com/news/15742236243551232) independently supports it: "For 28 years..." and "Since 1999" (1999 to 2026 inclusive is the 28th year). "twenty-eighth" matches 28TH. | None. You could add the CPKC release to the claims table as a second source, but this is not required. |
| C10: Map. Anderson on the Red Line in south Calgary; Airdrie to the north; Cochrane, Stoney Nakoda (Morley), Canmore and Banff to the west | PASS | Tourism Calgary map pin: 50.953667, -114.073077 (south Calgary). motion/geo/calgary_base.json has an "Anderson" station point in the far south. The town coordinates in the evidence notes (Airdrie 51.29,-114.01; Cochrane 51.19,-114.47; Morley 51.16,-114.85; Canmore 51.09,-115.35; Banff 51.18,-115.57) are correct to about 0.01°. The map is labelled "SCHEMATIC MAP". | None |
| C11: "It's not done with us yet" / "NOT DONE YET" / "You still have a few chances" | PASS (interpretation) | The schedule in C2 to C6 has five stops near Calgary on Dec 14 and 15. | None |
| C12: "rolls west" | PASS | All four Tuesday stops are west of Calgary and Airdrie. Their stop times (3:00, 4:25, 6:00, 7:15 PM) run east to west. | None |
| C13: Thumbnail "DEC 14 & 15" "AIRDRIE · COCHRANE · CANMORE · BANFF" | PASS | As in C2 to C6. | None (see flag 3) |
| C14: Link https://calgaryinsight.ca/visit/explore/ with "Plan a day trip from Calgary, from Cochrane to Banff" | PASS | `curl -sI`: HTTP/2 200 (server GitHub.com). The UTM version of the URL also returns 200. Title: "Explore Calgary: trip planner, map and ideas · Calgary Insight". Meta description ends "...what's on, and day trips within a few hours." daytrips.json (live, 51,863 bytes, the same as the saved evidence file, "checked": 2026-11-09) lists Cochrane (39 min), Canmore (84 min) and Banff (104 min). | None |
| C15: Title "CPKC Holiday Train 2026" / tag "Holiday Train 2026" | PASS | Narcity: "is back for 2026". CFWE headline: "CPKC Holiday Train releases 2026 Alberta schedule". Banff: "Dec. 15, 2026". | None |

## Other flags (none block approval)
1. **Statements not in the claims table:** none found. Every on-screen figure maps to a claim: FRI DEC 11, 7 PM, MON DEC 14, 5:30 PM, TUE DEC 15, 3:00/4:25/6:00/7:15 PM, Morley Trading Post Station, FREE/EVERY SHOW, 28TH, DEC 14 & 15. The S5 credit "Source: Calgary Transit, Dec 4, 2026" matches the article date.
2. **Words against figures:** they match. "Monday" is MON DEC 14, "Tuesday" is TUE DEC 15, and "twenty-eighth" is 28TH.
3. **Overstatement or omission:** none that is false. The YouTube title ("Airdrie, Cochrane, Canmore, Banff Stops") and the thumbnail chip leave out the Stoney Nakoda stop, which the narration, map and caption include. Neither claims to list every stop, so this is acceptable. Adding it is optional.
4. **Source quality (caveat only):** Daily Hive's list intro says "2025 Holiday Train", and the page shows no headline or date. Its weekdays match 2026 only, and its times agree with Narcity and CFWE. Every date still has at least two independent 2026-dated sources without Daily Hive: Narcity and CFWE, plus Calgary Transit and Tourism Calgary for Calgary, Banff Tourism for Banff, and the todocanada 2026 schedule.
5. **Geography:** correct. Airdrie is north. The Tuesday stops are west, in stop order. Anderson Station is on the Red Line in south Calgary.
6. **Hook, visual hook and close:** all present. The hook is line 0 plus "MISSED THE HOLIDAY TRAIN?" (4 words), and lines 2 and 3 pay it off. The S0 visual hook moves: a pulsing pin, a sliding train and kinetic type. The closing question "Going? Yes or no?" is binary and neutral, not leading. It is shown with "Drop your thoughts below 👇" and calgaryinsight.ca.
7. **Tone:** fine. There is no crime, tragedy or politics. CPKC appears only as the event's name, with no logos. No business is promoted (the "Save On Foods" location detail is not used).
8. **Narration mechanics:** lines 0 to 6 contain no digits, no "a.m."/"p.m." and no dotted abbreviations.
9. **Instagram caption:** passes.
   - No numbers.
   - The first line is about today and you ("Missed the Holiday Train in Calgary tonight? You still have a few chances").
   - The question "Going? Yes or no?" is followed by "Drop your thoughts below 👇".
   - It has "🔗 Link in bio" and the line "More Calgary stories, studies and analysis: calgaryinsight.ca".
   - Five tags: #yyc #calgary #yycevents (the now-tag) #CalgaryRightNow #HolidayTrain (a topic tag), within the 4 to 5 limit.
10. **YouTube:** the title is 92 characters and ends " | Calgary Right Now #shorts". The description has no figures, and its only URL is calgaryinsight.ca.
11. **Hassan:** not mentioned anywhere in the package.
12. **Timing condition:** "tonight" (hook, C1, caption) is correct only if the reel posts on Fri Dec 11 as planned (19:45). If posting slips past midnight, the hook and caption must change. "Monday" and "Tuesday" in the YouTube description will go stale after Dec 15, but the no-figures rule allows weekday-only wording.
13. **Render QC (not a fact issue):** the planned S5 runs 14.2 to 17.6 s (3.4 s), longer than the section 12 cut rule (1.5 to 2.5 s) and the package's own "1.4-2.2 s". Check this in the render QC once the measured timings are in.

VERDICT: APPROVED

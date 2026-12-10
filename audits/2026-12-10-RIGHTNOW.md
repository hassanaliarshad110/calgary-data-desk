# Fact audit, round 3 (fresh eyes): 2026-12-10 RIGHTNOW "warm today, storm Friday"

Auditor: independent; had not seen the work. Audited at about 22:05-22:15 UTC (4:05-4:15 PM ABT), Thu Dec 10, 2026.
Inputs: packages/2026-12-10-RIGHTNOW-warm-today-storm-friday.md, production/.../scene.js, evidence/recheck_2201Z/*, the rendered files in production/ (warm-today-storm-friday.mp4, warm-today-storm-friday-thumb.jpg, thumb_small.jpg, final_sheet.jpg, vo/asr_report.json), and live CTV, Heartland and CJWE pages.

## Sources re-opened
- ECCC Calgary citypage XML, created 22:01 UTC (16:01 ABT), forecast issued 4:00 PM ABT. Friday: "A few flurries ending in the morning then a mix of sun and cloud. Wind north 50 km/h gusting to 70 diminishing to 30 gusting to 50 in the afternoon. Temperature falling to minus 2 in the afternoon. Wind chill minus 10 in the afternoon." Confirmed in recheck_2201Z/citypage_latest.xml and weather_gc_calgary_page_text.txt.
- Special weather statement (alerts_api.json, timeStamp 22:04 UTC): issued 10:45 UTC (4:45 AM ABT); feature "City of Calgary"; expires 02:45 UTC Dec 11 (8:45 PM ABT, an hour after the post). The text matches the package quotes word for word.
- SWOB CYYC (recheck_2201Z/swob_20261210.json), parsed by me. Highest max_air_temp_pst1hr from the 07Z report through the 22Z report (local day Dec 10, ABT) = **11.5** at 19Z. The 22Z report has pst6hrs/pst24hrs = 11.5 and air 8.7. The data attribution is NAV CANADA.
- CTV News Calgary (live): the dek "...'weather whiplash' a whole new meaning for much of southern Alberta." Dated Dec 10, 2026.
- Heartland News (live): QE2 corridor including Calgary, "likely be less than 5 cm", "heaviest during the morning commute hours", gusts 70-90. Dated Dec 10, 2026.
- CJWE (live): a winter storm sweeps the province Friday Dec 11; under 5 cm; heaviest snow in the Friday morning commute. It does not name Calgary, so the Calgary attribution rests on ECCC and Heartland, which is enough.
- calgaryinsight.ca/?view=cameras: my live fetch was blocked (the permission request timed out). Repo source ui/index.html:133 has the tab data-view="cameras" titled "Traffic cameras", so the link target exists.

## Claims
| # | Claim | Verdict (package text / scene.js) | Notes |
|---|---|---|---|
| C1 | 11.5 °C at the airport so far, Thu Dec 10, preliminary | VERIFIED | 11.5 max from 07Z to 22Z; not rounded; marked "so far" and preliminary |
| C2 | Tomorrow ECCC says a winter storm moves through Alberta; statement in effect for City of Calgary | VERIFIED | The statement expires at 8:45 PM ABT and may be renewed or upgraded; the dated source line covers this |
| C3 | Snow heaviest in the morning commute | VERIFIED | ECCC statement plus Heartland and CJWE |
| C4 | Likely under five centimetres (Calgary) | VERIFIED | "QE2 corridor, including Calgary... likely be less than 5 cm" |
| C5 | Calgary forecast: north winds gusting to seventy | VERIFIED | 4:00 PM forecast: north 50 gusting to 70 |
| C6 | Falling to minus two by afternoon | VERIFIED in the text; **FAILS in the rendered MP4 and thumbnail** | Forecast "falling to minus 2 in the afternoon". The rendered video shows "−1°C" with the chip "FRIDAY · STEADY NEAR", and the thumbnail shows "→ −1°C" |
| C7 | Wind chill minus ten in the afternoon | VERIFIED in the text; **FAILS in the rendered MP4** | Forecast "Wind chill minus 10 in the afternoon". The rendered video shows "−11" and says "minus eleven" |
| C8 | Allow extra time tomorrow morning | VERIFIED | Statement: "Allow extra time for travel on Friday" |
| C9 | "Weather Whiplash" (title) | VERIFIED | CTV dek, Dec 10 |
| C10 | Traffic cameras link | VERIFIED (repo source) | The live page could not be fetched in this round |
| C11 | Thumbnail 11.5 °C → −2 °C | Text VERIFIED; **rendered thumbnail FAILS** | The rendered JPG shows "→ −1°C" |
| C12 | "Today was the warm one" (interpretation) | VERIFIED | 11.5 today vs −2 Friday; past tense suits a post after sunset |
| C13 | Storm from the northwest, north wind arrows | VERIFIED | Statement: northwest winds; forecast: north |
| C14 | NAV CANADA observation via ECCC | VERIFIED | SWOB data_pvdr / data_attrib_not |

## Stale-figure sweep
- Package narration, on-screen list, caption, title, description, tags, thumbnail description and claims table: no stale −1/−11 figure. The only mentions are labelled as the earlier 11:00 AM forecast in the "Why" note and the audit history, which is fine.
- scene.js on-screen strings: correct (−2°C with "FRIDAY AFTERNOON · FALLING TO", −10 with "WIND CHILL · FRIDAY AFTERNOON", and line 5 "And falling to minus two, with a wind chill of minus ten by afternoon.").
- scene.js code comments: line 101 still reads `line 5 -> S7 "-1" + S8 "-11"`. It is not shown on screen, but it should be fixed. The header comment cites the old forecast only as history, which is fine.
- **Rendered deliverables are stale (blocking).** These files are dated 15:33-15:35 sandbox time. scene.js was edited at 16:05 and has not been re-rendered since:
  - vo/v_5.wav and vo/asr_report.json line 5 still read "And near minus one, with a wind chill of minus eleven by afternoon." The voice therefore says minus one / minus eleven.
  - warm-today-storm-friday.mp4: frames at 17.0 s and 19.5 s show "−1°C" with "FRIDAY · STEADY NEAR", and 22.0 s shows "−11". The burned-in caption reads "And near minus one, with a wind chill of minus eleven by afternoon."
  - warm-today-storm-friday-thumb.jpg / thumb_small.jpg show "→ −1°C".
  - mix.wav, silent.mp4, stills/, final_sheet.jpg and durs_param.txt all come from the old render too.

## Flags
- Forecasts attributed and hedged ("Environment Canada says", "Calgary's forecast", "expected", "likely", FORECAST chips): OK.
- Same-day reading marked "so far", preliminary and not rounded up: OK.
- No province-wide figure shown as Calgary's: OK. The 70-90 provincial gusts are not used; 70 is Calgary's own forecast, and under 5 cm explicitly includes Calgary.
- Timing: "tomorrow" = Friday Dec 11 for a post on Thu Dec 10 at 7:45 PM: OK.
- Hook paid off; tone calm; closing question "Ready for it? Yes or no?" not leading: OK.
- Instagram first line is about today and you: OK. There are no numbers in the caption or the YouTube description (the URL only). No mention of anyone named Hassan.
- Minor, no fix needed: the statement expires at 8:45 PM ABT and the S3 line "in effect" is accurate at post time. Narration "by afternoon" for ECCC's "in the afternoon" is acceptable.

## Exact fixes
1. Re-voice line 5 on the studio-probe lane with the exact text "And falling to minus two, with a wind chill of minus ten by afternoon." Check the ASR report says minus two / minus ten. Update durs_param.txt and DURS[5] to the new duration.
2. Re-render the MP4 from the current scene.js. Confirm S7 shows "−2°C" with "FRIDAY AFTERNOON · FALLING TO", S8 shows "−10" with "WIND CHILL · FRIDAY AFTERNOON", and the line-5 caption matches the new narration. Regenerate final_sheet and the QC stills, and update the QC table, which still lists 27.1 s.
3. Re-render the thumbnail (thumb=1) so it shows "→ −2°C" "FRIDAY · FORECAST", and regenerate thumb_small.jpg.
4. Change the scene.js line 101 comment to `S7 "-2" + S8 "-10"`.
5. Before posting, check frames from the new MP4 at S7/S8 and the new thumbnail. No new facts are involved, so a full re-audit is not needed once a frame check confirms −2 / −10 in picture, caption and voice.

VERDICT: NOT APPROVED. The package text and scene.js are approved as written, with all 14 claims verified against ECCC's 4:00 PM forecast, the statement and the SWOB data. But the rendered MP4 (voice, captions, S7/S8) and the thumbnail still carry the old minus one / minus eleven figures and "STEADY NEAR". Apply fixes 1-4, then confirm the rendered frames before posting.

## Follow-up frame check (after fixes 1-4)
- The re-rendered files (MP4, thumbnail, thumb_small at 16:15 sandbox time) are newer than scene.js (16:12) and the new voice (16:14). The MP4 is 27.204 s long.
- vo/lines_used.json line 5 is "And falling to minus two, with a wind chill of minus ten by afternoon." asr_report line 5 was heard as "and falling to minus 2 with a wind chill of minus 10 by afternoon." Status is ok on all 7 lines. Line 1 was also re-voiced and was heard as "eleven and a half degrees at the airport so far." (ok).
- durs_param.txt: 1.771,2.859,4.175,4.928,4.203,4.032,2.384. Line 5 runs about 19.2-23.2 s.
- MP4 frames I pulled myself: 0.0 s shows "11.5°C" with the hook starting. 0.5 s shows the full hook "WARM TODAY. STORM TOMORROW." plus "SO FAR TODAY · YYC AIRPORT". 16.5 s and 18.0 s show "70 KM/H GUSTS" with "NORTH WIND · FRIDAY" and FORECAST. 20.0 s shows "−2°C" with "FRIDAY AFTERNOON · FALLING TO" and FORECAST. 21.5 s and 23.0 s show "−10" with "WIND CHILL · FRIDAY AFTERNOON" and FORECAST. The burned-in caption matches the new line 5 word for word.
- warm-today-storm-friday-thumb.jpg and thumb_small.jpg show "11.5°C", "SO FAR TODAY · YYC AIRPORT", "→ −2°C" and "FRIDAY · FORECAST". No −1 or −11 appears.
- scene.js line 101 comment now reads S7 "-2" + S8 "-10".
- The spoken numbers match the on-screen figures and ECCC's 4:00 PM ABT forecast (C5-C7). Nothing else changed.

VERDICT: APPROVED. All 14 claims are verified. The rendered MP4 (voice, captions, S7/S8) and the thumbnail now match the current ECCC forecast. Condition: if ECCC issues a newer Calgary forecast or changes the statement before 19:45, re-check C2 and C5-C7.

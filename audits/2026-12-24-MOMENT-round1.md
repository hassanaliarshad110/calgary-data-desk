# Audit round 1: 2026-12-24 MOMENT (Christmas Eve chinook), independent auditor (general-purpose agent)
Verdict: NOT APPROVED.
- Live ECCC folders: 20261224 loaded (today/ path); 20261223 fetched from https://dd.weather.gc.ca/20261223/WXO-DD/observations/swob-ml/20261223/CYYC/ ; all 44 XMLs compared with the saved parsed files: 352 values, 0 differences.
- PASS: C1, C2, C3 (arithmetic, within-24 h reasoning, all 24 LO and 24 HI bar values, axis labels), C4 (with note), C5 (with note), C6 (60.8 km/h, "past sixty" not rounded up; METAR 27022G33KT), C8, numbers in words, chips, caption, title (note), question.
- UNSUPPORTED: C7 (Canadian Encyclopedia page blocked for the auditor).
- Flag: S0 "sunlit morning view" wrong for 6-7 a.m. (before sunrise).
- Optional: "published by Environment Canada"; title "Calgary airport warmed…"; C5 note that wind backed to 194° at 12Z; note −16.9 at 02-03 MST so −16.7 is never called the low.
Fixes made: S0 changed to a pre-dawn blue-hour view (no sun), AI prompt updated; C7 page fetched (HTTP 200) with the definition and onset quotes recorded in the claims table; L1 "These are preliminary readings, published by Environment Canada."; title "Calgary airport warmed 22.1°C in 24 hours…"; C5 and Method notes added.

# Audit round 2 (new independent auditor)
Verdict: NOT APPROVED. All numbers and wording PASS (all 24 LO/HI bars, C1-C8, C7 Canadian Encyclopedia quotes found verbatim via WebFetch, caption, title, question). Live spot checks of 4 SWOB files matched.
FAIL: (1) S0 +5.4 scene shown as pre-dawn blue hour with a glow in the west: at 06:00-07:00 MST the sun is 14-23° below the horizon (full night/astronomical twilight), sunrise ~08:38. (2) Dec 23 source URL /today/.../20261223/ returns 404; correct: https://dd.weather.gc.ca/20261223/WXO-DD/observations/swob-ml/20261223/CYYC/ .
Recommended: humidity support for "dry" in C7; S1 axis labels and S0 depiction in the claims table; label the drone as not footage.
Fixes made: S0 both halves fully dark night (warm-coloured numbers only), AI prompt changed; Dec 23 URL replaced everywhere; C3 axis labels, C7 humidity, C9 depiction rows added.

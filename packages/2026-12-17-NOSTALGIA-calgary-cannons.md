# 2026-12-17 · NOSTALGIA · Remember This, Calgary? Episode 3: the Calgary Cannons and Burns Stadium

Series: **Remember This, Calgary?** (PLAYBOOK section 11) · Decade: **1990s** (the Calgary Cannons played Triple-A baseball in Calgary from 1985 to 2002; the heart of their run, and of living memory, is the 1990s) · Format: 1080x1920 vertical, target 30-38 s · Lead identity: Data Explainer (kinetic hook, chips, counter, calendar), with a Storyteller map move (pin by McMahon Stadium, then an arc out of Calgary toward Albuquerque) and a THEN → NOW wipe.

Topic test (section 11 + 0b.7b + 0d.2): a place and a team many Calgarians in their 30s to 70s went to (summer nights at the ballpark by McMahon Stadium), with a twist most younger Calgarians don't know: Calgary had a Triple-A pro baseball team, big-league stars played here, and the team is now the Albuquerque Isotopes. Sibling of the Facebook winners "it used to be something else" and "where it went". Warm: the team's move and the stadium's removal are told as change, no blame; no crime, tragedy or politics; no promotion or criticism of any living business. Decade rotation: Ep 1 (Dec 3) 1970s, Ep 2 (Dec 10) 1980s, this one 1990s. No repeat: "Cannons", "Burns Stadium", "Foothills Stadium", "Isotopes" and "Albuquerque" appear nowhere in log.json, calendar.json, packages/ or playlists.md. Related but different: the Dec 6 "Red Mile" fun fact (17 Avenue, 2004 Flames) and the Dec 1 McMahon Stadium "103 days" fact (a different building; McMahon appears here only as a location reference). Not on the covered list; no other post in the 7 days either side is about this team or ballpark.

## 1. Narration (audited wording; numbers in words; no dotted abbreviations)

| # | Line | Role |
|---|---|---|
| 0 | Calgary had its own Triple A baseball team. | Hook (under 3 s, says what it is) |
| 1 | The Calgary Cannons played at Burns Stadium, just north of McMahon Stadium. | What it was |
| 2 | Their first season was nineteen eighty-five, and the home opener was snowed out. | Detail people forget |
| 3 | Future big-league stars played here, including Edgar Martinez and Alex Rodriguez. | Detail people forget |
| 4 | After two thousand two, the team moved to Albuquerque and became the Isotopes. | Change |
| 5 | In twenty twenty-five, the stadium came down, to make way for a planned fieldhouse. | THEN → NOW |
| 6 | Did you ever catch a Cannons game? Yes or no? Drop your memories below. | Memory question (close) |

Names: McMahon is in PRONUNCIATION.md (voice list). Burns, Edgar Martinez, Alex Rodriguez, Albuquerque, Isotopes, Cannons, "Triple A": check phonemes.json / asr_report heard text after voicing; add to the voice list if heard wrong.

## 2. On-screen text (every item maps to a claim)

- Frame 0: "REMEMBER THIS, CALGARY?" (series tag, gold) + kinetic hook "WE HAD TRIPLE-A BASEBALL" (white, ≥120 px) over a drawn ballpark at dusk: light towers flicker on, a baseball arcs across the sky, VHS finish. (C1)
- Chips: "CALGARY CANNONS" (C2) · "BURNS STADIUM" (C3) · map pin "BURNS STADIUM" beside the "McMAHON STADIUM" landmark, north arrow (C4) · calendar "1985" (C5) · "HOME OPENER SNOWED OUT" with snow falling on the field (C6) · "FUTURE BIG-LEAGUE STARS" + name cards "EDGAR MARTINEZ", "ALEX RODRIGUEZ" (plain text, no likeness) (C7) · counter 1985 → 2002 and "1985–2002" (C2, C5, C8) · map: arc from Calgary off the frame south toward "ALBUQUERQUE" chip + "NOW: THE ISOTOPES" (C8, C9) · THEN/NOW: "THEN · 1990s" stands with lights / "2025: STADIUM COMES DOWN" (C10) · "PLANNED FIELDHOUSE" (C11)
- Closing: "Did you ever catch a Cannons game? Yes or no?" + "Drop your memories below 👇" + "calgaryinsight.ca"
- Source line (small): "Sources: Calgary Herald · CTV News · Calgary Journal · Alberta Dugout Stories". Map credit: "Map data © OpenStreetMap contributors · City of Calgary Open Data".

## 3. Caption (Instagram / Facebook / YouTube description; no numbers)

```
Remember this, Calgary? We had our own Triple-A baseball team.
The Calgary Cannons played at Burns Stadium next to McMahon Stadium, and future big-league stars came through town before the team moved to Albuquerque.
Did you ever catch a Cannons game? Yes or no? Drop your memories below 👇
🔗 Link in the first comment (Instagram: link in bio)
Follow @calgaryinsight for Remember This, Calgary? every Thursday.
calgaryinsight.ca

#RememberThisCalgary #Calgary #yyc #CalgaryNostalgia #yycbaseball
```

- YouTube title: `Calgary Cannons: When Calgary Had Triple-A Baseball | Remember This, Calgary? #shorts`
- YouTube tags: Calgary, Calgary Cannons, Burns Stadium, Foothills Stadium, Calgary baseball, Calgary nostalgia, RememberThisCalgary, yyc
- First comment (Facebook/Instagram): `🔗 Find more Calgary places to visit: https://calgaryinsight.ca/visit/explore/?utm_source=social&utm_medium=reel&utm_campaign=remember_this_calgary`
  - Link check: a live fetch of calgaryinsight.ca was blocked in this run (fetch permission for that host not answered in an unattended run; same as Dec 3 and Dec 10). Fallback check: `web/visit/explore/index.html` is in the site's `main` source tree (checked with the GitHub API this run), and this exact link was the first comment of the Dec 3 and Dec 10 episodes, both PUBLISHED. The site has no page for this ballpark.

## 4. Image rights

| Visual | Source | Rights |
|---|---|---|
| Ballpark (stands, light towers, diamond, scoreboard), baseball, snow, calendar, counter | Drawn in code by the motion engine (this run); a generic stylised small ballpark, not traced from any photo | Our own |
| "CALGARY CANNONS", "BURNS STADIUM", "ISOTOPES", player names | Plain text in Fira Sans | No team logo, wordmark, uniform, mascot or trademark artwork drawn; no cannon graphic; no player likeness |
| City map, pins | motion/geo/calgary_base.json (OpenStreetMap + City of Calgary Open Data) | ODbL / Open Government Licence – City of Calgary; credited on screen |
| Photos | None used | n/a |

No real people shown, no photoreal AI, no press photos.

## 5. Production bible (section 3c)

**Continuity bible:** one drawn ballpark set reused in every scene: a small grandstand (navy steel roof, rows of seats in muted red, concrete base), four light towers with warm lamps, green outfield with mown stripes, a brown infield diamond, a simple scoreboard reading "CALGARY" (plain text); dusk sky (deep blue to orange horizon), gold accents, orange #F7931E for the "moving" beats. Retro finish: warm VHS grade (scanlines, tracking band, chroma fringe, "PLAY ▶" chip) on THEN scenes, clean on NOW. Type: Fira Sans 800, hook ≥120 px, chips ≥48 px. Camera: slow push-ins, one map move, whip/push transitions.

**Beat list / storyboard (times from measured narration; final in durs.json):**

| Scene | Time (approx) | Line | Visual | Technique |
|---|---|---|---|---|
| S0 hook | 0.0-2.6 | 0 | Frame 0: series tag + kinetic "WE HAD TRIPLE-A BASEBALL"; the ballpark rises into frame at dusk, light towers flick on one by one, a baseball arcs over the stands with a trail; VHS tracking band | Kinetic type + drawn set moving from frame 0 |
| S1 the team | 2.6-7.2 | 1 | Scoreboard flips to "CALGARY CANNONS"; chip "BURNS STADIUM"; then a quick city map (north up) with pin "BURNS STADIUM" just north of the "McMAHON STADIUM" landmark | Sign flip + map pin (Storyteller) |
| S2 1985 + snow | 7.2-11.8 | 2 | Calendar page "1985"; the field fills with falling snow, chip "HOME OPENER SNOWED OUT", the scoreboard reads "SNOW" | Calendar + weather FX |
| S3 stars | 11.8-16.6 | 3 | Night game: lights on, a ball streaks out of the park; chip "FUTURE BIG-LEAGUE STARS", then two name cards slide in "EDGAR MARTINEZ", "ALEX RODRIGUEZ" (text only) | Kinetic name cards |
| S4 the move | 16.6-21.4 | 4 | Counter 1985 → 2002 ("1985–2002"); map zooms out from the pin, an orange arc leaves Calgary off the bottom of the frame, chip "ALBUQUERQUE" then "NOW: THE ISOTOPES" | Counter + map journey |
| S5 then → now | 21.4-26.6 | 5 | Split wipe: left THEN · 1990s (VHS, stands with lights), right 2025 (clean, the stands fade to an outline and dust, chip "2025: STADIUM COMES DOWN"), then a dashed-line outline of a building marked "PLANNED FIELDHOUSE" | THEN → NOW wipe + line-draw |
| S6 close | 26.6-end | 6 | Closing question, "Drop your memories below 👇", calgaryinsight.ca; the ballpark lights glow faintly behind; held ~1.6 s after voice; no end card | Closer |

Techniques: kinetic type, sign flip, map pin, calendar, weather FX, name cards, counter, map journey, THEN → NOW wipe, line-draw (10). Mid-video follow pill at the halfway point for ~2 s. Logo header from about 3 s. Captions burned in from the narration word for word (no site name spoken).

**AI video prompts (not run; for an optional paid version):**
- S0: "Stylised illustrated small 1990s minor-league ballpark at dusk, light towers switching on, a baseball arcing over the grandstand, warm VHS grade, slow push-in, 9:16" [continuity: navy-roofed grandstand + four light towers]
- S1: "Illustrated ballpark scoreboard flipping to a new name, then a stylised night city map with a pin beside a football stadium, 9:16"
- S2: "Wall calendar page reading 1985, then snow falling on an empty illustrated baseball diamond, 9:16"
- S3: "Illustrated night baseball game, a ball streaking out of the park under bright lights, 9:16"
- S4: "Stylised map, an orange arc leaving a northern city and flying south off the frame, 9:16"
- S5: "Split screen, left warm VHS ballpark with lights, right the same site in daylight with only an outline of the stands, a dashed outline of a new building, 9:16"
- S6: "Soft glowing ballpark lights behind large question text, 9:16"
**Image prompt:** thumbnail plate "illustrated small ballpark at dusk, light towers glowing, a baseball arcing overhead, warm VHS grade, centre composition, 9:16".

**Sound design:** Kokoro af_heart through the studio-probe lane; soft retro synth bed (original, synthesised in production/…/audio.py: warm detuned pad, gentle arpeggio, tape wow and hiss), ducked under voice; effects: VHS impact at 0.0, whooshes on cuts, pops on chips, ticks under the counter, a whoosh on the map arc, an impact on "came down"; mix -14 LUFS, true peak -1.5. Cue sheet: cues.json (written by the scene).

**EDL:** S0 0.00 (zoom) · S1 (whip) · S2 (push) · S3 (whip) · S4 (push) · S5 (dissolve) · S6 · end.

**Figure-to-claim map:** Triple-A baseball → C1; Calgary Cannons → C2; Burns Stadium → C3; pin north of McMahon → C4; 1985 → C5; snowed-out opener → C6; Edgar Martinez / Alex Rodriguez → C7; 1985–2002 / Albuquerque → C8; Isotopes → C9; 2025 stadium comes down → C10; planned fieldhouse → C11.

**QC table:** filled after render (section 8).

## 6. Claims table (section 3b)

| # | Claim as worded | Exact figure / period / boundary | Label | Source URL | Where in source |
|---|---|---|---|---|---|
| C1 | "Calgary had its own Triple A baseball team." (hook; on screen "WE HAD TRIPLE-A BASEBALL"; caption "We had our own Triple-A baseball team.") | The Calgary Cannons, a Triple-A (AAA) Pacific Coast League team based in Calgary | fact (two sources) | https://en.wikipedia.org/wiki/Calgary_Cannons ; https://ca.news.yahoo.com/fans-lament-demolition-calgarys-cathedral-185857924.html ; https://www.baseball-reference.com/bullpen/Calgary_Cannons | Wikipedia: "a member of the AAA Pacific Coast League (PCL)"; Calgary Herald (via Yahoo, Feb 26, 2025): "the Calgary Cannons, a AAA team that competed in the Pacific Coast League"; BR Bullpen: "League: Pacific Coast League 1985-2002" |
| C2 | "The Calgary Cannons" (chip "CALGARY CANNONS") | Team name | fact | https://en.wikipedia.org/wiki/Calgary_Cannons ; https://ca.news.yahoo.com/fans-lament-demolition-calgarys-cathedral-185857924.html | as C1 |
| C3 | "played at Burns Stadium" (chip "BURNS STADIUM"; pin label) | The ballpark (opened 1966, later called Foothills Stadium) was named Burns Stadium in the Cannons era | fact (two sources) | https://calgaryjournal.ca/2019/10/12/city-of-calgary-ready-to-say-goodbye-to-foothills-stadium/ ; https://en.wikipedia.org/wiki/Foothills_Stadium ; https://albertadugoutstories.com/2025/02/25/the-rise-and-fall-of-foothills-stadium/ ; https://www.baseball-reference.com/bullpen/Calgary_Cannons | Calgary Journal: "With the establishment of the Cannons came a name change for the stadium. Burns Stadium was the new name"; Wikipedia: "Foothills Stadium, formerly Burns Stadium"; Alberta Dugout Stories: "also went by the name of Burns Stadium for a while"; BR Bullpen lists the ballpark as Burns Stadium |
| C4 | "just north of McMahon Stadium" (map pin north of the McMahon Stadium landmark) | Location in northwest Calgary beside McMahon Stadium, near Crowchild Trail | fact (two sources) | https://albertadugoutstories.com/2025/02/25/the-rise-and-fall-of-foothills-stadium/ ; https://calgaryjournal.ca/2019/10/12/city-of-calgary-ready-to-say-goodbye-to-foothills-stadium/ ; motion/geo/calgary_base.json | Alberta Dugout Stories: "drive along Crowchild Trail and park just north of McMahon Stadium"; Calgary Journal: "the McMahon Stadium area near Crowchild Trail and 24th Avenue"; geo landmarks["McMahon Stadium"] (pin placed a short way north of it at city scale) |
| C5 | "Their first season was nineteen eighty-five" (calendar "1985"; counter starts 1985) | First season 1985 (first game April 11, 1985) | fact (two sources) | https://en.wikipedia.org/wiki/Calgary_Cannons ; https://ca.news.yahoo.com/fans-lament-demolition-calgarys-cathedral-185857924.html ; https://www.baseball-reference.com/bullpen/Calgary_Cannons | Wikipedia: "for 18 seasons, from 1985 until 2002", "Their first game was played April 11, 1985"; Herald: "from 1985 until 2002"; BR Bullpen: "1985-2002" |
| C6 | "and the home opener was snowed out" (chip "HOME OPENER SNOWED OUT") | Home opener scheduled April 19, 1985 snowed out; first home game played April 22, 1985 | fact (two sources) | https://en.wikipedia.org/wiki/Calgary_Cannons ; https://albertadugoutstories.com/2025/02/25/the-rise-and-fall-of-foothills-stadium/ | Wikipedia: "Calgary's home opener was scheduled for April 19. It was snowed out"; Alberta Dugout Stories: "a blast of snow that delayed the home opener of the Cannons for several days in April of 1985" |
| C7 | "Future big-league stars played here, including Edgar Martinez and Alex Rodriguez." (chip "FUTURE BIG-LEAGUE STARS"; name cards) | Both played for the Cannons before their major-league stardom (Mariners affiliate years, 1985-1994; Rodriguez in 1994) | fact (two sources) | https://en.wikipedia.org/wiki/Calgary_Cannons ; https://albertadugoutstories.com/2025/02/25/the-rise-and-fall-of-foothills-stadium/ | Wikipedia: "More than 400 Major League players wore a Cannons jersey", including Alex Rodriguez and Edgar Martinez; Alex Rodriguez played 1994 with Calgary; Alberta Dugout Stories: "such vaunted stars as ... Edgar Martinez ... and Alex Rodriguez" |
| C8 | "After two thousand two, the team moved to Albuquerque" (counter 1985 → 2002, "1985–2002", chip "ALBUQUERQUE") | Last Calgary season 2002 (final game September 2, 2002); moved for the 2003 season | fact (two sources) | https://en.wikipedia.org/wiki/Calgary_Cannons ; https://en.wikipedia.org/wiki/Albuquerque_Isotopes ; https://albertadugoutstories.com/2025/02/25/the-rise-and-fall-of-foothills-stadium/ ; https://ca.news.yahoo.com/fans-lament-demolition-calgarys-cathedral-185857924.html | Wikipedia (Cannons): "Following the 2002 season, the team moved to Albuquerque, New Mexico, where they became the Isotopes"; Wikipedia (Isotopes): "In 2003, the Calgary Cannons moved from Alberta to Albuquerque and became the Isotopes"; Alberta Dugout Stories: "sold and relocated to Albuquerque, where they became the Isotopes"; Herald: "In 2002, the franchise relocated to Albuquerque" |
| C9 | "and became the Isotopes" (chip "NOW: THE ISOTOPES") | The franchise plays today as the Albuquerque Isotopes (Triple-A PCL) | fact (two sources) | https://en.wikipedia.org/wiki/Albuquerque_Isotopes ; https://albertadugoutstories.com/2025/02/25/the-rise-and-fall-of-foothills-stadium/ | as C8 |
| C10 | "In twenty twenty-five, the stadium came down" (chip "2025: STADIUM COMES DOWN") | Demolition of Foothills (formerly Burns) Stadium began February 2025, expected complete by April 2025 | fact (two sources) | https://ca.news.yahoo.com/fans-lament-demolition-calgarys-cathedral-185857924.html ; https://www.ctvnews.ca/calgary/article/foothills-stadium-demolished-for-new-calgary-fieldhouse/ ; https://en.wikipedia.org/wiki/Foothills_Stadium | Herald (Feb 26, 2025): "the historic Foothills Stadium ... has officially met the wrecking ball", "demolition work is expected to be complete by April"; CTV (Feb 26, 2025): "City crews are knocking down Foothills Stadium"; Wikipedia: "Demolition of Foothills Stadium began in February 2025" |
| C11 | "to make way for a planned fieldhouse" (chip "PLANNED FIELDHOUSE"; dashed outline) | City master plan for Foothills Athletic Park includes a new multi-sport fieldhouse; funding not complete, no timeline | fact (two sources) | https://www.ctvnews.ca/calgary/article/foothills-stadium-demolished-for-new-calgary-fieldhouse/ ; https://ca.news.yahoo.com/fans-lament-demolition-calgarys-cathedral-185857924.html ; https://en.wikipedia.org/wiki/Foothills_Stadium | CTV: "to make way for a new multi-sport fieldhouse"; Herald: demolition "is part of the city's long-term master plan for a reimagined Foothills Athletic Park", city allocated money toward "a multi-sport fieldhouse, though it still awaits funding support"; Wikipedia: master plan "includes building a new multi-sport fieldhouse" |
| C12 | Caption: "next to McMahon Stadium", "future big-league stars came through town before the team moved to Albuquerque" | as C4, C7, C8 | fact | as C4, C7, C8 | as C4, C7, C8 |
| Q | "Did you ever catch a Cannons game? Yes or no?" | Memory question | not a fact | n/a | neutral yes/no |

## 7. Audit

See audits/2026-12-17-NOSTALGIA.md. Verdict: APPROVED in round 1 (12 claims + closing question, all PASS; series rules pass).

## 8. Narration lane / QC

- Narration: studio-probe lane, Kokoro af_heart; lines_used.json equals the 7 lines in section 1, word for word. First voicing: line 0 heard "triple of" (all 5 takes), so "Triple A" was added to probe/lexicon.json (ipa tɹˈɪpəl ˈeɪ) and PRONUNCIATION.md, and the lines re-voiced. Final asr_report: 7 lines, mean accuracy 0.989, none "check", no pauses closed. Heard text read for every name: Calgary, Cannons ("Canons", homophone), Burns Stadium, McMahon (voice list), Edgar Martinez, Alex Rodriguez, Albuquerque, Isotopes, triple-A all heard right. Captions built from the same lines (no site name spoken).
- Render: 1080x1920, 30 fps, 34.5 s, H.264 crf 24 + AAC, 6.1 MB; mix -14.0 LUFS integrated (retro synth bed + effects from cues.json under the voice; audio.py).
- QC (motion/references/quality-control.md): pre-render stills (pre_sheet.jpg) and a 15-frame contact sheet (final_sheet.jpg). Hook frames 0.0/0.5/1.0/1.5 s show the series tag, the hook words and the drawn ballpark rising with towers lighting and a ball in flight (pass); picture full-frame to all four edges, nothing boxed (pass); text sizes at or above house minimum (hook 122 px, chips 46-76 px) (pass); fixed before the final render: scoreboard moved down off the hook text, map chips moved clear of the pin, THEN/NOW chips moved off the scoreboard, follow pill clear of the "FUTURE BIG-LEAGUE STARS" chip; map scenes carry north cue + map credit (pass); counter 1985 -> 2002 stops at 2002 (pass); logo header from 3 s, follow pill at the midpoint (pass); no end card; closing question + "Drop your memories below 👇" + calgaryinsight.ca held 1.6 s after the voice (spoken close 5.2 s, as Ep 1-2). No zeros.
- Thumbnail: calgary-cannons-thumb.jpg 1080x1920, same design as frame 0, text inside the centre 1080x1350, checked at 270 px.
- Posted: Metricool 473190617 (Instagram Reel on feed, Facebook Reel, YouTube Short), 2026-12-17 14:00 America/Edmonton, thumbnail accepted, no AI labels. YouTube 24-hour count at scheduling: 5 others in the window (2 of them failed uploads), so 6 with this one (cap 8).

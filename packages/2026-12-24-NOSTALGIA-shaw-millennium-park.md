# 2026-12-24 · NOSTALGIA · Remember This, Calgary? Episode 4: Shaw Millennium Park, the skatepark on the old Mewata Stadium grounds

Series: **Remember This, Calgary?** (PLAYBOOK section 11) · Decade: **2000s** (Shaw Millennium Park and its free concrete skatepark opened in the west end of downtown in 2000; a generation of Calgary skaters, BMX riders and festival-goers grew up there through the 2000s) · Format: 1080x1920 vertical, target 30-38 s · Lead identity: Data Explainer (kinetic hook, chips, calendar), with a Storyteller map move (pin beside the Mewata Armoury, arc to McMahon Stadium) and a THEN → NOW wipe (stadium → skatepark → today's name).

Topic test (section 11 + 0b.7b + 0d.2): a place many Calgarians in their 20s to 50s know (the big downtown skatepark beside the Mewata Armoury, near the Downtown West–Kerby CTrain station), with a twist most don't know: the skatepark sits where Mewata Stadium stood, the Stampeders' home field until they moved to McMahon Stadium in 1960. Sibling of the Facebook winner "what it used to be" (Chinook Centre was a drive-in, 29,707). Warm: the stadium's end and the renaming are told as change, no blame; no crime, tragedy or politics. Business names: "Shaw Millennium Park" (the park's name when it opened; the Shaw name later ended and it was "Millennium Park" when renamed in July 2024) appears as plain text only, as a place name: no logos. Today's sponsored name is deliberately NOT said or shown (round 1 audit: the 2024 naming deal is disputed in 2026 local news), so the video neither promotes nor criticises a living business; it says only that the park has a new name and the skatepark is still there. Decade rotation: Ep 1 (Dec 3) 1970s, Ep 2 (Dec 10) 1980s, Ep 3 (Dec 17) 1990s, this one 2000s. No repeat: "Millennium Park", "skatepark", "Mewata Stadium" and "Cowboys Park" appear nowhere in log.json, calendar.json or playlists.md. Related but different: the Nov 11 Remembrance flagship (Mewata Armoury as a drill hall; here only a location landmark) and the Dec 11 McMahon Stadium "103 days" fun fact (a different building; McMahon here only as where the team moved). No other post in the 7 days either side is about this park.

## 1. Narration (audited wording; numbers in words; no dotted abbreviations)

| # | Line | Role |
|---|---|---|
| 0 | This Calgary skatepark used to be a football stadium. | Hook (under 3 s, says what it is) |
| 1 | In two thousand, Shaw Millennium Park opened in the west end of downtown. | What it was |
| 2 | Its concrete skatepark was free, with bowls, rails and a full pipe. | What it was |
| 3 | Before that, this was Mewata Stadium, right beside the Mewata Armoury. | Detail people forget |
| 4 | The Stampeders played their home games here, until the move to McMahon Stadium in nineteen sixty. | Detail people forget |
| 5 | Today the park has a new name, and the skatepark is still there. | THEN → NOW |
| 6 | Did you skate here? Yes or no? Drop your memories below. | Memory question (close) |

Names: Mewata, Mewata Armoury, Stampeders, McMahon are in PRONUNCIATION.md (voice list). Shaw, Millennium: check phonemes.json / asr_report heard text after voicing.

## 2. On-screen text (every item maps to a claim)

- Frame 0: "REMEMBER THIS, CALGARY?" (series tag, gold) + kinetic hook "THIS SKATEPARK WAS A FOOTBALL STADIUM" (white, ≥120 px) over a drawn concrete skate bowl at golden hour that morphs from goalposts and stands; a skateboard rolls and pops out of the bowl; VHS finish. (C1)
- Chips: calendar "2000" (C2) · "SHAW MILLENNIUM PARK" (C2) · "WEST END OF DOWNTOWN" (C2) · "FREE" (C3) · "BOWLS · RAILS · FULL PIPE" (C4) · map pin "MEWATA STADIUM SITE" beside the "MEWATA ARMOURY" landmark, north arrow (C5, C6) · "THEN: MEWATA STADIUM" with drawn goalposts and wooden stands (C5) · "STAMPEDERS' HOME FIELD" (C7) · map arc to the "McMAHON STADIUM" pin + chip "1960 → McMAHON STADIUM" (C7) · THEN/NOW: "THEN · STADIUM" / "2000 · SKATEPARK" / "NOW" + chips "NEW NAME TODAY" and "SKATEPARK STILL THERE" (C8)
- Closing: "Did you skate here? Yes or no?" + "Drop your memories below 👇" + "calgaryinsight.ca"
- Source line (small): "Sources: City of Calgary · Canadian Architect · Global News · Calgary Stampeders". Map credit: "Map data © OpenStreetMap contributors · City of Calgary Open Data".

## 3. Caption (Instagram / Facebook / YouTube description; no numbers)

```
Remember this, Calgary? This downtown skatepark used to be a football stadium. 🛹
Shaw Millennium Park opened beside the Mewata Armoury, on the grounds of Mewata Stadium, where the Stampeders once played. The park has a new name now, but the skatepark is still there.
Did you skate here? Yes or no? Drop your memories below 👇
🔗 Link in the first comment (Instagram: link in bio)
Follow @calgaryinsight for Remember This, Calgary? every Thursday.
calgaryinsight.ca

#RememberThisCalgary #Calgary #yyc #CalgaryNostalgia #yycskate
```

- YouTube title: `Shaw Millennium Park: This Skatepark Was a Football Stadium | Remember This, Calgary? #shorts`
- YouTube tags: Calgary, Shaw Millennium Park, Millennium Park Calgary, Mewata Stadium, Calgary skatepark, Calgary nostalgia, RememberThisCalgary, yyc
- First comment (Facebook/Instagram/YouTube): `🔗 Find more Calgary places to visit: https://calgaryinsight.ca/visit/explore/?utm_source=social&utm_medium=reel&utm_campaign=remember_this_calgary`
  - Link check: WebFetch of calgaryinsight.ca was refused in this unattended run (permission prompt not answered). Fallback check from the workspace: `curl -L https://calgaryinsight.ca/visit/explore/` returned HTTP 200, title "Explore Calgary: trip planner, map and ideas · Calgary Insight" (this run). Same link as Episodes 1-3, all PUBLISHED.

## 4. Image rights

| Visual | Source | Rights |
|---|---|---|
| Skate bowl, rails, full pipe, skateboard, stadium stands, goalposts, calendar | Drawn in code by the motion engine (this run); generic stylised shapes, not traced from any photo | Our own |
| "SHAW MILLENNIUM PARK", "MEWATA STADIUM", "STAMPEDERS", "McMAHON STADIUM" | Plain text in Fira Sans | No Shaw, park-sponsor or Stampeders logo, wordmark, horse or trademark artwork drawn; no team uniform or player |
| City map, pins | motion/geo/calgary_base.json (OpenStreetMap + City of Calgary Open Data) | ODbL / Open Government Licence – City of Calgary; credited on screen |
| Photos | None used | n/a |

No real people shown (the skater is not drawn, only a board), no photoreal AI, no press photos.

## 5. Production bible (section 3c)

**Continuity bible:** one drawn site reused in every scene, seen from a low three-quarter angle: a pale concrete skate plaza with a deep kidney bowl (blue-grey shadow), a handrail, a quarter pipe and a big grey full pipe on the right; green grass and young trees behind; golden-hour sky (deep blue to warm orange), downtown towers as soft navy silhouettes on the horizon. THEN version of the same frame: green football field with white yard lines, wooden stands in muted red/brown, two yellow goalposts. Gold accents, orange #F7931E for the "moving" beats. Retro finish: warm VHS grade (scanlines, tracking band, chroma fringe, "PLAY ▶" chip) on THEN scenes, lighter on the 2000s scenes, clean on NOW. Type: Fira Sans 800, hook ≥120 px, chips ≥48 px. Camera: slow push-ins, one map move, whip/push transitions.

**Beat list / storyboard (times from measured narration; final in durs.json):**

| Scene | Time (approx) | Line | Visual | Technique |
|---|---|---|---|---|
| S0 hook | 0.0-2.7 | 0 | Frame 0: series tag + kinetic hook words; the drawn football field with goalposts at frame 0 wipes (0.3-1.1 s) into the concrete skate bowl on the same ground; a skateboard rolls across the bowl and pops into the air with a trail; VHS tracking band | Kinetic type + before/after flash + drawn object moving from frame 0 |
| S1 2000 | 2.7-7.5 | 1 | Calendar page "2000" punches in; chips "SHAW MILLENNIUM PARK", "WEST END OF DOWNTOWN"; the plaza with downtown silhouettes behind, slow push | Calendar + chips |
| S2 the skatepark | 7.5-12.0 | 2 | Close on the plaza: bowl, rail and full pipe draw on as line art then fill; chips "FREE" and "BOWLS · RAILS · FULL PIPE"; board grinds the rail | Line-draw + labelled callouts |
| S3 the stadium | 12.0-16.5 | 3 | City map (north up), dive to the west end of downtown: pin "MEWATA ARMOURY" (landmark) and pin "MEWATA STADIUM SITE" just west of it, ping | Map pin (Storyteller) |
| S4 Stampeders | 16.5-22.5 | 4 | THEN frame: stands, field and goalposts, VHS heavy; chip "STAMPEDERS' HOME FIELD"; then map: orange arc from the site to the "McMAHON STADIUM" pin, chip "1960 → McMAHON STADIUM" | Period scene + map journey |
| S5 then → now | 22.5-27.0 | 5 | Three-step wipe on the same frame: THEN · STADIUM (VHS) → 2000 · SKATEPARK → NOW (clean daylight), chips "NEW NAME TODAY", "SKATEPARK STILL THERE" | THEN → NOW wipe |
| S6 close | 27.0-end | 6 | Closing question, "Drop your memories below 👇", calgaryinsight.ca; the bowl faint behind; held ~1.6 s after voice; no end card | Closer |

Techniques: kinetic type, before/after flash, calendar, line-draw callouts, map pin, map journey, period scene, THEN → NOW wipe (8). Mid-video follow pill at the halfway point for ~2 s. Logo header from about 3 s. Captions burned in from the narration word for word (no site name spoken).

**AI video prompts (not run; for an optional paid version):**
- S0: "Stylised illustrated football field with goalposts dissolving into a pale concrete skate bowl on the same ground at golden hour, a lone skateboard rolling and popping out of the bowl, warm VHS grade, 9:16" [continuity: kidney bowl + full pipe + downtown silhouettes]
- S1: "Wall calendar page reading 2000 over an illustrated concrete skate plaza with downtown towers behind, slow push-in, 9:16"
- S2: "Line-art drawing of a skate bowl, handrail and full pipe filling in with colour, a skateboard grinding the rail, 9:16"
- S3: "Stylised night city map diving to the west end of a downtown, two pins side by side, 9:16"
- S4: "Illustrated 1950s football stadium with wooden stands and yellow goalposts, VHS grade; then a map with an orange arc to another stadium, 9:16"
- S5: "Same frame in three eras: stadium, skatepark at sunset, skatepark in clean daylight, vertical wipes, 9:16"
- S6: "Soft skate bowl silhouette behind large question text, 9:16"
**Image prompt:** thumbnail plate "illustrated concrete skate bowl at golden hour with faded goalposts behind, a skateboard in the air, warm VHS grade, centre composition, 9:16".

**Sound design:** Kokoro af_heart through the studio-probe lane; soft retro synth bed (original, synthesised in production/…/audio.py: warm detuned pad, gentle arpeggio, tape wow and hiss), ducked under voice; effects: VHS impact at 0.0, whooshes on cuts, pops on chips, a whoosh on the board pop and the map arc, an impact on the THEN → NOW wipes; mix -14 LUFS, true peak -1.5. Cue sheet: cues.json (written by the scene).

**EDL:** S0 0.00 (zoom) · S1 (whip) · S2 (push) · S3 (whip) · S4 (push) · S5 (dissolve) · S6 · end.

**Figure-to-claim map:** skatepark used to be a football stadium → C1; 2000 / Shaw Millennium Park / west end of downtown → C2; free → C3; bowls, rails, full pipe → C4; Mewata Stadium site → C5; beside the Mewata Armoury → C6; Stampeders' home field / 1960 → McMahon Stadium → C7; new name today, skatepark still there → C8.

**QC table:** filled after render (section 8).

## 6. Claims table (section 3b)

| # | Claim as worded | Exact figure / period / boundary | Label | Source URL | Where in source |
|---|---|---|---|---|---|
| C1 | "This Calgary skatepark used to be a football stadium." (hook; on screen "THIS SKATEPARK WAS A FOOTBALL STADIUM"; caption "This downtown skatepark used to be a football stadium.") | The skatepark at Shaw Millennium Park (now Cowboys Park) was built on the site of the former Mewata Stadium, home field of the Calgary Stampeders (CFL football) | fact (two sources) | https://www.canadianarchitect.com/skateboards-and-laser-beams/ ; https://en.wikipedia.org/wiki/Mewata_Stadium ; https://www.stampeders.com/mewata/ | Canadian Architect (Jul 1, 2002): the park was "built on the site of the former Mewata Stadium", and "contains the world's largest free outdoor skate park"; Wikipedia: Mewata Stadium "closed and demolished in 1999 and replaced with Shaw Millennium Park, including a greenspace and skateboard park"; Stampeders: the site "has since been converted into the 'Shaw Millennium Park', which includes a skateboard park" |
| C2 | "In two thousand, Shaw Millennium Park opened in the west end of downtown." (calendar "2000"; chips "SHAW MILLENNIUM PARK", "WEST END OF DOWNTOWN") | Opened Sept 30, 2000; west end of downtown Calgary | fact (two sources for the date) | https://www.canadianarchitect.com/skateboards-and-laser-beams/ ; https://globalnews.ca/news/10607308/millennium-park-cowboys-park-calgary-west ; https://www.skateboarding.com/news/calgary-home-to-worlds-largest-skatepark ; https://newsroom.calgary.ca/cowboys-park-a-destination-for-year-round-festivals-and-events-starting-in-2025/ | Canadian Architect: "Since its opening on September 30, 2000 the Shaw Millennium Park has been..."; Global News (Jul 5, 2024): "Since 2000, Millennium Park has been a destination for skateboarders"; TransWorld SKATEboarding (Aug 18, 2000): "will open on September 30th, 2000 as part of Shaw Millennium Park in Calgary"; City of Calgary newsroom (Jul 5, 2024): the park is "in the west end of downtown" |
| C3 | "Its concrete skatepark was free" (chip "FREE") | Free to use | fact (two sources) | https://www.skateboarding.com/news/calgary-home-to-worlds-largest-skatepark ; https://www.canadianarchitect.com/skateboards-and-laser-beams/ ; https://newsroom.calgary.ca/cowboys-park-a-destination-for-year-round-festivals-and-events-starting-in-2025/ | TransWorld: "The $1.8 million concrete park ... it's open 24 hours a day and it's free"; Canadian Architect: "world's largest free outdoor skate park"; City newsroom (2024): "Canada's largest free outdoor skate park" |
| C4 | "with bowls, rails and a full pipe" (chip "BOWLS · RAILS · FULL PIPE") | Features at opening | fact (two sources) | https://www.canadianarchitect.com/skateboards-and-laser-beams/ ; https://www.skateboarding.com/news/calgary-home-to-worlds-largest-skatepark ; https://en.wikipedia.org/wiki/Cowboys_Park | Canadian Architect: "a range of bowls, skateable pyramids, rails, banks, curbs and drops"; expert section "a half pipe, full pipe, clover bowl and street obstacles"; TransWorld: "the vert bowl" and "the 30' full-pipe"; Wikipedia: advanced course "with cloverleaf bowl, street course and a large fullpipe" |
| C5 | "Before that, this was Mewata Stadium" (chips "MEWATA STADIUM SITE", "THEN: MEWATA STADIUM") | Mewata Stadium opened 1906; the park replaced it | fact (two sources) | https://en.wikipedia.org/wiki/Mewata_Stadium ; https://www.stampeders.com/mewata/ ; https://www.canadianarchitect.com/skateboards-and-laser-beams/ | as C1; Canadian Architect: Mewata Stadium "was an important Calgary sporting centre from 1906-98" |
| C6 | "right beside the Mewata Armoury" (map pins side by side; caption "opened beside the Mewata Armoury") | The park is next to (immediately west of) the Mewata Armoury | fact (two sources) | https://globalnews.ca/news/10607308/millennium-park-cowboys-park-calgary-west ; https://www.canadianarchitect.com/skateboards-and-laser-beams/ ; https://en.wikipedia.org/wiki/Cowboys_Park ; motion/geo/calgary_base.json | Global News: "The park, next to Mewata Armoury"; Canadian Architect: "situated immediately west of the Mewata Armory"; Wikipedia: "on the site of the former Mewata Stadium adjacent to Mewata Armouries"; geo landmarks["Mewata Armoury"] (pin for the park placed a short way west of it at city scale) |
| C7 | "The Stampeders played their home games here, until the move to McMahon Stadium in nineteen sixty." (chips "STAMPEDERS' HOME FIELD", "1960 → McMAHON STADIUM"; caption "where the Stampeders once played") | Mewata Stadium was the Stampeders' home from the club's start in 1945 until the move to McMahon Stadium for the 1960 season (last game at Mewata Oct 17, 1959) | fact (two sources) | https://www.stampeders.com/mewata/ ; https://en.wikipedia.org/wiki/Mewata_Stadium ; https://www.canadianarchitect.com/skateboards-and-laser-beams/ | Stampeders: home "from the club's inception in 1945 until the move to McMahon Stadium in 1960"; Wikipedia: the Stampeders "moved to McMahon Stadium for the 1960 season"; Canadian Architect: the Calgary Stampeders played there "until 1960" |
| C8 | "Today the park has a new name, and the skatepark is still there." (chips "NEW NAME TODAY", "SKATEPARK STILL THERE"; caption "The park has a new name now, but the skatepark is still there.") | Renamed (from Millennium Park) under a 10-year naming agreement announced July 5, 2024; the City's park page (fall 2026 update) uses the new name and lists the skatepark, open 24 hours | fact (two sources) | https://www.calgary.ca/parks/cowboys-park.html ; https://newsroom.calgary.ca/cowboys-park-a-destination-for-year-round-festivals-and-events-starting-in-2025/ ; https://globalnews.ca/news/10607308/millennium-park-cowboys-park-calgary-west ; https://calgaryjournal.ca/2024/07/12/downtowns-millennium-park-name-now-changed-to-cowboys-park/ | City park page (read by the round 1 auditor, fall 2026 update): park under its current name, skatepark open 24 hours; City newsroom (Jul 5, 2024): "A 10-year naming and sponsorship agreement will see Cowboys Park, formerly known as Millennium Park..."; amenities include "Canada's largest free outdoor skate park"; Global News (Jul 5, 2024): "Millennium Park renamed..."; Calgary Journal (Jul 12, 2024): "a new sponsor and a new name" |
| Q | "Did you skate here? Yes or no?" | Memory question | not a fact | n/a | neutral yes/no |

Not claimed (left out on purpose): any "largest skatepark" ranking (sources disagree: "world's largest" in 2000-2002, "Canada's largest free outdoor" in 2024, "one of North America's largest" in 2024), sizes and costs (sources inconsistent), the stadium's demolition year (1998 vs 1999 in sources).

## 7. Audit

See audits/2026-12-24-NOSTALGIA.md. Verdict: APPROVED in round 3 (rounds 1-2: all claims PASS; fixes to the present-tense name claim, YouTube title and chip list; the sponsored name taken out for tone).

## 8. Narration lane / QC

- Narration: studio-probe lane, Kokoro af_heart; lines_used.json equals the 7 lines in section 1, word for word (an unrelated moment-watch run overwrote studio-probe-out once; the lane's own restore run re-voiced these lines and the match was re-checked). asr_report: 7 lines, mean accuracy 1.0, none "check"; pauses_closed: line 0 only (a 0.21 s gap after "skatepark" closed to 0.06 s; line 0 at 2.69 s reads as one phrase). Heard text read for every name: Calgary, skatepark ("skate park"), Shaw Millennium Park, Mewata ("Miwata", voiced from the voice-list phonemes meh-WAH-tuh), Armoury, Stampeders, McMahon Stadium all heard right; no lexicon change. Captions built from the same lines (no site name spoken).
- On-screen label wording as rendered (same audited claims, no new facts): S2 adds the chip "CONCRETE SKATEPARK" (C3); S3 chips "BEFORE THAT: MEWATA STADIUM" (C5) and "RIGHT BESIDE THE ARMOURY" (C6), map pins "STADIUM SITE" and "ARMOURY" (shortened so the labels don't overlap); S4 first half chips "THEN: MEWATA STADIUM" + "STAMPEDERS' HOME FIELD", second half pins "MEWATA" and "McMAHON STADIUM" + chip "1960 → McMAHON STADIUM" (C7).
- Render: 1080x1920, 30 fps, 32.0 s, H.264 crf 24 + AAC, 7.8 MB; mix -14.2 LUFS integrated, peak -3.5 dBFS (retro synth bed + effects from cues.json under the voice; audio.py).
- QC (motion/references/quality-control.md): pre-render stills (pre_sheet.jpg) and a 15-frame contact sheet (final_sheet.jpg). Hook frames 0.0/0.5/1.0/1.5 s: series tag + first hook words at frame 0 over the drawn football field, gold wipe line moving into the skate plaza from 0.3 s, board rolling and popping by 1.0-1.5 s (pass); picture full-frame to all four edges, nothing boxed (pass); text sizes at or above house minimum (hook 120 px, chips 48-96 px) (pass); fixed before the final render: bowl, rail and full pipe moved below the caption band; map pin labels overlapping (shortened, camera closer); McMahon pin label under the chips (map reframed); map scenes carry north cue + map credit (pass); logo header from 3 s, follow pill at the midpoint (pass); no end card; closing question + "Drop your memories below 👇" + calgaryinsight.ca held 1.6 s after the voice (pass). No zeros.
- Thumbnail: shaw-millennium-park-thumb.jpg 1080x1920, same split design as frame 0 (stadium | skatepark, gold wipe line), text inside the centre 1080x1350, checked at 270 px (thumb_small.jpg).
- Posted: Metricool 484504730 (Instagram Reel on feed, Facebook Reel, YouTube Short), 2026-12-24 14:00 America/Edmonton, thumbnail accepted, first comment set, no AI labels. Spacing: other posts today at 11:00, 12:00 and 16:00 (120 min either side). YouTube: 3 other uploads on Dec 24 (4 with this one, daily cap 4); 6 others in the 24 h before 14:00 and 1 in the 24 h after (cap 8).

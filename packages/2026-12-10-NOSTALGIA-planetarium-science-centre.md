# 2026-12-10 · NOSTALGIA · Remember This, Calgary? Episode 2: the old Science Centre (Centennial Planetarium)

Series: **Remember This, Calgary?** (PLAYBOOK section 11) · Decade: **1980s** (the Calgary Science Centre moved into the Centennial Planetarium in 1984 and stayed until 2011; living memory 1984-2011) · Format: 1080x1920 vertical, target 32-38 s · Lead identity: Data Explainer (kinetic hook, chips, stamps, counter), with a Storyteller map move (old site → new site) and a THEN → NOW wipe.

Topic test (section 11 + 0b.7b + 0d.2): a place most Calgarians in their 20s to 60s visited (school trips, family days), with a "what it used to be" twist (sibling of the Facebook winners "Chinook Centre was a drive-in" and "Lougheed House was a blood clinic"): an art gallery that used to be the science centre. Warm, no crime, tragedy or politics; both organisations named neutrally (a non-profit gallery and a non-profit science centre), no promotion or criticism. Decade rotation: episode 1 (Dec 3) was 1970s; this is 1980s. No repeat: "Planetarium", "Contemporary Calgary" and "Science Centre" appear nowhere in log.json, packages/ or playlists.md (calendar.json had an unused Nov 27 AM idea "Telus Spark: Calgary's science centre"; not made, AM slots retired; this episode is about the old building on 11 Street SW, not Telus Spark). Not on the "already covered" list. No other post in the 7 days either side is about this building.

## 1. Narration (audited wording; numbers in words; no dotted abbreviations)

| # | Line | Role |
|---|---|---|
| 0 | This art gallery used to be Calgary's science centre. | Hook (under 3 s, says what it is) |
| 1 | It opened in nineteen sixty-seven as the Centennial Planetarium, for Canada's hundredth birthday. | What it was |
| 2 | In nineteen eighty-four, the Calgary Science Centre moved in. | What it was |
| 3 | It stayed for twenty-seven years, with a giant dome theatre. | Detail people forget |
| 4 | In twenty eleven, the science centre moved to the northeast, as Telus Spark. | Change |
| 5 | Today it's Contemporary Calgary, an art gallery, and the dome is still there. | THEN → NOW |
| 6 | Did you see a show under the dome? Yes or no? Drop your memories below. | Memory question (close) |

Names: TELUS is in PRONUNCIATION.md (voice list, "TELL-us"); written "Telus" in the script. Calgary, Centennial, Planetarium, Contemporary: check phonemes.json / asr_report after voicing.

## 2. On-screen text (every item maps to a claim)

- Frame 0: "REMEMBER THIS, CALGARY?" (series tag, gold) + kinetic hook "THIS WAS THE SCIENCE CENTRE" (white, ≥120 px) over the drawn concrete building with its dome cut away to show a moving star field; VHS finish. (C1)
- Chips: "OPENED 1967" (C2) · "CENTENNIAL PLANETARIUM" (C2) · "FOR CANADA'S 100TH" (C3) · "1984" + "SCIENCE CENTRE MOVES IN" (C4) · building sign changes from "CENTENNIAL PLANETARIUM" to "CALGARY SCIENCE CENTRE" (plain text, C2, C4) · "27 YEARS" counter 1984 → 2011 (C5) · "GIANT DOME THEATRE" (C6) · map: pin "11 ST SW" (old site, C7) → arc → pin "TELUS SPARK · NE" (C8) with chip "2011" (C8) · THEN/NOW labels "THEN · 1984" / "NOW" (C4, C9) · "TODAY: CONTEMPORARY CALGARY · ART GALLERY" (C9) · "THE DOME IS STILL THERE" (C10)
- Closing: "Did you see a show under the dome? Yes or no?" + "Drop your memories below 👇" + "calgaryinsight.ca"
- Source line (small): "Sources: Government of Canada (July 2026) · Contemporary Calgary · City of Calgary". Map credit: "Map data © OpenStreetMap contributors · City of Calgary Open Data".

## 3. Caption (Instagram / Facebook / YouTube description; no numbers)

```
Remember this, Calgary? This art gallery used to be the science centre.
The concrete Centennial Planetarium became the Calgary Science Centre, with a giant dome theatre, until the science centre moved to the northeast as Telus Spark.
Did you see a show under the dome? Yes or no? Drop your memories below 👇
🔗 Link in the first comment (Instagram: link in bio)
Follow @calgaryinsight for Remember This, Calgary? every Thursday.
calgaryinsight.ca

#RememberThisCalgary #Calgary #yyc #CalgaryNostalgia #CalgaryHistory
```

- YouTube title: `Calgary's Old Science Centre Is Now an Art Gallery | Remember This, Calgary? #shorts`
- YouTube tags: Calgary, Calgary Science Centre, Centennial Planetarium, Calgary nostalgia, Calgary history, RememberThisCalgary, yyc
- First comment (Facebook/Instagram; YouTube description keeps the plain calgaryinsight.ca line): `🔗 Find more Calgary places to visit: https://calgaryinsight.ca/visit/explore/?utm_source=social&utm_medium=reel&utm_campaign=remember_this_calgary`
  - Link check: a live fetch of calgaryinsight.ca was blocked in this run (the unattended session's fetch permission for that host was not granted; same as Dec 3). Fallback check: `web/visit/explore/` is in the site's `main` source tree, and this exact link was the first comment of the Dec 3 episode, which published. There is no page on the site for this building or for the Downtown West End.

## 4. Image rights

| Visual | Source | Rights |
|---|---|---|
| Concrete planetarium building, dome, star field, theatre seats | Drawn in code by the motion engine (this run); a generic stylised concrete block with a dome, not traced from any photo | Our own |
| Building signs "CENTENNIAL PLANETARIUM", "CALGARY SCIENCE CENTRE", "CONTEMPORARY CALGARY"; chip "TELUS SPARK" | Plain text in Fira Sans | No logo or trademark artwork drawn |
| City map, pins, arc | motion/geo/calgary_base.json (OpenStreetMap + City of Calgary Open Data) | ODbL / Open Government Licence – City of Calgary; credited on screen |
| Photos | None used | n/a |

No real people, no photoreal AI, no press photos.

## 5. Production bible (section 3c)

**Continuity bible:** one drawn building set reused in every scene: a raw-concrete block (warm grey #8d8a84 with darker board-formed lines), angled walls, and a dome in the west wing shown in cutaway with a deep-blue star field that slowly rotates; navy night background, gold accents, orange #F7931E for the "moving" beats. Retro finish: warm VHS grade (scanlines, tracking band, chroma fringe, "PLAY ▶" chip) on THEN scenes, clean on NOW. Type: Fira Sans 800, hook ≥120 px, chips ≥48 px. Camera: slow push-ins, one map move, whip/push transitions.

**Beat list / storyboard (times from measured narration; final in durs.json):**

| Scene | Time (approx) | Line | Visual | Technique |
|---|---|---|---|---|
| S0 hook | 0.0-2.7 | 0 | Frame 0: series tag + kinetic "THIS WAS THE SCIENCE CENTRE"; the concrete building rises into frame, dome cut away with stars wheeling; a tiny comet streaks; VHS tracking band | Kinetic type + drawn cutaway (moves from frame 0) |
| S1 1967 | 2.7-8.5 | 1 | The building draws itself in gold line then fills with concrete; sign "CENTENNIAL PLANETARIUM"; chip "OPENED 1967"; a "100" badge with fireworks "FOR CANADA'S 100TH" | Line-draw build + badge |
| S2 1984 | 8.5-11.8 | 2 | Calendar flips 1967 → 1984; the sign slides off and "CALGARY SCIENCE CENTRE" slides on; chip "SCIENCE CENTRE MOVES IN" | Calendar flip + sign swap |
| S3 27 years | 11.8-16.0 | 3 | Inside the dome theatre: curved seat rows, a star field and planets moving across the dome; counter 1984 → 2011 with chip "27 YEARS", chip "GIANT DOME THEATRE" | Cutaway interior + year counter |
| S4 the move | 16.0-20.6 | 4 | City map (north up): pin "11 ST SW", an orange arc flies to "TELUS SPARK · NE"; chip "2011" | Map journey (Storyteller) |
| S5 then → now | 20.6-25.8 | 5 | Split wipe: left THEN · 1984 (VHS, sign "CALGARY SCIENCE CENTRE"), right NOW (clean, sign "CONTEMPORARY CALGARY", framed art shapes in the windows); chips "TODAY: CONTEMPORARY CALGARY · ART GALLERY", "THE DOME IS STILL THERE" with the dome glowing | THEN → NOW wipe |
| S6 close | 25.8-end | 6 | Closing question, "Drop your memories below 👇", calgaryinsight.ca; the dome glows faintly behind; held ~1.6 s after voice; no end card | Closer |

Techniques: kinetic type, cutaway, line-draw build, calendar flip/sign swap, counter, map journey, THEN → NOW wipe (7). Mid-video follow pill at the halfway point for ~2 s. Logo header from about 3 s. Captions burned in from the narration word for word (no site name spoken).

**AI video prompts (not run; for an optional paid version):**
- S0: "Stylised illustrated brutalist concrete planetarium at night, its dome cut away to show a turning star field, warm VHS grade, slow push-in, 9:16" [continuity: concrete block + cutaway dome]
- S1: "Gold line drawing of a 1960s concrete planetarium building drawing itself, then filling with grey concrete, small fireworks, 9:16"
- S2: "A wall calendar flipping from 1967 to 1984, then a building sign sliding to a new name, illustrated, 9:16"
- S3: "Illustrated dome theatre interior, curved rows of seats, stars and planets moving across the dome, 9:16"
- S4: "Stylised city map at night, north up, an orange arc flying from a downtown-west pin to a northeast pin, 9:16"
- S5: "Split screen, left warm VHS 1984 concrete science centre, right bright modern art gallery in the same building, illustrated, 9:16"
- S6: "Soft glowing dome behind large question text, 9:16"
**Image prompt:** thumbnail plate "illustrated brutalist concrete planetarium with a cut-away dome full of stars, navy night sky, warm VHS grade, centre composition, 9:16".

**Sound design:** Kokoro af_heart through the studio-probe lane; soft retro synth bed (original, synthesised in production/…/audio.py: warm detuned pad, gentle arpeggio, tape wow and hiss), ducked under voice; effects: VHS impact at 0.0, whooshes on cuts, pops on chips, ticks under the counter, a whoosh on the map arc, a chime/impact at NOW; mix -14 LUFS, true peak -1.5. Cue sheet: cues.json (written by the scene).

**EDL:** S0 0.00 (zoom out) · S1 (whip) · S2 (push) · S3 (whip) · S4 (push) · S5 (dissolve) · S6 · end.

**Figure-to-claim map:** art gallery / science centre → C1, C9; 1967 / Centennial Planetarium → C2; Canada's 100th → C3; 1984 → C4; 27 years / 1984-2011 counter → C5; dome theatre → C6; 11 St SW pin → C7; 2011 / Telus Spark / northeast → C8; Contemporary Calgary → C9; dome still there → C10.

**QC table:** filled after render (section 8).

## 6. Claims table (section 3b)

| # | Claim as worded | Exact figure / period / boundary | Label | Source URL | Where in source |
|---|---|---|---|---|---|
| C1 | "This art gallery used to be Calgary's science centre." (hook; on screen "THIS WAS THE SCIENCE CENTRE"; caption "This art gallery used to be the science centre.") | The former Centennial Planetarium building housed the Calgary Science Centre (1984-2011) and today houses Contemporary Calgary, a contemporary art gallery | fact | https://www.canada.ca/en/housing-infrastructure-communities/news/2026/07/building-canada-strong-by-investing-in-40-million-in-the-contemporary-calgary-centennial-planetarium-transformation-project.html ; https://newsroom.calgary.ca/a-step-forward-for-the-former-centennial-planetarium/ | Canada.ca: Calgary Science Centre in the building "from 1984-2011", Contemporary Calgary there since 2020; City: the building "later served as Calgary's Science Centre from the 1980s until the TELUS World of Science vacated the building in 2011", Contemporary Calgary chosen for the building |
| C2 | "It opened in nineteen sixty-seven as the Centennial Planetarium" (chips "OPENED 1967", "CENTENNIAL PLANETARIUM"; sign) | 1967 (July 1, 1967) | fact (two sources) | https://www.canada.ca/en/housing-infrastructure-communities/news/2026/07/building-canada-strong-by-investing-in-40-million-in-the-contemporary-calgary-centennial-planetarium-transformation-project.html ; https://en.wikipedia.org/wiki/Telus_Spark_Science_Centre ; https://newsroom.calgary.ca/a-step-forward-for-the-former-centennial-planetarium/ | Canada.ca: "The Centennial Planetarium first opened on July 1, 1967"; Wikipedia (Telus Spark): "originally opened as the Calgary Centennial Planetarium on July 1, 1967"; City: "completed in 1967" |
| C3 | "for Canada's hundredth birthday" (chip "FOR CANADA'S 100TH") | Built as Calgary's project for Canada's centennial (100 years of Confederation, 1867-1967) | fact (two sources) | https://www.canada.ca/en/housing-infrastructure-communities/news/2026/07/building-canada-strong-by-investing-in-40-million-in-the-contemporary-calgary-centennial-planetarium-transformation-project.html ; https://newsroom.calgary.ca/a-step-forward-for-the-former-centennial-planetarium/ ; https://www.contemporarycalgary.com/new-blog/remember-the-planetarium | Canada.ca: funded "for Canada's centennial"; City: Calgary's official project marking the centenary of Canadian Confederation; Contemporary Calgary: "erected to commemorate Canada's Centennial 1967" |
| C4 | "In nineteen eighty-four, the Calgary Science Centre moved in." (chips "1984", "SCIENCE CENTRE MOVES IN", "THEN · 1984"; sign "CALGARY SCIENCE CENTRE") | 1984 | fact (two sources) | https://www.canada.ca/en/housing-infrastructure-communities/news/2026/07/building-canada-strong-by-investing-in-40-million-in-the-contemporary-calgary-centennial-planetarium-transformation-project.html ; https://www.contemporarycalgary.com/new-blog/remember-the-planetarium ; https://en.wikipedia.org/wiki/Centennial_Planetarium | Canada.ca: "from 1984-2011"; Contemporary Calgary: "By 1984 The Calgary Science Centre moved in to the Centennial Planetarium"; Wikipedia: "In 1984 the Calgary Science Centre moved into the Centennial Planetarium". (Note: Wikipedia's Telus Spark page says the operating society was "established in 1987 as the Calgary Science Centre"; the move-in year 1984 is stated by three sources.) |
| C5 | "It stayed for twenty-seven years" (counter 1984 → 2011, chip "27 YEARS") | 27 years, 1984-2011 | fact (two sources) | https://www.contemporarycalgary.com/new-blog/remember-the-planetarium ; https://en.wikipedia.org/wiki/Centennial_Planetarium ; https://www.canada.ca/en/housing-infrastructure-communities/news/2026/07/building-canada-strong-by-investing-in-40-million-in-the-contemporary-calgary-centennial-planetarium-transformation-project.html | Contemporary Calgary: "for 27 years before closing its doors in 2011"; Wikipedia: occupied it 27 years; Canada.ca: "1984-2011" |
| C6 | "with a giant dome theatre" (chip "GIANT DOME THEATRE"; drawn dome theatre with seats) | The west wing's "celestial theatre": 255 seats under a 65-foot domed screen (about 20 m; no figure shown or spoken) | fact | https://en.wikipedia.org/wiki/Centennial_Planetarium ; https://thecommonscalgary.com/resources/2025/4/23/history-at-contemporary-calgary | Wikipedia: "The west wing holds the "celestial theatre," a 255-seat theatre with a 65-foot domed screen."; The Commons: "255-seat celestial theatre beneath a 65-foot domed screen" |
| C7 | Map pin "11 ST SW" (old site) | 701 11 Street SW; pin placed at the address block beside the geo pack's Mewata Armoury landmark (city-scale map) | fact (geometry) | https://en.wikipedia.org/wiki/Centennial_Planetarium ; https://www.contemporarycalgary.com/new-blog/remember-the-planetarium ; motion/geo/calgary_base.json | Wikipedia: "located at 701 11 Street SW"; Contemporary Calgary: "701 11th Street SW"; geo landmarks["Mewata Armoury"] |
| C8 | "In twenty eleven, the science centre moved to the northeast, as Telus Spark." (chip "2011", pin "TELUS SPARK · NE") | Left the old site in 2011 (closed there June 27, 2011); Telus Spark opened October 29, 2011 at 220 St. Georges Drive NE | fact (two sources) | https://en.wikipedia.org/wiki/Telus_Spark_Science_Centre ; https://www.contemporarycalgary.com/new-blog/remember-the-planetarium ; https://newsroom.calgary.ca/a-step-forward-for-the-former-centennial-planetarium/ ; motion/geo/calgary_base.json | Wikipedia: the 11 Street SW site "closed on June 27, 2011, and was replaced by a new science centre called Telus Spark", 220 St. Georges Drive NE, opened October 29, 2011; Contemporary Calgary: "closing its doors in 2011"; City: "vacated the building in 2011"; geo landmarks["TELUS Spark Science Centre"] |
| C9 | "Today it's Contemporary Calgary, an art gallery" (chip "TODAY: CONTEMPORARY CALGARY · ART GALLERY", "NOW") | Contemporary Calgary, a contemporary art gallery, occupies the building today | fact (two sources) | https://www.canada.ca/en/housing-infrastructure-communities/news/2026/07/building-canada-strong-by-investing-in-40-million-in-the-contemporary-calgary-centennial-planetarium-transformation-project.html ; https://thecommonscalgary.com/resources/2025/4/23/history-at-contemporary-calgary | Canada.ca (July 3, 2026): Contemporary Calgary Centennial Planetarium Transformation project, gallery and education space; The Commons: history of the building as Contemporary Calgary, galleries |
| C10 | "and the dome is still there" (chip "THE DOME IS STILL THERE") | The dome remains part of the building; the funded final phase converts it to an LED dome | fact | https://www.canada.ca/en/housing-infrastructure-communities/news/2026/07/building-canada-strong-by-investing-in-40-million-in-the-contemporary-calgary-centennial-planetarium-transformation-project.html ; https://thecommonscalgary.com/resources/2025/4/23/history-at-contemporary-calgary | Canada.ca: project scope includes the dome converted to "Canada's first LED Dome"; The Commons: the former celestial theatre "reimagined with a state-of-the-art LED panel screen" |
| C11 | Caption: "The concrete Centennial Planetarium" | Raw-concrete brutalist building | fact | https://en.wikipedia.org/wiki/Centennial_Planetarium ; https://thecommonscalgary.com/resources/2025/4/23/history-at-contemporary-calgary | Wikipedia: "one of Calgary's best examples of Brutalist architecture"; The Commons: "raw concrete facade" |
| Q | "Did you see a show under the dome? Yes or no?" | Memory question | not a fact | n/a | neutral yes/no |

## 7. Audit

See audits/2026-12-10-NOSTALGIA.md. Verdict: APPROVED in round 1 (11 claims, all PASS; series rules pass).

## 8. Narration lane / QC

- Narration: studio-probe lane, Kokoro af_heart; lines_used.json equals the 7 lines sent (section 1, word for word). asr_report: 7 lines, mean accuracy 0.99, none flagged "check"; the lane closed two mid-phrase pauses (line 0 after "gallery", 0.28 s; line 1 after "seven", 0.25 s). Heard text read for every name: Calgary's, Centennial Planetarium, Canada's, Calgary Science Centre, Telus Spark (TELUS from the voice list), Contemporary Calgary all heard right. Line 1's "(extra)->one" is the listener writing "hundredth" as "100th". Captions are built from the same lines (no site name spoken).
- Render: 1080x1920, 30 fps, 33.0 s, H.264 crf 26 + AAC, 3.9 MB; mix -14.1 LUFS integrated, peak -3.3 dBFS (retro synth bed + effects from cues.json under the voice; audio.py).
- QC (motion/references/quality-control.md): stills before render and a 12-frame contact sheet after. Hook frames 0.0/0.5/1.0/1.5 s show the series tag, hook words and the drawn building with its turning star dome (pass); text sizes at or above house minimum (hook 122 px, chips 48-84 px) (pass); fixed before the final render: building moved up clear of captions, the "100" badge moved off the "FOR CANADA'S 100TH" chip, map framing widened so both pin labels show; map scene has north cue + map credit (pass); counter 1984 -> 2011 stops at 2011 (pass); logo header from 3 s, follow pill at the midpoint (pass); no end card; closing question + "Drop your memories below 👇" + calgaryinsight.ca held 1.6 s after the voice (the spoken close is 5.1 s, so the close runs about 6.7 s, as in Ep 1). No zeros.
- Thumbnail: planetarium-science-centre-thumb.jpg 1080x1920, same design as frame 0, text inside the centre 1080x1350, checked at 270 px.
- Posted: Metricool 462703847 (Instagram Reel on feed, Facebook Reel, YouTube Short), 2026-12-10 14:00 America/Edmonton, thumbnail accepted, no AI labels. YouTube 24-hour count at scheduling: 6 before / 5 after (cap 8).

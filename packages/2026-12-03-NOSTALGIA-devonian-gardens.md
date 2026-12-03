# 2026-12-03 · NOSTALGIA · Remember This, Calgary? Episode 1: Devonian Gardens

Series: **Remember This, Calgary?** (PLAYBOOK section 11) · Decade: **1970s** (opened 1977; story runs 1977 to today) · Format: 1080x1920 vertical, target 32-38 s · Lead identity: Data Explainer (kinetic hook, chips, stamps), borrowing a Storyteller 3D map dive over real Calgary geography and a THEN → NOW split.

Topic test (section 11 + 0b.7b): a place most Calgarians in their 30s to 70s visited (school trips, downtown lunches, family outings), still there today, so a warm THEN → NOW. Twist hook: a garden on top of a mall. No crime, tragedy, politics or business criticism. No repeat: "Devonian" and "TD Square" appear nowhere in log.json, calendar.json, packages/ or playlists.md; first NOSTALGIA episode, so no decade-rotation conflict. Public park run by the City (no business promotion).

## 1. Narration (audited wording; numbers in words; no dotted abbreviations)

| # | Line | Role |
|---|---|---|
| 0 | Calgary has a garden on top of a mall. | Hook (under 3 s, says what it is) |
| 1 | Devonian Gardens opened in nineteen seventy-seven, on the top floor of what is now the Core shopping centre. | What it was |
| 2 | Under glass, it covered a full city block. | What it was |
| 3 | Inside were more than twenty thousand plants, koi ponds, bridges and waterfalls. | Detail people forget |
| 4 | Even turtles lived there. | Detail people forget |
| 5 | Then it closed for four years of renovation, and reopened in twenty twelve. | Change |
| 6 | It's still there today, with more than five hundred and fifty trees, fish ponds and a playground. | THEN → NOW |
| 7 | Did you visit as a kid? Yes or no? Drop your memories below. | Memory question (close) |

Names: Devonian Gardens is in PRONUNCIATION.md ("Checked" landmarks list). "Core" written as a plain word so the voice does not spell it.

## 2. On-screen text (every item maps to a claim)

- Frame 0: "REMEMBER THIS, CALGARY?" (series tag, gold) + hook "A GARDEN ON TOP OF A MALL" (kinetic, white, ≥120 px) over a drawn glass-roofed garden with moving waterfall and swaying palms; map dive onto downtown. (C1, C2)
- Pin: "DEVONIAN GARDENS" on the downtown map (geo pack landmark). (C2, C10)
- Chips: "OPENED 1977" (C3) · "TOP FLOOR · TODAY'S THE CORE" (C2, C4) · "A FULL CITY BLOCK · UNDER GLASS" (C5) · "20,000+ PLANTS" (C6) · "KOI PONDS · BRIDGES · WATERFALLS" (C6) · "TURTLES TOO" (C7) · "CLOSED FOR 4 YEARS" (C8) · "REOPENED 2012" (C9) · "TODAY: 550+ TREES · FISH PONDS · PLAYGROUND" (C11)
- THEN → NOW labels: "THEN · 1977" / "NOW" (C3, C11)
- Closing: "Did you visit as a kid? Yes or no?" + "Drop your memories below 👇" + "calgaryinsight.ca"
- Source line (small): "Sources: City of Calgary (Devonian Gardens) · CBC News (June 2012)". Map credit: "Map data © OpenStreetMap contributors · City of Calgary Open Data".

## 3. Caption (Instagram / Facebook / YouTube description; no numbers)

```
Remember this, Calgary? There's a garden on top of a downtown mall.
Devonian Gardens opened on the top floor of what's now the Core back in the seventies, with koi ponds, bridges and waterfalls. Turtles even lived there.
Did you visit as a kid? Yes or no? Drop your memories below 👇
🔗 Link in the first comment (Instagram: link in bio)
Follow @calgaryinsight for Remember This, Calgary? every Thursday.
calgaryinsight.ca

#RememberThisCalgary #Calgary #yyc #CalgaryNostalgia #DevonianGardens
```

- YouTube title: `Calgary Had a Garden on Top of a Mall | Remember This, Calgary? #shorts`
- YouTube tags: Calgary, Devonian Gardens, Calgary nostalgia, downtown Calgary, Calgary history, RememberThisCalgary, yyc
- First comment (Facebook/Instagram): `🔗 Find more Calgary places to visit: https://calgaryinsight.ca/visit/explore/?utm_source=social&utm_medium=reel&utm_campaign=remember_this_calgary`
  - Link check: a live WebFetch of calgaryinsight.ca was blocked in this run (fetch permission not available to the unattended session; the shell proxy also refuses the host). Fallback check: `web/visit/explore/index.html` exists on the site's `main` source tree, and the same /visit/explore/ link was used as the first comment of the Dec 2 fun fact, which published. No other calgaryinsight.ca page is more specific (there is no downtown or Devonian page in the source tree).

## 4. Image rights

| Visual | Source | Rights |
|---|---|---|
| Drawn glass-roof garden, palms, waterfall, koi, turtle, bridge | Drawn in code by the motion engine (this run) | Our own; generic shapes, no photo traced, no logo |
| Downtown 3D map, pin | motion/geo/calgary_base.json (OpenStreetMap + City of Calgary Open Data) | ODbL / Open Government Licence – City of Calgary; credited on screen |
| Mall name "the Core" | Text only | No logo or trademark artwork drawn |
| Photos | None used | n/a |

No real people, no photoreal AI, no press photos.

## 5. Production bible (section 3c)

**Continuity bible:** one drawn "garden under glass" set (navy night-blue background, a gold-framed glass roof arc, deep greens, teal water, a koi in orange #F7931E), reused in every scene so the place reads as one location. Retro finish: warm VHS grade (lifted blacks, slight chroma offset, soft scanlines, a tracking line drifting, timestamp-style "PLAY ▶" chip in the top-left corner only in the THEN scenes), house grain and vignette. Type: Fira Sans 800 hook ≥120 px, chips ≥48 px. Camera language: slow push-ins and one map dive; whip/push transitions alternating.

**Beat list / storyboard (times from measured narration; final lengths in durs.json):**

| Scene | Time (approx) | Line | Visual | Technique |
|---|---|---|---|---|
| S0 hook | 0.0-2.6 | 0 | Frame 0: "REMEMBER THIS, CALGARY?" tag + kinetic "A GARDEN ON TOP OF A MALL"; drawn mall block slides up with a glass dome on its roof; waterfall already falling, palms swaying, koi swimming; VHS tracking line passes | Kinetic type, drawn cutaway (visual hook moves from frame 0) |
| S1 where/when | 2.6-8.5 | 1 | 3D map dive over downtown onto the Devonian Gardens pin; chip "OPENED 1977", then "TOP FLOOR · TODAY'S THE CORE"; a cross-section of the mall stacks its floors (four), the top floor lights green | Map dive (Storyteller) + exploded floor stack |
| S2 size | 8.5-11.2 | 2 | Glass roof panels draw across a city-block outline (three street labels only: 8 AVE SW, 2 ST SW, 3 ST SW; the north side is left unlabelled) | Plan view build |
| S3 inside | 11.2-15.8 | 3 | Inside the garden: counter "20,000+" slams in, then bridge, koi pond, waterfall pop in one by one with chips | Counter slam + cumulative build |
| S4 turtles | 15.8-17.4 | 4 | A drawn turtle paddles across the pond; chip "TURTLES TOO" | Character beat |
| S5 change | 17.4-22.0 | 5 | Garden fades to grey under scaffolding; "CLOSED FOR 4 YEARS" stamp; calendar flips to "REOPENED 2012", colour floods back | Before/after, stamp |
| S6 then → now | 22.0-28.5 | 6 | Split screen: THEN · 1977 (VHS look, warm) vs NOW (clean, bright): trees multiply, playground slide, fish pond; chip "TODAY: 550+ TREES · FISH PONDS · PLAYGROUND" | THEN → NOW wipe |
| S7 close | 28.5-end | 7 | Closing question, "Drop your memories below 👇", calgaryinsight.ca; garden glows softly behind; held ~1.5 s after voice; no end card | Closer |

Techniques used: kinetic type, map dive, exploded/cross-section, counter slam, cumulative build, before/after stamp, THEN → NOW wipe (7). Mid-video follow pill: "🔔 Follow @calgaryinsight for more Calgary stories" for ~2 s at the halfway point. Logo header from about 3 s. Captions burned in from the narration (no site name spoken, so no substitution needed).

**AI video prompts (not run; for an optional paid version):**
- S0: "Stylised illustrated cross-section of a 1970s downtown shopping centre, a glowing glass atrium garden on its roof, tiny waterfall, palms, koi, warm VHS grade, slow push-in, 9:16" [continuity: glass-roof garden set, navy night]
- S1: "Stylised 3D map dive over downtown Calgary at dusk, north up, onto a glowing pin, no real logos, 9:16"
- S2: "Top-down plan of one city block, glass roof panels drawing across it one by one, gold frame lines, 9:16"
- S3: "Interior of an indoor tropical garden, illustrated, a footbridge over a koi pond, a small waterfall, lush plants, camera glides forward, 9:16"
- S4: "Cartoon turtle paddling across a koi pond in an indoor garden, illustrated, gentle, 9:16"
- S5: "Same garden greyed under scaffolding, then colour floods back, illustrated, 9:16"
- S6: "Split screen, left warm VHS 1977 garden, right bright modern indoor park with a playground slide and many trees, illustrated, 9:16"
- S7: "Soft-focus glowing indoor garden behind large question text, 9:16"
**Image prompts:** thumbnail plate "illustrated glass-domed garden on top of a mall block, waterfall, palms, navy night sky, warm VHS grade, centre composition, 9:16".

**Sound design:** Kokoro af_heart (house voice) through the studio-probe lane; soft retro synth bed (original, synthesised in production/…/audio.py: warm detuned saw pad, slow 84 bpm, gentle arpeggio, light tape wow, a little tape hiss), ducked under voice; effects: VHS "click-in" at 0.0, soft whoosh on cuts, pops on chips, a water trickle under S3, a stamp on "CLOSED", a chime on "REOPENED"; whole mix -14 LUFS, true peak -1.5. Cue sheet: cues.json (written by the scene).

**EDL:** S0 0.00 in (whip out 0.3) · S1 (zoom in) · S2 (push) · S3 (whip) · S4 (cut) · S5 (push) · S6 (wipe) · S7 (dissolve) · end. Captions per line from M.script; on-screen chips as listed in section 2.

**Figure-to-claim map:** 1977 → C3; top floor / the Core → C2, C4; full city block / glass → C5; 20,000+ plants, koi ponds, bridges, waterfalls → C6; turtles → C7; four years → C8; 2012 → C9; map pin → C10; 550+ trees, fish ponds, playground → C11.

**QC table:** filled after render (section 9 of this file).

## 6. Claims table (section 3b)

| # | Claim as worded | Exact figure / period / boundary | Label | Source URL | Where in source |
|---|---|---|---|---|---|
| C1 | "Calgary has a garden on top of a mall." (hook; caption "There's a garden on top of a downtown mall.") | An indoor botanical garden on the top floor of a downtown Calgary shopping centre | fact | https://www.calgary.ca/parks/devonian-gardens/about.html ; https://www.cbc.ca/news/canada/calgary/calgary-s-devonian-gardens-reopen-1.1134432 | City: "an indoor oasis located on the top floor of the Core Shopping Centre"; CBC: "downtown indoor public park … located on the fourth floor of The CORE shopping centre" |
| C2 | "on the top floor of what is now the Core shopping centre" | Top floor; in 1977 the building was TD Square, today's The CORE | fact | https://www.calgary.ca/parks/devonian-gardens/about.html ; https://en.wikipedia.org/wiki/Toronto-Dominion_Square ; https://en.wikipedia.org/wiki/The_Core_(shopping_centre) | City "About" page; TD Square: "The podium … contains the Devonian Gardens, an indoor botanical park occupying the top level of the retail space"; The Core: "TD Square … contained the original Devonian Gardens" |
| C3 | "Devonian Gardens opened in nineteen seventy-seven" (chip "OPENED 1977", "THEN · 1977"; caption "in the seventies") | 1977 | fact (two sources) | https://www.calgary.ca/parks/devonian-gardens/about.html ; https://en.wikipedia.org/wiki/Devonian_gardens ; https://www.cbc.ca/news/canada/calgary/calgary-s-devonian-gardens-reopen-1.1134432 | City: "It opened to the public in 1977"; Wikipedia: "officially opened to the public on 14 September 1977"; CBC (June 28, 2012): "originally built in 1977" |
| C4 | Located downtown | 8 Avenue SW between 2 and 3 Street SW | fact | https://www.calgary.ca/parks/devonian-gardens/about.html | "Located on 8th avenue S.W. between 2nd and 3rd Street" |
| C5 | "Under glass, it covered a full city block." (chip "A FULL CITY BLOCK · UNDER GLASS") | Glass-enclosed, a full city block (approx. 2.5 acres / about 1 ha) | fact | https://www.calgary.ca/parks/devonian-gardens/about.html | "this glass enclosed space covers a full city block, approx. 2.5 acres" |
| C6 | "Inside were more than twenty thousand plants, koi ponds, bridges and waterfalls." (chips "20,000+ PLANTS", "KOI PONDS · BRIDGES · WATERFALLS"; caption "koi ponds, bridges and waterfalls") | Original garden (1977): over 20,000 plants | fact | https://www.calgary.ca/parks/devonian-gardens/about.html ; https://en.wikipedia.org/wiki/Devonian_gardens | City: "The space held over 20,000 plants, koi ponds, bridges, and waterfalls. It opened to the public in 1977"; Wikipedia: "more than 20,000 plants" |
| C7 | "Even turtles lived there." (chip "TURTLES TOO"; caption "Turtles even lived there.") | Turtles had been living at the gardens (left there by pet owners), relocated by 2012; shown as a drawn turtle with "TURTLES TOO", never as a planned exhibit | fact | https://www.cbc.ca/news/canada/calgary/calgary-s-devonian-gardens-reopen-1.1134432 | "Turtles that lived at the Devonian Gardens, which were previously left in the facility by … irresponsible pet owners" (moved to a rescue in British Columbia) |
| C8 | "Then it closed for four years of renovation" (chip "CLOSED FOR 4 YEARS") | Closed 2008, four-year renovation | fact (two sources) | https://www.cbc.ca/news/canada/calgary/calgary-s-devonian-gardens-reopen-1.1134432 ; https://www.calgary.ca/parks/devonian-gardens/about.html | CBC: "closed in 2008 for renovations … After four years and $37 million of renovations"; City: "The four-year project …" |
| C9 | "and reopened in twenty twelve" (chip "REOPENED 2012") | 2012 (officially reopened June 27, 2012) | fact (two sources) | https://www.cbc.ca/news/canada/calgary/calgary-s-devonian-gardens-reopen-1.1134432 ; https://en.wikipedia.org/wiki/Devonian_gardens ; https://globalnews.ca/news/260808/devonian-gardens-reopens-after-four-year-closure/ | Global News (June 27, 2012): "reopened to the public on Wednesday"; CBC (June 28, 2012): "has reopened after being closed since 2008", "officially reopened Wednesday afternoon"; Wikipedia: "The gardens reopened on 27 June 2012" |
| C10 | Map pin position | Geo pack landmark "Devonian Gardens" | fact (geometry) | motion/geo/calgary_base.json (OpenStreetMap + City of Calgary Open Data) | landmarks["Devonian Gardens"] |
| C11 | "It's still there today, with more than five hundred and fifty trees, fish ponds and a playground." (chip "TODAY: 550+ TREES · FISH PONDS · PLAYGROUND") | Today: over 550 trees, two fish ponds, a playground | fact | https://www.calgary.ca/csps/parks/locations/downtown-parks/devonian-gardens/facility-features-devonian-gardens.html | "Over 550 trees and 50 types of plants"; "Our two fish ponds …"; "Kids can jump on the Evos® playsystem … including a slide" |
| C12 | Mall floor stack drawn with four floors, top floor lit (S1 cross-section, no number shown) | The CORE has four floors; the gardens are on the fourth (top) floor | fact | https://en.wikipedia.org/wiki/The_Core_(shopping_centre) ; https://www.cbc.ca/news/canada/calgary/calgary-s-devonian-gardens-reopen-1.1134432 | Wikipedia infobox "Floors: 4"; CBC "located on the fourth floor of The CORE" |
| Q | "Did you visit as a kid? Yes or no?" | Memory question | not a fact | n/a | neutral yes/no |

## 7. Audit

See audits/2026-12-03-NOSTALGIA.md. Verdict: APPROVED in round 2 (round 1: C9 second source did not support the reopening, and an unsourced "7 Ave" label; both fixed, hook tense changed to "has", the "The Core Calgary" YouTube tag dropped). Global News (June 27, 2012) added to C8/C9 after approval as an extra source found by the round-2 auditor; no wording changed.

## 8. Narration lane / QC

- Narration: studio-probe lane, Kokoro af_heart; lines_used.json equals the lines sent (8, identical to section 1). asr_report: 8 lines, mean accuracy 0.99, none flagged "check", no pauses closed (line 3's "thousand->zero" is the listener writing 20,000 as digits). Names: Devonian (voice list), Core and Gardens defaults correct (kˈɔːɹ, ɡˈɑːɹdənz). Captions = the narration word for word.
- Render: 1080x1920, 30 fps, 35.8 s, H.264 crf 26 + AAC, 6.9 MB; mix -14.1 LUFS integrated (retro synth bed + effects from cues.json under the voice; audio.py).
- QC (motion/references/quality-control.md), stills before render and 8-frame contact sheet after: hook frames 0.0/0.5/1.0/1.5 s show the series tag, the hook words and the drawn garden moving (pass); text sizes at house minimum or above (hook 122 px, chips 48-76 px) (pass); captions inside y 1240-1420 and clear of the right 120 px (pass); map scene north cue + map credit (pass); counter rolls to exactly 20,000+ and never past (pass); no overlaps after fixing S1 inset and S5 chip (pass); logo header from 3 s, follow pill at the midpoint (pass); no end card; closing question + "Drop your memories below 👇" + calgaryinsight.ca held 1.6 s after the voice (note: the spoken close line itself is 4.9 s, so the close runs about 6.5 s). No zeros.
- Thumbnail: devonian-gardens-thumb.jpg 1080x1920, same design as frame 0, text inside the centre 1080x1350, checked at 270 px.
- Posted: Metricool 452859375 (Instagram Reel, Facebook Reel, YouTube Short), 2026-12-03 14:00 America/Edmonton, thumbnail accepted, no AI labels.

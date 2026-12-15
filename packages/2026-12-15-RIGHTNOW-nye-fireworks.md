# Calgary Right Now · Tue Dec 15, 2026 · Free New Year's Eve fireworks: send this to your crew

- Series: Calgary Right Now (PLAYBOOK section 12), slot RIGHTNOW, type right-now
- Kind: 3 (something happening that people will run into: the City's free New Year's Eve celebration, Thu Dec 31, 2026)
- Requested by the owner on Mon Dec 14, 2026 (live, from a yyc Instagram post about the City's announcement): "Need to make a video about this where people share with family and friends". The owner's answers: post to Instagram + YouTube + Facebook (one-time exception to the 0d Facebook topic test, because the point is family sharing) and post Tue Dec 15 in the 19:45 Right Now slot, plus a short reminder on Dec 30.
- Platforms: one Metricool post for Instagram Reel + YouTube Short (Instagram caption), and a separate Facebook-only Reel post (Facebook caption), same video, same time.
- Instagram type: normal REEL (not the Tuesday TRIAL_REEL): this video's job is to be shared by existing followers with family and friends, and trial reels are shown to non-followers first. Noted in the log and the report so it can be switched.
- Publish: 19:45 Calgary time, Tue Dec 15, 2026 (Heroes Part 1 at 17:00 is the nearest known post: 165 minutes apart).
- Length target: about 22-25 s, 1080x1920, Kokoro af_heart, data-explainer lead with drawn fireworks.
- Rotation and repeats: last RIGHTNOW (Dec 14) was kind 1 (weather), so kind 3 is allowed. No New Year's Eve, fireworks or Prince's Island topic in log.json in the last 14 days. Not the Lost Capital series. No crime, tragedy, victims or politics; the mayor's quote is not used.
- Not last year's event: last year's City event started at 8 p.m. with no kids' countdown (third-party page for Dec 31, 2025); every figure here is from the Dec 14, 2026 City release and the current calgary.ca/NYE page for Dec 31, 2026.

## Narration (as voiced; numbers in words; 6 lines)
0. Free fireworks over Prince's Island Park this New Year's Eve.
1. The party starts at seven, at Eau Claire Plaza and Prince's Island Park.
2. Food trucks, skating and a live DJ, plus a kids' countdown at eight.
3. Fireworks at midnight, timed to music on CJSW.
4. Getting home? The CTrain runs until four in the morning.
5. Who are you bringing? Tag them below.

Hook: line 0 (about 3 s; the on-screen hook "SEND THIS TO YOUR NYE CREW" and "DEC 31" with fireworks already bursting at frame 0; first hook word and the date on screen at 0.0 s), voice from 0.25 s. Closing: "Who are you bringing? Tag them below." shown big with "Tag them below 👇", "Drop your thoughts below 👇" and calgaryinsight.ca, held about 1.6 s. The closing question is the sharing prompt the owner asked for (answer: a name/tag). No end card (under 2:00). Narration passes motion/engine/narration_check.py (no digits, no a.m./p.m.). Times in words.

Names (PRONUNCIATION.md): Prince's Island Park (listed: PRIN-siz island park), Eau Claire (checked list), CTrain (voice list), CJSW (radio call letters, to be checked in asr_report/phonemes; if misread, add to the voice list).

## On-screen text (every word and figure that appears)
- S0 hook (frame 0): night sky with fireworks bursting over a drawn downtown skyline and river; kinetic hook "SEND THIS TO YOUR NYE CREW"; big "DEC 31"; stamp "FREE"; chip "MIDNIGHT FIREWORKS · PRINCE'S ISLAND PARK"
- S1: night map of Calgary (real geography), push-in to Prince's Island Park (lit gold) and an Eau Claire Plaza pin; chips "THU DEC 31 · 7 PM", "FREE", "PRINCE'S ISLAND PARK", "EAU CLAIRE PLAZA"
- S2: string lights; "FOOD TRUCKS", "SKATING", "LIVE DJ" punch in; chip "SKATING: WEATHER PERMITTING"
- S3: "8 PM" big, "KIDS' COUNTDOWN", chip "NEW THIS YEAR"; a faint 3-2-1 behind (decoration)
- S4: big fireworks over the skyline; "MIDNIGHT"; chips "LAUNCHED FROM PRINCE'S ISLAND PARK" and "MUSIC ON CJSW 90.9 FM" with radio waves
- S5: night map with every CTrain line lit and trains moving; "4 AM" big; chips "GETTING HOME", "CTRAIN · JAN 1 · REGULAR FARE", "FREE SHUTTLES TO LOT 59 · 9 PM–1:30 AM"
- S6 closer: "WHO ARE YOU BRINGING?" "Tag them below 👇" "Drop your thoughts below 👇" "calgaryinsight.ca"
- Source line on every scene but the closer (small): "City of Calgary · New Year's Eve 2026 (newsroom, Dec 14, 2026; calgary.ca/NYE)"; map scenes add "Map data © OpenStreetMap contributors · City of Calgary Open Data"
- Header from about 3 s: Calgary Insight logo + "Calgary Insight"; map scenes show "N ↑"
- Burned-in captions = narration lines word for word.

## Storyboard and production bible (section 3c)
Visual direction: New Year's night. Navy-violet sky #04081a → #2a1f45, gold #F2B632, pink #ff4f8b, teal #3ee6c4 bursts; Fira Sans 800/900; numbers huge; everything full frame to all four edges (sky, skyline, river reflections, maps), no boxed pictures. Continuity: fireworks in the hook, the midnight scene and the closer; the park is always gold on maps; times always big and white/gold. Engine-drawn only: no City or partner logos, no photos, no real people.

| # | Time (approx) | Line | Visual hook / animation | Technique | Sound |
|---|---|---|---|---|---|
| S0 | 0.0-3.4 | 0 | Frame 0: bursts already open over the skyline; "DEC 31" mid-slam (1.12→1); "FREE" stamp lands at 0.3 s; hook words punch in; chip at 0.45 s | particles + number slam + kinetic type | boom at 0.03, stamp, booms |
| S1 | 3.4-7.2 | 1 | push-in on the real map to Prince's Island Park, park lights up gold, Eau Claire pin drops | map push-in + highlight + pin | whoosh, ping |
| S2 | 7.2-9.5 | 2a | string lights twinkle; three words punch in one by one | kinetic list | pops |
| S3 | 9.5-11.3 | 2b | "8 PM" slams in, countdown digits behind | number slam | impact, ticks |
| S4 | 11.3-14.3 | 3 | the big show: bursts across the frame over the skyline; radio waves on the CJSW chip | particles | booms, crowd |
| S5 | 14.3-17.4 | 4 | CTrain lines draw on the night map with trains running; "4 AM" slams in | network reveal + counter-style slam | whoosh, impact |
| S6 | 17.4-end | 5 | question over the fireworks; "Tag them below 👇" | closer | soft boom |

Cuts every 1.8-3.8 s (the map push-in is the longest). Scene lengths come from the measured narration (durs.json).
AI video prompts (kept for a possible paid version; never run here): S0 "Fireworks bursting over a stylised prairie city skyline at midnight, river reflections, flat illustration, no people, no logos" · S2 "String lights over a winter plaza at night, stylised" · S5 "Glowing light-rail lines across a dark city map, trains as moving dots". Image prompts: same, stills.
Sound design / cue sheet: cues.json (music bed "pulse"; booms on bursts; stamp on FREE; pops on the list; ticks under the countdown; crowd murmur under midnight), voice on top, -14 LUFS.
EDL: one scene file, cuts at the times above; transitions whip/push 0.3 s, dissolve into the closer.
Figure-to-claim map: FREE / "Free fireworks" → C1, C2; DEC 31 / THU DEC 31 / "this New Year's Eve" → C1; MIDNIGHT FIREWORKS · PRINCE'S ISLAND PARK / LAUNCHED FROM PRINCE'S ISLAND PARK / MIDNIGHT → C6; 7 PM / EAU CLAIRE PLAZA / PRINCE'S ISLAND PARK → C2, C3; FOOD TRUCKS / SKATING / SKATING: WEATHER PERMITTING / LIVE DJ → C4; 8 PM KIDS' COUNTDOWN / NEW THIS YEAR → C5; MUSIC ON CJSW 90.9 FM → C6; 4 AM / CTRAIN · JAN 1 · REGULAR FARE → C7; FREE SHUTTLES TO LOT 59 · 9 PM–1:30 AM → C8; map park outline → C9.

## Instagram caption (Metricool post text for Instagram + YouTube; YouTube shows it as the description)
Send this to whoever you're ringing in the new year with 🎆
Calgary's free New Year's Eve party is at Eau Claire Plaza and Prince's Island Park, with food trucks, skating (weather permitting), a live DJ, a kids' countdown and fireworks at midnight. The CTrain runs late so you can get home.
Who are you bringing? Tag them below. Drop your thoughts below 👇
🔗 Link in bio
🔔 Follow @calgaryinsight for more Calgary stories
More Calgary stories, studies and analysis: calgaryinsight.ca

#yyc #calgary #yycevents #CalgaryRightNow #yycNYE

## Facebook caption (Facebook-only post, same video, same time)
Free fireworks over Prince's Island Park this New Year's Eve 🎆
Calgary's free celebration is at Eau Claire Plaza and Prince's Island Park, with food trucks, skating (weather permitting), a live DJ and a new kids' countdown, then fireworks at midnight. The CTrain runs late to help everyone get home.
Who are you bringing? Tag them below. Drop your thoughts below 👇
🔗 Link in the first comment
🔔 Follow @calgaryinsight for more Calgary stories
More Calgary stories, studies and analysis: calgaryinsight.ca

#Calgary #yyc #CalgaryRightNow #NewYearsEve

## YouTube
Title: Calgary New Year's Eve: Free Fireworks at Prince's Island Park | Calgary Right Now #shorts
Description: the Instagram post text above (one shared text in a single Metricool post; its second line answers the title in plain words with the place names; "🔗 Link in bio" stays by design).
Tags (11): Calgary New Year's Eve, Calgary New Year's Eve 2026, Calgary fireworks, Prince's Island Park, Eau Claire Plaza, Calgary NYE, Calgary events, CTrain, yyc, Calgary, CalgaryRightNow
Category: EDUCATION · madeForKids false · isAiGeneratedContent false · public · type short

## First comment
Instagram + YouTube (firstCommentText, one line):
🔗 Plan your night by the river, Prince's Island to Eau Claire: https://calgaryinsight.ca/visit/river/?utm_source=social&utm_medium=reel&utm_campaign=calgary_right_now
Facebook (firstCommentText, one line):
🔗 Plan your night by the river, Prince's Island to Eau Claire: https://calgaryinsight.ca/visit/river/?utm_source=facebook&utm_medium=social&utm_campaign=calgary_right_now

Link check (not posted): https://calgaryinsight.ca/visit/river/ returned HTTP 200 on Dec 14, 2026 and names Prince's Island and Eau Claire (evidence/calgaryinsight_visit_river.html). No New Year's Eve page exists on the site.

## Thumbnail (1080x1920, matches frame 0)
Full-bleed night sky with fireworks over the drawn skyline and river; hook "SEND THIS TO YOUR NYE CREW"; huge "DEC 31"; pink "FREE" stamp (the video's chip is left off the cover to keep it short); small Calgary Insight logo at the top. Hook, date and chips inside the centre 1080x1350.

## Claims table (section 3b)
Evidence folder: production/2026-12-15-RIGHTNOW-nye-fireworks/evidence/ (newsroom.calgary.ca_ring-in-2027-...html/.txt = City release; www.calgary.ca_NYE.html/.txt = calgary.ca/NYE event page, both fetched Dec 14, 2026; yyc_instagram_post_screenshot_2026-12-14.jpg = the yyc Instagram post the owner shared; calgaryinsight_visit_river.html).

| # | Claim as worded (narration / screen / caption / title) | Exact fact | Label | Source URL | Where in the source |
|---|---|---|---|---|---|
| C1 | "Free fireworks over Prince's Island Park this New Year's Eve." / "DEC 31" "THU DEC 31" "FREE" / captions "free New Year's Eve party", "Free fireworks over Prince's Island Park this New Year's Eve" / title "Calgary New Year's Eve: Free Fireworks at Prince's Island Park" | The City's free New Year's Eve celebration is on Dec 31, 2026 (a Thursday), ending with midnight fireworks from Prince's Island Park | fact | https://newsroom.calgary.ca/ring-in-2027-with-fireworks-music-and-celebration ; https://www.calgary.ca/events/new-years-eve.html ; second independent: https://www.visitcalgary.com/plan-and-stay/itineraries-and-travel-inspiration/new-years-eve-in-calgary and https://exploredowntownyyc.com/adventures/holiday-magic/ | release: "a free evening of celebration on Dec. 31, starting at 7 p.m."; event page: "Ring in 2027 with free festivities at Eau Claire Plaza and Prince's Island Park on Dec. 31, 2026, starting at 7 p.m. And ending with a midnight fireworks show." |
| C2 | "The party starts at seven, at Eau Claire Plaza and Prince's Island Park." / "7 PM" "EAU CLAIRE PLAZA" "PRINCE'S ISLAND PARK" / captions | Starts 7 p.m., Eau Claire Plaza and Prince's Island Park | fact | same four | event page: "7 p.m. to midnight / Eau Claire Plaza and Prince's Island Park"; Tourism Calgary: "When: 7 p.m. to midnight" |
| C3 | "party" | City wording: "a free evening of celebration", "free festivities", "a dance party with a live DJ" | fact (plain wording) | City release, event page | as quoted |
| C4 | "Food trucks, skating and a live DJ" / "FOOD TRUCKS" "SKATING" "SKATING: WEATHER PERMITTING" "LIVE DJ" / captions | "family-friendly activities, live entertainment, food trucks, skating (weather dependent) and a dance party with a live DJ" | fact | https://www.calgary.ca/events/new-years-eve.html ; release | event page "New Year's Eve celebration" section |
| C5 | "plus a kids' countdown at eight." / "8 PM" "KIDS' COUNTDOWN" "NEW THIS YEAR" / FB caption "a new kids' countdown" | "New this year, a special kids' countdown will be happening at 8 p.m." | fact | release; event page ("a special kids' countdown at 8 p.m."); Tourism Calgary ("a kids' countdown at 8 p.m.") | release paragraph 1 |
| C6 | "Fireworks at midnight, timed to music on CJSW." / "MIDNIGHT" "LAUNCHED FROM PRINCE'S ISLAND PARK" "MUSIC ON CJSW 90.9 FM" "MIDNIGHT FIREWORKS · PRINCE'S ISLAND PARK" | "Midnight to 12:15 a.m. ... midnight fireworks launched from Prince's Island Park. This dazzling show will be perfectly timed to music on CJSW 90.9 FM." | fact | event page; release ("At midnight, look up as fireworks light the sky over Prince's Island Park, perfectly timed to music on CJSW 90.9FM"); exploredowntownyyc ("synchronized fireworks show launched from Prince's Island Park, with audio on CJSW 90.9FM") | "Fireworks show" section |
| C7 | "Getting home? The CTrain runs until four in the morning." / "4 AM" "CTRAIN · JAN 1 · REGULAR FARE" / captions "The CTrain runs late" | "Calgary Transit will be regular fare with extended service hours ... The CTrain will run until 4 a.m. on Jan. 1, 2027." | fact | release; event page | "Calgary Transit" section of both |
| C8 | "FREE SHUTTLES TO LOT 59 · 9 PM–1:30 AM" | "free shuttle buses will run from 9 p.m. on Dec. 31, 2026, until 1:30 a.m. on Jan. 1, 2027 ... All shuttles stop at Lot 59 (200 Memorial Dr. N.W.)" | fact | release; event page | "Shuttle buses" section of both |
| C9 | Map: Prince's Island Park outline, Eau Claire Plaza pin, CTrain lines | Park polygon and CTrain lines from OpenStreetMap (motion/geo/calgary_base.json); pin at 51.0531, −114.0698 (Eau Claire Plaza, OpenStreetMap way 1411670731 centre) | fact (map) | https://www.openstreetmap.org/way/1411670731 ; https://www.openstreetmap.org/copyright ; https://data.calgary.ca/ | geo file; OSM way |
| C10 | "Who are you bringing? Tag them below." / caption question | sharing prompt, no fact | n/a | n/a | n/a |
| C11 | "SEND THIS TO YOUR NYE CREW" / "Send this to whoever you're ringing in the new year with" | call to share, no fact | n/a | n/a | n/a |

Pre-post re-check (before scheduling and again on Dec 15 if needed): re-open the City event page for any change (time, location, cancellation, transit hours).

## Dec 30 reminder (owner's request, Dec 14)
A short "see you tomorrow night" reminder reel on Wed Dec 30, re-verified against calgary.ca/NYE that day (weather-dependent skating, any changes), its own audit; set up as a one-time scheduled task.

## Audit history
- Round 1 (audits/2026-12-15-RIGHTNOW-round1.md): NOT APPROVED, all 11 claims PASS; one required fix: no figure in the YouTube title ("2026" removed). Optional fixes applied: caption question keeps the exact "Drop your thoughts below 👇"; captions say "skating (weather permitting)"; shuttle chip "FREE SHUTTLES TO LOT 59 · 9 PM–1:30 AM"; Eau Claire pin moved to the OpenStreetMap centre (51.0531, −114.0698), C9 cites OSM (the todocanada copy was a blocked page); owner's name removed from the package notes.
- Round 2 (audits/2026-12-15-RIGHTNOW-round2.md): APPROVED, 11 claims, no required fixes. Optional notes applied: Facebook line "runs late to help everyone get home" (City wording: "to help everyone get home safely"); blocked todocanada copy removed from evidence; cover drops the long chip; ending tail 1.5 s.

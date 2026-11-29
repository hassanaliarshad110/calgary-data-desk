# Today in Calgary History, episode 2: November 30, 1883 ("A town not even located yet?")

- **Series:** Today in Calgary History (daily; one story from this calendar date, told from that day's newspaper). Facebook Reel + Instagram Reel only, no YouTube.
- **Slot:** HISTORY · 2026-11-30 · posts 11:00 Calgary time · 72.1 s · 1080×1920, 30 fps
- **Source and credit (on every scan scene):** The Calgary Herald, Nov 30, 1883 · Peel's Prairie Provinces, U of A Library (Internet Archive id CAA_1883113001; Friday, November 30, 1883, Number 14, page 1).
- **Fact audit:** APPROVED (round 2), `audits/2026-11-30-HISTORY-1883-herald-14.md`. Narration used word for word.
- **Files:** `production/2026-11-30-HISTORY-1883-herald-14/` (scene.js, cues.json, prep_assets.py, audio.py, assets/, MP4, thumbnail, final_sheet.jpg).

## 1. Narration with timings (Kokoro am_michael, speed 0.9; lead 0.3 s, gap 0.45 s, tail 1.15 s)
| # | Starts | Length | Line |
|---|---|---|---|
| 0 | 0.30 | 6.27 | November thirtieth, eighteen eighty-three. The Calgary Herald prints issue number fourteen. |
| 1 | 7.02 | 10.18 | The railway reached Calgary only that August. A New Brunswick millionaire was reportedly planning to invest here, as soon as the town is located. |
| 2 | 17.65 | 9.58 | On the river, an ice bridge is completely formed across the Bow, and teams now cross. It is not yet considered safe for heavy loads. |
| 3 | 27.68 | 12.74 | Two local men hired workers to clear part of the Elbow for a skating rink. One hundred and forty feet square, to be flooded, enclosed with evergreens, and hung with Chinese lanterns. |
| 4 | 40.87 | 7.59 | The Herald even asked: why not form a curling club? Surely the rink owners would set aside part of the river. |
| 5 | 48.91 | 12.42 | Good news for travellers too. This week the mixed train from the east made better time, arriving between seven and nine at night, instead of the usual three or four in the morning. |
| 6 | 61.77 | 3.96 | Over at King and Company's store? Fresh oysters. |
| 7 | 66.19 | 4.76 | Which would you try first: the ice bridge, or the rink on the Elbow? |

Already voiced before this build (`/home/claude/vo2/a_0.wav` … `a_7.wav`, mastered -18 LUFS); the TTS lane was not run again. Listen-back (asr_lines.json): 8 lines, mean accuracy about 0.97; the only flags are transcription spellings ("prints" heard as "prince", "Bow" as "Boe", "and" as "&" on line 6), no wrong word. Captions show the same words one sentence at a time. Highlight timings come from the measured pauses inside each line.

## 2. Visual direction
- **Lead identity:** Storyteller (archival scans in 2.5D, slow pushes, film finish). **Borrowed:** Civic document highlight (the exact printed words are highlighted on the real scan as they are read); Explainer kinetic key lines, chips and the "No. 14" slam.
- **Continuity bible (same as episode 1):** frame 0 is a black-and-white pocket watch drawn in code, second hand ticking, with NOV 30, 1883 on screen; a warm projector flash at 3.25 s turns the film sepia for the rest. Dark desk backdrop with a huge faint clock ring turning slowly (far layer), torn paper clippings of the real scan (middle layer, camera aimed at the words being read), cream and gold type (near layer). Old-film finish throughout: grain, flicker, vertical scratches, dust, vignette. The watch returns for the train's seven-to-nine arrival and under the closing question.
- **Palette:** desk #22170c, paper #ecdcb6, ink #24170b, cream #f1e2bd, gold #f2b632. **Type:** Lora 700 for the date and the clock; Fira Sans 800 for key lines (96-128 px), house caption band, 20 px credit.
- **Visual safety:** only `prep_assets.py` crops are ever loaded or drawn, each cut tight inside its own column of page 1: the masthead with its date line; two lines of LARGE BUSINESS ("…since the C. P. R. reached here last August, over"); WILL INVEST; THE BOW; SKATING RINK; CURLIANA; THE TRAINS; "Fresh Oysters at King's & Co's." The ASSAULT, SAD BEREAVEMENT and WHISKEY RAID items are outside every crop box and appear in no frame. Every clip image was looked at before use.

## 3. Storyboard and edit timeline
| In | Out | Scene | Picture (purpose) | Transition out | Sound |
|---|---|---|---|---|---|
| 0.00 | 3.25 | 0a Hook (B&W) | Pocket watch ticking, push-in; "NOV 30, 1883" + "A TOWN NOT EVEN LOCATED YET?" at frame 0 (when) | warm flash | 4 clock ticks, music box up |
| 3.25 | 7.02 | 0b The paper | Real masthead; push onto the date line (highlighted), pan to NUMBER 14 (highlighted), "No. 14" slams in (C1) | dissolve | shutter, pop |
| 7.02 | 17.65 | 1 Railway, millionaire | Clipping: "since the C. P. R. reached here last August"; it lifts and the WILL INVEST item slides in, highlighted phrase by phrase to "as soon as the town is located" (C2, C3) | dissolve | pops, whoosh, thud |
| 17.65 | 27.68 | 2 The Bow | THE BOW item: ice bridge, teams now cross, not yet safe for heavy loads; light snow (C4) | cut | wind bed, pops, thud |
| 27.68 | 40.87 | 3 Skating rink | Camera reads down SKATING RINK; chips 140 FEET SQUARE, TO BE FLOODED, EVERGREENS, CHINESE LANTERNS; two lanterns light (C5) | dissolve | pops, thud, ping, swell |
| 40.87 | 48.91 | 4 Curliana | CURLIANA item: "forming a Curling Club?" and the rink proprietors line highlighted; a stone slides in (C6) | dissolve | whoosh, pops |
| 48.91 | 61.77 | 5 The trains | THE TRAINS item highlighted; the watch runs 7 → 9; "THIS WEEK: 7 TO 9 P.M." then "USUALLY 3 OR 4 A.M." (C7) | flash | click, ticks, ping |
| 61.77 | 66.19 | 6 Oysters | The one printed line "Fresh Oysters at King's & Co's."; "FRESH OYSTERS" at 128 px (C8) | dissolve | pop, stamp |
| 66.19 | 72.09 | 7 Close | "Which would you try first: the ice bridge, or the rink on the Elbow?" + Drop your thoughts below 👇 + calgaryinsight.ca over the sepia watch (no end card) | fade | swell, ticks |

Logo header and the "TODAY IN CALGARY HISTORY" tag from 3.45 s; follow pill at the halfway point; neither on the closing frame.

## 4. Sound notes
- **Voice:** Kokoro am_michael at 0.9 (pre-voiced files joined with `motion/engine/voice.py`), then the series' vintage broadcast treatment in ffmpeg (`audio.py`): band-pass 200-4500 Hz, +4 dB at 1.5 kHz, 3:1 compression, light tanh saturation.
- **Bed:** an original slow music-box waltz in G written for this episode (episode 1's was in F), synthesised, gramophone band-limited, full in the hook and under the closing question, ducked under the narration; sparse vinyl crackle, faint hiss, mains hum and a 24-per-second projector flutter.
- **Effects:** cues.json (43 cues, each tied to a visual event). Final mix -14 LUFS.

## 5. AI video / image prompts (not run; for an optional paid version)
One per scene, continuity tags [1883 Calgary, sepia, hand-cranked film]: (0a) macro of an antique silver pocket watch ticking, black and white; (0b) slow pan across an 1883 frontier newspaper masthead on a wooden desk; (1) a new railway track running across open prairie toward a cluster of tents and frame buildings; (2) a frozen prairie river with a horse team and wagon crossing the ice, snow falling; (3) men clearing snow from a square of river ice at dusk, evergreen boughs around it, paper lanterns hung on a line; (4) a curling stone sliding on river ice; (5) a small mixed train arriving at a prairie station at night, lamps lit; (6) a general store counter with a barrel and a hand-lettered sign; (7) the watch face, sepia, hands still moving. Thumbnail: the frame-0 design.

## 6. Claims mapping (everything on screen)
| On screen | Claim |
|---|---|
| NOV 30, 1883; "Calgary · 1883"; No. 14; masthead with the date line and NUMBER 14 highlighted | C1 |
| "The railway reached Calgary that August"; "since the C. P. R. reached here last August" highlighted | C2 |
| NEW BRUNSWICK MILLIONAIRE; IS SAID TO BE PLANNING TO INVEST; "As soon as the town is located"; hook "A town not even located yet?"; WILL INVEST item highlighted | C3 |
| "An ice bridge across the Bow"; TEAMS NOW CROSS; "Not yet safe for heavy loads"; THE BOW item highlighted | C4 |
| "A skating rink on the Elbow"; 140 FEET SQUARE; TO BE FLOODED; EVERGREENS; CHINESE LANTERNS; SKATING RINK item highlighted | C5 |
| "A curling club?"; A PORTION OF THE RIVER; CURLIANA item highlighted | C6 |
| "The train made better time"; THIS WEEK: 7 TO 9 P.M.; USUALLY 3 OR 4 A.M.; THE TRAINS item highlighted | C7 |
| AT KING'S & CO'S; "Fresh oysters"; the printed line highlighted | C8 |
| Closing question | C4 + C5; opinion question |

## 7. Caption and post
A town not even located yet? ⏰ / Today in Calgary History: on this date, the Calgary Herald reported an ice bridge across the Bow, a skating rink being cleared on the Elbow to be hung with Chinese lanterns, and fresh oysters at the store, months after the railway arrived. / Which would you try first? Bridge or rink 👇 / 🔗 Link in the first comment (Instagram: link in bio) / Follow @calgaryinsight for a new Today in Calgary History story every day. / calgaryinsight.ca / #TodayInCalgaryHistory #Calgary #yyc #CalgaryHistory #BowRiver
First comment: https://calgaryinsight.ca/?utm_source=social&utm_medium=reel&utm_campaign=today_in_history

## 8. QC table (stills before the render, contact sheet after)
| # | Check | Score | Note |
|---|---|---|---|
| 1 | Opening | 2 | Watch ticking and pushing in at frame 0, date and hook on screen, readable at 270 px; no logo before 3.45 s; thumbnail is the same design |
| 2 | Every scene adds information | 2 | Each scene shows the printed item being read |
| 3 | Achievable | 2 | All engine-drawn; render complete |
| 4 | Transitions | 2 | flash, dissolve, cut only |
| 5 | Consistent style | 2 | One sepia look after the B&W hook, matching episode 1 |
| 6 | Accuracy | 2 | Every on-screen word maps to C1-C8; credit on every scan scene |
| 7 | Documentary, not slideshow | 2 | Camera or subject motion in every scene; scan parallax, highlight, clock, snow, lanterns, kinetic type |
| 7b | House type sizes | 2 | Hook 138 (date) and 100, key lines 96-128, chips 44-62, closing question 92 |
| 8 | Safe areas | 2 | Content y 290-1420, clear of the right 120 px (the decorative watch on the closing frame sits lower on purpose) |
| 9 | Captions | 2 | Audited narration, sentence by sentence |
| 10 | Sound | 1 | -14 LUFS, voice on top by measurement; not listened to by a person before posting |
| 11 | Ending | 2 | Closing question frame, no end card, 5.9 s on screen |
| 12 | Visual safety | 2 | Contact sheet checked: no ASSAULT, SAD BEREAVEMENT or WHISKEY RAID text in any frame; only the listed crops exist in assets/ |

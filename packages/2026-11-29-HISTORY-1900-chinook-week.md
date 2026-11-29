# Today in Calgary History, episode 1: November 29, 1900 ("Skates… then straw hats?")

- **Series:** Today in Calgary History (daily; one story from this calendar date, told from that day's newspaper). Facebook Reel + Instagram Reel only, no YouTube.
- **Slot:** HISTORY · 2026-11-29 · posts 11:00 Calgary time · 79.3 s · 1080×1920, 30 fps
- **Source and credit (on every scan scene):** The Weekly Herald, Calgary, Nov 29, 1900 · Peel's Prairie Provinces, U of A Library (Internet Archive id CAH_1900112901).
- **Fact audit:** APPROVED (round 2), `audits/2026-11-29-HISTORY-1900-chinook-week.md`. Narration used word for word.
- **Files:** `production/2026-11-29-HISTORY-1900-chinook-week/` (scene.js, cues.json, prep_assets.py, audio.py, assets/, MP4, thumbnail, final_sheet.jpg).

## 1. Narration with timings (Kokoro am_michael, speed 0.9, hook 1.0, close 0.95; lead 0.3 s, gap 0.45 s, tail 1.15 s)
| # | Starts | Length | Line |
|---|---|---|---|
| 0 | 0.30 | 7.38 | November twenty-ninth, nineteen hundred. The Weekly Herald hits the streets of Calgary, for five cents. |
| 1 | 8.13 | 5.23 | Inside, its local news tells the story of one very Calgary week. |
| 2 | 13.81 | 8.54 | Thursday's news opens with a warning. Get out your skates. No doubt whatever now as to the presence of winter. |
| 3 | 22.80 | 6.25 | Then, Saturday's news. Chinook weather at last. Now our coal bills will be lighter. |
| 4 | 29.50 | 3.80 | Straw hats and parasols may now be brought out again. |
| 5 | 33.75 | 8.34 | The Fire Brigade Hockey Club met at the Fire Hall to get ready for the season, and kept its old colours. Black and white. |
| 6 | 42.54 | 9.97 | A well known druggist lost a bunch of keys. At nine o'clock he asked the Herald to advertise for them. By ten, they were back with their owner. |
| 7 | 52.95 | 3.09 | There's nothing like advertising, the paper said. |
| 8 | 56.50 | 13.02 | And settler families kept coming through, from Kansas, Minnesota and the Dakotas, most of them bound further north. One family from Dakota came to settle in the Calgary district. |
| 9 | 69.96 | 8.21 | Winter, then a chinook, in the same week. Sounds familiar? Would you have moved here in nineteen hundred? |

Listen-back (asr_report.json): 10 lines, mean accuracy 1.00, no "check" lines; lines_used.json equalled the lines sent. Captions show the same words one sentence at a time.

## 2. Visual direction
- **Lead identity:** Storyteller (archival scans in 2.5D, slow pushes, film finish). **Borrowed:** Civic document highlight (the exact printed words are highlighted on the real scan as they are read); Explainer kinetic key lines, chips and the 5¢ slam.
- **Continuity bible:** frame 0 is a black-and-white pocket watch drawn in code, second hand ticking, with NOV 29, 1900 on screen; a warm projector flash at 3.25 s turns the film sepia for the rest. Dark desk backdrop with a huge faint clock ring turning slowly (far layer), torn paper clippings of the real scan (middle layer, camera aimed at the words being read), cream and gold type (near layer). Old-film finish throughout: grain, flicker, vertical scratches, dust, vignette. The watch returns for the druggist's nine-to-ten hour and under the closing question.
- **Palette:** desk #22170c, paper #ecdcb6, ink #24170b, cream #f1e2bd, gold #f2b632. **Type:** Lora 700 for the date and the clock; Fira Sans 800 for key lines (92-138 px), house caption band, 20 px credit.
- **Visual safety:** only `prep_assets.py` crops are ever drawn. Front page: the masthead strip only (top 11.6 %). Page 2: only the narrated items, cut line-tight (Thursday's News opening, Saturday's News opening, straw hats, the druggist's keys, Fire Brigade Hockey Club, the settler arrivals). No other column appears in any frame.

## 3. Storyboard and edit timeline
| In | Out | Scene | Picture (purpose) | Transition out | Sound |
|---|---|---|---|---|---|
| 0.00 | 3.25 | 0a Hook (B&W) | Pocket watch ticking, push-in; "NOV 29, 1900" + "SKATES… THEN STRAW HATS?" at frame 0 (when) | warm flash | 4 clock ticks, music box up |
| 3.25 | 8.13 | 0b The paper | Real masthead; date line highlighted; camera pans to FIVE CENTS, 5¢ slams in (C1) | dissolve | shutter, pop |
| 8.13 | 13.81 | 1 Inside | Masthead lifts; the two real column headings open side by side; "ONE VERY CALGARY WEEK" | dissolve | paper whoosh, thud |
| 13.81 | 22.80 | 2 Thursday | Clipping: Get out your skates / No doubt whatever now as to the presence of Winter, highlighted as read; snow starts (C2) | cut | wind bed, pop |
| 22.80 | 29.50 | 3 Saturday | Clipping: Chinook weather at last / Now our coal bills will be lighter; snow thins, chinook sun rises (C3) | dissolve | swell |
| 29.50 | 33.75 | 4 Straw hats | Saturday clipping stays; next printed line slides in under it, highlighted; hat and parasol (C4) | dissolve | pops |
| 33.75 | 42.54 | 5 Hockey club | Camera reads down the Fire Brigade Hockey Club item; on "Black and white." the film drops to black and white, BLACK / WHITE cards (C5) | cut | shutter, thud |
| 42.54 | 52.95 | 6 The keys | Druggist clipping highlighted phrase by phrase; the watch runs 9 → 10 o'clock; keys return (C6) | flash | tick, ticks, ping |
| 52.95 | 56.50 | 7 The line | Same clipping, push onto "There's nothing like advertising"; quote at 112 px (C6) | dissolve | stamp |
| 56.50 | 69.96 | 8 Settlers | Arrivals clipping: Kansas, Minnesota, South Dakota, bound for the north / Edmonton / Wetaskiwin highlighted; then the Dakota family "to settle in the Calgary district" (C7) | cut | pops, thud |
| 69.96 | 79.32 | 9 Close | Both clippings side by side, THE SAME WEEK, "SOUNDS FAMILIAR?"; then "Would you have moved here in 1900?" + Drop your thoughts below 👇 + calgaryinsight.ca (no end card) | fade | swell, ticks |

Logo header and the "TODAY IN CALGARY HISTORY" tag from 3.45 s; follow pill at the halfway point; neither on the closing frame.

## 4. Sound notes
- **Voice:** Kokoro am_michael at 0.9 on the studio-probe lane, then a vintage broadcast treatment in ffmpeg (`audio.py`): band-pass 200-4500 Hz, +4 dB at 1.5 kHz, 3:1 compression, light tanh saturation.
- **Bed:** an original slow music-box waltz in F (synthesised), gramophone band-limited, full in the hook and under the closing question, ducked under the narration; sparse vinyl crackle, faint hiss, mains hum and a 24-per-second projector flutter.
- **Effects:** cues.json (39 cues, each tied to a visual event). Final mix -14 LUFS.

## 5. AI video / image prompts (not run; for an optional paid version)
One per scene, continuity tags [1900 Calgary, sepia, hand-cranked film]: (0a) macro of an antique silver pocket watch ticking, black and white; (0b) slow pan across a 1900 newspaper masthead on a wooden desk; (1) hands opening a broadsheet to an inside page; (2) snow falling on a frozen prairie river, skaters in the distance; (3) a chinook arch clearing over foothills; (4) a straw boater and a parasol on a porch rail in sudden sun; (5) crossed wooden hockey sticks against a fire hall door; (6) a brass key ring on a druggist's counter beside a wall clock; (7) a printer's hand setting type; (8) a settler family stepping off a train at a small prairie station; (9) the watch face, sepia, hands still moving. Thumbnail: the frame-0 design.

## 6. Claims mapping (everything on screen)
| On screen | Claim |
|---|---|
| NOV 29, 1900; "Calgary · 1900"; 5¢; masthead with date line and FIVE CENTS highlighted | C1 |
| THURSDAY'S NEWS; "Get out your skates" + printed lines highlighted | C2 |
| SATURDAY'S NEWS; "Chinook weather at last" + coal bills line highlighted | C3 |
| "Straw hats and parasols" + printed lines highlighted | C4 |
| "Fire Brigade Hockey Club"; BLACK / WHITE; item highlighted | C5 |
| 9 O'CLOCK → 10 O'CLOCK; "There's nothing like advertising"; item highlighted | C6 |
| KANSAS, MINNESOTA, THE DAKOTAS, BOUND NORTH; "To settle in the Calgary district"; items highlighted | C7 |
| THE SAME WEEK; closing question | C2 + C3 (both columns in the one weekly issue); opinion question |

## 7. Caption and post
Skates… then straw hats, in the same week? ⏰ / Today in Calgary History: on this date, the Weekly Herald's local news went from "Get out your skates" to "Chinook weather at last" in a single week, while settler families kept arriving. / Would you have moved here back then? Yes or no 👇 / 🔗 Link in the first comment (Instagram: link in bio) / Follow @calgaryinsight for a new Today in Calgary History story every day. / calgaryinsight.ca / #TodayInCalgaryHistory #Calgary #yyc #CalgaryHistory #Chinook
First comment: https://calgaryinsight.ca/?utm_source=social&utm_medium=reel&utm_campaign=today_in_history

## 8. QC table (stills before the render, contact sheet after)
| # | Check | Score | Note |
|---|---|---|---|
| 1 | Opening | 2 | Watch ticking and pushing in at frame 0, date and hook on screen, readable at 270 px; no logo before 3.45 s; thumbnail is the same design |
| 2 | Every scene adds information | 2 | Each scene shows the printed item being read |
| 3 | Achievable | 2 | All engine-drawn; render complete |
| 4 | Transitions | 2 | flash, dissolve, cut only |
| 5 | Consistent style | 2 | One sepia look after the B&W hook; B&W returns only on "Black and white." |
| 6 | Accuracy | 2 | Every on-screen word maps to C1-C7; credit on every scan scene |
| 7 | Documentary, not slideshow | 2 | Camera or subject motion in every scene; scan parallax, highlight, clock, weather, kinetic type |
| 7b | House type sizes | 2 | Hook 138, key lines 92-128, chips 52-56, closing question 92 |
| 8 | Safe areas | 2 | Content y 290-1420, clear of the right 120 px (the decorative watch on the closing frame sits lower on purpose) |
| 9 | Captions | 2 | Audited narration, sentence by sentence |
| 10 | Sound | 1 | -14.0 LUFS, voice on top by measurement; not listened to by a person before posting |
| 11 | Ending | 2 | Closing question frame, no end card, 3.95 s from question to last frame |

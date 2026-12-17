# Shia Voice — studio kit

Daily animated Reels for the Facebook page (currently named Shia Voice Dubai; on-screen and spoken branding is just "SHIA VOICE" / شیعہ وائس / شيعة فويس, never "Dubai") (Metricool brand "Shia voice", blogId 8027214, Facebook only).
Each episode is made in Urdu and Arabic, vertical 1080x1920, 30 fps, narrated, subtitles burned in.

CONTENT SCOPE (Hassan's rule, Nov 30 2026; overrides every older topic rule and the calendar's older ideas)
- Shia Voice covers ONLY two subjects:
  1. Historic Shia shrines and sacred sites: the shrines of the Imams and the Ahlul Bayt (Najaf, Karbala, Kadhimiya, Samarra,
     Mashhad, Baqi, Damascus, Qom...), the shrines of their descendants and companions (imamzadehs, Shah Abdul Azim, Shah Cheragh,
     Muslim ibn Aqil, Hurr, Kumayl...), and historic Shia mosques, imambaras and ashurkhanas (Kufa, Sahla, Jamkaran, Lucknow,
     Hyderabad, Lahore, Dhaka...): who is buried there, how the site grew, its builders, architecture, rituals and history.
  2. Major Shia scholars: the companions-scholars of the Imams (Zurara, Hisham, Aban...), the classical scholars (Kulayni, Saduq,
     Mufid, Murtada, Tusi, the Hillis, the two Shahids, Majlisi, Hurr al-Amili...), and later maraji' and authors (Ansari, Akhund
     Khurasani, Tabatabai, Amini, Khoei...), including scholars of the subcontinent: their life, teachers, books and legacy.
     Scholars who have died only; no living scholars, no current politics, and no political or revolutionary angle on any scholar.
- SPECIAL OCCASIONS: on the birth (wiladat) or martyrdom/death (shahadat/wafat) day of an Imam, the Prophet ﷺ, Bibi Fatima (s.a.)
  or another member of the Ahlul Bayt (Bibi Khadija, Bibi Zainab, Hazrat Abbas, Ali Akbar, Abu Talib, Umm al-Banin...), and on
  Eid al-Fitr, Eid al-Adha, Ghadir, Mubahala, Mab'ath, Ashura and Arbaeen, Topic 1 is about THAT person or day; Topic 2 that day is
  their shrine where one exists (e.g. Wiladat Imam Ali -> the Najaf shrine), otherwise a shrine or scholar topic.
- Every other day, BOTH topics are a shrine or a scholar. No general history, battles, companions' stories, du'a explainers or
  worship how-tos unless they are told through a shrine or a scholar (e.g. "Kumayl's shrine", not "Du'a Kumayl").
- Calendar rows reading "(open: a historic Shia shrine or a major Shia scholar not yet covered ...)" are picked at run time:
  choose one not already anywhere in the sheet, write it into the row before scripting.
- When adding new calendar rows, follow this scope; alternate shrine and scholar across the two daily topics where possible;
  place a person's shrine near their occasion day.

FORMAT v2 (Hassan, Dec 3 2026: "change format, better animation and narration"; overrides every older rule below on length, visuals, narration pace and captions)
Why: Nov 13 - Dec 2 nearly every reel stalled at 140-230 views (average watch time 2-14 s on 1.5-2.5 min reels), so Facebook stopped after its first test batch.
The one breakout (Arabic Hamza reel, Nov 23: 5,189 views) shows the page grows when people keep watching.
- LENGTH 30-45 s (50 s max). 6 narration lines: 1 hook, 4 story beats building to ONE twist or surprising fact, 1 short close
  (question + "comment" + follow line + tomorrow teaser). One story only; no lists of books in the narration (attribute contested points in a few words).
  At rate +0% Asad speaks ~2.1 words/s and Hamed ~1.3-1.5 words/s (commas add pauses): budget ~80 Urdu words and ~55 Arabic words in total.
- HOOK: frame 0 already moving and bright, hook as BIG on-screen text (max 7 words, white/gold, high contrast), spoken within the first 2 s.
  No title card, no dark fade-in, no logo first. A surprising claim or a question.
- 3D LOOK: real 3D with three.js inside the headless-Chrome page (lib3d/sv3d.js, three r187 vendored in lib3d/vendor/three):
  modelled domes, minarets, arches, courtyards, terrain, night sky, lantern-lit interiors, books and manuscripts; the camera always moves
  (dolly, orbit, crane, push-in); god rays, fog, dust/light particles, soft bloom. At least one camera move per scene; no static frame over 1.5 s;
  cut on narration beats. Original modelling only, never copied from a photo. Reuse and extend lib3d every episode.
- NARRATION: storyteller delivery: short spoken sentences (12 words or fewer), "..." pause before the twist, rate +0%.
- CAPTIONS (burned in): word by word in 2-4 word chunks, big bold white with a dark outline, key word in gold, band y 1150-1450.
- SOUND: score clearly audible (moods.json "score_gain" ~0.55), ducked under the voice, a riser into the twist and a soft impact on it
  ("cues": {"<scene>": "twist3"} -> mix.py), final mix -14 LUFS (ffmpeg loudnorm I=-14 TP=-1.5 at mux).
- FACEBOOK CAPTION: 3 short lines only: hook line; viewer question + "comment 👇" (in the post's language); 4-5 hashtags in that language + #ShiaVoice.
  No book citations in the caption (they stay in the episode's claims.md). No links.
- Layout: text only inside y 250-1450 and clear of the right 120 px; small "SHIA VOICE" header from 3 s; the last ~3 s carry the question,
  COMMENT / FOLLOW chips and a tomorrow chip over the moving 3D scene (no separate static end card).
- Template: the newest v2 episode (ep70 Najaf: the hidden grave, the hunt and the first dome is the newest (Topic 2, shrine: a bright hook rushing over Najaf's roofs to the gold dome (K.shrine); a blue night at the bare mound of al-Ghari with a faint glow under it, an Imam visiting as a small holyLight3D and two kneeling companions with a lantern; a golden-afternoon chase where the camera runs behind the hounds after a herd of gazelles (falcons above, riders far back) and on 'stop' the herd stands on the mound while the hounds pull up and turn back; a dusk scene that starts low beside the old man of Banu Asad (staff, stoop) facing the riders and cranes back behind them as a sanctuary dome of light (shieldDome, k ≤ .45) rises over the mound on 'safe'; a twist that pushes in on the lead rider under a black banner, flares a cold rim light on 'Harun al-Rashid!' and on 'one narration' raises the first dome (clayDome: red clay, green jar) on the mound; a blue-hour end orbiting the gold dome; BEATS {hookQ, stop, quote, safe, twist, dome} measured); ep69 Samarra: the golden dome that fell on 23 Muharram 1427 and was crowned with a Surat al-Fath band on 23 Muharram 1439 is the newest (Topic 1, shrine: a bright hook rushing over Samarra to the gold dome which BREAKS on 'dust' (shatterDome swapped in for askariShrine's shell via hideShell + breakable()); a golden-afternoon crane/orbit over the intact shrine with two light pillars (the two Imams) behind the dome; a cold dawn push-in from the empty court where the dome breaks on the beat after the '…' with a flash, thud and dust; a time-lapse rebuild (sky lerped dawn → noon → golden hour): rubble sinks, a brick dome rises inside a scaffold ring with workers on the roof, then the gold climbs it (gildDome); a twist orbiting close on the sunlit side of the dome while a lapis-and-gold inscription band (domeBand) lights round it, a big 'which day?', then '23 Muharram!' flares with sparkles + impact; a night end where dust rises from the court and becomes a seven-star cluster over the dome (dustToStars + starCluster: «أرادوها ثرى فأصبحت ثريا»); BEATS {hookFall, boom, rise, gold, band, ask, twist, star} measured; moods.json thud entries may name a beat); ep68 Allama al-Hilli at the Mongol court: the scholar who did not prostrate is the newest (Topic 2, scholar: a bright hook rushing low along the runner of a gold-lit audience hall (courtSet: palaceHall + king seated on the dais + two tugStandards + seated rows of scholars + courtiers bowed low) towards ONE upright figure walking to the dais; a crane down over the scholars to the king, CUT on 'call' to a Hilla madrasa court (hillaSet at x = 4000) with the Allama on the kursi; the walk up the runner, 'salam', then CUT on 'sit' to a low front view with him seated beside the king; the question in the hall, CUT on 'ans' to the early mosque of Madinah (the Prophet ﷺ as light only, people standing before him) and on 'sajda' rows bowed towards the qibla with a crane up; a twist that orbits the hall while lightArcs run from the Allama to the rows (debate), green banners rise and the hall flares on 'twist', then CUTS on 'coin' to a dark mint where one large mintCoin spins and its script lights gold while coins rain; blue-hour end orbiting a Najaf-type gold-domed shrine (his burial place); BEATS {call, salam, sit, ans, sajda, twist, coin} measured); ep67 al-Muhaqqiq al-Hilli and Shara'i al-Islam: "from the qibla… to the qibla" is the newest (Topic 1, scholar: a bright hook rushing over a Hilla madrasa court (hillaSet: brick arcades, tiled dome, squareMinaret, teaching circle round a kursi, the book on a rahl in the circle's opening) towards the glowing book; a golden flight over Hilla craning into the court, CUT on 'Shara'i' to four volumes sliding in by the kursi with a 0→12,000 counter; a guest (Tusi, dark silhouette) walking in through an arch while the teacher RISES on 'stopped the lesson' (sit → stand swap); a night qibla set (qiblaSet: Hilla's lamps, a straight ray of light (lightArc, width 2.2, lift 30) to the far qibla at z -1400 and a second ray leaning left) with red/green 'haram/wajib' chips stacked; a twist where the camera climbs along the rays and the Haram (haramZone + kaaba) lights round the far end so BOTH rays end inside it (rev = start of the answer, twist = its second half), then CUTS on 'Tusi fell silent' to the lamp-lit court at x = 4000 with the guest seated in the circle; blue-hour end orbit; BEATS {book, stop, cont, left, obj, waj, ask, rev, twist, silent} measured); ep66 Hisham ibn al-Hakam: the debate in the mosque of Basra is the newest (Topic 2, scholar: a bright hook rushing low across a 2nd-century-AH-style Basra mosque court (brick arcades, squareMinaret) to a teaching circle (seatedRing) round a kursi, the young debater kneeling at its edge in a warm glow; a golden-hour crane over the tents of Mina to a gathering before an open tent — the Imam as light at its head, stooped elders in two rows — where on 'lift' the young figure moves up to the place beside the light; a Friday crane from above the minaret into the court; four lights (eye, nose, ear, heart) over the circle with lightArcs into the heart on Amr's answer, then a crane-up on the argument and a big 'and people?'; a twist that CUTS on the '…' to Hisham seated beside Amr on the kursi, then CUTS on 'the Imam smiled' into a lamp-lit room (x = 4000) where two ancientScrolls unroll before the Imam's light and their script lights gold on 'Ibrahim'; blue-hour end orbiting the lamp-lit court; BEATS {lift, ask, heart, judge, arg, ask3, seat, imam, scrolls} measured); ep65 Samarra: the shrine of the two Askari Imams and the Abbasid caliph's inscription is the newest (Topic 1, shrine: a bright hook rushing over Samarra's roofs to the gold dome (askariShrine); a dusk orbit over the garrison quarter and the courtyard house with guards walking its walls and the two Imams as two lights in the court, which settle on 'buried'; a golden-morning orbit as the first brick shrine (earlyShrine) rises course by course with a '333 AH' title; the gold climbing the dome from the bottom up (gildDome: a clipped brick shell over the gold dome) with falling gold pieces and a 0→72,000 counter; and a twist that pushes in on the early shrine at dusk with a big 'who?' and CUTS on the '…' into a lamp-lit sardab (x = 4000) where an inscribed stone lights gold; blue-hour end orbiting the gold dome; BEATS {buried, build, gold0, gold1, twist} measured); ep64 al-Tabrisi and Majma' al-Bayan: a Shia tafsir praised by two Shaykhs of al-Azhar is the newest (Topic 2, scholar: a bright afternoon hook rushing across an al-Azhar-type court (keel-arched arcades, stone dome, three cairoMinarets) to the open tafsir glowing on a rahl; a golden-morning flight over Mashhad's gold-domed shrine (building only) craning down to a courtyard house whose window lights on 'here he was born'; a dusk road to the walled town of Sabzevar CUT on 'after sixty' into a lamp-lit study where a stooped old scholar sits before his open book; an orbit round the book where the four parts (reading, language, occasion, meaning) pop up as chips on the spoken words (BEATS parts[]), streams of light from both shelves flow into it on 'every school', and ten volumes (volumeRow) slide in on the name; a dusk flight over Cairo into the court where a printed ten-volume set stands by the rahl, and a twist where two seated scholars on kursis are lit and arcs of light run from each to the book; blue-hour end orbiting the Mashhad dome; BEATS {here, sixty, parts, school, name, print, twist} measured); ep63 Ibn Shahrashub and al-Manaqib: the caliph's robe for a Shia scholar is the newest (Topic 1, scholar: a bright hook rushing up the runner of the audience hall to a robe of honour (khila) glowing on its stand; a flight over misty green Mazandaran forest (forestTrees on the terrain height) cut on the Quran line into a room where a boy (small seated silhouette, h 1.2) sits before an open Quran whose script lights gold; a madrasa courtyard before a turquoise portal with two teachers on kursis and light arcs to the student (Shia teacher, then on 'Sunni teachers' the second arc); a dusk descent over Baghdad into a mosque court where the scholar preaches from a minbar and the crowd fills on 'famous' (crowd InstancedMesh .count grows); a twist in the audience hall where the robe descends onto its stand beside the scholar on 'robe of honour' with sparkles and an impact, then 'Rashid al-Din' lands; end in a lamp-lit study on the open Manaqib, CUT on the question to Aleppo at blue hour (hill + small shrine: Jabal al-Jawshan); BEATS {at8, sunni, fame, twist, title, ask} measured); ep62 Samarra, the garrison town: why two Imams are called al-Askari is the newest (Topic 2, shrine/sacred site: a bright hook over marching ranks and a tent camp with the spiral minaret, a city rising round the malwiya as columns march in, a dusk escort road with a tall light and a small light (father and infant son), a guarded house cut to the audience hall with Monday/Thursday chips, and a twist where the camp glows on 'al-Askar', two pillars of light rise from the house on 'al-Askari!', then the tents sink and the gold-domed shrine grows over the house; BEATS {hasan, cut3, askar, twist, grow} measured); ep61 Shahadat Imam al-Hadi: the night search and the poem is the newest (Topic 1, shahadat day: one story from al-Mas'udi — a torch-lit night hook where soldiers run at the courtyard house's door and it bursts open; a blue-hour crane from the spiral minaret down to the guarded house (Imam as light in the court); a palace audience hall (palaceHall) where two informers bow before the seated caliph; a bare room cut (x = -4000) with soldiers frozen in the doorway and the Imam's light before a prayer niche, an open Quran on pebbled sand (pebbleFloor); and a twist that starts in the feast hall (cups on trays, the Imam's light before the dais), CUTS on the poem to a mountain-top fortress guarded by torch-bearers (mountainFort) that breaks into dust leaving bare graves on the summit, then CUTS back as the caliph bows his head and his cup tips over (goblet); blue-hour end over the gold dome; BEATS {poem, graves, twist} measured); ep60 The Askari shrine, Samarra: Imam al-Hadi's house became his grave is the newest (Topic 2, shahadat-day shrine: golden-afternoon hook rushing low over Samarra's roofs to the great gold dome (askariShrine); a morning garrison quarter where the camera cranes down to a courtyard house's street door — the seller as a silhouette, the Imam as a soft light, the door opens; a night orbit over the house with guards (staff silhouettes) walking its walls, torches at the door and a 1→20 years counter; a dusk mourning street (crowd) rising over the wall to a green-covered bier in the court; and a twist that starts inside the lamp-lit room (one glowing grave, a second grave rises beside it on 'Imam Hasan Askari'), CUTS to the night street where pilgrims stand before the house's one lit grille window while a 254→328 AH counter runs, and on 'only a window!' the window flares and the camera pushes in; blue-hour end over the gold dome with a crowd in the court; BEATS {second, cut, twist} measured); ep59 al-Najashi and the science of narrators (Topic 1, scholar: golden-morning Baghdad hook flying along the river city towards a gold dome while loose manuscript leaves (paperDrift) blow past — the taunt «no predecessors, no authors»; a dusk scholar's room where his silhouette sits before a small scroll carrying the taunt's Arabic words; a night library aisle where lights (names) leave the shelves and stream into his open book while its leaf keeps turning and book piles grow; a close book shot with a gold glow on 'thiqa' and a cold grey wisp on 'weak'; and a twist where thousands of lights rise out of the finished book and fill the hall as the camera cranes back, with a 0→1,200+ counter; Samarra blue-hour end (malwiya + gold dome) teasing tomorrow; BEATS {s3a, s3b, twist, rel} measured); ep58 Imam al-Baqir's students: Zurara and Muhammad ibn Muslim (Topic 2, scholar: golden-morning hook where a river of small lights (hadith) pours out of the early-Madinah mosque over the roofs, two seated students before the Imam's light with light threads to each, a four-year sky time-lapse with a growing book pile and a 0→30,000 counter, a night room in Kufa where drifting lights fade outside then stream into Zurara's open book, and a twist in a crowded dusk courtyard where an arc of light runs from the Imam's light to Zurara and a dome of light closes over him; BEATS {thirty, quote, why, protect} measured); ep57 Wiladat Imam al-Baqir (Topic 1, wiladat day: one story — the Prophet's ﷺ salam carried by Jabir: a golden-morning hook where a light (the salam) streaks over early-Madinah roofs at a backward-flying camera, the Rajab crescent over the birth courtyard, the palm-roofed early mosque at midday where the light of the Prophet ﷺ sends a small light to young Jabir's chest, a time-lapse (sky uniforms lerped day → night → dusk) while old blind Jabir sits by a pillar with the light still on his chest, and a twist at dusk where the Imam's light enters through the door and the small light crosses to it and bursts; BEATS {baqir, call, found, salam} measured); ep56 Imam al-Baqir's grave in al-Baqi (Topic 2, wiladat-day shrine: golden-morning flight hook to the four graves with Imam al-Baqir's glowing, the new crescent of Rajab over early-Madinah mud houses tilting down to a courtyard lit from within (birth as light only), a night 'lineage' plain where pillars of light are joined by drawn arcs of light (Husayn → Zayn al-Abidin; Hasan → Fatima bint al-Hasan; both → al-Baqir, a V that meets), and a twist at al-Baqi where the graves light father-then-grandfather and an arc joins grandson to maternal grandfather; fixed-row name chips with dashed leader lines to projected anchors (pin(..., {fy})); BEATS {merge, father, nana} measured); ep55 al-Fadl ibn Shadhan of Nishapur (Topic 1, scholar: golden-hour Nishapur hook rushing to a turquoise portal, a sunlit study where book piles grow round a seated silhouette with a 0→180+ counter, the exile walk out of a walled city's gate at dusk, Samarra at night with the Imam as light only and a quote chip, and a twist where a light crosses the dark land from west to east and the whole city of Nishapur lights up around a Khurasan-type tomb; BEATS {quote, twist} measured); ep54 Bibi Fatima Masuma of Qom (Topic 2, shrine: golden-hour Qom hook sweeping in to the gold dome, a camel caravan leaving Madinah with her covered howdah lit from within, a dusk camp at Saveh, Musa ibn Khazraj leading the camel to his house with a 1→17 day counter and a light rising from the house, and a twist where the shrine, the city and a courtyard of students rise out of an empty field around one lit grave; BEATS days/twist measured); ep53 The demolition of al-Baqi (Topic 1, shrine history: ghost-dome hook over today's plain graves, the dome assembling piece by piece, pilgrims through the door into a lamp-lit hall with wooden caskets, domes falling in sequence, and a twist where the rebuilt dome falls again and the dust settles on the bare field; BEATS measured); ep52 Ali ibn Ibrahim al-Qummi (Topic 2, scholar: sunlit library-aisle hook rushing to a glowing manuscript, a teaching circle on a kursi in a Qom courtyard, the father's dusk journey Kufa → Qom with drifting parchment leaves, the tafsir lighting up gold on a rahl, and a twist that pulls back out of a green-lit tomb room into a bright modern shopping passage; TWIST_AT measured); ep51 Jannat al-Baqi (Topic 1, cemetery: hook flight over plain stone-marked graves, the walled field with the green-domed mosque to its west, the Prophet ﷺ as light at Uthman ibn Maz'un's grave and walking the moonlit graves, a twist where four graves light one by one as each Imam is named, with stacked name chips + leader lines to projected anchors; TWIST_AT / NAMES_AT / TOGETHER_AT measured; per-language GAP/HOLD in render.py); ep50 Sayyid Muhammad, Balad (Topic 2, shrine: palm-grove flight hook to a gold dome, Samarra night with the spiral minaret, a mourning-gathering twist where a hanging black cloth tears and a light rises through it; TEAR_AT / TWIST_AT measured beats); ep49 Bab al-Saghir (Topic 1, cemetery/shrine: graveyard flight hook, city gate, captives as a procession of light, cut-inside twist with 16 turbans + inscribed stone + name chips); ep48 Ibn Qulawayh (Topic 2, scholar + shrine twist); ep47 Shaykh al-Tusi is the newest Topic-1 scholar episode; ep44 first: Sayyid Murtada; ep46 Sayyida Ruqayya shrine adds the souq hook, mirror room + zarih and ruins + stone twist; ep45 Goharshad Mosque adds the exterior shrine-complex scene, a measured twist time
  `TWIST_AT` in render.py from silencedetect on the twist line, and cityscape `clear` zones so no houses stand inside a courtyard). Its render.py serves the repo over local HTTP (ES modules) and runs WebGL on
  SwiftShader: `python3 render.py <lang> <audio_dir> preview|full|thumb`. Preview 0.0/0.5/1.0/1.5 s and the busiest frames before a full render.

lib3d/sv3d.js pieces: makeStage (renderer + UnrealBloom + grade), camKeys, skyDome, stars, envFromSky, terrain, tiledFloor, dome, minaret,
archWall, arcade, shrine, lightShaft, godRays, lantern, particles, holyLight3D (the ONLY way a holy personality appears), silhouette
(featureless, dark; stand/sit/lie/bow; veil:true for a woman), bookshelf, library, scroll (letter with calligraphy), cityscape (riverside old city), tick,
calligraphyBand (abstract pseudo-script inscription band, reveal(u) lights it gold), blueMosque (Timurid iwan portal + turquoise dome + two minarets + arcades), coins (falling gold coins). (ep45)
ep46 (Sayyida Ruqayya, Damascus) adds: souq (covered market street: barrel-vault iron roof with holes dropping sun shafts, shopfronts, goods), sparkles (twinkling glints; userData.k(v) sets strength),
mirrorTex / mirrorMat (Persian aine-kari mirror mosaic), mirrorRoom (mirror-lined shrine room with arched niches, mirror dome, chandelier), zarih (silver lattice cage over a grave, gold cornice, green cover),
ruins (roofless broken walls with jagged tops, fallen blocks), inscribedStone (slab carved with abstract script; reveal(u) fills it with gold), smallShrine (white-stone shrine with mirror arches, gold dome, one minaret, courtyard),
stoneMat, whiteStone. ep46 render.py also takes STONE_AT / DATE_AT (measured beats inside the twist line) next to TWIST_AT.
ep47 (Shaykh al-Tusi) adds: fire (additive flame particles + embers + flickering light; userData.k(v) strength, keep size ~12 or the bloom whites out), smoke (dark rising puffs, normal blending; userData.k),
kursi (scholar's raised teaching chair with arch back and steps; userData.char(u) burns it dark). ep47 page has burningLibrary() (library aisle + arches + fires) and a twist scene where
fire takes the walls, then the shelves, then the chair (render.py HOUSE_AT / BOOKS_AT / TWIST_AT, measured with silencedetect -28dB d=0.05 on the twist line).
ep48 (Ibn Qulawayh, Kamil al-Ziyarat) adds: openBook (open manuscript on curved pages with abstract script; userData.reveal(u) gold glow, flutter(v) turns a leaf), rahl (X book stand),
twinShrine (Kadhimiya-type: two gold domes on one tiled hall, four minarets, gold iwan, arcaded court; userData.domes x offsets, domeTop), crowd (thousands of featureless figures as ONE InstancedMesh; v = walking speed, clear zones),
bier (green-covered funeral bier on poles). ep48 page has a PROJ/project() helper that pins 2D chips to 3D anchors (call it inside update; it refreshes matrices), and a twist that CUTS
from the exterior to a second set placed far away in the same scene (x=4000) instead of building a new scene. render.py: TWIST_AT / FEET_AT / NUM_AT measured beats and a "beside4" cue
(impact 1.22 s after the cut, on the words that land the twist) for mix.py.
ep49 (Bab al-Saghir, Damascus) adds: graveyard (old cemetery: instanced rounded headstones + raised cenotaphs spread over the field, lanes/clear zones kept free, dusty ground),
qubba (small white domed tomb with a green-lit arched door; domeCol or gold), cityWall (crenellated old city wall, small arched gate at x=0, flanking towers),
turbans (n small turbans on a green platform — symbols, never people; userData.light(u) lights them one by one; inside a zarih put them just above its cover, y ≈ .45 h),
lightProcession (a family shown ONLY as a line of soft lights moving along -z with motes and a travelling light). ep49 render.py takes TWIST_AT / STONE_AT / NAMES_AT;
scene 4's interior uses a per-frame opt object (exposure drops to ~.55 inside the mirror room so the lit turbans don't white out).
ep50 (Sayyid Muhammad ibn al-Imam al-Hadi, Balad) adds: palmGrove (date-palm orchard, merged trunks + fronds; clear zones), canal (S-curved water ribbon with banks and glints: the Dujayl canal, or a wide river with w=60),
malwiya (Samarra-type spiral minaret: tapering core + external ramp), rug (original medallion carpet), tornCloth (hanging black mourning cloth; userData.tear(u) parts it along a jagged seam with a light line — symbolic grief, never on a figure).
ep50 page: baladBase() (smallShrine + palms + canal + road + lanterns), a room set built from arcades + rug + seated silhouettes in a ring; render.py TEAR_AT / TWIST_AT (silencedetect on the twist line).
Arabic at rate +0% ran 49 s for 64 words on ep50 (over budget): keep Arabic to ~55-58 words. Urdu «دجیل» (not «دُجَیل») and «تفسیر قُمی» read best (lexicon); Arabic «سَبُعَ الدُّجَيْل» is heard right in a full line.
Urdu «فضہ» is heard as "Fizza" only without the izafat («حضرت فضہ», not «جنابِ فضہ»); Arabic «فِضَّةُ» (not «فِضّة»), «مُظاهِر» with tashkeel (lexicon).
Arabic names: «الطوسي/طوس» are misread by Hamed unless written «الشَّيْخُ الطُّوسيّ» and «مِن مَدِينَةِ طُوس» (lexicon); a "…" inside a line gives a ~1 s pause exactly where it is written.

ep51 (Jannat al-Baqi) adds: stoneMounds (al-Baqi today: low earth mounds marked by small rough stones, instanced; lanes along x or z), greenDomeMosque (white arcaded Madinah-type mosque, green dome, five minarets; lampCol dims the minaret lamps by day),
fourGraves (four plain graves side by side in a low kerb; userData.light(i, u), userData.anchors for chips; keep the glow low or the bloom whites out at close range), thornTrees (gharqad-like scrub), lowWall (perimeter wall with a gate gap).
ep51 page: baqiBase() (field + four graves + wall + mosque to the west + city); captions draw ﷺ in Amiri at .9 size (Nastaliq's ﷺ glyph is huge); chips containing ﷺ use font 'bold 44px Amiri'.
Arabic «رسولُ الله ﷺ» adds ~2.5 s of spoken salawat: budget for it (ep51 Arabic ran 47.4 s of voice for 61 words, so GAP .2 / HOLD 1.0 kept it at 49.7 s).
Urdu: «مشرق» at the end of a phrase is heard "mashk" unless written «مَشرِق» (lexicon); «امام صادق۔» before a full stop is heard "Sad" — «امام جعفر صادق،» followed by more words is heard right.

ep52 (Ali ibn Ibrahim al-Qummi) adds: mallPassage (bright two-storey covered shopping passage: glass shopfronts with abstract light boxes, no names/brands, gallery + glass rail, glass skylight vault, ceiling lamps;
door:{side,z} leaves a ground bay open as a tiled gold-trimmed arched doorway), tombChamber (small mirror-lit tomb room around a zarih, open side +x; userData.glow(u)). Keep the mall's emissives low (shops .5, skylight .18)
and drop bloom to ~.2 inside it, or the whole frame washes out white. ep52 page: qomBase() (gold-domed smallShrine + extra minaret + city) for Qom.
Urdu «قم» plain is heard right in «کوفہ سے قم آئے» (Whisper sometimes writes «کم»; «قُم»/«قُمّ» are worse: "qaam"). Arabic «الكوفة» is clipped to "al-Kaffa" unless fully voweled: «جاءَ مِنَ الكُوفَةِ إلى قُمّ», «الكُوفِيِّين» (lexicon).

ep53 (The demolition of al-Baqi) adds: baqiMausoleum (original model of the historic tomb over the Imams of al-Baqi: white square hall with two arched doors N/S, cornice, octagonal drum
with windows, tall white dome + finial; every panel/slice is a piece, so userData.fall(u) throws them outward with a rubble mound + dust (run u 1 → 0 to REBUILD it), clear(v) sinks the
rubble away to the bare field, lamp(v) lights the interior; ghost:true = faint additive gold outline, ghostA(a), keep it subtle or a bright day washes out), woodenCasket (carved wooden sanduq
with green cloth; userData.anchor for chips). ep53 page: baqiToday() (today's field, = ep51 baqiBase) and baqiOld() (pre-1926 field: terrain, mounds, thorn trees, the main mausoleum + six
smaller domed tombs that can fall in sequence, old town). White walls blow out in direct sun: light them from the side/back (sun behind the camera's subject), exposure ~.78–.8, bloom ~.26–.3.
A camera inside the hall needs exposure ~.62. render.py takes BEATS {inside, s3, s4, now} (silencedetect -28dB d=.12) and writes cfg "twist4" for the mix cue.
Arabic: «مِن قُمّ» alone is heard "minkum" — write «مِن مَدِينَةِ قُمّ»; «ولم تُبنَ» is heard "lan tubna" — rephrase («وما زالت بلا قُبّةٍ»).

ep54 (Bibi Fatima Masuma, Qom) adds: camel (stylised, featureless; userData.walk(ph), saddleY), howdah (covered litter; userData.glow(u, t) lights it from within — the ONLY way a
holy woman travelling is shown: never a figure), tent (open-front desert tent; userData.glow(u)). ep54 page: caravan() (escort silhouette + rope + camels, the 2nd carries the howdah),
qomBase() returns {sh, m2, cs, lans}; the twist "grows" the shrine pieces (sh.userData.body/court/dome/minaret) and the cityscape by scale.y 0→1 and fades in a crowd of students.
render.py BEATS {days, twist} (silencedetect -28dB d=.12). Don't point the camera into the sun on bright scenes (haze whites out): sun behind/side of the camera, hemi ~.95, fog ≤ .0012.
A day counter needs Urdu/Arabic digits: map 0-9 to U+06F0 / U+0660 (toLocaleString('ur-PK') gives Latin digits).
Narration: «ساوہ» / «ساوة» and «موسیٰ بن خزرج» / «موسى بنُ الخزرجِ» are heard right as written in full lines (lex test: Arabic «ساوَه» is the safest variant if needed); «معصومہ» is heard "Masuma".

ep55 (al-Fadl ibn Shadhan, Nishapur) adds: lightComet (a travelling light with a fading trail; userData.at(x,y,z) each frame, k(v) strength — a symbol of words/news travelling, never a person),
bookPile (books stacked in leaning columns; userData.grow(u) drops them in bottom-up, for "N books" counters), khurasanTomb (original octagonal brick-and-tile tomb with an iwan on every face,
calligraphy band, ribbed turquoise dome; userData.glow(u) lights the iwans). ep55 page: nishapurBase() (blueMosque + city + plain); the twist lights a whole city by fading in a wide
low particles field of warm lamps + godRays + a big flood light (camera keeps ≥60 m above the cityscape roofs, or the boxes fill the frame). A follow-camera for a moving light: put the camera
at light + offset and lookAt the light itself (lookAt light + x pushes it out of the 9:16 frame). render.py BEATS {quote, twist} (silencedetect -28dB d=.12).
Narration: Arabic «رَحِمَ اللهُ الفَضل» at the END of a line is heard "al-Fadwa" (any tashkeel); put the quote first («رَحِمَ اللهُ الفَضلَ»، قالها ...) and it is heard right.
Urdu «امام حسن عسکری» is spoken right (Whisper writes «اسکری»/«اکری»); «فضل بن شاذان» is heard "Shazan" (fine), «نیشاپور» plain is best.

ep56 (Imam al-Baqir's grave in al-Baqi) adds: crescent (thin new-month crescent sprite with earthshine + halo; put it ~800 away near the sunset point; userData.k(v)),
mudHouses (early-Madinah flat-roofed mud-brick houses with courts and protruding roof beams, instanced; clear zones; userData.lots), lightArc (a bond/lineage drawn as a glowing
arc between two points: userData.set(a, b, lift), userData.draw(u) grows it with a bright head). ep56 page: lineageSet() (night plain, palms, far mud houses, five holyLight3D pillars
A-E + four arcs) reused by two scenes; pin(name, label, a, {fy}) puts a chip in a fixed row with a dashed leader line to its 3D anchor (chips never overlap when anchors bunch up).
For a wiladat-day shrine topic that repeats a place already covered (al-Baqi: ep51/ep53), find a new angle tied to the person (here: buried beside his maternal grandfather).
Narration: Urdu «محمد باقر», «زین العابدین», «حسنی بھی… حسینی بھی», «نانا» are heard right as written; Arabic «حسنيٌّ وحسينيّ», «جدِّه لأمِّه» fine; Urdu ran 44.5 s of voice for ~90 words (48 s total) — keep Urdu ≤ 85 words.

ep57 (Wiladat Imam al-Baqir: Jabir and the Prophet's salam) adds: earlyMosque (original model of the Prophet's mosque in early Madinah: mud-brick enclosure with door gaps, a shaded
prayer area of palm-trunk pillars + beams + palm-frond thatch with gaps, sun shafts (userData.k(v)), palm mats; userData.roofY / shade {z0, z1} / pillars), and silhouette({staff, stoop})
for an old man with a walking staff (featureless, sit or stand). ep57 page: skyScene() keeps s.userData.sky/sun/hemi/stars so a scene can run a time-lapse by lerping the sky uniforms;
text() and captions draw ﷺ in Amiri inside Urdu Nastaliq lines (also in big hook text); lightComet used small (size .5–.7) as "a greeting/salam" carried by a person.
Camera inside the palm-roofed mosque: keep it in a gap between pillar columns (x = ±2.6 + k·5.25) or the pillars block the shot, and stay below roofY (3.8); a holyLight3D at
2–4 m fills the frame: dim it (update k ≈ .6), bloom ≈ .32, exposure ≈ .8.
Narration: Urdu «یا باقرَ العلم» is voiced as «یا باقرُ العلم» (lexicon; heard "Ya Baqir al-ilm"); «بوڑھے» is transcribed «بولے» by Whisper (sounds fine). Arabic: «شاخَ» / «كُفَّ بصرُه» / «وجدَه»
are misheard — «كَبُرَ … وعَمِيَ», «وَجَدَهُ» are heard right. Each «رسول الله ﷺ» costs ~2.5 s in Arabic: in a hook use «النبيُّ ﷺ» (no spoken salawat) to keep the hook short and Arabic under 50 s.

ep58 (Imam al-Baqir's students: Zurara and Muhammad ibn Muslim) adds: hadithStream (many small lights flowing along a CatmullRom path: userData.set(points), flow(t, {u0, u1, spread, speed})
fills only u0..u1 of the path, k(v); knowledge/hadith carried — a symbol, never a person; point size is capped at 22 px so a mote near the camera doesn't bloom into a blob),
shieldDome (fresnel half-sphere of light + ground ring + glow; userData.k(v) grows it with a small overshoot — "protection" shown as light; keep its glow low or the figure inside whites out).
ep58 page: a Kufa room set (arcade walls + roof + rug, open to the night, silhouette over an openBook on the floor — a flat book reads better than one on a rahl), a crowd courtyard
(crowd clear zones around the Imam's light and the protected figure; put the camera ≥3.2 m high there or the front heads block the twist).
Narration: Urdu «زرارہ» plain is heard right ("زرارہ اور", "زرارہ پر"), but «زرارہ نہ ہوتے» is heard "ذرا رہنا ہوتے" and «زُرارہ» "زارا رہ" in full lines: rephrase («زرارہ کے بغیر»).
Arabic «تلميذانِ» is heard "في الميذان" (use «اثنانِ من تلاميذِ…»), «يَذُمُّ» is heard "يذهب" («يَعِيبُ» is heard right, and is Kashshi's own word), «سامرّاء» at the end of a line is clipped to "سامر" in every spelling.
Arabic ran 46.5 s of voice for 61 words (GAP .18 / HOLD 1.0 → ~49 s).

ep59 (al-Najashi) adds: paperDrift (loose parchment leaves with abstract script blowing on a wind vector through a wrap-around box, fluttering; userData.k(v) fades; size ~2.5 for a city flight,
~.35 inside a room — bigger leaves near the camera fill the frame). ep59 page: roomSet() (scholar's room, open to +z) and libSet() (night library aisle + brick arches + desk corner at DZ = -46 with
rug, silhouette, openBook, two bookPiles) reused by three scenes. K.scroll's rolls/knobs are fixed size: build it big (w 3.1) and scale the group (.2) for a small scroll, or the knobs swamp it.
cityscape's river runs along z at x ≈ 60·sin(.004 z), ~90 wide: fly the camera at x ≈ 150 along the bank, or the frame is half flat water. Library scenes need hemi ~.95 + lanterns 30 or the shelves vanish;
a point light near an open page whites it out (keep ≤ 2.5 at < 1 m). Narration: Urdu «ثقہ… یا ضعیف» is heard "سکا آزائیف" — «یہ ثقہ ہے… یہ ضعیف» is heard right;
Arabic «أمسكَ القلم» is heard "أنسك" («أخذَ القلم» is right), «ثِقَةٌ… أو ضَعِيف» fully voweled is heard right; «النجاشيّ», «نجاشی», «لا سلفَ لكم ولا مُصنِّف» are right as written.
Urdu ran 41.8 s of voice for ~84 words, Arabic 43.7 s for 62 words (GAP .3/.18, HOLD 1.6/1.0 → ~45-46 s).

ep60 (The Askari shrine, Samarra: Imam al-Hadi's house became his grave) adds: courtyardHouse (original modest Abbasid-era house: mud-brick walls round an open court, arched street door
with two leaves — userData.open(u) — a roofed back room with a doorway onto the court (userData.roomDoor, roomZ, roomD), parapets, beam ends, and a grilleWindow on the back room's street
side (userData.window, anchors {door, room, window, court})), grilleWindow (framed iron-grille window with a light behind it; userData.glow(u) — the pilgrims' window over a grave),
plainGrave (plain raised grave with a rounded top, optional green cloth; userData.light(u) soft glow + thin beam, anchor), askariShrine (original model in the manner of the Samarra shrine:
square tiled hall, gold-framed iwan, one very large gold dome on a tall tiled drum, two gold-clad minarets, arcaded court; userData.dome/domeTop/S). ep60 page: samarraQuarter() (terrain +
mudHouses + courtyardHouse + street + palms + malwiya) reused by four scenes; tombSet() at x = 4000 for the cut inside the room. Keep the room door plane's emissive ≤ .1 (it reads as a flat
pale board otherwise) and plainGrave's emissive low (.1) or the green cloth turns yellow. Camera over a house: stay ≥ 1.5 m above the parapet line or the wall fills the frame.
Narration: Arabic «سامرّاء/سامرّاءَ» is heard "sam al-ra'" anywhere in a line — the lexicon maps it to «سامرّا» (heard "Samarra"); «نصرانيّ» after «سامرّا» was heard "نصرامي" — «مسيحيّ» is heard right.
Urdu «سامرا», «مسیحی», «نظربند», «امام حسن عسکری» are fine as written. Urdu ran 42.9 s of voice for 101 words, Arabic 45.3 s for 65 words (→ ~46 / ~47 s).

ep61 (Shahadat Imam al-Hadi: the night search and the poem) adds: pebbleFloor (bare sand floor with instanced pebbles — "no carpet, only sand and pebbles"), goblet (metal cup on a stem;
userData.tip(u) tips it onto its side, spill(u) grows a dark pool), palaceHall (original Abbasid-style audience hall: marble-tiled floor + runner rug, arcades on both sides, calligraphy bands, raised dais
with cushion under a gold-trimmed tiled arch and hanging cloth, chained lanterns; open to +z; userData.dais {y, z}, lamps), mountainFort (rocky peak with a stone fortress on the summit: walls, round
towers, crenellations, keep, torches, staff-guards; userData.top, torches, guards, crumble(u) throws every block outward and sinks it in dust — the poem's "guarded on the mountain tops" image).
ep61 page: soldiers(s, n) (staff silhouettes whose torches follow them; place(i, x, y, z, ry, t, run)), palaceSet() at x = 4000 and the bare room at x = -4000, both indoors (no sky needed); the
mountain stays at the origin under the sky. A holyLight3D within ~4 m of the camera whites out the frame: update k ≈ .6–.7, bloom ≈ .3, and never dolly the camera through it (go round the side).
Narration: Urdu «متوکل» plain is heard right in full lines (lex test: plain and «متوککل» best; «مُتَوَکِّل» is mangled); «مسعودی» is fine. Arabic «الإمامِ الهادي» alone was heard "الإيمان الهادي" —
«الإمامِ عليٍّ الهادي» is right. First voicing ran 50 s (Urdu ~107 words) / 51 s (Arabic ~70 words): cut to ~95 Urdu / ~60 Arabic words → 46.6 / 48.1 s of voice, GAP .2/.12, HOLD 1.3/.9 → ~49 / ~50 s.

ep62 (Imam al-Hadi's and Imam al-Askari's houses: Samarra, the garrison town "al-'Askar") adds: ranks (soldiers in formation with spears as ONE InstancedMesh; update(t, v) marches
them along -z — call it in the scene's update AFTER K.tick, which resets v to 0), banner (pole + vertex-waving cloth flag), armyCamp (garrison camp: rows of dark tents, banners at the
street heads, fire pits; clear zones in the camp's own coordinates; userData.glow(u) lights the tents, tents[] can be sunk by scale.y). ep62 page: the twist grows askariShrine over the
courtyard house (scale y .02→1) while the camp's tents sink; two holyLight3D (h 9) rise from the house on the twist (the two Imams as light only). A one-year-old Imam travelling with his
father = a small holyLight3D (h 1.1) beside the tall one. render.py TRIM (per language) cuts the ~.9 s of silence edge-tts leaves after each line (Arabic .45) to stay under 50 s.
Narration: Arabic «مُعَسكَر» loses its "mu" («اسمُ مُعَسكَر» heard "ism 'askar"); «بنى المعتصمُ سامرّاءَ لجيشِه» heard "bal … Samar" — keep «بنى الخليفةُ المعتصمُ مدينةَ سامرّاءَ، لجيشِه»;
«بالعسكريَّين» right in every spelling; Urdu «معتصم», «عسکر», «عسکری», «چھاؤنی» right. Urdu 45.8 s of voice for ~100 words; Arabic 48.9 s for ~62 words (TRIM .45 → ~47.7 s).

ep63 (Ibn Shahrashub: the caliph's robe of honour) adds: khila (robe of honour on a wooden T-stand: original kaftan outline, damask field, gold-embroidered borders;
userData.robe can be lowered onto the stand, glow(u) lights the embroidery — keep glow ≤ .5 and a dark base ('#560c18') under hall lights or it washes out peach), minbar (stepped wooden
pulpit with lattice side panels, foot gate and domed canopy; userData.top = speaker's spot), forestTrees (instanced broadleaf forest on a terrain height function y(x, z): Caspian/Mazandaran
hills — the page's mzY() repeats terrain()'s formula), hill (rounded rocky hill for a hilltop shrine; userData.top). ep63 page: hallScene() (palaceHall lit for daytime, reused by the hook
and the twist). A crowd that "grows" = crowd InstancedMesh with .count raised over time.
Narration: Urdu «ابنِ شہر آشوب», «مازندران», «رشید الدین» are right; «زمخشری» → «زَمَخشری» and «خلیفہ مقتفی» → «خلیفہ مقتَفی» (lexicon); «خلعت» is transcribed «خلط» in every spelling
(plain is closest). Arabic «خِلعةً» alone is heard "خلع" — «خِلْعَةً فاخِرَة» is right; «مازَنْدَران», «المُقْتَفِي», «كالزَّمَخْشَرِيّ» fine; «المناقب» before a comma is transcribed "المناقد" in every
spelling. Urdu 45.6 s of voice for ~88 words; Arabic 50.9 s for ~58 words — TRIM .55 → ~49.2 s.

ep64 (al-Tabrisi, Majma' al-Bayan) adds: cairoMinaret (original Mamluk-type Cairo minaret: square stone base with string courses and a stepped cornice, octagonal middle storey on a
balcony, round upper storey, open eight-column pavilion round a lamp, bulb top; userData.lamp — dim its emissiveIntensity by day), volumeRow (n bound volumes standing upright in a row, gilt
spine bands and title panels facing +z; userData.grow(u) slides them in one by one, glow(v) lights the gilt — "a ten-volume work"). ep64 page: azharSet() (court + arcades + dome + three
cairoMinarets + Nile city + rug/rahl/openBook) reused by the hook and the twist; mashhadSet() (K.shrine gold dome + city + courtyardHouse with mudHouses round it) by scenes 1 and 5;
studySet(s, x0) by scenes 2 and 3; overlay parts chips timed to measured word starts (BEATS parts[]). A white-stone court in daylight washes out into haze: tint the stone (#cbb894),
floor ≤ #c4b494, bloom ≤ .2, exposure ~.75; never start a camera outside an arcade you then fly through. Two seated figures flanking a book must sit within ±2 m of it, or a
9:16 frame (horizontal half-angle ~14° at fov 50) needs the camera ≥ 9 m back.
Narration: Urdu «مجمع البیان» is heard "مجمع اور بیان" — «مجمع ال بیان» is right (lexicon); «قراءت» is heard "قراکت" — «قرات» is right (lexicon); «طبرسی» (Whisper writes «تبرسی»), «سبزوار»,
«الازہر», «ساٹھ برس» are fine. Arabic «الطَّبْرِسيّ», «سَبزوار», «مجمعَ البيان», «شيخانِ للأزهر» are right; «شيعيٌّ» in the hook is clearer as «شِيعِيٌّ» (lexicon); «الشابّ» at the end of a line is
clipped to "الشب" — name the person instead («هشامُ بنُ الحَكَم»). Urdu lines also end with ~.9 s of edge-tts silence: TRIM .45 for both languages. Urdu 46.7 s of voice for ~101 words,
Arabic 46.8 s for ~63 words (→ ~46.5 / ~45.7 s).

ep65 (Samarra: the builders of the Askari shrine) adds: gildDome (a plain brick shell with the SAME r/h/drumH/onion as a gold dome, clipped by a rising
plane — userData.gild(u) reveals the gold from the bottom up, a glowing ring rides the line; the page must set ST.R.localClippingEnabled = true; for
askariShrine({domeR: 12}) use gildDome({r: 12, h: 18, drumH: 11.4, onion: 1.06}) at sh.userData.dome.position, added to the shrine group), earlyShrine
(original 4th-century-AH-style brick shrine: square hall with blind arches, arched door, parapet, low drum and plain brick dome; userData.grow(u) raises
walls then dome with dust), sardab (vaulted cellar with steps down from +z, barrel vault, side arcades, back wall with a frame for an inscribedStone at
z = -d/2 + .14, y ≈ 1.9; lamps). Lesson: never set .side on a material shared with other meshes (stoneMat is per call — the vault needs its own,
or the back wall goes black). ep65 page: samarraQuarter({house:false}) for scenes without the courtyard house.
Angle rule: when a shrine already has episodes (Samarra: ep60, ep62) and a later calendar row takes the obvious hook (Dec 16: the 2006 bombing),
tell the shrine through its builders/inscriptions instead.
Narration: Arabic «يُخلِّدُ ذِكرَه» is heard «فكرة» — «يُخَلِّدُ ذِكْرَهُ» (lexicon). Urdu «محقق حلی» is transcribed «محقق خلو»/«محق کھولی» in every spelling
(lexicon «محقق ہلّی» best); keep it off the end of a line. «ناصر الدولہ», «حمدانی», «الناصر», «سرداب», «کتبہ» (Whisper: «قطبہ») fine; Arabic «ناصرُ الدولةِ الحَمْدانيّ»,
«الناصرُ لدينِ الله» right. Urdu 45.4 s of voice for ~99 words; Arabic 50.3 s for ~69 words (TRIM .45 → ~49 s): keep Arabic ≤ 65 words.

ep66 (Hisham ibn al-Hakam) adds: squareMinaret (early Iraqi square brick minaret in three stages + lantern; userData.lamp, top), seatedRing (a teaching circle/halqa:
rows of seated featureless figures facing a centre as ONE InstancedMesh; gap [angle, width] leaves an opening for the kursi; count(u)), ancientScroll (a sahifa: parchment between
two wooden rollers, abstract script; unroll(u), reveal(u) gold — a darker parchment ('#a8885c') keeps the gold script readable under lamps). ep66 page: basraSet() (court + arcades +
prayer hall + minaret + kursi with the teacher + seatedRing + standing crowd behind + the young debater kneeling 'in a corner' with a glow sprite) reused by five scenes.
Dialogue lines: edge-tts leaves ~1-1.7 s of silence after each segment, so a line with two quoted voices ran 13 s; squeeze internal silences > .5 s to .35 s in the downloaded wavs
before rendering (ep66: 7.8 → 6.1 s and 10.8 → 8.1 s) and update sv_info durs. Never put a lone "." between two [[...]] segments (edge-tts NoAudioReceived).
Narration: Urdu «عمرو بن عبید», «عمرو خاموش» right as written; «ہشام» is transcribed «حشام» and «اور ہشام» «ہر شام» (sounds fine). Arabic «سألَ هشامٌ عمرَو…» is heard «سأله شام» —
write the accusative «عَمْرًا بنَ عُبَيْدٍ» (grammatical and heard right); «فسكتَ عمرو» right; «المناظرة» is transcribed «المنافرة» in every spelling (lexicon keeps «المُنَاظَرَةِ»).
Urdu 45.1 s of voice for ~97 words; Arabic 46.2 s for ~66 words after squeezing.

ep67 (al-Muhaqqiq al-Hilli: Tusi in his lesson, "from the qibla… to the qibla") adds: kaaba (plain black cube with gold band and door, a far-away direction marker only; userData.top),
haramZone (the sacred precinct as a wide soft golden ellipse on the ground round a centre, reaching further to -x by kL, dashed outline, glow pillar; drawn with depthTest off so
hilly terrain never cuts it; userData.k(v)). squeeze.py (repo root): `[KEEP=.35] python3 squeeze.py <audio_dir> <lang> [lines]` shortens every internal pause > .5 s to KEEP
(originals kept as *.orig.wav, sv_info durs updated, pauses printed for measuring beats) — use it on dialogue lines only and KEEP=.65 on the twist line so its "…" still breathes.
First voicing ran 55 s (Urdu ~103 words) / 59 s (Arabic ~69 words incl. dialogue): cut to ~95 / ~60 words and squeezed lines 2-4 → 45.4 / 46.7 s of voice (~45 s final).
Narration: Urdu «حلہ، عراق» at a line start is swallowed (Whisper drops it; «حِلّہ» → "نلوہ") — «شہر حلہ» is heard best, or keep the place on screen only; «شرائع الاسلام» (Whisper:
«شراء الاسلام»), «نصیر الدین طوسی» («توسی»), «محقق» plain (vowelled «مُحقِّق» is mangled), «بائیں مڑیں» (Whisper «باہی موڑے») fine as written. Arabic «مدينةُ الحِلّة», «شرائعُ الإسلام»,
«التياسرُ منها إليها» heard right; «نصيرُ الدِّينِ الطُّوسيّ» is transcribed «الطوصي/التوسي» in every spelling (sounds right); «قبّةُ سامرّاءَ الذهبيّة» still clipped to «سامر».

ep68 (Allama al-Hilli at Oljeitu's court) adds: mintCoin (one large struck coin, original design with abstract pseudo-script rings and cartouche — never a copy of a real coin;
userData.spin(a), reveal(u) lights the script gold; pair it with coins() raining behind), tugStandard (steppe-style standard: pole, gilt trident finial, ring of dark horsehair
tassels, small pennant; userData.update(t) sways it — for Ilkhanid/Mongol courts and camps). ep68 page: courtSet(s, {bg}) (palaceHall court: king on the dais, tugStandards, guards,
two seated rows of scholars per side, bowed courtiers, the Allama standing/seated; placeAl/seatAl) reused by four scenes; bg:false when the scene also has a sky set at x = 4000.
Camera inside earlyMosque: x = HX ± 5.2 (a gap between pillar columns), y ≤ 3.3; a holyLight3D (h 3.4) in its shade reads as a glow behind the people at exposure ~.7.
Story rule: the Oljeitu divorce / "two just witnesses" story is not in WikiShia or al-islam.org (only an unsourced forum post); tell the court scene from WikiShia
(Rayhanat al-adab ← Majlisi) and attribute the conversion as "the famous narration". Leave out the shoes explanation (it mocks the founders of the Sunni schools).
Narration: Urdu «اولجایتو» (Whisper «اور لجیتوں», sounds right; «اُلجایتو»/«اولجائیتو»/«اول جائتو» no better), «علامہ حلی» → lexicon «علامہ ہلّی» (Whisper «حلو»), «مناظرہ»,
«مشہور روایت», «سکوں» fine; Arabic «أولجايتو» heard "Aljayt-u" in every spelling (fine), «العلّامةَ الحِلّيّ» right inside a full line, «شيعيًّا», «النقود» fine.
Urdu 46.2 s of voice for ~97 words, Arabic 47.9 s for ~63 words after squeezing the dialogue line (squeeze.py, line 3).

ep69 (Samarra: the 2006 bombing of the dome and its rebuilding) adds: shatterDome (gold onion shell cut into nA x nB curved lathe pieces + finial; userData.fall(u) throws them out and down
onto groundAt(x, z) with spin, a flash, a dust cloud (smoke, size ~900) and a rubble mound — building damage only, never people), hideShell(dm) (hides a dome()'s shell + finial, keeps the drum;
set the drum material DoubleSide and lay a dark disk on the roof so the open drum reads as broken), domeBand (lapis/gold ring inscription of abstract script round a dome, 72 panels;
reveal(u) lights it panel by panel; put it at r = domeR·onion, y = drumH + h·.2), starCluster (seven-star Pleiades-like cluster; k(v)), dustToStars (motes fly on quadratic paths from a dust
cloud to a star cluster, dust colour → star white; set(u)). mix.py: "thud": [[scene, "beatName"]] puts the thud at cfg.beats[beatName] (per language) instead of a fraction.
Camera: an orbit round askariShrine must keep clear of the minarets (they stand at angle ±.64 rad from +z, radius ~24): orbit the sides (|a| 1.0–1.8) and keep the sun on the camera's side or the gold goes brown.
Angle rule kept: no perpetrators, no casualty figures, no aftermath politics — the building only. Source of the twist: askarian.iq (the shrine), 14 Oct 2017 = 23 Muharram 1439.
Narration: Urdu «تئیس محرم» at the START of a line is heard "تیس"/"24" by Whisper (and «محرم کی تئیس تاریخ» "تیس") — «پھر آئی تئیس محرم، چودہ سو ستائیس ہجری» and «اسی تئیس محرم کو»
are heard right (a word before the number). Urdu «ابنِ طاؤس» (lexicon) 1.0; Arabic «السَّيِّدُ ابْنُ طاوُوسٍ» best (lexicon); «ذهبيّة» is transcribed «فهبية» in every spelling (sounds right);
«ثَرى… فصارت ثُرَيّا» transcribed «ثرر… ثرية» (fine). Urdu 46.3 s of voice for ~90 words; Arabic 49.6 s for ~66 words (TRIM .45 → ~45.6 / ~48.4 s).

ep70 (Najaf: the hidden grave, the hunt and the first dome) adds: quadruped (internal builder: stylised featureless animal from primitives, head to -z, userData.run(ph, amp) bounding gallop),
gazelle, hound, horseRider (horse + seated dark rider; a black banner can be added to the group), falcon (userData.flap(ph)), clayDome (the first small domed building over a grave as the
narration describes it: mud-brick room + arched door, red-clay dome, green glazed jar on top; grow(u) walls → dome → jar with dust, glow(u) lights the door). ep70 page: desertSet() (flat desert,
a K.hill 'tell' at the origin (MR 12, MH 3, flat .35) with moundY(x, z) to stand animals on it, far Kufa + palms), herd(), riders(). A chase reads in 9:16 only from BEHIND the chasers
(camera at pack - 21 m, y 2.3, looking ahead), not from the side (the pack is too wide). Angle rule: the Harun hunt story is contested (Iranica: 'popular legend'; the shrine's Haydariyya
library says Imam al-Sadiq marked the grave earlier and Harun only enclosed it): attribute the hunt to al-Mufid's al-Irshad and the first dome to 'one narration' (Ibn Tawus, Farhat al-Ghari).
wikishia.net / shiaonlinelibrary / hadith.net cannot be read by the fetch tools (robots); haydarya.com (the shrine library) and al-islam.org can.
Narration: Urdu «بوڑھا» is transcribed «بولا» (sounds fine), «ہارون رشید» → «حارون», «کاظم» → «قازم» (Whisper; sound right). Arabic «أَمِن» at the end of a line is heard «أم؟» — «كانَ آمِناً» is right;
«قُبّة.» at the end of a line is clipped («قبض») — «بنى قُبّةً عليه» is right; «علِّقوا، وتابعوا» lost the waw — keep «اكتبوا في التعليقات، وتابعوا»; «الإمامَ موسى الكاظِم» is heard right.
Squeezed: line 3 (dialogue, KEEP .35), lines 0/2/4 (KEEP .65), Arabic line 5 (KEEP .5). Urdu 45.1 s of voice for ~100 words; Arabic 46.7 s for ~68 words (→ 45.0 / 45.6 s).

Hard rules
- Never show the face or hands of the Prophet, the Ahlul Bayt or any holy personality: they appear only as light (`holyLight`).
- Other people are dark silhouettes with no features. Nothing graphic.
- Shia perspective, factual tone, sources named on screen (Shia narrations and, where they exist, Sunni books). People are named as history names them, no insults.
- ABU BAKR, UMAR, UTHMAN (Hassan's rule, Nov 15 2026): nothing on the page is favorable or neutral towards them. Mention them only where
  the Ahlul Bayt's story needs them (Fadak, the door, the pen and paper...), presented from the Shia perspective with the sourced facts.
  No praise, no honorifics, no neutral biography (e.g. drop "she married Abu Bakr" from a companion's life story). Still no insults or
  curses, and every claim about them sourced like any other.
- Background score on every video (score.py, original, maqam Hijaz: drone, strings, oud, ney, daf), one mood per scene in moods.json:
  lament, tender, tension (with impact = fraction of the scene), evidence, procession, grave, end. Plus wind / fire crackle / door thud. Music sits ~8-12 dB under the voice and ducks.
- Every video: a hook first line, an engaging question, follow CTA for Shia Voice (never "Dubai"), a teaser for tomorrow's topic in the same topic column.
- Urdu: the Prophet is called «اللہ کے نبی» — never «رسولِ خدا», no spoken salawat (Hassan's rule, Nov 13 2026: the voice mispronounces them). Script writes «اللہ کے نبی ﷺ»; lexicon.json makes the voice say only "Allah ke Nabi" and the captions keep ﷺ. Arabic keeps «رسول الله ﷺ».
- DIALOGUE VOICES (Hassan's rule, Nov 15 2026): whenever the script quotes what another person said (e.g. «Umar said: "So what?"»),
  the quoted words are voiced by a SECOND voice, not the narrator, and delivered with the intensity of that moment
  (a curt dismissal sounds curt, a threat sounds hard, grief sounds broken). Mark it inline in lines.json:
  `[[speaker|intensity|quoted words]]`, e.g. `عمر نے کہا: [[man|dismissive|تو کیا ہوا؟]]`.
  Speakers (tts_sv.py CAST, override per episode with "cast" in lines.json): man, man2, woman, woman2
  (ur: ur-IN-SalmanNeural / ur-PK-UzmaNeural / ur-IN-GulNeural; ar: ar-AE-HamdanNeural / ar-IQ-BasselNeural / ar-SA-ZariyahNeural / ar-AE-FatimaNeural);
  match the speaker's gender, and keep one voice per person within an episode (two different men in one scene -> man and man2).
  Intensities: calm, tender, grief, firm, dismissive, angry, urgent, fearful, proud, whisper.
  `narrator` as the speaker keeps the narrator's voice but applies the intensity.
  The Prophet ﷺ, the Ahlul Bayt (a.s.) and other holy personalities are NOT acted by a character voice: their words stay in the
  narrator's voice (use `[[narrator|<intensity>|...]]` if the moment needs it), just as they are never drawn.
  Captions strip the markup (render.py) and show only the words; the lexicon is applied to the whole line, markup included.
  Check sv_info.json "segments" and the ASR of dialogue lines like any other line.
- Urdu subtitles in Nastaliq, Arabic in Amiri. Honorifics: ﷺ, (س)/(ع) on screen; spoken in full in the narration.

Posting schedule (since Nov 14 2026: two topics a day, each in Urdu and Arabic, Facebook Reels, Asia/Dubai)
- Topic 2 (calendar columns H-K): 13:00 Urdu, 16:00 Arabic.
- Topic 1 (calendar columns C-G, tied to the Hijri date): 19:00 Urdu, 21:00 Arabic.
- Topic 1 is tied to the Hijri date; where a date is only commemorated (not recorded in the books), say so in the script (e.g. ep23, Umm al-Banin).
- If a slot has passed: next time at least 15 min from now and 60 min from every other Shia Voice post that day, Urdu before Arabic. No teaser cuts.
- Two daily tasks share this repo: the episode number is the next after the highest folder in episodes/; always `git pull --rebase` before pushing.

Pipeline
1. Script: 9 lines per language (hook, 6-7 story beats, CTA). Numbers written as words for the voice.
   PRONUNCIATION: the display lines (captions) keep correct spelling; the TTS lines are the display lines with lexicon.json applied
   in ONE regex pass, longest key first (so self-mapping keys like جنت البقیع are not replaced twice)
   (e.g. رسولِ خدا→رسولے خدا, شیعہ→شِیعہ, بیت الاحزان→بیت ال احزان, بقیع→جنت البقیع). For any new hard name (Arabic proper nouns, places),
   first test 2-4 spellings with lex_test.py on Actions (Whisper medium judges) and add the winner to lexicon.json. Arabic: add tashkeel to rare words.
   After the narration run, read sv_info.json ASR (Whisper medium) line by line and re-voice any line where a key name is wrong.
2. Narration (free): branch `budget-probe` of this repo. Put `{"ur":{voice:"ur-PK-AsadNeural",rate:"-6%",pitch:"-2Hz",lines:[...]}, "ar":{voice:"ar-SA-HamedNeural",...}}`
   in `probe/sv_lines.json` (dialogue marked `[[speaker|intensity|words]]`, optional "cast" per language), point `.github/workflows/budget-probe.yml` at `python probe/tts_sv.py _b` (copy of tts_sv.py here),
   commit as Hassan Ali, force-push `budget-probe`, wait for the run, clone `budget-probe-out` → `ur_0.wav… ar_8.wav` + `sv_info.json` (durations and a Whisper transcript to check pronunciation).
3. Scenes: copy the last episode's `page.html` + `render.py` (ep03 onward: reads `lines.json`/`page.html` in its own folder, writes `out_<lang>/`; symlink `fonts -> ../../fonts`), rewrite `SCENES` (one function per narration line), `REPL` and `LABELS`.
   `python3 render.py <ur|ar> <audio_dir> preview <scene>:<t> ...` → look at the frames; then `full`. Lex test + narration can run in one Actions job (tts_sv.py first, then lex_test.py with continue-on-error); re-voice only the lines whose names came out wrong.
4. Write episodes/epNN/moods.json (moods, impacts, and sound effects: `"thud": [[scene, fraction]]`, `"crackle": [[scene, level]]`), then `python3 mix.py <lang> <audio_dir> episodes/epNN`, then concat scenes with `-c copy`, mux `mix.wav`, re-encode at `-crf 27 -preset veryfast` (~7-10 MB).
   `python3 thumb.py episodes/epNN` for the covers (scene 0 without captions).
5. Publish: push the MP4s and JPG covers to branch `social-media` under `shia-voice/epNN_<slug>_<lang>.mp4|jpg`,
   then Metricool createScheduledPost with the raw.githubusercontent.com URLs, facebookData type REEL, videoThumbnailUrl = cover.
6. Mark the day's row Posted in the "Shia Voice Dubai — Daily Video Calendar" sheet (https://claude.ai/artifact/Jy7cecLM6RCFTDJHUVVXsW).

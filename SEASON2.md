# Susuman Season 2: the 3D kit and rules

Hassan (Dec 30, 2026): the 3D look is approved; Season 2 is all 3D; everything is made in the workspace with no paid credits; every episode must use close-ups and many different camera angles. One episode every Monday.

## Story
- Season 1 finale (Ep 28): Mama sees Qasim turn into Susuman to save her from a falling drone. She keeps the secret and, that night, opens an old sandook with a glowing kara.
- Mama was the gali's first hero as a girl. The kara wakes up with water: that is why the flush always worked. No water means no power.
- Mama now trains Qasim ("Usool #1, #2 ..."). Sakina helps and still uses her fountain tears. BABA DOES NOT KNOW, and nearly finding out is the running joke. Dada Abu, Dadi, Basim and the gali do not know either.
- Villain: SUKHA SETH, who steals water and sells it. Mystery: a green-caped fake Susuman.

## Episodes
| # | Status | Title | Beats |
|---|---|---|---|
| Ep 28 | MADE AND SCHEDULED, Mon 2027-01-04 | Season 1 finale: Mama Ko Pata Chal Gaya! | mela, drone, kara, reveal, sandook |
| S2E1 | MADE AND SCHEDULED, Mon 2027-01-11 | Mama Bhi Hero Thi! | old kara, training on the roof, Baba and the bulb, taps run dry, Seth |
| S2E2 | MADE AND SCHEDULED, Mon 2027-01-18 | Paani Chor! | Seth sells water, power gone mid-fight, neighbours give water drop by drop, Mama + Susuman together, NEW Susuman on TV |
| S2E3 | NEXT, Mon 2027-01-25 | Naqli Susuman! | COLD OPEN: the green-caped boy "saves" a kite and breaks the whole clothesline; everyone cheers him; Qasim is jealous; the fake gets stuck on the tanki; Qasim rescues him in secret and lets him keep the clapping. Lesson: a good deed does not need applause |
| S2E4 | TODO, Feb 1 | Mama Ki Cape Dhul Gayi! | COLD OPEN: Mama's cape shrinks in the wash as a runaway cycle-rickshaw rolls downhill; she saves it in a dupatta; Baba finds a tiny cape. Lesson: hold a grown-up's hand on the road |
| S2E5 | TODO, Feb 8 | Baba Ne Dekh Liya?! | COLD OPEN: Baba's torch hits Susuman's face in the dark; Mama, Sakina and Mano the cat cover up faster and faster. Lesson: say sorry when you break something |
| S2E6 | TODO, Feb 15 | Naqli Ka Raaz | The fake is Seth's lonely nephew BABLU, sent to find the kara; he likes Qasim and has to choose. Lesson: friends do not make you do wrong things |
| S2E7 | TODO, Feb 22 | Kara Chori! | COLD OPEN: Seth's hook lifts the kara off Qasim's wrist; Mama, Sakina and Bablu plan a rescue with no powers |
| S2E8 | TODO, Mar 1 | Sheher Ka Paani | Season midpoint: the big tanki, all heroes together, and Dada Abu says "I always knew" |

## Script rules
75-120 s of story. Frame 0 is danger or fun already in motion; a character speaks within 2 s. No title card, recap or narrator in the first 15 s (use the small corner name tag). Something new every 8-10 s. An animal where it fits. One kind lesson near the end, cliffhanger, then the 12 s end screen (left: looping clip; right: a picture from the next episode. YouTube does not allow clickable end screens on made-for-kids videos, so never leave empty boxes). Kids say Mama and Baba. Never show inside a washroom. No real brands or characters. Hindustani words both countries use. Made for kids: no "comment below".

## Camera rules
Mix in every episode: extreme close-up (eyes, kara, mouth), close-up, over the shoulder, low hero angle, high or top-down, tracking, orbit, crash zoom, wide. Never the same angle twice in a row; no shot over 7 s. Keep the head clear of the top edge, faces turned to camera while talking, hands away from faces, faces above the subtitle area (y < 0.82).

## Pipeline
1. `lines.py`: every line as `key:(speaker, voice text, Roman subtitle[, rate,pitch])`. Qasim/Sakina/Amara in Devanagari (write सूसू), Mama/Baba/Seth/narrator in Urdu script. Push the same file to branch `susuman-3d-tts` (it runs `tts.py`); collect from `susuman-3d-voices`. Put wavs in `voices/` and `a/`, and add their loudness curves to `env.json` (24 values a second).
2. `eps.py`: one function per shot, `def x1(t,D,c)`, and a row in `EPS`: `W(name, set, needs, [(line, gap)], tail, minimum)`. Sets: `mela`, `roofD`, `roofN`, `gali`. Needs: B Baba, V Seth, m hero Mama, f fake Susuman, c cat, k old kara, s sandook, T tanker, b buckets. Acting: `A2(person,t,(x,y,z),yaw,pose,emotion,who=,look=)`, poses in `eng.PO`, emotions in `eng.EM`. Camera: `camset(from,to,lens,focus,fstop,roll=,shake=)`. Particles: `tear`, `wat`, `drp`, `bub`. New characters are a spec in `cast.py`, props an `Obj` in `eng.py`.
3. Preview every shot: `python3 prv.py <ep> .3,.8 <shots>` writes `prev/`. Preview day and night sets separately. Look at all of them.
4. Render: `python3 mk.py` writes `.github/workflows/render3d.yml`; push to `susuman-3d-render`. A new push cancels the run in progress. About 15 minutes per 30 frames, 15 machines at once, free. Clips arrive on `susuman-3d-out-<ep>` and `...<ep>v` (vertical). Check `list.txt` against `eps.plan(ep)`.
5. `python3 post.py <ep> <0|1>`: score, effects, mix, subtitles, tags, end screen, final MP4. It needs `/home/claude/susu` (branch susuman-kit) for fonts and `musiclib.py`, and the clips in `out_<ep>` / `out_<ep>v`. It prints the quietest voice margins: all must be 10 dB or more. Add the new episode's moods, effects, stickers and vertical shot list in the tables near the top.

## Voices
Qasim, Sakina, Amara: Kokoro. Mama: ur-PK-UzmaNeural. Narrator: ur-PK-AsadNeural. Baba and Sukha Seth: ur-IN-SalmanNeural with different pitch (new in Season 2; Hassan watched S2E1 on Dec 30 and said "Its good").

## Publishing (Metricool brand 8051708, Asia/Karachi)
Files go to `susuman-media/<folder>/`, used by raw.githubusercontent.com URL. YouTube 16:9 Monday 18:30; Instagram Reel 19:35; Facebook Reel 19:35 as its own post, link only in the first comment; YouTube Short Tuesday 18:30. Titles start with the danger in Devanagari, then a Roman keyword, then "Susuman S2 Ep N | Hindi Urdu Cartoon for Kids". No TikTok.

## Lessons from the first three episodes (check these on the previews)
- Red cape: when a character falls or the camera is above, the cape can blow across the face and look like blood. Hide it (`HQ.cape.o.hide_render=True`) in such shots.
- Hook text and stickers must never cover a face, in both shapes. In the Reel put the hook around y 1000.
- Vertical shots of two people or of flying need a wider lens (`VT` in eps.py), and the subtitle must not sit on a small character.
- No floating doors or walls: look at the set edges in every new angle.
- Small fixes: render only the shots that changed on branch `susuman-3d-fix` (workflow `fix3d.yml`), then swap the clips into `out_<ep>`.

"""Write the episode package: script, reel cuts, production bible, posts, claims, audit result.  python3 gen_package.py OUT.md"""
import sys, re, json, os
sys.path.insert(0, '/home/claude/work')
import episode as E, claims as CL, posts as P
from gen_audit import onscreen
TIMING = json.load(open('timing.json')) if os.path.exists('timing.json') else None
QC = open('qc.md').read() if os.path.exists('qc.md') else 'QC table added after the render (see below).'
est = lambda t: round(len(t.split()) / 2.45 + .3 * len(re.findall(r'[.?!:] ', t)), 1)
TECH = {'hook': 'visual hook: moving push-in / dolly + kinetic hook text, first word at frame 0', 'chapter': 'chapter card over the painted dawn airfield (grass strip, hut, windsock, biplane)',
        'land': '2.5D painted parallax prairie airfield: hut, hangars, terminals, biplanes, fairground, carousel (Storyteller)', 'stats': 'counter slam from zero to the audited value (Data Explainer)',
        'doc': 'document card, highlight sweep as read (Civic Analyst)', 'citymap': "real Calgary map, north up: today's community outlines lit, pins, dashed route between airport sites (where)",
        'flight': 'schematic route map: plane icon flies the 1918 airmail route along the railway / the 1943 Alaska route (where, how)', 'runway': 'top-down schematic airfield: runways draw in, hangars drop, the 2014 runway in gold (how much, what changed)',
        'name': 'silhouette name card (labelled illustration)', 'question': 'closing question frame'}
o = []
o.append(f"# ORIGINS 2026-12-09 · Calgary Insight Origins · {E.TITLE}\n")
o.append("Slot ORIGINS (weekly documentary, released Wed 2026-12-09) · skills: calgary-origins-documentary + calgary-motion-director (lead **Storyteller**; borrows Data Explainer counters/bars and Civic Analyst document cards, timelines and real maps) · formats: 1920×1080 film (four chapters) + four 1080×1920 reels “PART n OF 4” (60-75 s, twist-first cuts of each chapter's strongest beat, playbook section 8).")
o.append("Calendar topic: “Ep 5: From a grass field to YYC: the origins of Calgary's airport”. Kept. No repeat: no earlier post covers the airport's history; the Nov 13 fun fact on why the airport code is YYC and the Nov 13 WestJet leap-day reel are different subjects (the code is not explained here; WestJet appears once, for its 2018 airmail anniversary flight). The episode number is not spoken or shown.")
o.append("Studio library (animation-studio, `select_assets.py brief.json`): reused the documentary music bed MUS-001 (documentary_calm_72bpm, original, royalty-free) layered with the engine's story pad (`mix.py`), plus two synthesised engine effects added in mix.py (biplane engine drone, jet pass). Pin-drop, timeline and callout graphics come from the engine's equivalents of LOT-011/GFX-020; City community boundaries from calgary_base.json. The library's 3D downtown (three.js) was not composited: no scene in this story happens downtown, and the airport sites are told on real 2D maps of today's city.\n")
o.append("## 1. Title, hooks, chapters\n")
o.append(f"**{E.TITLE}** · YouTube: “{P.YT_TITLE}”\n")
o.append(f"- Film hook: spoken “{E.L[0]['text']}” · on screen “{E.L[0]['v']['hook']}” at frame 0 · visual: {E.L[0]['ai']}")
for n in range(1, 5):
    i = E.PART_LINES[n][0]; l = E.L[i]
    o.append(f"- Part {n} “{E.CH_TITLES[n]}”: spoken “{l['text']}” · on screen “{l['v'].get('hook')}” · visual: {l['ai']}")
o.append("\n## 2. Narration (one line = one scene; numbers in words; captions = narration, the site shown as calgaryinsight.ca)\n\n| id | part | line | s | claims |\n|---|---|---|---|---|")
D = json.load(open('/home/claude/sp_out/durs.json')) if os.path.exists('/home/claude/sp_out/durs.json') else None
for i, l in enumerate(E.L): o.append(f"| L{i} | {l['ch']}{' (reel)' if l['part_only'] else ''} | {l['text']} | {D['v'][i] if D else est(l['text'])} | {', '.join(l['claims']) or '—'} |")
o.append(f"| END | film | {E.END_FILM} | {D['e'][0] if D else est(E.END_FILM)} | CTA |")
if TIMING: o.append(f"\nFilm length {TIMING['total']/60:.2f} min (measured Kokoro durations). Chapters: " + ', '.join(f"{c['t']} {c['title']}" for c in TIMING['chapters']) + ".\n")
o.append("## 3. Reel cuts (60-75 s, twist first, no end card)\n")
for n in range(1, 5):
    o.append(f"- Part {n}: " + ' → '.join(f'L{i}' for i in E.PART_LINES[n]) + f" → “{E.END_PART[n]}” → L{E.PART_Q[n]} (closing question held 1.6 s with “Drop your thoughts below 👇”, calgaryinsight.ca and “▶ Full film on YouTube”)" + (f" · {TIMING['parts'][str(n)]:.1f} s" if TIMING and 'parts' in TIMING else ''))
o.append("\n## 4. Production bible\n### 4.1 Visual direction and continuity bible\n- Lead identity Storyteller: painted 2.5D parallax prairie with the Rockies to the west (the 1914 grass strip and hut, the 1918 and 1919 fairgrounds with the carousel, the Renfrew hangar, McCall Field at war, the 1956, 1977 and 2016 terminals, a night jet climb-out), slow push-ins, warm dawn/dusk grade, grain and vignette (engine finish).\n- Borrowed: Data Explainer counter slams (4th, nearly 1,000 km, July 9 1918 / 259, 37, 25¢, 131,000+, 1966 / $2 million, July 1 1992, $4 billion+) and the top-down runway build; Civic Analyst document cards with highlight sweep (WestJet release, CAHF), schematic route maps, real Calgary maps with today's community outlines (Bowness, Renfrew, the airport) and a cumulative route line 1914 → 1929 → 1938.\n- Palette: navy #0b1f3a, gold #f2b632, cream #f3ead7, biplane yellow #e8c84a, alert red #e0523f (forced landing), ORIGINS orange #F7931E (today's airport pin). Type: Fira Sans 600-900; vertical hook 136 px, lower-thirds 110 px, chips ≥ 48 px, quotes 72 px, closing question 92-110 px (never below the house style).\n- Continuity: one yellow biplane design for Stinson's Curtiss and McCall's Jenny eras (stylised, not a replica), propliners only from the 1950s, jets only from the jet age; the airport always the orange pin, earlier sites gold; the route line grows cumulatively. Maps: north up with an N arrow, real geometry (OSM + City of Calgary), pins approximate and labelled so; route maps labelled “Schematic · not to scale”. Silhouettes and illustrations are labelled.\n- Series brand: “Calgary Insight ORIGINS” header from 3 s (never in the first 3 s); PART n OF 4 chip on reels; no episode number.")
o.append("\n### 4.2 Beat list per chapter (technique per beat; each chapter opens on a moving hook and builds to its reveal)\n")
REV = {1: 'reveal: the 1918 forced-landing farm borders today\'s airport; the mail reaches Edmonton, a western first', 2: 'reveal: the merry-go-round landing; the airport moves to Renfrew, whose hangars still stand', 3: 'reveal: the field named for the merry-go-round pilot trains air crew for the war, and the jet age makes its terminal obsolete', 4: 'reveal: the longest runway in Canada; the three sites joined on the map and Stinson\'s farm next door'}
for n in range(1, 5):
    o.append(f"**Chapter {n}: {E.CH_TITLES[n]}** ({REV[n]})")
    for i, l in enumerate(E.L):
        if l['ch'] == n and not l['part_only']: o.append(f"- L{i} · {TECH.get(l['v']['kind'], l['v']['kind'])}")
    o.append("")
o.append("### 4.3 Storyboard cards (scene = line) with AI video prompts (path B, not run)\n\n| scene | engine build | purpose / technique | on-screen text | AI video prompt |\n|---|---|---|---|---|")
for i, l in enumerate(E.L):
    o.append(f"| S{i:02d} | {l['v']['kind']}{' (reel)' if l['part_only'] else ''} | {TECH.get(l['v']['kind'], '')} | {onscreen(l['v'])} | {l['ai']} |")
o.append("| END | end card | CTA | 💬 Comment below · SUBSCRIBE + bell · Follow @calgaryinsight · More at calgaryinsight.ca | Navy card, gold ridge drifting; the subscribe button is tapped. 4 s. |")
o.append("\nContinuity tags for every AI prompt: [Calgary 1905-1967, painted documentary look, warm side light, no real person's likeness, no logos].\n")
o.append("### 4.4 Image prompts (keyframes / thumbnails; not run)\n- Film thumbnail 1280×720: “Night top-down map of Calgary, streets faint; Bowness, Renfrew and the airport outlines glowing, joined by a dashed gold line; big headline space top.” Text: “" + P.THUMB_TEXT['film'] + "”.\n" + '\n'.join(f"- Part {n} 1080×1920: the same art as that part's opening frame; text “{P.THUMB_TEXT[n]}” in the top third (inside the centre 1080×1350)." for n in range(1, 5)) + "\n- Keyframe plates: a mown grass strip with a lone hut and windsock at dawn; a yellow biplane perched on a striped carousel roof above a fair crowd; a curved-roof wooden hangar at dusk; rows of trainers before wartime hangars; a glass terminal with a wave roof at night.")
o.append("\n### 4.5 Sound design\n- VO: Kokoro af_heart at 0.92 on the studio-probe lane (v2: lexicon, sentence pacing, takes, listen-back, polish); 1.3 s between lines in the film (1.0 s in the reels), 2.0 s after each chapter question.\n- Music: the studio library's documentary bed (MUS-001, 72 bpm, original) layered with the engine's slow minor story pad, ducked under the voice (sidechain), voice on top; final mix loudness-normalised to -14 LUFS (`mix.py` → `sfx.py mix`).\n- Effects cue sheet (`cues.json`, generated per scene from scene.js, timestamps in seconds): impact on every hook; biplane engine drone (synthesised) under every flying, take-off, stall and forced-landing beat and the route maps; thud on the carousel landing and the forced landing; crowd murmur after the carousel landing and at the fair; jet pass on the runway hook and the jet-age beats; pops on map pins and hangars; ping on map moves; telegraph ticks along the railway; shutter + click on document cards; ticks + impact on counters; riser under the runway build; wind under prairie scenes; swell under each question and the end card; click on chips and the subscribe tap.\n- Transitions: dissolve (default), whip into counters, zoom into maps, match between map views, push into documents, dissolve into questions.")
o.append("\n### 4.6 Editing timeline (EDL)\n")
if TIMING:
    o.append("| # | in | out | dur | scene | caption | sfx |\n|---|---|---|---|---|---|---|")
    for r in TIMING['film']: o.append(f"| {r['i']} | {r['in']} | {r['out']} | {r['dur']} | {r['scene']} | {r['cap']} | {r['sfx']} |")
else: o.append("Generated from the measured narration (`timing.json`).")
o.append("\n### 4.7 Figure-to-claim map (every number, date and name on screen)\n")
for i, l in enumerate(E.L):
    v = l['v']; vals = []
    for k in ('hook', 'chip', 'big', 'sub', 'lower', 'quote', 'name', 'role', 'sub2', 'sign'):
        if v.get(k) and re.search(r'\d|[A-Z][a-z]+ [A-Z]', str(v[k])): vals.append(str(v[k]))
    for a, b in v.get('items', []): vals.append(f"{a} {b}")
    for e in v.get('events', []): vals.append(f"{e[0]} {e[1]}")
    for b in v.get('bars', []): vals.append(f"{b[0]} {b[2]}")
    for nme in v.get('names', []): vals.append(nme)
    if vals: o.append(f"- L{i}: " + '; '.join(vals) + f" → {', '.join(l['claims']) or '—'}")
o.append("\n### 4.8 Quality control\n" + QC + "\n")
o.append("## 5. Posts (audited wording; captions with no numbers except “Part n of 4”)\n")
o.append(f"- YouTube film ({P.YT_TITLE}); tags {', '.join(P.TAGS)}; description:\n```\n{P.FILM_CAPTION}\n```")
for n, p in P.PARTS.items():
    o.append(f"- Part {n}: YouTube Short title “{p['title']}”\n```\n{p['hook']}\n{p['body']}\n{p['q']}\n\n▶ Full film: https://youtu.be/<id>\n🌐 More Calgary stories, studies and analysis: calgaryinsight.ca\n{P.FOLLOW}\n\n{P.HASHTAGS}\n```\n  first comment: {P.first_comment(n, '<platform>')}")
o.append(f"- Link: {P.LINK} (every community, including Bowness and Renfrew). WebFetch of calgaryinsight.ca was refused in this run (PROVENANCE_REQUIRED; the shell proxy also refuses the host), the same as earlier runs; the page is confirmed from the site generator on main (web/seo_pages.py writes communities/index.html every build).\n")
o.append("## 6. Claims table\n\n| # | claim as worded | figure / unit / period / boundary | label | source URL | where in source |\n|---|---|---|---|---|---|")
for k, (cl, fig, lab, url, where) in CL.C.items(): o.append(f"| {k} | {cl} | {fig} | {lab} | {url} | {where} |")
o.append("\n## 7. Audit\nSee `audits/2026-12-09-ORIGINS.md`. Round 1: 57/58 PASS, 1 FAIL (C48: the source calls the 2016 terminal renovated and modernized, not new), 2 blocking flags (Part 3 hook referent; C48); round 2: 58/58 PASS, no blocking flags → **APPROVED**. Round-2 minor items applied without changing any narration line: Part 1 YouTube title “…Forced Down Near YYC”; Part 4 caption “the terminal we still see today”; Wikipedia added to C28 for “local airline”.")
open(sys.argv[1], 'w').write('\n'.join(o) + '\n'); print(sys.argv[1], len(o))

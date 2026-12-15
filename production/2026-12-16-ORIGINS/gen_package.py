"""Write the episode package: script, reel cuts, production bible, posts, claims, audit result.  python3 gen_package.py OUT.md"""
import sys, re, json, os
sys.path.insert(0, '/home/claude/work')
import episode as E, claims as CL, posts as P
from gen_audit import onscreen
TIMING = json.load(open('timing.json')) if os.path.exists('timing.json') else None
QC = open('qc.md').read() if os.path.exists('qc.md') else 'QC table added after the render (see below).'
est = lambda t: round(len(t.split()) / 2.45 + .3 * len(re.findall(r'[.?!:] ', t)), 1)
TECH = {'hook': 'visual hook: moving push-in / dolly + kinetic hook text, first word at frame 0', 'chapter': 'chapter card over the painted dawn prairie with the lone shop and chimney',
        'land': '2.5D painted parallax prairie: the shops rising (steel frame time-lapse), locomotives, streetcar, hotel, cottages, guns (Storyteller)', 'stats': 'counter slam from zero to the audited value (Data Explainer)',
        'doc': 'document card, highlight sweep as read (Civic Analyst)', 'citymap': "real Calgary map, north up: today's Ogden Shops and Ogden community outlines lit, downtown → Ogden line (where)", 'bars': 'bar comparison drawn to scale (how much changed)', 'rail': 'schematic Canada route map: the first gun rides east to Halifax; Montreal tanks vs Calgary guns (where, how)', 'sea': 'painted North Atlantic with a warship silhouette (what it was for)', 'timeline': 'timeline sweep with the four stages (what changed)',
        
        'name': 'silhouette name card (labelled illustration)', 'question': 'closing question frame'}
o = []
o.append(f"# ORIGINS 2026-12-16 · Calgary Insight Origins · {E.TITLE}\n")
o.append("Slot ORIGINS (weekly documentary, released Wed 2026-12-16) · skills: calgary-origins-documentary + calgary-motion-director (lead **Storyteller**; borrows Data Explainer counters/bars and Civic Analyst document cards, timelines and real maps) · formats: 1920×1080 film (four chapters) + four 1080×1920 reels “PART n OF 4” (60-75 s, twist-first cuts of each chapter's strongest beat, playbook section 8).")
o.append("Calendar topic: “Ep 6: Ogden Shops: how the CPR's giant rail yards built a working-class Calgary”. Kept, told under the owner's Dec 8, 2026 rule 0(b) as a place story: a corner of Calgary everyone drives past (Ogden, the CP head office, the old hotel on Ogden Road) with a surprise in each chapter (built on open prairie; a free streetcar out to it; a gun factory; now the head office). No repeat: log.json and the calendar have no Ogden, Ogden Shops, Ogden Hotel or CP-headquarters post; the nearest railway topics (Dec 14 On This Day 'one train station for three railways', 1909 Union Depot; Dec 11 Holiday Train) are different subjects. Not about The Lost Capital. The episode number is not spoken or shown.")
o.append("Studio library (animation-studio, `select_assets.py brief.json`): reused the documentary music bed MUS-001 (documentary_calm_72bpm, original, royalty-free) layered with the engine's story pad (`mix.py`), plus synthesised effects added in mix.py (steam hiss, streetcar bell, machine-shop clank). Map pins, timeline and counters are the engine's equivalents of the library's map/timeline/callout graphics; City community boundaries ('Ogden Shops', 'Ogden') from calgary_base.json. The library's 3D downtown was not composited: the story happens in Ogden, told on real 2D maps of today's city and painted period scenes.\n")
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
o.append("\n## 4. Production bible\n### 4.1 Visual direction and continuity bible\n- Lead identity Storyteller: painted 2.5D parallax prairie with the Rockies far to the west: bare prairie and survey stakes (1912), the steel frame rising, bunkhouses at dusk, the long brick locomotive shop with its powerhouse chimney, the red streetcar on a lone track, the three-storey red-brick Ogden Hotel through its lives (hotel, Red Cross home, hostel, Victory Manor), the Ogden Block laundry, the wartime gun shop with a naval gun on a flatcar, a North Atlantic convoy silhouette, the shop doors closing in 2011, the old car shop rebuilt as the head office, and Locomotive 29 lifted on a downtown street. Slow push-ins, warm dawn/dusk grade, grain and vignette (engine finish).\n- Borrowed: Data Explainer counter slams ($2 million, 11½ months / 2 million kg, 12 / 1,200, about 1,400, 600 / 10 days, 3,000+ / 1,650, 105 mm, 2,000 – 2,500, $15 million+, 2,000+) and a to-scale bar comparison (1,200 in 1913 vs 175 in 2011); Civic Analyst document cards with highlight sweep (the 1911 agreement, Valour Canada), a schematic Canada route map (Calgary → Halifax; Montreal tanks vs Calgary guns), real Calgary maps with today's 'Ogden Shops' and 'Ogden' community outlines and a downtown → Ogden line.\n- Palette: navy #0b1f3a, gold #f2b632, cream #f3ead7, brick #8a3b2a, CPR maroon #6b1f1f, naval grey #7d8792, Red Cross red #e0523f, ORIGINS orange #F7931E. Type: Fira Sans 600-900; vertical hook 136 px, lower-thirds 110 px, chips ≥ 48 px, quotes 72 px, closing question 92-110 px (never below the house style).\n- Continuity: one design for the long brick shop (35 tall arched bays, powerhouse, ~60 m chimney, water tower) in every era; the hotel always three storeys of red brick with verandas, beside the shop entrance; steam locomotives until 1945, a diesel after; the gun always naval grey; maps north up with an N arrow, real geometry (OSM + City of Calgary), the Ogden Shops outline always gold; route maps labelled “Schematic · not to scale”; silhouettes and illustrations labelled.\n- Series brand: “Calgary Insight ORIGINS” header from 3 s (never in the first 3 s); PART n OF 4 chip on reels; no episode number.")
o.append("\n### 4.2 Beat list per chapter (technique per beat; each chapter opens on a moving hook and builds to its reveal)\n")
REV = {1: 'reveal: the giant shop stands finished on the open prairie: 12 buildings, 1,200 men', 2: 'reveal: a whole town grows at the shop gates, and its hotel becomes a hospital and then a hostel', 3: 'reveal: the rail shop builds thousands of naval guns for the Atlantic, and one is still there', 4: 'reveal: the shops close to overhauls, and the railway moves its head office into them'}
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
o.append("### 4.4 Image prompts (keyframes / thumbnails; not run)\n- Film thumbnail 1280×720: “Night top-down map of today's Calgary, streets faint, the Ogden Shops outline in the southeast glowing gold with a pulsing pin; headline space top.” Text: “" + P.THUMB_TEXT['film'] + "”.\n" + '\n'.join(f"- Part {n} 1080×1920: the same art as that part's opening frame; text “{P.THUMB_TEXT[n]}” in the top third (inside the centre 1080×1350)." for n in range(1, 5)) + "\n- Keyframe plates: a long brick locomotive shop with a tall chimney alone on the prairie at dawn; a red streetcar on a lone track through snow; a three-storey red-brick hotel with verandas flying a Red Cross flag; a grey naval gun on a flatcar at open shop doors at dusk; a low brick-and-glass head office at golden hour.")
o.append("\n### 4.5 Sound design\n- VO: Kokoro af_heart on the studio-probe lane (v2: lexicon, sentence pacing, takes, listen-back, polish); 1.3 s between lines in the film (1.0 s in the reels), 2.0 s after each chapter question.\n- Music: the studio library's documentary bed (MUS-001, 72 bpm, original) layered with the engine's slow minor story pad, ducked under the voice (sidechain), voice on top; final mix loudness-normalised to -14 LUFS (`mix.py` → `sfx.py mix`).\n- Effects cue sheet (`cues.json`, generated per scene from scene.js, timestamps in seconds): impact on every hook; steam hiss and a low rail rumble under every locomotive beat; streetcar bell and rumble on the streetcar hook and map; machine-shop clank and sparks hiss on the refit and gun beats; low sea wash on the Atlantic scene; wind under prairie scenes; crowd murmur at shift changes and the hostel line; pops on map pins; ping on map moves; shutter + click on document cards; ticks + impact on counters; riser under the steel and bar builds; swell under each question and the end card; click on chips and the subscribe tap.\n- Transitions: dissolve (default), whip into counters, zoom into maps, match between map views, push into documents, dissolve into questions.")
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
    for it in v.get('items', []): vals.append(' '.join(str(x) for x in it))
    for e in v.get('events', []): vals.append(f"{e[0]} {e[1]}")
    for b in v.get('bars', []): vals.append(f"{b[0]} {b[2]}")
    for nme in v.get('names', []): vals.append(nme)
    if vals: o.append(f"- L{i}: " + '; '.join(vals) + f" → {', '.join(l['claims']) or '—'}")
o.append("\n### 4.8 Quality control\n" + QC + "\n")
o.append("## 5. Posts (audited wording; captions with no numbers except “Part n of 4”)\n")
o.append(f"- YouTube film ({P.YT_TITLE}); tags {', '.join(P.TAGS)}; description:\n```\n{P.FILM_CAPTION}\n```")
for n, p in P.PARTS.items():
    o.append(f"- Part {n}: YouTube Short title “{p['title']}”\n```\n{p['hook']}\n{p['body']}\n{p['q']}\n\n▶ Full film: https://youtu.be/<id>\n🌐 More Calgary stories, studies and analysis: calgaryinsight.ca\n{P.FOLLOW}\n\n{P.HASHTAGS}\n```\n  first comment: {P.first_comment(n, '<platform>')}")
o.append(f"- Link: {P.LINK} (the Ogden community page: HTTP 200 by curl on Dec 15, 2026, title 'Ogden, Calgary: population, 311 requests and crime | Calgary Insight'). Film description link: {P.film_comment()}.\n")
o.append("## 6. Claims table\n\n| # | claim as worded | figure / unit / period / boundary | label | source URL | where in source |\n|---|---|---|---|---|---|")
for k, (cl, fig, lab, url, where) in CL.C.items(): o.append(f"| {k} | {cl} | {fig} | {lab} | {url} | {where} |")
o.append("\n## 7. Audit\n" + (open("audit_summary.md").read() if os.path.exists("audit_summary.md") else "Pending: the independent audit (section 3b) runs on this package before narration."))
open(sys.argv[1], 'w').write('\n'.join(o) + '\n'); print(sys.argv[1], len(o))

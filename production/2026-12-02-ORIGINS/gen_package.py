"""Write the episode package: script, reel cuts, production bible, posts, claims, audit result.  python3 gen_package.py OUT.md"""
import sys, re, json, os
sys.path.insert(0, '/home/claude/work')
import episode as E, claims as CL, posts as P
from gen_audit import onscreen
TIMING = json.load(open('timing.json')) if os.path.exists('timing.json') else None
QC = open('qc.md').read() if os.path.exists('qc.md') else 'QC table added after the render (see below).'
est = lambda t: round(len(t.split()) / 2.45 + .3 * len(re.findall(r'[.?!:] ', t)), 1)
TECH = {'hook': 'visual hook: moving push-in + kinetic hook text, first word at frame 0', 'chapter': 'chapter card over the painted 1908 street with the Normal School (Storyteller)',
        'land': '2.5D painted parallax prairie (where/when)', 'town': '2.5D period street with an illustrated hero building (Storyteller)', 'stats': 'counter slam from zero to the audited value (Data Explainer)',
        'doc': 'document card, highlight sweep as read (Civic Analyst)', 'timeline': 'timeline scrub (when)', 'citymap': 'real Calgary map, north up: pins, today\'s community outlines, arrows (where)',
        'alberta': 'schematic Alberta map: capital star, river drawing, Strathcona pin (where)', 'name': 'silhouette name card (labelled illustration)', 'campus': 'illustrated prairie campus: sod turning, buildings rising, crowd (what changed)',
        'vote': 'bar fill (how much) + counter', 'bars': 'bar chart from zero (how much)', 'city': '3D drone over today\'s Calgary (OSM geometry)', 'question': 'closing question frame'}
o = []
o.append(f"# ORIGINS 2026-12-02 · Calgary Insight Origins · {E.TITLE}\n")
o.append("Slot ORIGINS (weekly documentary, released Wed 2026-12-02) · skills: calgary-origins-documentary + calgary-motion-director (lead **Storyteller**; borrows Data Explainer counters/bars and Civic Analyst document cards, timelines and real maps) · formats: 1920×1080 film (four chapters) + four 1080×1920 reels “PART n OF 4” (60-75 s, twist-first cuts of each chapter's strongest beat, playbook section 8).")
o.append("Calendar topic: “Ep 4: From Normal School to University: the origins of the University of Calgary”. Kept. No repeat: the Dec 1 On This Day reel told Mount Royal College's 1910 founding; this film does not tell that story (Calgary College here is the separate 1910-1915 attempt at a university, a new angle). The episode number is not spoken or shown (Ep 3 never aired).")
o.append("Studio library (animation-studio, `select_assets.py brief.json`): reused the documentary music bed MUS-001 (documentary_calm_72bpm, original, royalty-free) layered with the engine's story pad (`mix.py`), the OSM downtown building data GEO-010 (positions of McDougall Centre and the 1912 library), City community boundaries and CTrain stations (calgary_base.json), timeline/counter/callout graphics in the engine's equivalents. The library's 3D downtown (three.js) was not composited: the engine's own OSM 3D city covers the one drone shot, and no scene needed downtown towers at street level.\n")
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
o.append("\n## 4. Production bible\n### 4.1 Visual direction and continuity bible\n- Lead identity Storyteller: painted 2.5D parallax (1905 street, the stone Normal School, the 1912 domed library, the storm-dark 1913 street, the red-brick Institute hall above the Bow, the open prairie campus rising 1958-1966), slow push-ins, warm dawn/dusk grade, grain and vignette (engine finish).\n- Borrowed: Data Explainer counter slams (2/26, $150,000, $40,000, $500,000, 4/24/101, 3 presidents, Sept. 8 1987, April 29 1966) and bars from zero (enrolment), vote bar; Civic Analyst document cards with highlight sweep (UCalgary calendar, DCB, UCalgary News), timelines, real Calgary maps with pins and today's community outlines.\n- Palette: navy #0b1f3a, gold #f2b632, cream #f3ead7, sandstone #c9a66b, brick #8a3b2a, alert red #e0523f, ORIGINS orange #F7931E (also the campus pin). Type: Fira Sans 600-900; vertical hook 136 px, lower-thirds 110 px, chips ≥ 48 px, quotes 72 px, closing question 110 px (never below the house style).\n- Continuity: the same seeded street for every downtown era beat; each institution has one fixed illustrated hero (Normal School = pale stone with a small dome and NORMAL SCHOOL sign; library = domed classical building with trees; Institute = red brick with a central tower and INSTITUTE · NORMAL SCHOOL sign); the campus grows from 0 → 2 → 3+ buildings in time order. Maps: north up with an N arrow, real geometry (OSM + City of Calgary), pins approximate and labelled so; Alberta map labelled “Schematic · not to scale”. Silhouettes and illustrations are labelled.\n- Series brand: “Calgary Insight ORIGINS” header from 3 s (never in the first 3 s); PART n OF 4 chip on reels; no episode number.")
o.append("\n### 4.2 Beat list per chapter (technique per beat; each chapter opens on a moving hook and builds to its reveal)\n")
REV = {1: 'reveal: the building is still there (McDougall Centre) and citizens set out to build their own university', 2: "reveal: the 'consolation prize' is today's SAIT", 3: 'reveal: the sod is turned on open prairie for the campus that would outgrow the prediction', 4: 'reveal: from a teachers\' school to a university of its own; the three sites linked on the map'}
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
o.append("### 4.4 Image prompts (keyframes / thumbnails; not run)\n- Film thumbnail 1280×720: “Night top-down map of Calgary, streets faint; three glowing pins (a downtown stone school, a domed 1912 library, a northwest campus), the campus outline lit orange; big headline space top.” Text: “" + P.THUMB_TEXT['film'] + "”.\n" + '\n'.join(f"- Part {n} 1080×1920: the same art as that part's opening frame; text “{P.THUMB_TEXT[n]}” in the top third (inside the centre 1080×1350)." for n in range(1, 5)) + "\n- Keyframe plates: the 1908 stone Normal School on a dusty street; a domed classical library at dawn with a hand-painted banner; a red-brick collegiate-gothic hall on a valley brow; a ceremonial shovel on open prairie with bulldozers; a 1960s quad with placards.")
o.append("\n### 4.5 Sound design\n- VO: Kokoro af_heart on the studio-probe lane (v2: lexicon, sentence pacing, takes, listen-back, polish); 0.85 s between lines, 1.2 s after each chapter question.\n- Music: the studio library's documentary bed (MUS-001, 72 bpm, original) layered with the engine's slow minor story pad, ducked under the voice (sidechain), voice on top; final mix loudness-normalised to -14 LUFS (`mix.py` → `sfx.py mix`).\n- Effects cue sheet (`cues.json`, generated per scene from scene.js, timestamps in seconds): impact on every hook; pops on map pins and the Alberta dots; thud on the Strathcona pin and the sod turning; whoosh on the river zoom and whips; shutter + click on document cards; ticks + impact on counters; riser under bars, the vote bar and rising buildings; rain under the 1913 crash; crowd murmur on street/protest scenes; wind under prairie scenes; city bed under the drone; swell under each question and the end card; click on chips and the subscribe tap.\n- Transitions: dissolve (default), whip into counters, zoom into maps, match between map views, push into documents, dissolve into questions.")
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
o.append(f"- Link: {P.LINK} (all communities, with the University of Calgary's community page). WebFetch of calgaryinsight.ca was refused in this run (PROVENANCE_REQUIRED, same as earlier runs); the page is confirmed from the site generator on main (web/seo_pages.py writes communities/index.html every build).\n")
o.append("## 6. Claims table\n\n| # | claim as worded | figure / unit / period / boundary | label | source URL | where in source |\n|---|---|---|---|---|---|")
for k, (cl, fig, lab, url, where) in CL.C.items(): o.append(f"| {k} | {cl} | {fig} | {lab} | {url} | {where} |")
o.append("\n## 7. Audit\nSee `audits/2026-12-02-ORIGINS.md`. Round 1: 73/73 PASS, 5 blocking flags (reel referents, a paraphrase in quotation marks, post-text digits); round 2: 74/74 PASS, 2 blocking flags (Part 2 and Part 4 reel referents); round 3: 74/74 PASS, no blocking flags → **APPROVED**. Round-3 minor items applied without changing any narration line: Part 4 reel restores the approved L57 (referendum) so its question refers to a vote; Part 1 caption drops “instead”; library pin relabelled “Calgary Public Library (1912)”; C21 note corrected; claim C75 added for the closing-question framing.")
open(sys.argv[1], 'w').write('\n'.join(o) + '\n'); print(sys.argv[1], len(o))

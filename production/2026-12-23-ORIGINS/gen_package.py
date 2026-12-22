"""Write the episode package: script, reel cuts, production bible, posts, claims, audit result.  python3 gen_package.py OUT.md"""
import sys, re, json, os
sys.path.insert(0, '/home/claude/work')
import episode as E, claims as CL, posts as P
from gen_audit import onscreen
TIMING = json.load(open('timing.json')) if os.path.exists('timing.json') else None
QC = open('qc.md').read() if os.path.exists('qc.md') else 'QC table added after the render (see below).'
est = lambda t: round(len(t.split()) / 2.45 + .3 * len(re.findall(r'[.?!:] ', t)), 1)
TECH = {'hook': 'visual hook: moving push-in / map dive + kinetic hook text, first word at frame 0', 'chapter': 'chapter card over the dawn prairie with the straight survey line',
        'land': '2.5D painted parallax prairie (Storyteller): survey line, staked lots and FOR SALE signs, palms, Hubalta station and train, trolley poles and ties, hamlets, school, buggy, bungalows',
        'avenue': '2.5D painted main street (17 Avenue) by era: 1920s boardwalk, 1940s village office, 1950s town (police car, parade, traffic light, street sign flip), 1960s transit, today (International Avenue signs, banners, MAX Purple lanes)',
        'stats': 'counter slam from zero to the audited value (Data Explainer)', 'doc': 'document card, highlight sweep as read (Civic Analyst)',
        'citymap': "real Calgary map, north up: today's Forest Lawn and Albert Park/Radisson Heights outlines lit, 17 Avenue SE line, villages split/merge, highway move, annexation sweep (where, what changed)",
        'bars': 'bar comparison drawn to scale from zero (how much changed)', 'timeline': 'timeline sweep with the five stages (what changed)', 'church': 'the former church building on the avenue, sign change; then the same building at night with the city limit far to the west (schematic)',
        'key': 'two labelled silhouettes pass a brass key in front of the town office', 'name': 'silhouette name card (labelled illustration)', 'question': 'closing question frame'}
o = []
o.append(f"# ORIGINS 2026-12-23 · Calgary Insight Origins · {E.TITLE}\n")
o.append("Slot ORIGINS (weekly documentary, released Wed 2026-12-23) · skills: calgary-origins-documentary + calgary-motion-director (lead **Storyteller**; borrows Data Explainer counters/bars and Civic Analyst document cards, timelines and real maps) · formats: 1920×1080 film (four chapters) + four 1080×1920 reels “PART n OF 4” (60-75 s, twist-first cuts of each chapter's strongest beat, playbook section 8).")
o.append(open("topic_note.md").read())
o.append(open("library_note.md").read())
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
o.append("\n## 4. Production bible\n### 4.1 Visual direction and continuity bible\n" + open("bible_note.md").read())
o.append("\n### 4.2 Beat list per chapter (technique per beat; each chapter opens on a moving hook and builds to its reveal)\n")
REV = {1: 'reveal: the prairie lots, the never-built railway and the myth, and three small hamlets', 2: 'reveal: the province makes the hamlets villages, then one village that elects its own council', 3: 'reveal: a town with its own main street, police and first traffic light, and Calgary\'s first mosque outside Calgary', 4: 'reveal: Calgary annexes the town, the key changes hands, and 17 Avenue becomes International Avenue'}
for n in range(1, 5):
    o.append(f"**Chapter {n}: {E.CH_TITLES[n]}** ({REV[n]})")
    for i, l in enumerate(E.L):
        if l['ch'] == n and not l['part_only']: o.append(f"- L{i} · {TECH.get(l['v']['kind'], l['v']['kind'])}")
    o.append("")
o.append("### 4.3 Storyboard cards (scene = line) with AI video prompts (path B, not run)\n\n| scene | engine build | purpose / technique | on-screen text | AI video prompt |\n|---|---|---|---|---|")
for i, l in enumerate(E.L):
    o.append(f"| S{i:02d} | {l['v']['kind']}{' (reel)' if l['part_only'] else ''} | {TECH.get(l['v']['kind'], '')} | {onscreen(l['v'])} | {l['ai']} |")
o.append("| END | end card | CTA | 💬 Comment below · SUBSCRIBE + bell · Follow @calgaryinsight · More at calgaryinsight.ca | Navy card, gold ridge drifting; the subscribe button is tapped. 4 s. |")
o.append("\nContinuity tags for every AI prompt: [east Calgary 1883-today, painted documentary look, warm side light, no real person's likeness, no logos or real business names].\n")
o.append("### 4.4 Image prompts (keyframes / thumbnails; not run)\n- Film thumbnail 1280×720: “Night top-down map of today's Calgary, the Forest Lawn and Albert Park/Radisson Heights outlines glowing gold with 17 Avenue SE lit; headline space top.” Text: “" + P.THUMB_TEXT['film'] + "”.\n" + '\n'.join(f"- Part {n} 1080×1920: the same art as that part's opening frame; text “{P.THUMB_TEXT[n]}” in the top third (inside the centre 1080×1350)." for n in range(1, 5)) + "\n- Keyframe plates: a straight survey line across the prairie at dawn; staked lots with FOR SALE signs; a small wooden prairie station; bare trolley poles at dusk; a 1950s small-town main street with a police car; a white-frame former church at dusk; two silhouettes passing a brass key; a busy multicultural avenue at dusk with centre bus lanes. All stylised, no real likeness.\n")
o.append("\n### 4.5 Sound design\n- VO: Kokoro af_heart on the studio-probe lane (v2: lexicon, sentence pacing, takes, listen-back, polish); 1.3 s between lines in the film (1.0 s in the reels), 2.0 s after each chapter question.\n- Music: the studio library's documentary bed (MUS-001, 72 bpm, original) layered with the engine's story pad, ducked under the voice, voice on top; final mix loudness-normalised to -14 LUFS (`mix.py` → `sfx.py mix`).\n- Effects cue sheet (`cues.json`, generated per scene from scene.js, timestamps in seconds): impact on every hook; wind on prairie scenes; crowd murmur and traffic on the avenue; parade drums/crowd; a ping for the traffic light; a train rumble and steam at Hubalta; a thud for the key and the annexation stamp; ticks + impacts on counters; riser on the bars; shutter + click on document cards; whooshes on whip transitions; swell on questions and the end card. Full timestamped list in cues.json.")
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
o.append(f"- Link: {P.LINK} (the Forest Lawn community page: HTTP 200 by curl on Dec 22, 2026, title 'Forest Lawn, Calgary: population, 311 requests and crime | Calgary Insight'). Film description link: {P.film_comment()}.\n")
o.append("## 6. Claims table\n\n| # | claim as worded | figure / unit / period / boundary | label | source URL | where in source |\n|---|---|---|---|---|---|")
for k, (cl, fig, lab, url, where) in CL.C.items(): o.append(f"| {k} | {cl} | {fig} | {lab} | {url} | {where} |")
o.append("\n## 7. Audit\n" + (open("audit_summary.md").read() if os.path.exists("audit_summary.md") else "Pending: the independent audit (section 3b) runs on this package before narration."))
open(sys.argv[1], 'w').write('\n'.join(o) + '\n'); print(sys.argv[1], len(o))

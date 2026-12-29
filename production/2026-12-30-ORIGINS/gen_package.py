"""Write the episode package: script, reel cuts, production bible, posts, claims, audit result.  python3 gen_package.py OUT.md"""
import sys, re, json, os
sys.path.insert(0, '/home/claude/work')
import episode as E, claims as CL, posts as P
from gen_audit import onscreen
TIMING = json.load(open('timing.json')) if os.path.exists('timing.json') else None
QC = open('qc.md').read() if os.path.exists('qc.md') else 'QC table added after the render (see below).'
est = lambda t: round(len(t.split()) / 2.45 + .3 * len(re.findall(r'[.?!:] ', t)), 1)
TECH = {'hook': 'visual hook: moving map dive / push-in + kinetic hook text, first word at frame 0', 'chapter': 'chapter card over the dawn prairie with wagon ruts',
        'trail': '2.5D painted parallax prairie (Storyteller): forts, Old North Trail glow, steamboat, bull trains, stagecoach, stopping house, train, cabin, street-sign flip, wagon-wheel marker',
        'strip': 'Macleod Trail in perspective (Storyteller/Data): moving lanes and traffic by era: 1950s drive-in, 1960s shopping centre, today\'s eight lanes',
        'route': 'schematic regional route map, legs drawn on (where): Fort Benton → Fort Whoop-Up → Fort Macleod → Calgary; stopping houses; wheel markers counted',
        'ddi': 'animated top-down schematic of the diverging diamond interchange (how it works)',
        'stats': 'counter slam from zero to the audited value (Data Explainer)', 'doc': 'document card, highlight sweep as read (Civic Analyst)',
        'citymap': "real Calgary map, north up: Macleod Trail drawn on in gold, arrow to Fort Macleod, Ramsay/Inglewood outlines, Spiller Road label, downtown one-way, highway shields (where, what changed)",
        'name': 'silhouette name card (labelled illustration)', 'question': 'closing question frame'}
o = []
o.append(f"# ORIGINS 2026-12-30 · Calgary Insight Origins · {E.TITLE}\n")
o.append("Slot ORIGINS (weekly documentary, released Wed 2026-12-30) · skills: calgary-origins-documentary + calgary-motion-director (lead **Storyteller**; borrows Data Explainer counters/bars and Civic Analyst document cards, timelines and real maps) · formats: 1920×1080 film (four chapters) + four 1080×1920 reels “PART n OF 4” (60-75 s, twist-first cuts of each chapter's strongest beat, playbook section 8).")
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
REV = {1: 'reveal: the trail was the last leg of a freight route from a Montana river port, hauled by oxen only in summer', 2: 'reveal: stagecoaches, stopping houses and the fare, until the railway put the trail out of business', 3: 'reveal: the trail\'s Calgary end was renamed Orr Street, then Spiller Road, and a wagon wheel now marks it', 4: 'reveal: the road today runs past the old drive-in site to Canada\'s first diverging diamond interchange'}
for n in range(1, 5):
    o.append(f"**Chapter {n}: {E.CH_TITLES[n]}** ({REV[n]})")
    for i, l in enumerate(E.L):
        if l['ch'] == n and not l['part_only']: o.append(f"- L{i} · {TECH.get(l['v']['kind'], l['v']['kind'])}")
    o.append("")
o.append("### 4.3 Storyboard cards (scene = line) with AI video prompts (path B, not run)\n\n| scene | engine build | purpose / technique | on-screen text | AI video prompt |\n|---|---|---|---|---|")
for i, l in enumerate(E.L):
    o.append(f"| S{i:02d} | {l['v']['kind']}{' (reel)' if l['part_only'] else ''} | {TECH.get(l['v']['kind'], '')} | {onscreen(l['v'])} | {l['ai']} |")
o.append("| END | end card | CTA | 💬 Comment below · SUBSCRIBE + bell · Follow @calgaryinsight · More at calgaryinsight.ca | Navy card, gold ridge drifting; the subscribe button is tapped. 4 s. |")
o.append("\nContinuity tags for every AI prompt: [southern Alberta 1874-today, painted documentary look, warm side light, no real person's likeness, no logos or real business names].\n")
o.append("### 4.4 Image prompts (keyframes / thumbnails; not run)\n- Film thumbnail 1280×720: “Night top-down map of today's Calgary with Macleod Trail glowing gold from downtown to the south city limit; headline space top.” Text: “" + P.THUMB_TEXT['film'] + "”.\n" + '\n'.join(f"- Part {n} 1080×1920: the same art as that part's opening frame; text “{P.THUMB_TEXT[n]}” in the top third (inside the centre 1080×1350)." for n in range(1, 5)) + "\n- Keyframe plates: a log palisade fort on a river island at dawn; a paddle-wheel steamboat at a river landing; a bull train of oxen and three wagons on prairie ruts; a red stagecoach and four horses in dust; a log stopping house at dusk; a steam train beside fading ruts; a green street sign SPILLER ROAD; a wagon-wheel marker by a river bridge; a 1950s drive-in screen at night; a top-down diverging diamond interchange. All stylised, no real likeness.\n")
o.append("\n### 4.5 Sound design\n- VO: Kokoro af_heart on the studio-probe lane (v2: lexicon, sentence pacing, takes, listen-back, polish); 1.3 s between lines in the film (1.0 s in the reels), 2.0 s after each chapter question.\n- Music: the studio library's documentary bed (MUS-001, 72 bpm, original) layered with the engine's story pad, ducked under the voice, voice on top; final mix loudness-normalised to -14 LUFS (`mix.py` → `sfx.py mix`).\n- Effects cue sheet (`cues.json`, generated per scene from scene.js, timestamps in seconds): impact on every hook; wind on prairie scenes; a low rumble under the bull trains and the train; hoof rumble and whooshes for the stagecoach; water for the steamboat landing; city traffic under the road and interchange scenes; murmur at the drive-in; whooshes on the street-sign flips; a riser as Macleod Trail draws onto the map; pops for route points, stopping houses and wheel markers; ticks + impacts on counters; shutter + click on document cards; swell on the Old North Trail beat, questions and the end card. Full timestamped list in cues.json.")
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
o.append(f"- Link: {P.LINK} (calgaryinsight.ca communities index: HTTP 200 by curl on Dec 29, 2026, title 'Calgary communities: population, 311 requests and crime for every neighbourhood | Calgary Insight'; WebFetch of calgaryinsight.ca has been refused in these runs (PROVENANCE_REQUIRED)). Film description link: {P.film_comment()}. Indigenous source line (film description): {P.SRC_LINE}.\n")
o.append("## 6. Claims table\n\n| # | claim as worded | figure / unit / period / boundary | label | source URL | where in source |\n|---|---|---|---|---|---|")
for k, (cl, fig, lab, url, where) in CL.C.items(): o.append(f"| {k} | {cl} | {fig} | {lab} | {url} | {where} |")
o.append("\n## 7. Audit\n" + (open("audit_summary.md").read() if os.path.exists("audit_summary.md") else "Pending: the independent audit (section 3b) runs on this package before narration."))
open(sys.argv[1], 'w').write('\n'.join(o) + '\n'); print(sys.argv[1], len(o))

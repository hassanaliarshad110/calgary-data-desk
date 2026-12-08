"""Write the auditor's input: narration, part cuts, on-screen text, captions/titles/thumbnails, figure map, claims table. No research notes.
   python3 gen_audit.py OUT.md"""
import sys, re
sys.path.insert(0, '/home/claude/work')
import episode as E, claims as CL, posts as P
PIN_LABEL = {'bowness': 'Bowness · 1914', 'renfrew': 'Renfrew · by 1929', 'airport': "Today's airport · since 1938", 'farm': 'Forced landing, 1918 (approx.)', 'currie': 'Currie Barracks', 'sait': 'SAIT (Heritage Hall)'}
TXT_KEYS = ['hook', 'chip', 'lower', 'sub', 'big', 'bigLabel', 'q', 'name', 'role', 'sub2', 'title', 'quote', 'sign']
def onscreen(v):
    out = []
    for k in TXT_KEYS:
        if v.get(k): out.append(f"{k}: “{v[k]}”")
    if v.get('items'): out.append('numbers: ' + '; '.join(f"“{a}” / “{b}”" for a, b in v['items']))
    if v.get('events'): out.append('timeline ' + f"{v['from_']}–{v['to']}: " + '; '.join(f"{e[2] if len(e) > 2 else e[0]} “{e[1]}”" for e in v['events']))
    k = v.get('kind'); bg = v.get('bg')
    if k == 'citymap' or (k in ('hook', 'question') and bg == 'map'):
        pins = v.get('pins') or (['bowness', 'renfrew', 'airport'] if k == 'question' else [])
        if pins: out.append('map pins: ' + ', '.join(f"“{PIN_LABEL[p]}”" for p in pins))
        if v.get('comms'): out.append('map highlights today\'s City of Calgary community outlines: ' + ', '.join(x.title() for x in v['comms']))
        if v.get('trail') or k == 'question': out.append('gold dashed line joins the pins in order')
        if v.get('homes'): out.append('small house icons fill the Renfrew outline')
        out.append('map credit: “Map data © OpenStreetMap contributors · City of Calgary Open Data · community outlines are today\'s · pins approximate”')
    if k == 'flight' or bg == 'flight':
        st = v.get('step', 1)
        if st == 3: out.append('schematic map of western North America (labelled “Schematic · not to scale”): dots “Calgary” and “Alaska”; arrows from the south through Calgary to Alaska')
        else: out.append('schematic Alberta map (labelled “Schematic · not to scale”): dots “Calgary” and “Edmonton”, a drawn railway line between them, a plane icon' + (' returning to Calgary then heading north' if st == 1 else ' arriving in Edmonton') + ('; small dots along the line flash ahead of the plane (telegraph)' if v.get('telegraph') else '') + ('; a modern jet icon and a mailbag icon' if v.get('modern') else ''))
    if k == 'runway' or bg == 'runway':
        out.append('top-down schematic airfield (labelled “Schematic · not to scale”): ' + (f"{v.get('count', 4)} runways draw in, {v.get('hangars')} hangar blocks" if v.get('hangars') else 'runways') + ('; a new long parallel runway drawn in gold' if v.get('newrw') or bg == 'runway' else ''))
    if k in ('land', 'name', 'stats', 'question', 'hook', 'chapter'):
        bits = []
        if v.get('strip') or k == 'chapter': bits.append('a mown grass strip')
        if v.get('hut') or k == 'chapter': bits.append('a small hut' + (' (close)' if v.get('hutClose') else ''))
        if v.get('sock'): bits.append('a windsock')
        if v.get('fair') or bg == 'fair': bits.append('fair tents and bunting')
        if v.get('carousel') or bg == 'carousel': bits.append('a merry-go-round')
        if v.get('plane') or k == 'chapter' or bg in ('carousel', 'forced'): bits.append('a biplane (' + (v.get('plane') or ('on the merry-go-round roof' if bg == 'carousel' else 'forced landing in a farm field' if bg == 'forced' else 'parked')) + ')')
        if v.get('farm') or bg == 'forced': bits.append('a farmhouse and fence line')
        if v.get('crowd'): bits.append('a crowd (simple figures)')
        if v.get('hangar'): bits.append(f"{v['hangar']} hangar(s)" + (' (one with a curved roof: the Rutledge Hangar, stylised)' if v.get('rutledge') else ''))
        if v.get('planes'): bits.append(f"{v['planes']} parked aircraft")
        if v.get('drill'): bits.append('a long drill hall')
        if v.get('terminal'): bits.append({'1956': 'a low 1950s terminal with a control cab', '1977': 'a long four-storey concrete terminal', '2016': 'a long glass terminal with a wave roof'}[v['terminal']])
        if v.get('jet'): bits.append('a jet flying over')
        if v.get('cargo'): bits.append('crates in the cockpit')
        if v.get('sign'): bits.append(f"gate sign “{v['sign']}”")
        if bits: out.append('illustration: ' + ', '.join(bits) + ' (stylised, not a likeness or photo)')
    if k == 'chapter': out.append('title card text: “CALGARY INSIGHT ORIGINS” / “From a Grass Field to YYC” / “PART 1 OF 4 · A HUT AND A GRASS STRIP”')
    if k == 'name': out.append('silhouette labelled “Silhouette for illustration”')
    if v.get('src'): out.append(f"source line: “{v['src']}”")
    return '; '.join(out) or '(picture only, no text)'

if __name__ == '__main__':
    out = []
    out.append(f"# Audit input · Calgary Insight Origins · {E.TITLE}\n")
    out.append("Format: ~9 min widescreen film (four chapters) + four vertical reels “PART n OF 4” (60-75 s each, cut from the same approved lines; the line marked 'reel only' in chapter 1 is used only as the Part 1 reel's opening hook, and the chapter 4 'reel only' question only as Part 4's closing question). Narration is read by a synthetic voice; numbers are written in words as spoken. Captions = narration word for word, except the spoken site name “calgary insight dot c a” is shown as “calgaryinsight.ca”. Silhouettes are labelled “Silhouette for illustration”; buildings, aircraft and fairgrounds are stylised illustrations (not likenesses or photos); maps of today's Calgary use real geometry (OpenStreetMap + City of Calgary community boundaries); Alberta / North America maps are schematic. Canadian metric units only (the one imperial source figure is converted and marked).\n")
    out.append("## 1. Narration (film), one line = one scene\n\n| id | ch | narration (spoken = caption) | claims | on-screen text and graphics |\n|---|---|---|---|---|")
    for i, l in enumerate(E.L):
        out.append(f"| L{i} | {l['ch']}{' (reel only)' if l['part_only'] else ''} | {l['text']} | {', '.join(l['claims']) or 'none (transition / question)'} | {onscreen(l['v'])} |")
    out.append(f"| END | film | {E.END_FILM} | none (CTA) | end card: “💬 Comment below” · SUBSCRIBE button with bell · “Follow @calgaryinsight” · “More at calgaryinsight.ca” |")
    out.append("\nOn screen in every scene after 3 s: logo header “Calgary Insight ORIGINS”; chapter chip “PART n OF 4 · <chapter title>” at each chapter start (film). Chapter titles: " + '; '.join(f"{k}: “{v}”" for k, v in E.CH_TITLES.items()) + ". Mid-video pop-up: “🔔 Follow @calgaryinsight for more Calgary stories”.\n")
    out.append("## 2. The four reels (each is a cut of these approved lines, in this order)\n")
    for n in range(1, 5):
        ids = E.PART_LINES[n] + ['P'] + [E.PART_Q[n]]
        out.append(f"- **Part {n}**: " + ' → '.join(f"L{i}" if i != 'P' else f"“{E.END_PART[n]}” (on screen: “▶ The full film / on our YouTube channel”" + (" + “Next: Part n+1 · title”)" if n < 4 else ")") for i in ids) + f". Chip “PART {n} OF 4” top-left; last frame: the question + “Drop your thoughts below 👇” + “calgaryinsight.ca” + “▶ Full film on YouTube”. No end card (under 2:00).")
    out.append("\n## 3. Post text (captions, titles, first comments, thumbnails)\n")
    out.append(f"- YouTube film title: “{P.YT_TITLE}”; tags: {', '.join(P.TAGS)}\n- YouTube film description (plus chapter timestamps “0:00 A Hut and a Grass Strip” etc. below the text: the house rules allow chapters in the full YouTube film description):\n```\n{P.FILM_CAPTION}\n```")
    for n, p in P.PARTS.items():
        out.append(f"- Part {n} title (YouTube Short): “{p['title']}”\n- Part {n} caption:\n```\n{p['hook']}\n{p['body']}\n{p['q']}\n\n▶ Full film: https://youtu.be/<id>   (Facebook: “▶ Full film on our YouTube channel: Calgary Insight”, link moved to the first comment)\n🌐 More Calgary stories, studies and analysis: calgaryinsight.ca\n{P.FOLLOW}\n\n{P.HASHTAGS}\n```\n  first comment: “{P.first_comment(n, 'facebook')}”")
    out.append("- Thumbnails (text + picture): film 1280×720 “" + P.THUMB_TEXT['film'] + "” over the night map of Calgary with Bowness, Renfrew and today's airport lit and joined; parts 1080×1920: " + '; '.join(f"Part {n} “{P.THUMB_TEXT[n]}” (same picture as that part's opening frame)" for n in range(1, 5)) + "; each with the Calgary Insight ORIGINS logo and a chip “PART n OF 4 · CALGARY INSIGHT ORIGINS” (film: “CALGARY INSIGHT ORIGINS”).\n")
    out.append("## 4. Claims table\n\n| # | claim as worded in the script | exact figure, unit, period, boundary | label | source URL | where in the source |\n|---|---|---|---|---|---|")
    for k, (cl, fig, lab, url, where) in CL.C.items():
        out.append(f"| {k} | {cl} | {fig} | {lab} | {url} | {where} |")
    open(sys.argv[1], 'w').write('\n'.join(out) + '\n')
    print(sys.argv[1], len(out))

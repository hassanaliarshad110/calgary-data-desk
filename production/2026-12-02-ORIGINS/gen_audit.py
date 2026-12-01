"""Write the auditor's input: narration, part cuts, on-screen text, captions/titles/thumbnails, figure map, claims table. No research notes.
   python3 gen_audit.py OUT.md"""
import sys, re
sys.path.insert(0, '/home/claude/work')
import episode as E, claims as CL, posts as P
PIN_LABEL = {'ucalgary': 'University of Calgary', 'mcdougall': 'McDougall Centre', 'library': 'Calgary Public Library (1912)', 'sait': 'SAIT', 'mcmahon': 'McMahon Stadium'}
TXT_KEYS = ['hook', 'chip', 'lower', 'sub', 'big', 'bigLabel', 'q', 'name', 'role', 'sub2', 'title', 'quote', 'sign']
def onscreen(v):
    out = []
    for k in TXT_KEYS:
        if v.get(k): out.append(f"{k}: “{v[k]}”")
    if v.get('items'): out.append('numbers: ' + '; '.join(f"“{a}” / “{b}”" for a, b in v['items']))
    if v.get('events'): out.append('timeline ' + f"{v['from_']}–{v['to']}: " + '; '.join(f"{e[2] if len(e) > 2 else e[0]} “{e[1]}”" for e in v['events']))
    if v.get('bars'): out.append('bar chart from zero (' + v.get('unit', '') + '): ' + '; '.join(f"{b[0]} “{b[2]}”" for b in v['bars']))
    if v.get('names'): out.append('sign repainted through: ' + ' → '.join(f"“{n}”" for n in v['names']))
    if v.get('placards'): out.append('placards: ' + ', '.join(f"“{p}”" for p in v['placards']))
    if v.get('kind') == 'vote': out.append(f"bar fills to about {v['pct']}% (label 'NEARLY 80%')")
    k = v.get('kind'); bg = v.get('bg')
    if k == 'citymap' or (k in ('hook', 'question') and bg == 'map'):
        pins = v.get('pins') or (['mcdougall', 'sait', 'ucalgary'] if k == 'question' else [])
        if pins: out.append('map pins: ' + ', '.join(f"“{PIN_LABEL[p]}”" for p in pins))
        if v.get('comms'): out.append('map highlights community outlines (City of Calgary community boundaries, today): ' + ', '.join(x.title() for x in v['comms']))
        if v.get('swap'): out.append('arrow from Hounsfield Heights to the campus outline')
        if v.get('trail'): out.append('gold line links the three pins in order')
        out.append('map credit: “Map data © OpenStreetMap contributors · City of Calgary Open Data · community outlines are today\'s · pins approximate”')
    if k == 'alberta' or bg == 'alberta':
        st = v.get('step', 3)
        out.append('schematic Alberta map (labelled “Schematic · not to scale”): dots “Calgary” and “Edmonton” with a star “CAPITAL” on Edmonton'
                   + ('; blue line “North Saskatchewan River” through Edmonton' if v.get('river') or bg == 'alberta' else '')
                   + ('; pin “Strathcona” on the south side of the river' if v.get('strath') or bg == 'alberta' else ''))
    if k == 'town' and v.get('hero') == 'normal': out.append('illustrated stone school building, sign “NORMAL SCHOOL” (illustration, not a likeness)')
    if (k == 'town' and v.get('hero') == 'library') or bg == 'library': out.append('illustrated domed library building (illustration)' + ('; banner “UNIVERSITY OF CALGARY”' if 'unofficially' in str(v.get('sub', '')) else ''))
    if k == 'town' and v.get('hero') == 'institute': out.append('illustrated red-brick hall with sandstone trim, sign “INSTITUTE · NORMAL SCHOOL” (illustration)')
    if k == 'town' and v.get('letter'): out.append('a typed letter on a committee table (no readable text)')
    if k == 'town' and v.get('stalled'): out.append('half-built buildings in the rain (illustration)')
    if k == 'town' and v.get('empty'): out.append('library windows go dark; sign “CLOSED”')
    if k == 'campus' or bg == 'campus':
        b = v.get('build', 0); out.append('illustrated prairie campus' + (f' with {b} simple modern buildings' if b else '') + ('; ceremonial shovel and bulldozer (sod turning)' if v.get('sod') else '') + ('; small jar of soil labelled “SOD TURNING 1958”' if v.get('jar') else '') + ('; crowd of students' if v.get('crowd') else ''))
    if k == 'hook' and v.get('forsale'): out.append('“FOR SALE” sign on an empty prairie lot')
    if k == 'name': out.append('silhouette labelled “Silhouette for illustration”')
    if v.get('chip') == 'INTERPRETATION': out.append('(chip marks this scene as interpretation)')
    if v.get('src'): out.append(f"source line: “{v['src']}”")
    return '; '.join(out) or '(picture only, no text)'

if __name__ == '__main__':
    out = []
    out.append(f"# Audit input · Calgary Insight Origins · {E.TITLE}\n")
    out.append("Format: ~9.5 min widescreen film (four chapters) + four vertical reels “PART n OF 4” (60-75 s each, cut from the same approved lines; L18 is used only in the Part 1 reel as its opening hook). Narration is read by a synthetic voice; numbers are written in words as spoken. Captions = narration word for word, except the spoken site name “calgary insight dot c a” is shown as “calgaryinsight.ca”. Silhouettes are labelled “Silhouette for illustration”; buildings are stylised illustrations (not likenesses or photos); maps of today's Calgary use real geometry; the Alberta map is schematic.\n")
    out.append("## 1. Narration (film), one line = one scene\n\n| id | ch | narration (spoken = caption) | claims | on-screen text and graphics |\n|---|---|---|---|---|")
    for i, l in enumerate(E.L):
        out.append(f"| L{i} | {l['ch']}{' (reel only)' if l['part_only'] else ''} | {l['text']} | {', '.join(l['claims']) or 'none (transition / question)'} | {onscreen(l['v'])} |")
    out.append(f"| END | film | {E.END_FILM} | none (CTA) | end card: “💬 Comment below” · SUBSCRIBE button with bell · “Follow @calgaryinsight” · “More at calgaryinsight.ca” |")
    out.append("\nOn screen in every scene after 3 s: logo header “Calgary Insight ORIGINS”; chapter chip “PART n OF 4 · <chapter title>” at each chapter start (film). Chapter titles: " + '; '.join(f"{k}: “{v}”" for k, v in E.CH_TITLES.items()) + ". Mid-video pop-up: “🔔 Follow @calgaryinsight for more Calgary stories”. Chapter card (L2) shows “CALGARY INSIGHT ORIGINS” / “From Normal School to University” / “PART 1 OF 4 · SOUTH OF THE RIVER”.\n")
    out.append("## 2. The four reels (each is a cut of these approved lines, in this order)\n")
    for n in range(1, 5):
        ids = E.PART_LINES[n] + ['P'] + [E.PART_Q[n]]
        out.append(f"- **Part {n}**: " + ' → '.join(f"L{i}" if i != 'P' else f"“{E.END_PART[n]}” (on screen: “▶ The full film / on our YouTube channel” + “Next: Part n+1 · title” on Parts 1-3 only; Part 4 shows no “Next” line)" for i in ids) + f". Chip “PART {n} OF 4” top-left; last frame: the question + “Drop your thoughts below 👇” + “calgaryinsight.ca” + “▶ Full film on YouTube”. No end card (under 2:00).")
    out.append("\n## 3. Post text (captions, titles, first comments, thumbnails)\n")
    out.append(f"- YouTube film title: “{P.YT_TITLE}”; tags: {', '.join(P.TAGS)}\n- YouTube film description (plus chapter timestamps “0:00 South of the River” etc. below the text: the house rules allow chapters in the full YouTube film description: “The full YouTube widescreen description may add chapters below the same short text, nothing else.”):\n```\n{P.FILM_CAPTION}\n```")
    for n, p in P.PARTS.items():
        out.append(f"- Part {n} title (YouTube Short): “{p['title']}”\n- Part {n} caption:\n```\n{p['hook']}\n{p['body']}\n{p['q']}\n\n▶ Full film: https://youtu.be/<id>   (Facebook: “▶ Full film on our YouTube channel: Calgary Insight”, link moved to the first comment)\n🌐 More Calgary stories, studies and analysis: calgaryinsight.ca\n{P.FOLLOW}\n\n{P.HASHTAGS}\n```\n  first comment: “{P.first_comment(n, 'facebook')}”")
    out.append("- Thumbnails (text + picture): film 1280×720 “" + P.THUMB_TEXT['film'] + "” over the night map of Calgary with the campus, McDougall Centre and the 1912 library pins lit; parts 1080×1920: " + '; '.join(f"Part {n} “{P.THUMB_TEXT[n]}” (same picture as that part's opening frame)" for n in range(1, 5)) + "; each with the Calgary Insight ORIGINS logo and a chip “PART n OF 4 · CALGARY INSIGHT ORIGINS” (film: “CALGARY INSIGHT ORIGINS”).\n")
    out.append("## 4. Claims table\n\n| # | claim as worded in the script | exact figure, unit, period, boundary | label | source URL | where in the source |\n|---|---|---|---|---|---|")
    for k, (cl, fig, lab, url, where) in CL.C.items():
        out.append(f"| {k} | {cl} | {fig} | {lab} | {url} | {where} |")
    open(sys.argv[1], 'w').write('\n'.join(out) + '\n')
    print(sys.argv[1], len(out))

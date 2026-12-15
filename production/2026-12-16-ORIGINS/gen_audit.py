"""Write the auditor's input: narration, part cuts, on-screen text, captions/titles/thumbnails, figure map, claims table. No research notes.
   python3 gen_audit.py OUT.md"""
import sys, re
sys.path.insert(0, '/home/claude/work')
import episode as E, claims as CL, posts as P
PIN_LABEL = {'shops': 'Ogden Shops', 'downtown': 'Downtown'}
TXT_KEYS = ['storyboard', 'hook', 'chip', 'lower', 'sub', 'note', 'q', 'name', 'role', 'sub2', 'title', 'quote']
LAND = [('stakes', 'survey stakes and turned earth on bare prairie'), ('steel', 'a steel shop frame rising'), ('crane', 'a derrick crane'), ('bunk', 'rows of frame bunkhouses with a mess hall'),
        ('shops', 'the long brick locomotive shop with tall windows, a powerhouse and a tall chimney'), ('long', '(lateral dolly along the long shop)'), ('chimneyUp', '(camera cranes up the chimney)'),
        ('loco', 'a steam locomotive'), ('diesel', 'a maroon-and-grey diesel locomotive'), ('hotel', 'a three-storey red-brick hotel with front verandas'), ('hotelClose', '(closer on the hotel)'),
        ('houses', 'rows of small cottages'), ('plats', 'surveyed lots'), ('streetcar', 'a red streetcar'), ('canal', 'a canal and a water tower'), ('laundry', 'a two-storey brick block with a lit shop window and washing lines'),
        ('redcross', 'a Red Cross flag on the hotel'), ('soldiers', 'simple figures with crutches and slings on the veranda'), ('hostel', 'a line of men in caps at the door, snow'),
        ('refit', 'gun barrels and machine tools at the shop doors'), ('sparks', 'sparks and lit windows'), ('gun', 'a grey naval gun on a mount'), ('flatcar', 'a flatcar'), ('gunClose', 'a grey 12-pounder-style naval gun on a pedestal (stylised)'),
        ('today', 'present-day setting (modern windows, cars)'), ('closing', 'shop doors closing, lights going out'), ('hq', 'a long low office building of old brick and new glass'), ('build', '(time-lapse rebuild)'),
        ('loco29', 'an old steam locomotive lifted by two cranes onto a temporary track on a downtown street at night'), ('far', '(the shops in the distance)')]
def onscreen(v):
    out = []
    for k in TXT_KEYS:
        if v.get(k): out.append(f"{k}: “{v[k]}”")
    if v.get('items') and v.get('kind') != 'bars': out.append('numbers: ' + '; '.join(f"“{a}” / “{b}”" for a, b in v['items']))
    if v.get('kind') == 'bars': out.append('bar chart “' + v['unit'] + '”: ' + '; '.join(f"{a}: {c}" for a, b, c in v['items']) + ' (bar heights to scale)')
    if v.get('events'): out.append('timeline ' + f"{v['from_']}–{v['to']}: " + '; '.join(f"{e[0]} “{e[1]}”" for e in v['events']))
    k = v.get('kind'); bg = v.get('bg')
    if k == 'citymap' or (k in ('hook', 'question') and bg == 'map'):
        pins = v.get('pins') or (['shops'] if k == 'question' else [])
        if pins: out.append('map pins: ' + ', '.join(f"“{PIN_LABEL[p]}”" for p in pins))
        comms = v.get('comms') or (['OGDEN', 'OGDEN SHOPS'] if k == 'question' else [])
        if comms: out.append("map highlights today's City of Calgary community outlines: " + ', '.join(x.title() for x in comms))
        if v.get('trail'): out.append('gold dashed line from downtown to the Ogden Shops' + (' (route schematic), with a small streetcar icon that becomes a bus icon' if v.get('tram') else ''))
        if v.get('homes'): out.append('small house icons fill the Ogden outline (illustrative)')
        out.append('map credit: “Map data © OpenStreetMap contributors · City of Calgary Open Data · community outlines are today\'s · pins approximate”')
    if k == 'rail':
        out.append('schematic map of southern Canada (labelled “Schematic · not to scale”): dots “Calgary”, “Montreal”, “Halifax”; ' + ('a flatcar with a gun travels from Calgary to Halifax' if v.get('step') == 1 else 'a tank icon at Montreal, a gun icon at Calgary'))
    if k == 'sea': out.append('illustration: grey North Atlantic at dusk, a small warship silhouette with a gun on its foredeck (stylised, not a specific ship)')
    if k in ('land', 'name', 'stats', 'question', 'hook', 'chapter', 'doc'):
        bits = [d for key, d in LAND if v.get(key)]
        if k == 'hook': bits += {'streetcar': ['a red streetcar on a lone track across snowy prairie toward the shop chimney'], 'gun': ['the long brick shop at dusk, a grey naval gun on a flatcar rolling out'], 'hq': ['a long low office building of old brick and glass with rail yards behind'], 'map': []}.get(bg, [])
        if k == 'chapter': bits.append('the long brick shop and chimney alone on the prairie at dawn')
        if k in ('stats', 'question', 'name') and bg: bits.append({'prairie': 'empty prairie at dawn', 'steel': 'the steel frame rising', 'shops': 'the brick shop', 'houses': 'cottages', 'idle': 'the shop at dusk with dark windows', 'guns': 'gun barrels on the shop floor', 'city': 'a dusk downtown skyline', 'hq': 'the head office', 'streetcar': 'the streetcar', 'gun': 'the gun on a flatcar', 'map': 'map of Ogden'}.get(bg, bg) + ' (background)')
        if bits: out.append('illustration: ' + ', '.join(bits) + ' (stylised, not a likeness or photo)')
    if k == 'chapter': out.append('title card text: “CALGARY INSIGHT ORIGINS” / “The Ogden Shops” / “PART 1 OF 4 · OUT ON THE OPEN PRAIRIE”')
    if k == 'name': out.append('silhouette labelled “Silhouette for illustration”')
    if k == 'doc': out.append('document card on a dark background')
    if v.get('src'): out.append(f"source line: “{v['src']}”")
    return '; '.join(out) or '(picture only, no text)'

if __name__ == '__main__':
    out = []
    out.append(f"# Audit input · Calgary Insight Origins · {E.TITLE}\n")
    out.append("Format: ~8.5 min widescreen film (four chapters) + four vertical reels “PART n OF 4” (60-75 s each, cut from the same approved lines; the chapter 4 line marked 'reel only' is used only as Part 4's closing question). Narration is read by a synthetic voice; numbers are written in words as spoken. Captions = narration word for word, except the spoken site name “calgary insight dot c a” is shown as “calgaryinsight.ca”. Silhouettes are labelled “Silhouette for illustration”; buildings, locomotives, guns and ships are stylised illustrations (not likenesses or photos); maps of today's Calgary use real geometry (OpenStreetMap + City of Calgary community boundaries); the Canada map is schematic. Canadian metric units only (imperial source figures are converted and marked “converted from …”). Visual hooks: the opening scene of the film (L0) and of every reel (Part 1 L0, Part 2 L17, Part 3 L32, Part 4 L47) is a 'hook' scene whose picture is already moving at frame 0 (camera push-in plus moving element, described under 'storyboard' in its row) and whose on-screen hook text is visible at frame 0 (kinetic type, first word on screen at 0.0 s, the rest punching in within about a second); no logo or title card before 3 s; each reel's opening frame uses the same design as its thumbnail.\n")
    out.append("## 1. Narration (film), one line = one scene\n\n| id | ch | narration (spoken = caption) | claims | on-screen text and graphics |\n|---|---|---|---|---|")
    for i, l in enumerate(E.L):
        if l['v']['kind'] == 'hook': l = dict(l, v=dict(l['v'], storyboard=l['ai']))
        out.append(f"| L{i} | {l['ch']}{' (reel only)' if l['part_only'] else ''} | {l['text']} | {', '.join(l['claims']) or 'none (transition / question)'} | {onscreen(l['v'])} |")
    out.append(f"| END | film | {E.END_FILM} | none (CTA) | end card: “💬 Comment below” · SUBSCRIBE button with bell · “Follow @calgaryinsight” · “More at calgaryinsight.ca” |")
    out.append("\nOn screen in every scene after 3 s: logo header “Calgary Insight ORIGINS”; chapter chip “PART n OF 4 · <chapter title>” at each chapter start (film). Chapter titles: " + '; '.join(f"{k}: “{v}”" for k, v in E.CH_TITLES.items()) + ". Mid-video pop-up: “🔔 Follow @calgaryinsight for more Calgary stories”.\n")
    out.append("## 2. The four reels (each is a cut of these approved lines, in this order)\n")
    for n in range(1, 5):
        ids = E.PART_LINES[n] + ['P'] + [E.PART_Q[n]]
        out.append(f"- **Part {n}**: " + ' → '.join(f"L{i}" if i != 'P' else f"“{E.END_PART[n]}” (on screen: “▶ The full film / on our YouTube channel”" + (" + “Next: Part n+1 · title”)" if n < 4 else ")") for i in ids) + f". Chip “PART {n} OF 4” top-left; last frame: the question + “Drop your thoughts below 👇” + “calgaryinsight.ca” + “▶ Full film on YouTube”. No end card (under 2:00).")
    out.append("\n## 3. Post text (captions, titles, first comments, thumbnails)\n")
    out.append(f"- YouTube film title: “{P.YT_TITLE}”; tags: {', '.join(P.TAGS)}\n- YouTube film description top lines:\n```\n{P.FILM_DESC_TOP}\n```\n- YouTube film description continues (plus chapter timestamps “0:00 Out on the Open Prairie” etc. below the text: the house rules allow chapters in the full YouTube film description):\n```\n{P.FILM_CAPTION}\n```")
    for n, p in P.PARTS.items():
        out.append(f"- Part {n} title (YouTube Short): “{p['title']}”\n- Part {n} caption:\n```\n{p['hook']}   (Instagram first line instead: “{P.IG_HOOK[n]}”)\n{p['body']}\n{p['q']}\n\n▶ Full film: https://youtu.be/<id>   " + ("(Facebook, this part only: its own post with “▶ Full film on our YouTube channel: Calgary Insight”, the link moved to the first comment)" if n == 3 else "(Instagram Reel + YouTube Short only; Facebook gets one part per episode)") + f"\n🌐 More Calgary stories, studies and analysis: calgaryinsight.ca\n{P.FOLLOW}\n\n{P.HASHTAGS}   (Instagram: {P.IG_HASHTAGS})\n```\n  first comment: “{P.first_comment(n, 'facebook')}”")
    out.append("- Thumbnails (text + picture): film 1280×720 “" + P.THUMB_TEXT['film'] + "” over the night map of Calgary with the Ogden Shops outline lit; parts 1080×1920: " + '; '.join(f"Part {n} “{P.THUMB_TEXT[n]}” (same picture as that part's opening frame)" for n in range(1, 5)) + "; each with the Calgary Insight ORIGINS logo and a chip “PART n OF 4 · CALGARY INSIGHT ORIGINS” (film: “CALGARY INSIGHT ORIGINS”).\n")
    out.append("## 4. Claims table\n\n| # | claim as worded in the script | exact figure, unit, period, boundary | label | source URL | where in the source |\n|---|---|---|---|---|---|")
    for k, (cl, fig, lab, url, where) in CL.C.items():
        out.append(f"| {k} | {cl} | {fig} | {lab} | {url} | {where} |")
    open(sys.argv[1], 'w').write('\n'.join(out) + '\n')
    print(sys.argv[1], len(out))

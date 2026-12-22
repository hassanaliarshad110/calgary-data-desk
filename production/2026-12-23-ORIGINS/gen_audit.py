"""Write the auditor's input: narration, part cuts, on-screen text, captions/titles/thumbnails, figure map, claims table. No research notes.
   python3 gen_audit.py OUT.md"""
import sys, re
sys.path.insert(0, '/home/claude/work')
import episode as E, claims as CL, posts as P
PIN_LABEL = {'downtown': 'Downtown', 'mosque': "Former St. Luke's Anglican Church (approx.)"}
TXT_KEYS = ['storyboard', 'hook', 'chip', 'lower', 'sub', 'note', 'q', 'name', 'role', 'sub2', 'title', 'quote', 'sign']
LAND = [('section', 'a dead-straight survey line with stakes across bare prairie'), ('lots', 'a grid of survey stakes with red flags on the prairie'), ('forsale', 'FOR SALE signs on posts'),
        ('palms', 'tall palm trees over a green lawn under a warm sun (no gates, graves or people)'), ('station', 'a small wooden railway station beside a single track'), ('train', 'a steam train passing'),
        ('ties', 'a stack of railway ties'), ('poles', 'a row of bare trolley poles'), ('ghostcar', 'a faint ghostly streetcar outline that fades away (labelled as the myth)'),
        ('hamlets', 'three small clusters of houses far apart, labelled Albert Park, Forest Lawn, Hubalta'), ('wagon', 'a horse-drawn wagon with trunks'), ('school', 'a one-room schoolhouse with a bell tower'),
        ('buggy', 'a horse and buggy on a dirt road, an old motor coach passing, a distant skyline'), ('oneHome', 'one small house with a lit window'), ('dust', 'blowing dust'), ('homes', 'rows of small bungalows with lit windows')]
AVE = [('police', 'a 1950s town police car'), ('postoffice', 'a post office and a general store'), ('build', 'new shopfronts appearing one by one (time-lapse)'), ('parade', 'a parade with flags and a float'),
       ('renumber', 'a street sign flipping to a new number'), ('townbus', 'a small town bus'), ('power', 'power poles along the street'), ('light', 'a single traffic light changing colour'),
       ('office', 'a small village office with a lamp in the window'), ('store', 'a grocery and a general store'), ('transit', 'a 1960s city bus at a stop in the snow'), ('world', 'shop signs in many colours (generic words, no real business names)'),
       ('banner', 'lamp-post banners reading "International Avenue"'), ('brt', 'a bus with purple accents in dedicated centre lanes, labelled "MAX Purple"'), ('townies', 'two older figures on a bench in the evening'), ('signDrop', '(the sign swings up)')]
ERA = {'1920': 'a 1920s dirt main street with false-front wooden shops and boardwalks', '1940': 'a 1940s snowy village main street', '1950': 'a 1950s small-town main street with low shops and cars',
       '1960': 'a 1960s main street with snow', 'today': "today's busy avenue with colourful shop signs"}
def onscreen(v):
    out = []
    for k in TXT_KEYS:
        if v.get(k): out.append(f"{k}: “{v[k]}”")
    if v.get('items') and v.get('kind') != 'bars': out.append('numbers: ' + '; '.join(f"“{a}” / “{b}”" for a, b in v['items']))
    if v.get('kind') == 'bars': out.append('bar chart “' + v['unit'] + '”: ' + '; '.join(f"{a}: {c}" for a, b, c in v['items']) + ' (bar heights to scale, from zero)')
    if v.get('events'): out.append('timeline ' + f"{v['from_']}–{v['to']}: " + '; '.join(f"{e[0]} “{e[1]}”" for e in v['events']))
    k = v.get('kind'); bg = v.get('bg')
    if k == 'citymap' or (k in ('hook', 'question') and bg == 'map'):
        pins = v.get('pins') or []
        if pins: out.append('map pins: ' + ', '.join(f"“{PIN_LABEL[p]}”" for p in pins))
        comms = v.get('comms') or (E.FL if k == 'question' else [])
        if comms: out.append("map highlights today's City of Calgary community outlines: " + ', '.join(x.title() for x in comms))
        if v.get('ave') or k == 'question': out.append('a gold line along 17 Avenue SE labelled “17 AVENUE SE”')
        if v.get('labels'): out.append('the two outlines labelled “ALBERT PARK” and “FOREST LAWN” (1934)')
        if v.get('merge'): out.append('the two outlines merge into one labelled “VILLAGE OF FOREST LAWN”')
        if v.get('hwy'): out.append('a highway shield “1” slides north off 17 Avenue (schematic) and 17 Avenue is relabelled “HWY 1A”')
        if v.get('annex'): out.append("Calgary's blue colour sweeps east over the outlines; stamp “PART OF CALGARY”")
        if v.get('dim'): out.append('the outlines dimmed, downtown pulsing')
        out.append('map credit: “Map data © OpenStreetMap contributors · City of Calgary Open Data · community outlines are today\'s · pins approximate”')
    if k in ('land', 'name', 'stats', 'question', 'hook', 'chapter', 'doc', 'avenue', 'church', 'key'):
        bits = [d for key, d in LAND if v.get(key)]
        if k == 'avenue': bits = [ERA.get(v.get('era'), '')] + [d for key, d in AVE if v.get(key)] + bits
        if k == 'church': bits.append("a small white-frame former church building on the avenue; its sign changes from “ST. LUKE'S ANGLICAN CHURCH” to “MOSQUE · 1960”" if v.get('phase') == 1 else 'the same building at night; far to the west a gold dashed line marked “CITY LIMIT (SCHEMATIC)”')
        if k == 'key': bits.append('two silhouettes in 1960s suits (labelled “Silhouette for illustration”), a big brass key passing between them, a small town office behind with the sign “TOWN OF FOREST LAWN”')
        if k == 'hook': bits += {'village': ['push-in on a small village office with a lamp in the window on a snowy main street'], 'church': ['push-in on the small white-frame former church building, sign “MOSQUE · 1960”'], 'key': ['a big brass key passing between two silhouette hands in front of the town office (sign “TOWN OF FOREST LAWN”)'], 'map': []}.get(bg, [])
        if k == 'chapter': bits.append('a straight survey line across the prairie at dawn')
        if k in ('stats', 'question', 'name') and bg: bits.append({'lots': 'the staked prairie with FOR SALE signs', 'village': 'the village main street', 'avenue': 'the 1950s avenue at dusk', 'church': 'the small former church', 'today': "today's avenue", 'map': ''}.get(bg, bg) + ' (background)')
        bits = [b for b in bits if b and b != ' (background)']
        if bits: out.append('illustration: ' + ', '.join(bits) + ' (stylised, not a likeness or photo)')
    if k == 'chapter': out.append('title card text: “CALGARY INSIGHT ORIGINS” / “The Town of Forest Lawn” / “PART 1 OF 4 · LOTS ON THE OPEN PRAIRIE”')
    if k in ('name', 'key'): out.append('silhouette labelled “Silhouette for illustration”')
    if k == 'doc': out.append('document card on a dark background')
    if v.get('src'): out.append(f"source line: “{v['src']}”")
    return '; '.join(out) or '(picture only, no text)'

if __name__ == '__main__':
    out = []
    out.append(f"# Audit input · Calgary Insight Origins · {E.TITLE}\n")
    out.append("Format: ~9 min widescreen film (four chapters) + four vertical reels “PART n OF 4” (60-75 s each, cut from the same approved lines; lines marked 'reel only' are used only in the reels: a twist opener for Parts 2-4 and Part 4's closing question). Narration is read by a synthetic voice; numbers are written in words as spoken. Captions = narration word for word, except the spoken site name “calgary insight dot c a” is shown as “calgaryinsight.ca”. Silhouettes are labelled “Silhouette for illustration”; streets, buildings, vehicles and landscapes are stylised illustrations (not likenesses or photos); maps use today's City of Calgary community outlines.\n")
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
    out.append(f"- YouTube film title: “{P.YT_TITLE}”; tags: {', '.join(P.TAGS)}\n- YouTube film description top lines:\n```\n{P.FILM_DESC_TOP}\n```\n- YouTube film description continues (plus chapter timestamps “0:00 {E.CH_TITLES[1]}” etc.: the house rules allow chapters in the full YouTube film description):\n```\n{P.FILM_CAPTION}\n```")
    for n, p in P.PARTS.items():
        fb = "(Facebook, this part only: its own post with “▶ Full film on our YouTube channel: Calgary Insight”, the link moved to the first comment)" if n == E.FACEBOOK_PART else "(Instagram Reel + YouTube Short only; Facebook gets one part per episode)"
        out.append(f"- Part {n} title (YouTube Short): “{p['title']}”\n- Part {n} caption:\n```\n{p['hook']}   (Instagram first line instead: “{P.IG_HOOK[n]}”)\n{p['body']}\n{p['q']}\n\n▶ Full film: https://youtu.be/<id>   {fb}\n🌐 More Calgary stories, studies and analysis: calgaryinsight.ca\n{P.FOLLOW}\n\n{P.HASHTAGS}   (Instagram: {P.IG_HASHTAGS})\n```\n  first comment: “{P.first_comment(n, '<platform>')}”")
    out.append("- Thumbnails (text + picture): film 1280×720 “" + P.THUMB_TEXT['film'] + "” over the night map of Calgary with the Forest Lawn and Albert Park/Radisson Heights outlines lit; parts 1080×1920: " + '; '.join(f"Part {n} “{P.THUMB_TEXT[n]}” (same picture as that part's opening frame)" for n in range(1, 5)) + "; each with the Calgary Insight ORIGINS logo and a chip “PART n OF 4 · CALGARY INSIGHT ORIGINS” (film: “CALGARY INSIGHT ORIGINS”).\n")
    out.append("## 4. Claims table\n\n| # | claim as worded in the script | exact figure, unit, period, boundary | label | source URL | where in the source |\n|---|---|---|---|---|---|")
    for k, (cl, fig, lab, url, where) in CL.C.items():
        out.append(f"| {k} | {cl} | {fig} | {lab} | {url} | {where} |")
    open(sys.argv[1], 'w').write('\n'.join(out) + '\n')
    print(sys.argv[1], len(out))

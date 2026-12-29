"""Write the auditor's input: narration, part cuts, on-screen text, captions/titles/thumbnails, figure map, claims table. No research notes.
   python3 gen_audit.py OUT.md"""
import sys, re
sys.path.insert(0, '/home/claude/work')
import episode as E, claims as CL, posts as P
PIN_LABEL = {'downtown': 'Downtown', 'cityhall': 'City Hall (approx.)', 'plaza': 'Olympic Plaza (approx.)', 'stampede': 'Stampede grounds (approx.)'}
TXT_KEYS = ['storyboard', 'hook', 'chip', 'lower', 'sub', 'note', 'q', 'name', 'role', 'sub2', 'title', 'quote']
TRAIL = [('fort', 'a small log palisade fort with a flag'), ('river', 'a river beside it'), ('steam', 'a paddle-wheel steamboat at a riverbank landing with crates'), ('oxen', 'a bull train: a team of oxen pulling three freight wagons in a row along wagon ruts, a driver walking beside'),
         ('grass', 'oxen grazing in tall grass'), ('coach', 'a stagecoach pulled by four horses'), ('halted', '(the coach halted)'), ('stop', 'a log stopping house with lit windows'), ('mail', 'a POST OFFICE sign and mail bags'),
         ('rail', 'a steam train on new rails beside the wagon ruts'), ('fade', 'grass growing back over the empty ruts'), ('last', 'a single bull train fading into the sunset'), ('cabin', 'a small log cabin where the ruts end'),
         ('marker', 'a wagon wheel mounted on a stone base beside the ruts'), ('bridge', 'a river bridge and a downtown skyline behind'), ('snow', 'falling snow'), ('oldtrail', 'a faint, much older footpath glowing under the wagon ruts and running on to the horizon (no people shown)')]
def onscreen(v):
    out = []
    for k in TXT_KEYS:
        if v.get(k): out.append(f"{k}: “{v[k]}”")
    if v.get('items'): out.append('numbers: ' + '; '.join(f"“{a}” / “{b}”" for a, b in v['items']))
    k = v.get('kind'); bg = v.get('bg')
    if k == 'citymap' or (k == 'hook' and bg == 'map'):
        if v.get('mac'): out.append('a gold line drawn along today\'s Macleod Trail (OpenStreetMap road lines named Macleod Trail), labelled “MACLEOD TRAIL”')
        if v.get('south'): out.append('an arrow at the south city limit pointing off the map, labelled “TO FORT MACLEOD ↓”')
        pins = v.get('pins') or []
        if pins: out.append('map pins: ' + ', '.join(f"“{PIN_LABEL[p]}”" for p in pins))
        if v.get('oneway'): out.append('small arrows pointing north along Macleod Trail downtown, chip “ONE WAY ↑”')
        if v.get('shield'): out.append('highway shields “2A” on the line and “2” at the south end')
        comms = v.get('comms') or []
        if comms: out.append("map highlights today's City of Calgary community outlines: " + ', '.join(x.title() for x in comms))
        if v.get('spiller'): out.append('a label “SPILLER ROAD · ORIGINAL ALIGNMENT (PRE-1967)” beside the Ramsay outline, no line drawn for it')
        out.append('map credit: “Map data © OpenStreetMap contributors · City of Calgary Open Data · community outlines are today\'s · pins approximate”')
    if k == 'route':
        st = v.get('step', 5)
        pts = ['Calgary (gold dot)', 'Fort Macleod'] + (['Fort Whoop-Up', 'Fort Benton, Montana', 'the Missouri River (blue line)', 'the Canada–US border (dashed line, labelled “ALBERTA” / “MONTANA”)'] if st >= 3 else [])
        legs = {1: 'a gold line from Calgary south to Fort Macleod', 2: 'the Calgary–Fort Macleod line labelled “MACLEOD TRAIL”', 3: 'the view zooms out south across the border', 4: 'a dashed line crawls from Fort Benton north to Fort Whoop-Up, then west to Fort Macleod', 5: 'the whole route lit: Fort Benton → Fort Whoop-Up → Fort Macleod → Calgary, the last leg labelled “MACLEOD TRAIL”'}
        out.append('schematic map of southern Alberta and northern Montana with points: ' + ', '.join(pts) + '; ' + legs[st])
        if v.get('coachdot'): out.append('a small stagecoach icon travelling the route')
        if v.get('stops'): out.append(f"{v['stops']} small house icons along the Macleod Trail leg (schematic positions)")
        if v.get('wheels'): out.append(f"{v['wheels']} small wagon-wheel icons along the Fort Macleod–Calgary leg, counted up to “{v['wheels']}” (schematic positions)")
        out.append('credit: “Schematic · not to scale · positions approximate”')
    if k in ('trail', 'name', 'stats', 'question', 'hook', 'chapter', 'doc'):
        bits = [d for key, d in TRAIL if v.get(key)]
        if v.get('signs'): bits.append(('a green modern street sign' if v.get('modern') else 'a wooden street sign') + ' showing ' + ' → '.join(f"“{x}”" for x in v['signs']) + (' (flipping)' if len(v['signs']) > 1 else ''))
        if k == 'trail': bits.insert(0, {'dawn': 'dawn', 'day': 'day', 'dusk': 'dusk', 'storm': 'winter', 'night': 'night'}.get(v.get('tod', 'day'), '') + ' on the open prairie with wagon ruts and the Rockies on the horizon')
        if k == 'hook': bits += {'coach': ['a stagecoach and four horses racing toward the camera along prairie ruts, dust'], 'sign': ['push-in on a street sign flipping “MACLEOD TRAIL” → “ORR STREET” → “SPILLER ROAD”'], 'ddi': ['top-down animated diagram of a diverging diamond interchange; two streams of cars cross to the left side on the bridge'], 'map': []}.get(bg, [])
        if k == 'chapter': bits.append('wagon ruts curving across the prairie at dawn')
        if k in ('stats', 'question', 'name') and bg: bits.append({'oxen': 'the bull train on the prairie', 'coach': 'the stagecoach', 'fort': 'the log fort', 'stop': 'the stopping house', 'homestead': 'a log cabin at the end of the ruts', 'cabin': 'the log cabin with a train passing behind', 'marker': 'the wagon-wheel marker', 'ddi': 'the interchange diagram'}.get(bg, bg) + ' (background)')
        bits = [b for b in bits if b]
        if bits: out.append('illustration: ' + ', '.join(bits) + ' (stylised, not a likeness or photo)')
    if k == 'strip':
        e = v.get('era', 'today'); bits = [{'today': "a wide modern arterial road with " + str(v.get('lanes', 6)) + " lanes of traffic", '1950': 'a 1950s road at the edge of town', '1960': 'a 1960s road'}[e]]
        if v.get('drivein'): bits.append('a drive-in movie screen (blank glowing screen, no film shown) with rows of 1950s cars')
        if v.get('mall'): bits.append('a long low 1960s shopping centre with a parking lot (generic, no logos)')
        out.append('illustration: ' + ', '.join(bits) + ' (stylised)')
    if k == 'ddi': out.append('animated top-down diagram of a diverging diamond interchange (generic, schematic): a road crossing a bridge; ' + ('the two directions of traffic cross to the left side on the bridge and back' if v.get('cross') else 'the diamond shape draws itself') + ('; a turning car peels off to the left without crossing the oncoming lanes' if v.get('turn') else '') + '; label “Schematic”')
    if k == 'chapter': out.append('title card text: “CALGARY INSIGHT ORIGINS” / “Macleod Trail” / “PART 1 OF 4 · THE ROAD TO FORT BENTON”')
    if k == 'name': out.append('silhouette labelled “Silhouette for illustration”')
    if k == 'doc': out.append('document card on a dark background')
    if v.get('src'): out.append(f"source line: “{v['src']}”")
    return '; '.join(out) or '(picture only, no text)'

if __name__ == '__main__':
    out = []
    out.append(f"# Audit input · Calgary Insight Origins · {E.TITLE}\n")
    out.append("Format: ~8 min widescreen film (four chapters) + four vertical reels “PART n OF 4” (60-75 s each, cut from the same approved lines; lines marked 'reel only' are used only in the reels: a twist opener for Parts 2-4 and Part 4's closing question). Narration is read by a synthetic voice; numbers are written in words as spoken. Captions = narration word for word, except the spoken site name “calgary insight dot c a” is shown as “calgaryinsight.ca”. Silhouettes are labelled “Silhouette for illustration”; trails, forts, vehicles, roads and landscapes are stylised illustrations (not likenesses or photos); city maps use today's City of Calgary boundary and community outlines and OpenStreetMap roads; the regional route map is schematic. The film and its caption carry the Indigenous-content source line (one Métis settler is named in chapter 3): “📚 Source (Métis settler): City of Calgary, Eighth Street SE & the Old North Trail”.\n")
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
    out.append("- Thumbnails (text + picture): film 1280×720 “" + P.THUMB_TEXT['film'] + "” over the night map of Calgary with today's Macleod Trail lit in gold (Part 2: the stagecoach; Part 3: the street sign; Part 4: the interchange diagram); parts 1080×1920: " + '; '.join(f"Part {n} “{P.THUMB_TEXT[n]}” (same picture as that part's opening frame)" for n in range(1, 5)) + "; each with the Calgary Insight ORIGINS logo and a chip “PART n OF 4 · CALGARY INSIGHT ORIGINS” (film: “CALGARY INSIGHT ORIGINS”).\n")
    out.append("## 4. Claims table\n\n| # | claim as worded in the script | exact figure, unit, period, boundary | label | source URL | where in the source |\n|---|---|---|---|---|---|")
    for k, (cl, fig, lab, url, where) in CL.C.items():
        out.append(f"| {k} | {cl} | {fig} | {lab} | {url} | {where} |")
    open(sys.argv[1], 'w').write('\n'.join(out) + '\n')
    print(sys.argv[1], len(out))

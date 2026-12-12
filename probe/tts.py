"""On This Day archive fetch v2, 2026-12-12 (temporary; part 3; tts.py is restored right after). Threaded, hard time budget."""
import json, os, re, sys, time, urllib.request, urllib.parse, threading
from concurrent.futures import ThreadPoolExecutor
sys.stdout.reconfigure(line_buffering=True)
T0 = time.time(); BUDGET = 11 * 60
out = sys.argv[1]; os.makedirs(out + '/ocr', exist_ok=True); os.makedirs(out + '/hits', exist_ok=True)
UA = {'User-Agent': 'CalgaryInsight-archive-reader/1.0 (calgaryinsight.ca)'}
def get(url, tries=2, to=25):
    err = None
    for i in range(tries):
        if time.time() - T0 > BUDGET: return None
        try: return urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=to).read().decode('utf-8', 'replace')
        except Exception as e: err = e; time.sleep(2)
    print('FAIL', url, err); return None
cols = set()
for ident in ('SDN_1911120901', 'EDD_1907120601'):
    m = get(f'https://archive.org/metadata/{ident}/metadata')
    print('meta', ident, (m or '')[:300])
    if m:
        c = json.loads(m).get('result', {}).get('collection', [])
        cols.update([c] if isinstance(c, str) else c)
cols = sorted(c for c in cols if c not in ('americana', 'additional_collections')) or ['peel']
print('collections', cols, round(time.time() - T0))
json.dump(cols, open(out + '/collections.json', 'w'))
colq = ' OR '.join(f'collection:{c}' for c in cols)
SKIP = set(range(1900, 1916))
def search(y):
    q = f'date:[{y}-12-12 TO {y}-12-14] AND mediatype:texts AND ({colq})'
    r = get('https://archive.org/advancedsearch.php?' + urllib.parse.urlencode({'q': q, 'fl[]': ['identifier', 'title', 'date'], 'rows': 1000, 'output': 'json'}, doseq=True), to=40)
    try: docs = json.loads(r)['response']['docs'] if r else []
    except Exception: docs = []
    for d in docs: d['year'] = y
    print('search', y, len(docs), round(time.time() - T0)); return docs
allitems = []
with ThreadPoolExecutor(6) as ex:
    for docs in ex.map(search, range(1916, 1936)): allitems += docs
json.dump(allitems, open(out + '/items.json', 'w'), indent=0)
first = {}
for d in sorted(allitems, key=lambda d: str(d.get('date', ''))):
    m = re.match(r'^([A-Z0-9]+)_(\d{8})\d\d$', d['identifier'])
    if not m: continue
    first.setdefault((d['year'], m.group(1)), d)
sel = [d for (y, p), d in sorted(first.items()) if y not in SKIP and y <= 1935]
print('ocr to fetch', len(sel), round(time.time() - T0))
index = []; lock = threading.Lock()
def ocr(d):
    ident = d['identifier']
    t = get(f'https://archive.org/download/{ident}/{ident}_djvu.txt', to=40)
    rec = {**d, 'ocr': bool(t)}
    if t:
        open(f'{out}/ocr/{ident}.txt', 'w').write(t)
        pages = t.split('\f'); hits = []
        for pi, pg in enumerate(pages):
            for m in re.finditer(r'(?i)calga\w*|ca1gary|calgarv', pg): hits.append((pi, m.start(), pg[max(0, m.start() - 700): m.start() + 900]))
        txt = []; last = (-1, -10000)
        for pi, st, ctx in hits:
            if pi == last[0] and st - last[1] < 900: continue
            txt.append(f'=== {ident} page-index {pi} (of {len(pages)}) offset {st} ===\n{ctx}\n'); last = (pi, st)
        if txt: open(f'{out}/hits/{ident}.txt', 'w').write('\n'.join(txt))
        rec.update(pages=len(pages), calgary_hits=len(hits))
    with lock: index.append(rec)
with ThreadPoolExecutor(8) as ex: list(ex.map(ocr, sel))
json.dump(sorted(index, key=lambda d: d['identifier']), open(out + '/index.json', 'w'), indent=1)
print('done', len(index), round(time.time() - T0))

import xml.etree.ElementTree as ET
out_s = out + '/scan'; os.makedirs(out_s, exist_ok=True)
def getb(url, to=60, tries=3):
    for i in range(tries):
        try: return urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=to).read()
        except Exception as e: print('retry', url, e); time.sleep(3)
    return None
JOBS = [('EDI_1916121201', [['Daylight'], ['daylight'], ['Costello'], ['proportional'], ['Proportional'], ['DECEMBER', '12,', '1916']])]
for ident, keysets in JOBS:
    m = getb(f'https://archive.org/metadata/{ident}')
    if m: open(f'{out_s}/{ident}_metadata.json', 'wb').write(m)
    x = getb(f'https://archive.org/download/{ident}/{ident}_djvu.xml', to=180)
    if not x: print('no xml', ident); continue
    root = ET.fromstring(x); pages = []; found = {}
    for pi, obj in enumerate(root.iter('OBJECT')):
        w = int(obj.get('width')); h = int(obj.get('height')); words = []
        for wd in obj.iter('WORD'):
            c = [int(v) for v in wd.get('coords').split(',')[:4]]
            words.append([wd.text or '', c[0], c[3], c[2], c[1]])
        pages.append((w, h, words))
        toks = [a[0].strip(',.:;').lower() for a in words]
        for ks in keysets:
            kk = [k.strip(',.').lower() for k in ks]
            for i in range(len(toks) - len(kk) + 1):
                if all(toks[i + k].startswith(kk[k]) for k in range(len(kk))):
                    found.setdefault(' '.join(ks), []).append([pi, i]); break
    print(ident, 'pages', len(pages), 'found', found)
    json.dump({'found': found, 'sizes': [(p[0], p[1]) for p in pages]}, open(f'{out_s}/{ident}_pages.json', 'w'))
    want = {0} | {v[0] for L in found.values() for v in L}
    for pi in sorted(want):
        w, h, words = pages[pi]
        json.dump({'width': w, 'height': h, 'words': words}, open(f'{out_s}/{ident}_p{pi}_words.json', 'w'))
        img = getb(f'https://archive.org/download/{ident}/page/n{pi}_w2400.jpg', to=120)
        if img: open(f'{out_s}/{ident}_n{pi}_w2400.jpg', 'wb').write(img)
        full = getb(f'https://archive.org/download/{ident}/page/n{pi}.jpg', to=180)
        if full: open(f'{out_s}/{ident}_n{pi}_full.jpg', 'wb').write(full)
print('done')

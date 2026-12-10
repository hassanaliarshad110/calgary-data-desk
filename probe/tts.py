"""On This Day archive fetch v2, 2026-12-10 (temporary; tts.py is restored right after). Threaded, hard time budget."""
import json, os, re, sys, time, urllib.request, urllib.parse, threading
from concurrent.futures import ThreadPoolExecutor
sys.stdout.reconfigure(line_buffering=True)
T0 = time.time(); BUDGET = 16 * 60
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
SKIP = {1900, 1901, 1903, 1905, 1907, 1908, 1911}
def search(y):
    q = f'date:[{y}-12-10 TO {y}-12-16] AND mediatype:texts AND ({colq})'
    r = get('https://archive.org/advancedsearch.php?' + urllib.parse.urlencode({'q': q, 'fl[]': ['identifier', 'title', 'date'], 'rows': 1000, 'output': 'json'}, doseq=True), to=40)
    try: docs = json.loads(r)['response']['docs'] if r else []
    except Exception: docs = []
    for d in docs: d['year'] = y
    print('search', y, len(docs), round(time.time() - T0)); return docs
allitems = []
with ThreadPoolExecutor(6) as ex:
    for docs in ex.map(search, range(1900, 1970)): allitems += docs
json.dump(allitems, open(out + '/items.json', 'w'), indent=0)
first = {}
for d in sorted(allitems, key=lambda d: str(d.get('date', ''))):
    m = re.match(r'^([A-Z0-9]+)_(\d{8})\d\d$', d['identifier'])
    if not m: continue
    first.setdefault((d['year'], m.group(1)), d)
sel = [d for (y, p), d in sorted(first.items()) if y not in SKIP and y <= 1930]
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

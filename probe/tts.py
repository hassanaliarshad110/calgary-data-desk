"""On This Day archive fetch, 2026-12-10 (temporary; tts.py is restored right after).
Lists Peel's Prairie Provinces newspaper issues on the Internet Archive dated Dec 10-16 for 1900-1969,
downloads OCR for the first issue on/after Dec 10 of each paper (allowed years up to 1935), and extracts Calgary passages."""
import json, os, re, sys, time, urllib.request, urllib.parse
out = sys.argv[1]; os.makedirs(out + '/ocr', exist_ok=True); os.makedirs(out + '/hits', exist_ok=True)
UA = {'User-Agent': 'CalgaryInsight-archive-reader/1.0 (calgaryinsight.ca)'}
def get(url, tries=4, binary=False):
    for i in range(tries):
        try:
            r = urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=60).read()
            return r if binary else r.decode('utf-8', 'replace')
        except Exception as e:
            err = e; time.sleep(3 * (i + 1))
    print('FAIL', url, err); return None
cols = set()
for ident in ('SDN_1911120901', 'EDD_1907120601', 'GCC_1909120201'):
    m = get(f'https://archive.org/metadata/{ident}')
    if m:
        c = json.loads(m).get('metadata', {}).get('collection', [])
        cols.update([c] if isinstance(c, str) else c)
print('collections', cols)
cols = [c for c in cols if c not in ('americana', 'additional_collections')]
json.dump(sorted(cols), open(out + '/collections.json', 'w'))
colq = ' OR '.join(f'collection:{c}' for c in cols)
SKIP = {1900, 1901, 1903, 1905, 1907, 1908, 1911}
allitems = []
for y in range(1900, 1970):
    q = f'date:[{y}-12-10 TO {y}-12-16] AND mediatype:texts AND ({colq})'
    url = 'https://archive.org/advancedsearch.php?' + urllib.parse.urlencode({'q': q, 'fl[]': ['identifier', 'title', 'date'], 'rows': 1000, 'output': 'json'}, doseq=True)
    r = get(url)
    docs = json.loads(r)['response']['docs'] if r else []
    for d in docs:
        d['year'] = y; allitems.append(d)
    print(y, len(docs)); time.sleep(0.5)
json.dump(allitems, open(out + '/items.json', 'w'), indent=0)
# first issue on/after Dec 10 per paper prefix per year
first = {}
for d in sorted(allitems, key=lambda d: d.get('date', '')):
    m = re.match(r'^([A-Z0-9]+)_(\d{8})\d\d$', d['identifier'])
    if not m: continue
    key = (d['year'], m.group(1))
    if key not in first: first[key] = d
sel = [d for (y, p), d in sorted(first.items()) if y not in SKIP and y <= 1935]
print('ocr to fetch', len(sel))
index = []
for d in sel:
    ident = d['identifier']
    t = get(f'https://archive.org/download/{ident}/{ident}_djvu.txt')
    if not t: index.append({**d, 'ocr': False}); continue
    open(f'{out}/ocr/{ident}.txt', 'w').write(t)
    pages = t.split('\f')
    hits = []
    for pi, pg in enumerate(pages):
        for m in re.finditer(r'(?i)calga\w*|ca1gary|calgarv', pg):
            hits.append((pi, m.start(), pg[max(0, m.start() - 700): m.start() + 900]))
    # merge overlapping
    txt = []; last = (-1, -10000)
    for pi, st, ctx in hits:
        if pi == last[0] and st - last[1] < 900: continue
        txt.append(f'=== {ident} page-index {pi} (of {len(pages)}) offset {st} ===\n{ctx}\n'); last = (pi, st)
    if txt: open(f'{out}/hits/{ident}.txt', 'w').write('\n'.join(txt))
    index.append({**d, 'ocr': True, 'pages': len(pages), 'calgary_hits': len(hits)})
    time.sleep(0.3)
json.dump(index, open(out + '/index.json', 'w'), indent=1)
print('done')

import urllib.parse, os, sys, urllib.request, json, time, re
out = sys.argv[1]; os.makedirs(out, exist_ok=True)
H = {'User-Agent': 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/120 Safari/537.36'}
def get(u):
    err = None
    for k in range(3):
        try: return urllib.request.urlopen(urllib.request.Request(u, headers=H), timeout=120).read()
        except Exception as e: err = e; time.sleep(4)
    raise err
res = {}
ids = ['cu31924026910251']
for q in ['title:(masnavi) AND creator:(whinfield)', 'title:(masnavi i ma\'navi)', 'title:(selected poems divani shamsi tabriz)']:
    try:
        u = 'https://archive.org/advancedsearch.php?q=' + urllib.parse.quote(q) + '&fl[]=identifier&fl[]=title&fl[]=date&fl[]=creator&rows=30&output=json'
        d = json.loads(get(u)); res['search:' + q] = d['response']['docs']
        for doc in d['response']['docs']:
            dt = str(doc.get('date') or '')
            if doc['identifier'] not in ids and (dt[:4] < '1929' if dt else True): ids.append(doc['identifier'])
    except Exception as e: res['search:' + q] = repr(e)
for ident in ids[:10]:
    try:
        md = json.loads(get(f'https://archive.org/metadata/{ident}'))
        meta = md.get('metadata', {}); fs = [f['name'] for f in md.get('files', []) if f['name'].endswith('_djvu.txt')]
        res[ident] = {'title': meta.get('title'), 'date': meta.get('date'), 'creator': meta.get('creator'), 'files': fs}
        for f in fs[:1]:
            open(os.path.join(out, ident + '.txt'), 'wb').write(get(f'https://archive.org/download/{ident}/{urllib.parse.quote(f)}'))
    except Exception as e: res[ident] = repr(e)
for u in ['https://sacred-texts.com/isl/masnavi/msn03.htm', 'https://www.sacred-texts.com/isl/masnavi/msn03.htm', 'https://www.intratext.com/IXT/ENG0134/_INDEX.HTM'] + [f'https://www.intratext.com/IXT/ENG0134/_P{i}.HTM' for i in range(12, 26)]:
    n = u.split('//')[1].replace('/', '_')
    try: open(os.path.join(out, n), 'wb').write(get(u)); res[n] = 'ok'
    except Exception as e: res[n] = repr(e)
# grep
hits = {}
for fn in os.listdir(out):
    try: t = open(os.path.join(out, fn), encoding='utf-8', errors='ignore').read()
    except Exception: continue
    for m in re.finditer(r'(?i)(mineral|inorganic|died as|I died|from the mineral)', t):
        hits.setdefault(fn, []).append(t[max(0, m.start()-600):m.end()+900])
json.dump(hits, open(os.path.join(out, 'hits.json'), 'w'), indent=1)
json.dump(res, open(os.path.join(out, 'res.json'), 'w'), indent=1); print(json.dumps(res)[:3000])

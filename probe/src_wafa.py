import urllib.parse
import os, sys, urllib.request, json, time, re
out = sys.argv[1]; os.makedirs(out, exist_ok=True)
H = {'User-Agent': 'Mozilla/5.0 (X11; Linux x86_64) Chrome/120 Safari/537.36'}
def get(u):
    err = None
    for k in range(3):
        try: return urllib.request.urlopen(urllib.request.Request(u, headers=H), timeout=180).read()
        except Exception as e: err = e; time.sleep(5)
    raise err
res = {}
srcs = [('nich_I_II.txt', 'mathnawiofjalalu0002unse'), ('whin1898.txt', 'masnaviimanavisp00jala_0'),
        ('whin1887.txt', 'cu31924026910251'), ('divan1898.txt', 'india.history.resource.111025')]
for name, ident in srcs:
    try:
        md = json.loads(get(f'https://archive.org/metadata/{ident}'))
        meta = md.get('metadata', {})
        fs = [f['name'] for f in md.get('files', []) if f['name'].endswith('_djvu.txt')]
        res['meta:' + name] = {k: meta.get(k) for k in ('title', 'date', 'creator', 'publisher', 'volume')}
        res['meta:' + name]['djvu'] = fs
        open(os.path.join(out, name), 'wb').write(get(f'https://archive.org/download/{ident}/{urllib.parse.quote(fs[0]) if fs else ident + "_djvu.txt"}'))
        res[name] = os.path.getsize(os.path.join(out, name))
    except Exception as e: res[name] = repr(e)
kws = ['seeker', 'seeketh', 'seeking', 'dog', 'Majnun', 'Majnún', 'Laila', 'Layla', 'the Cave', 'search', 'the finder', 'shall find']
for name, _ in srcs:
    p = os.path.join(out, name)
    if not os.path.exists(p): continue
    t = open(p, encoding='utf-8', errors='replace').read()
    for kw in kws:
        hits = [mm.start() for mm in re.finditer(re.escape(kw), t, re.I)]
        res[f'{name}:{kw}'] = len(hits)
for name, _ in srcs:
    p = os.path.join(out, name)
    if os.path.exists(p) and os.path.getsize(p) > 40_000_000: os.remove(p)
json.dump(res, open(os.path.join(out, 'res.json'), 'w'), indent=1); print(json.dumps(res)[:3000])

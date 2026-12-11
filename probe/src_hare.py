import os, sys, json, time, urllib.request, urllib.parse
out = sys.argv[1]; os.makedirs(out, exist_ok=True)
H = {'User-Agent': 'Mozilla/5.0 (X11; Linux x86_64) Chrome/120 Safari/537.36'}
def get(u):
    err = None
    for k in range(3):
        try: return urllib.request.urlopen(urllib.request.Request(u, headers=H), timeout=180).read()
        except Exception as e: err = e; time.sleep(5)
    raise err
res = {}
for name, ident in [('nich_I_II.txt', 'mathnawiofjalalu0002unse')]:
    try:
        md = json.loads(get(f'https://archive.org/metadata/{ident}'))
        meta = md.get('metadata', {})
        res['meta'] = {k: meta.get(k) for k in ('title', 'date', 'creator', 'publisher', 'volume')}
        fs = [f['name'] for f in md.get('files', []) if f['name'].endswith('_djvu.txt')]
        open(os.path.join(out, name), 'wb').write(get(f'https://archive.org/download/{ident}/{urllib.parse.quote(fs[0])}'))
        res[name] = os.path.getsize(os.path.join(out, name))
    except Exception as e: res[name] = repr(e)
json.dump(res, open(os.path.join(out, 'res.json'), 'w'), indent=1); print(json.dumps(res))

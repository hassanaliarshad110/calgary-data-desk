import urllib.parse, os, sys, urllib.request, json, time, re
out = sys.argv[1]; os.makedirs(out, exist_ok=True)
H = {'User-Agent': 'Mozilla/5.0 (X11; Linux x86_64) Chrome/120 Safari/537.36'}
def get(u):
    err = None
    for k in range(3):
        try: return urllib.request.urlopen(urllib.request.Request(u, headers=H), timeout=120).read()
        except Exception as e: err = e; time.sleep(4)
    raise err
res = {}
for name, u in [('nich_I_II.txt', 'https://archive.org/download/mathnawiofjalalu0002unse/mathnawiofjalalu0002unse_djvu.txt'),
                ('whinfield_msn01.htm', 'https://sacred-texts.com/isl/masnavi/msn01.htm'),
                ('whinfield_msn01b.htm', 'https://www.sacred-texts.com/isl/masnavi/msn01.htm')]:
    try: open(os.path.join(out, name), 'wb').write(get(u)); res[name] = 'ok'
    except Exception as e: res[name] = repr(e)
for ident in ['mathnawiofjalalu0002unse']:
    try:
        md = json.loads(get(f'https://archive.org/metadata/{ident}')); m = md.get('metadata', {})
        res['meta'] = {k: m.get(k) for k in ('title', 'date', 'creator', 'publisher', 'volume')}
    except Exception as e: res['meta'] = repr(e)
# excerpts around keywords
for name in ('nich_I_II.txt', 'whinfield_msn01.htm', 'whinfield_msn01b.htm'):
    p = os.path.join(out, name)
    if not os.path.exists(p): continue
    t = open(p, encoding='utf-8', errors='replace').read()
    for kw in ['Qazwin', 'Qazw', 'tattoo', 'lancet', 'needle', 'lion without']:
        hits = [m.start() for m in re.finditer(kw, t)]
        res[f'{name}:{kw}'] = len(hits)
        if hits:
            a = max(0, hits[0] - 3000); open(os.path.join(out, f'ex_{name}_{kw.replace(" ","_")}.txt'), 'w').write(t[a:hits[0] + 9000])
json.dump(res, open(os.path.join(out, 'res.json'), 'w'), indent=1); print(json.dumps(res)[:3000])

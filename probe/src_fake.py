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
for name, u in [('nich_I_II.txt', 'https://archive.org/download/mathnawiofjalalu0002unse/mathnawiofjalalu0002unse_djvu.txt'),
                ('whin1898.txt', 'https://archive.org/download/masnaviimanavisp00jala_0/masnaviimanavisp00jala_0_djvu.txt'),
                ('divan1898.txt', 'https://archive.org/download/india.history.resource.111025/india.history.resource.111025_djvu.txt')]:
    try: open(os.path.join(out, name), 'wb').write(get(u)); res[name] = 'ok'
    except Exception as e: res[name] = repr(e)
try:
    m = json.loads(get('https://archive.org/metadata/mathnawiofjalalu0002unse')).get('metadata', {})
    res['meta'] = {k: m.get(k) for k in ('title', 'date', 'creator', 'publisher', 'volume')}
except Exception as e: res['meta'] = repr(e)
kws = ['false coin', 'counterfeit', 'base coin', 'genuine coin', 'current coin', 'true coin', 'spurious', 'base metal', 'touchstone', 'alloy']
for name in ('nich_I_II.txt', 'whin1898.txt', 'divan1898.txt'):
    p = os.path.join(out, name)
    if not os.path.exists(p): continue
    t = open(p, encoding='utf-8', errors='replace').read()
    for kw in kws:
        hits = [mm.start() for mm in re.finditer(kw, t, re.I)]
        res[f'{name}:{kw}'] = len(hits)
        for i, h in enumerate(hits[:12]):
            open(os.path.join(out, f'ex_{name}_{kw.replace(" ","_")}_{i}.txt'), 'w').write(t[max(0, h-2500):h+2500])
for name in ('nich_I_II.txt', 'whin1898.txt', 'divan1898.txt'):
    p = os.path.join(out, name)
    if os.path.exists(p) and os.path.getsize(p) > 40_000_000: os.remove(p)
json.dump(res, open(os.path.join(out, 'res.json'), 'w'), indent=1); print(json.dumps(res)[:3000])

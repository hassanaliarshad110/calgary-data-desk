import urllib.parse, os, sys, urllib.request, json, time, re, subprocess
out = sys.argv[1]; os.makedirs(out, exist_ok=True)
H = {'User-Agent': 'Mozilla/5.0 (X11; Linux x86_64) Chrome/120 Safari/537.36'}
def get(u):
    err = None
    for k in range(3):
        try: return urllib.request.urlopen(urllib.request.Request(u, headers=H), timeout=180).read()
        except Exception as e: err = e; time.sleep(5)
    raise err
res = {}
# Machiavelli: Discourses (Thomson) + Prince (Marriott) from Standard Ebooks GitHub
for name, repo in [('disc', 'niccolo-machiavelli_discourses-on-the-first-decade-of-titus-livius_ninian-hill-thomson'), ('prince', 'niccolo-machiavelli_the-prince_w-k-marriott')]:
    d = os.path.join(out, name)
    r = subprocess.run(['git', 'clone', '-q', '--depth', '1', f'https://github.com/standardebooks/{repo}', d + '_repo'], capture_output=True, text=True)
    res['clone:' + name] = r.returncode
    if r.returncode == 0:
        os.makedirs(d, exist_ok=True)
        td = os.path.join(d + '_repo', 'src', 'epub', 'text')
        for f in sorted(os.listdir(td)):
            subprocess.run(['cp', os.path.join(td, f), d])
        subprocess.run(['rm', '-rf', d + '_repo'])
        res['files:' + name] = sorted(os.listdir(d))[:400]
# Rumi: Whinfield 1898, Whinfield 1887, Nicholson vol II (Books I-II tr.), vol IV (Books III-IV tr.)
srcs = [('whin1898.txt', 'masnaviimanavisp00jala_0'), ('whin1887.txt', 'cu31924026910251'), ('nich_I_II.txt', 'mathnawiofjalalu0002unse')]
for name, ident in srcs:
    try:
        md = json.loads(get(f'https://archive.org/metadata/{ident}'))
        meta = md.get('metadata', {})
        fs = [f['name'] for f in md.get('files', []) if f['name'].endswith('_djvu.txt')]
        res['meta:' + name] = {k: meta.get(k) for k in ('title', 'date', 'creator', 'publisher', 'volume')}
        open(os.path.join(out, name), 'wb').write(get(f'https://archive.org/download/{ident}/{urllib.parse.quote(fs[0])}'))
        res[name] = os.path.getsize(os.path.join(out, name))
    except Exception as e: res[name] = repr(e)
hits = {}
for name, _ in srcs:
    p = os.path.join(out, name)
    if not os.path.exists(p): continue
    t = open(p, encoding='utf-8', errors='replace').read()
    for m in re.finditer(r'(?i)\b(envy|envious|envier|jealous)', t):
        hits.setdefault(name, []).append([m.start(), t[max(0, m.start()-400):m.end()+400]])
json.dump(hits, open(os.path.join(out, 'hits.json'), 'w'), indent=1)
json.dump(res, open(os.path.join(out, 'res.json'), 'w'), indent=1); print(json.dumps(res)[:3000])

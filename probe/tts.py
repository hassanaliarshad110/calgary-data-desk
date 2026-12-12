"""On This Day scan fetch, 2026-12-12 (temporary; tts.py is restored right after)."""
import json, os, re, sys, time, urllib.request
import xml.etree.ElementTree as ET
sys.stdout.reconfigure(line_buffering=True)
out = sys.argv[1]; os.makedirs(out, exist_ok=True)
UA = {'User-Agent': 'CalgaryInsight-archive-reader/1.0 (calgaryinsight.ca)'}
def get(url, to=60, tries=3):
    for i in range(tries):
        try: return urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=to).read()
        except Exception as e: print('retry', url, e); time.sleep(3)
    return None
JOBS = [('WKT_1912121201', [['Flier'], ['Dominion', 'land', 'office', 'at', 'Calgary'], ['blindly'], ['December', '12,', '1912'], ['DECEMBER', '12,', '1912'], ['WETASKIWIN', 'TIMES'], ['Wetaskiwin', 'Times']]),
        ('BIR_1912121301', [['$50,000'], ['Calgary', 'land', 'office']])]
for ident, keysets in JOBS:
    m = get(f'https://archive.org/metadata/{ident}')
    if m: open(f'{out}/{ident}_metadata.json', 'wb').write(m)
    x = get(f'https://archive.org/download/{ident}/{ident}_djvu.xml', to=180)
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
    json.dump({'found': found, 'sizes': [(p[0], p[1]) for p in pages]}, open(f'{out}/{ident}_pages.json', 'w'))
    want = {0} | {v[0] for L in found.values() for v in L}
    for pi in sorted(want):
        w, h, words = pages[pi]
        json.dump({'width': w, 'height': h, 'words': words}, open(f'{out}/{ident}_p{pi}_words.json', 'w'))
        img = get(f'https://archive.org/download/{ident}/page/n{pi}_w2400.jpg', to=120)
        if img: open(f'{out}/{ident}_n{pi}_w2400.jpg', 'wb').write(img)
        full = get(f'https://archive.org/download/{ident}/page/n{pi}.jpg', to=180)
        if full: open(f'{out}/{ident}_n{pi}_full.jpg', 'wb').write(full)
print('done')

for url in ['https://calgaryinsight.ca/city-stories/', 'https://calgaryinsight.ca/visit/explore/', 'https://calgaryinsight.ca/']:
    try:
        r = urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=40); body = r.read().decode('utf-8', 'replace')
        open(out + '/linkcheck.txt', 'a').write(f'{url} {r.status} {len(body)} ' + re.sub(r'\s+', ' ', re.sub(r'<[^>]+>', ' ', body))[:1500] + '\n\n')
    except Exception as e: open(out + '/linkcheck.txt', 'a').write(f'{url} FAIL {e}\n')

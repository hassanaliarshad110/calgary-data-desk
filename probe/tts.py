"""On This Day scan fetch, 2026-12-10 (temporary; tts.py is restored right after)."""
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
for ident, keys in (('EDO_1913121001', ['WOMAN', 'ELECTED', 'IN', 'CALGARY']), ('CHR_1913121101', ['Annie', 'Foote'])):
    m = get(f'https://archive.org/metadata/{ident}')
    if m: open(f'{out}/{ident}_metadata.json', 'wb').write(m)
    x = get(f'https://archive.org/download/{ident}/{ident}_djvu.xml', to=120)
    if not x: print('no xml', ident); continue
    root = ET.fromstring(x)
    objs = root.iter('OBJECT'); found = None; pages = []
    for pi, obj in enumerate(root.iter('OBJECT')):
        w = int(obj.get('width')); h = int(obj.get('height')); words = []
        for wd in obj.iter('WORD'):
            c = [int(v) for v in wd.get('coords').split(',')[:4]]   # l,b,r,t
            words.append([wd.text or '', c[0], c[3], c[2], c[1]])
        pages.append((w, h, words))
        toks = [a[0].strip(',.') for a in words]
        for i in range(len(toks) - len(keys) + 1):
            if all(toks[i + k].lower().startswith(keys[k].lower()) for k in range(len(keys))):
                found = pi if found is None else found
    print(ident, 'pages', len(pages), 'found', found)
    json.dump({'found_page_index': found, 'sizes': [(p[0], p[1]) for p in pages]}, open(f'{out}/{ident}_pages.json', 'w'))
    for pi in sorted({0, found if found is not None else 0}):
        w, h, words = pages[pi]
        json.dump({'width': w, 'height': h, 'words': words}, open(f'{out}/{ident}_p{pi}_words.json', 'w'))
        img = get(f'https://archive.org/download/{ident}/page/n{pi}_w2400.jpg', to=120)
        if img: open(f'{out}/{ident}_n{pi}_w2400.jpg', 'wb').write(img)
        full = get(f'https://archive.org/download/{ident}/page/n{pi}.jpg', to=180)
        if full: open(f'{out}/{ident}_n{pi}_full.jpg', 'wb').write(full)
for u, n in (('https://calgaryinsight.ca/communities/', 'ci_communities.html'),):
    b = get(u)
    if b: open(f'{out}/{n}', 'wb').write(b)
print('done')

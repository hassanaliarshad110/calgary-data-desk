import urllib.parse, os, sys, urllib.request, json, time
out = sys.argv[1]; os.makedirs(out, exist_ok=True)
H = {'User-Agent': 'Mozilla/5.0 (X11; Linux x86_64) Chrome/120 Safari/537.36'}
def get(u):
    err = None
    for k in range(3):
        try: return urllib.request.urlopen(urllib.request.Request(u, headers=H), timeout=120).read()
        except Exception as e: err = e; time.sleep(4)
    raise err
res = {}
ids = ['mathnawiofjalalu0002unse', 'cu31924026910251']
for q in ['title:(selected poems divani shamsi tabriz)', 'title:(divani shamsi tabriz) AND creator:(nicholson)', 'title:(mathnawi) AND creator:(nicholson)']:
    try:
        u = 'https://archive.org/advancedsearch.php?q=' + urllib.parse.quote(q) + '&fl[]=identifier&fl[]=title&fl[]=date&fl[]=creator&rows=30&output=json'
        d = json.loads(get(u)); res['search:' + q] = d['response']['docs']
        for doc in d['response']['docs']:
            if 'divan' in (doc.get('title') or '').lower() and doc['identifier'] not in ids: ids.append(doc['identifier'])
    except Exception as e: res['search:' + q] = repr(e)
for ident in ids[:8]:
    try:
        md = json.loads(get(f'https://archive.org/metadata/{ident}'))
        meta = md.get('metadata', {}); fs = [f['name'] for f in md.get('files', []) if f['name'].endswith('_djvu.txt')]
        res[ident] = {'title': meta.get('title'), 'date': meta.get('date'), 'creator': meta.get('creator'), 'files': fs}
        for f in fs[:1]:
            open(os.path.join(out, ident + '.txt'), 'wb').write(get(f'https://archive.org/download/{ident}/{urllib.parse.quote(f)}'))
    except Exception as e: res[ident] = repr(e)
for name, u in [('wiki_rumi.txt', 'https://en.wikipedia.org/w/index.php?title=Rumi&action=raw'),
                ('wiki_divan.txt', 'https://en.wikipedia.org/w/index.php?title=Divan-e_Shams-e_Tabrizi&action=raw'),
                ('britannica_rumi.html', 'https://www.britannica.com/biography/Rumi'),
                ('iranica_divan.html', 'https://www.iranicaonline.org/articles/divan-e-sams-e-tabrizi'),
                ('nicholson_divan.pdf', 'https://bnk.institutkurde.org/images/pdf/43SW7NCMFH.pdf')]:
    try: open(os.path.join(out, name), 'wb').write(get(u)); res[name] = 'ok'
    except Exception as e: res[name] = repr(e)
json.dump(res, open(os.path.join(out, 'res.json'), 'w'), indent=1); print(json.dumps(res)[:3000])

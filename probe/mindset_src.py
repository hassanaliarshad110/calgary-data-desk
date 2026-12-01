import urllib.parse
import os, sys, urllib.request, json, time
out = sys.argv[1]; os.makedirs(out, exist_ok=True)
H = {'User-Agent': 'Mozilla/5.0 (X11; Linux x86_64) Chrome/120 Safari/537.36'}
def get(u):
    for k in range(3):
        try: return urllib.request.urlopen(urllib.request.Request(u, headers=H), timeout=90).read()
        except Exception as e: err = e; time.sleep(3)
    raise err
res = {}
for ident in ['in.ernet.dli.2015.70297', 'in.gov.ignca.20683', 'in.ernet.dli.2015.151299', 'mathnawiofjalalu0002unse', 'mathnawiofjalalu0000unse', 'mathnawiofjalalu0006unse']:
    try:
        md = json.loads(get(f'https://archive.org/metadata/{ident}'))
        meta = md.get('metadata', {}); fs = [f['name'] for f in md.get('files', []) if f['name'].endswith('_djvu.txt')]
        res[ident] = {'title': meta.get('title'), 'date': meta.get('date'), 'creator': meta.get('creator'), 'volume': meta.get('volume'), 'files': fs}
        for f in fs[:1]:
            open(os.path.join(out, ident + '.txt'), 'wb').write(get(f'https://archive.org/download/{ident}/{urllib.parse.quote(f)}'))
    except Exception as e: res[ident] = repr(e)
json.dump(res, open(os.path.join(out, 'res.json'), 'w'), indent=1); print(res)

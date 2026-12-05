import os, sys, urllib.request, json, time
out = sys.argv[1]; os.makedirs(out, exist_ok=True)
H = {'User-Agent': 'Mozilla/5.0 (X11; Linux x86_64) Chrome/120 Safari/537.36'}
def get(u):
    err = None
    for k in range(3):
        try: return urllib.request.urlopen(urllib.request.Request(u, headers=H), timeout=90).read()
        except Exception as e: err = e; time.sleep(3)
    raise err
base = 'https://raw.githubusercontent.com/standardebooks/niccolo-machiavelli_the-prince_w-k-marriott/master/src/epub/text/'
res = {}
for f in ['chapter-15.xhtml', 'chapter-16.xhtml', 'chapter-17.xhtml', 'chapter-19.xhtml', 'chapter-21.xhtml', 'chapter-24.xhtml', 'endnotes.xhtml']:
    try: open(os.path.join(out, f), 'wb').write(get(base + f)); res[f] = 'ok'
    except Exception as e: res[f] = repr(e)
json.dump(res, open(os.path.join(out, 'res.json'), 'w'), indent=1); print(res)

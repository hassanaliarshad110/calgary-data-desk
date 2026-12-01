import os, sys, urllib.request, json, time
out = sys.argv[1]; os.makedirs(out, exist_ok=True)
U = {'msn01.htm': 'https://sacred-texts.com/isl/masnavi/msn01.htm',
     'msn01_www.htm': 'https://www.sacred-texts.com/isl/masnavi/msn01.htm',
     'whin1887.txt': 'https://archive.org/download/cu31924026910251/cu31924026910251_djvu.txt',
     'ia_search_nich.json': 'https://archive.org/advancedsearch.php?q=title%3A%28mathnawi%29+AND+creator%3A%28nicholson%29&fl%5B%5D=identifier&fl%5B%5D=title&fl%5B%5D=date&rows=50&output=json'}
res = {}
for n, u in U.items():
    for k in range(3):
        try:
            req = urllib.request.Request(u, headers={'User-Agent': 'Mozilla/5.0 (X11; Linux x86_64) Chrome/120 Safari/537.36'})
            open(os.path.join(out, n), 'wb').write(urllib.request.urlopen(req, timeout=60).read()); res[n] = 'ok'; break
        except Exception as e: res[n] = repr(e); time.sleep(3)
json.dump(res, open(os.path.join(out, 'res.json'), 'w'), indent=1); print(res)

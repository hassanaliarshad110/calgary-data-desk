import urllib.parse, os, sys, urllib.request, json, time, re
out = sys.argv[1]; os.makedirs(out, exist_ok=True)
H = {'User-Agent': 'AwazzzzResearch/1.0 (hassanaliarshad110@users.noreply.github.com)'}
res = {}
for t in ['Piero_Soderini', 'Marcus_Furius_Camillus', 'Niccolò_Machiavelli', 'Discourses_on_Livy', 'Masnavi']:
    u = 'https://en.wikipedia.org/w/index.php?action=raw&title=' + urllib.parse.quote(t)
    try:
        open(os.path.join(out, t + '.wiki'), 'wb').write(urllib.request.urlopen(urllib.request.Request(u, headers=H), timeout=60).read()); res[t] = 'ok'
    except Exception as e: res[t] = repr(e)
json.dump(res, open(os.path.join(out, 'res.json'), 'w'), indent=1); print(res)

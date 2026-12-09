import os, sys, urllib.request
out = sys.argv[1]; os.makedirs(out, exist_ok=True)
U = {
 'nicholson_vol2_djvu.txt': 'https://archive.org/download/mathnawiofjalalu0002unse/mathnawiofjalalu0002unse_djvu.txt',
 'wiki_rumi.txt': 'https://en.wikipedia.org/w/index.php?title=Rumi&action=raw',
}
for f, u in U.items():
    try:
        r = urllib.request.urlopen(urllib.request.Request(u, headers={'User-Agent': 'Mozilla/5.0 (research; hassanaliarshad110)'}), timeout=120)
        open(os.path.join(out, f), 'wb').write(r.read()); print('ok', f)
    except Exception as e: print('fail', f, e)

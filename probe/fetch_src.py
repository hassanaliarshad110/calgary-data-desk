import os, sys, urllib.request
out = sys.argv[1]; os.makedirs(out, exist_ok=True)
U = {f'wiki_{p}.txt': f'https://en.wikipedia.org/w/index.php?title={p}&action=raw' for p in ['Battle_of_Cannae','Battle_of_Agnadello','Marcus_Furius_Camillus','War_of_the_League_of_Cambrai']}
U['gutenberg_10827.txt'] = 'https://www.gutenberg.org/cache/epub/10827/pg10827.txt'
for f, u in U.items():
    try:
        r = urllib.request.urlopen(urllib.request.Request(u, headers={'User-Agent': 'Mozilla/5.0 (research; hassanaliarshad110)'}), timeout=120)
        open(os.path.join(out, f), 'wb').write(r.read()); print('ok', f)
    except Exception as e: print('fail', f, e)

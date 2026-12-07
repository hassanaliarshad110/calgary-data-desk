import os, sys, urllib.request
out = sys.argv[1]; os.makedirs(out, exist_ok=True)
U = {
 'prince_ch24.xhtml': 'https://raw.githubusercontent.com/standardebooks/niccolo-machiavelli_the-prince_w-k-marriott/master/src/epub/text/chapter-24.xhtml',
 'prince_ch25.xhtml': 'https://raw.githubusercontent.com/standardebooks/niccolo-machiavelli_the-prince_w-k-marriott/master/src/epub/text/chapter-25.xhtml',
 'gutenberg_1232.htm': 'https://www.gutenberg.org/files/1232/1232-h/1232-h.htm',
 'wiki_ludovico.json': 'https://en.wikipedia.org/w/index.php?title=Ludovico_Sforza&action=raw',
 'wiki_frederick_naples.json': 'https://en.wikipedia.org/w/index.php?title=Frederick_of_Naples&action=raw',
}
for f, u in U.items():
    try:
        r = urllib.request.urlopen(urllib.request.Request(u, headers={'User-Agent': 'Mozilla/5.0 (research; hassanaliarshad110)'}), timeout=60)
        open(os.path.join(out, f), 'wb').write(r.read()); print('ok', f)
    except Exception as e: print('fail', f, e)

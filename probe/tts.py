"""Link check 2026-12-11 HISTORY (temporary; tts.py is restored right after)."""
import sys, os, urllib.request, re
out = sys.argv[1]; os.makedirs(out, exist_ok=True)
for u in ('https://calgaryinsight.ca/city-stories/', 'https://calgaryinsight.ca/city-stories/?utm_source=social&utm_medium=reel&utm_campaign=calgary_on_this_day'):
    try:
        r = urllib.request.urlopen(urllib.request.Request(u, headers={'User-Agent': 'Mozilla/5.0'}), timeout=40); b = r.read().decode('utf-8', 'replace')
        t = re.search(r'<title>(.*?)</title>', b, re.S); h = re.search(r'<h1[^>]*>(.*?)</h1>', b, re.S); line = f'{r.status} {u} | {t.group(1).strip() if t else ""} | h1: {re.sub("<[^>]+>","",h.group(1)).strip()[:120] if h else ""}'
    except Exception as e: line = f'ERR {u} {e}'
    print(line); open(out + '/linkcheck.txt', 'a').write(line + '\n')

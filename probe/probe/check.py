import sys, os, requests, io
out = sys.argv[2]; os.makedirs(out, exist_ok=True)
r = requests.get('https://calgaryinsight.ca/studies/calgary-police/', timeout=60)
t = r.text
lines = [f'page status {r.status_code} len {len(t)}']
for k in ['version 1.1', 'December 2, 2026', '12 to 13', 'updated December 2']:
    lines.append(f'{k!r}: {k in t}')
p = requests.get('https://calgaryinsight.ca/studies/calgary-police/calgary-police-performance-study.pdf', timeout=60)
lines.append(f'pdf status {p.status_code} bytes {len(p.content)}')
try:
    import subprocess; open('/tmp/s.pdf','wb').write(p.content)
    txt = subprocess.run(['pdftotext','/tmp/s.pdf','-'],capture_output=True,text=True).stdout
    lines.append(f"pdf 'version 1.1': {'version 1.1' in txt.lower()}  '12 to 13': {'12 to 13' in txt}")
except Exception as e: lines.append(f'pdf text err {e}')
open(os.path.join(out,'result.txt'),'w').write('\n'.join(lines)+'\n'); print('\n'.join(lines))

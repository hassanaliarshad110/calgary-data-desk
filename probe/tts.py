import sys,os,urllib.request,re,html
out=sys.argv[1]; os.makedirs(out,exist_ok=True)
U={'ci_stampede':'https://calgaryinsight.ca/visit/stampede/','ci_explore':'https://calgaryinsight.ca/visit/explore/','wiki_park':'https://en.wikipedia.org/wiki/Stampede_Park_(Calgary)','wiki_stampede':'https://en.wikipedia.org/wiki/Calgary_Stampede','sam':'https://samcentre.calgarystampede.com/explore-and-learn/stampede-through-the-years/chapter-1','stamp':'https://canadianstampnews.com/otd-100000-people-gather-for-dominion-exhibition-in-calgary/','wiki_dom':'https://en.wikipedia.org/wiki/Dominion_Exhibition','foran':'https://www.aupress.ca/app/uploads/120142_99Z_Foran_2008-Calgary_Stampede.pdf'}
log=open(out+'/status.txt','w')
for k,u in U.items():
    try:
        r=urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'calgaryinsight-research/1.0'}),timeout=90); b=r.read(); log.write(f'{k} {r.status} {r.url} {len(b)}\n')
        if k=='foran':
            open('/tmp/f.pdf','wb').write(b); os.system('pip install -q pypdf'); from pypdf import PdfReader
            R=PdfReader('/tmp/f.pdf'); s=''
            for i in range(0,130):
                t=R.pages[i].extract_text() or ''
                if '1908' in t or 'Weadick' in t: s+=f'\n=====PDFPAGE {i+1}\n'+t
            open(out+'/foran.txt','w').write(s)
        else:
            t=b.decode('utf8','ignore'); ti=re.search(r'<title>(.*?)</title>',t,re.S); t=re.sub(r'<(script|style).*?</\1>',' ',t,flags=re.S); t=html.unescape(re.sub(r'<[^>]+>',' ',t)); t=re.sub(r'[ \t]+',' ',t); t=re.sub(r'\n\s*\n+','\n',t)
            open(f'{out}/{k}.txt','w').write((ti.group(1) if ti else '')+'\n'+t)
    except Exception as e: log.write(f'{k} ERR {e}\n')
log.close(); print(open(out+'/status.txt').read())

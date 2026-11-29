import json, sys
info=json.load(open('aud_info.json'))
MODE=sys.argv[1] if len(sys.argv)>1 else 'long'
if MODE=='long':
    PLAN=[('L01',['h1']),('L02',['n1','n2']),('L03',['n3']),('L04',['n4','n5']),
      ('L05',['c1a','c1b']),('L06',['q1']),('L07',['c1c','c1d']),('L08',['c1e']),('L09',['c1f']),('L10',['c1g']),('L11',['c1h','c1i']),('L12',['q2']),('L13',['c1j','c1k']),('L14',['c1l','c1m']),('L15',['c1n','c1o']),('L16',['c1p']),
      ('L17',['c2a','c2b']),('L18',['c2c']),('L19',['c2d']),('L20',['c2e','q3']),('L21',['c2f','c2g']),('L22',['c2h','c2i']),
      ('L23',['c3a']),('L24',['c3b','c3c']),('L25',['q4']),('L26',['c3e','c3f','c3g']),('L27',['c3h']),('L28',['c3i']),
      ('L29',['c4b']),('L30',['q5']),('L31',['c4c','c4d']),('L32',['c4e','c4f']),
      ('L33',['c5a','c5b']),('L34',['c5c']),('L35',['c5d']),('L36',['c5e','c5f']),('L37',['c5g']),
      ('L38',['c6a','c6b']),('L39',['c6c','c6d']),('L40',['c6e','c6f']),('L41',[])]
    CHAP={'L05':(1,'The City That Talked Too Much'),'L17':(2,'The Rule of No Taunts'),'L23':(3,'A Lantern in the Bazaar'),'L29':(4,'What Anger Gives Away'),'L33':(5,'Mind vs Heart'),'L38':(6,'One Move for Tonight')}
    GAP_DEF=0.36; END=5.0
else:
    PLAN=[('S1',['sH']),('S2',['sA']),('S3',['sB','c1i']),('S4',['q2']),('S5',['c1k']),('S6',['sR']),('S7',['sT']),('S8',['sC','sF']),('S9',[])]
    CHAP={}; GAP_DEF=0.2; END=2.3
T=0.15; lines={}; scenes=[]
for sid,ids in PLAN:
    if sid in CHAP and scenes: T+=1.4   # breath + chapter card before narration
    for k,i in enumerate(ids):
        if lines and not (sid in CHAP and k==0): T+=(0.55 if info[i]['kind']=='Q' else GAP_DEF)
        lines[i]=dict(start=round(T,3),dur=info[i]['dur'],kind=info[i]['kind'],words=info[i]['words'],cap=info[i]['cap']); T+=info[i]['dur']
    if not ids: s0=round(T+0.6,3); T=s0-0.0
    else: first=lines[ids[0]]['start']; s0=0 if not scenes else round(first-(1.5 if sid in CHAP else 0.12),3)
    if scenes: scenes[-1]['dur']=round(s0-scenes[-1]['start'],3)
    scenes.append(dict(id=sid,start=s0,lines=ids,chap=CHAP.get(sid)))
TOTAL=round(T+END,3) if PLAN[-1][1] else round(scenes[-1]['start']+END,3); scenes[-1]['dur']=round(TOTAL-scenes[-1]['start'],3)
open(f'timeline_{MODE}.js','w').write('const SCENES='+json.dumps(scenes)+';\nconst LINES='+json.dumps(lines,ensure_ascii=False)+';\nconst TOTAL='+str(TOTAL)+';\n')
json.dump(dict(scenes=scenes,lines={k:{kk:vv for kk,vv in v.items()} for k,v in lines.items()},total=TOTAL),open(f'timeline_{MODE}.json','w'),indent=0)
print(MODE,'total',TOTAL)
for s in scenes: print(s['id'],s['start'],s['dur'],s['lines'],s['chap'] or '')

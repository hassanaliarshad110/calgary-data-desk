import json, sys
info=json.load(open('aud_info.json'))
MODE=sys.argv[1] if len(sys.argv)>1 else 'long'
if MODE=='long':
    PLAN=[('L01',['h1']),('L02',['n1']),('L03',['n2']),('L04',['n3']),('L05',['n4']),
      ('L06',['c1a']),('L07',['c1b']),('L08',['c1c']),('L09',['c1d']),('L10',['c1e']),('L11',['c1f','q1']),('L12',['c1g']),('L13',['c1h']),('L14',['c1i']),('L15',['q2']),('L16',['c1j']),('L17',['c1k','q3']),('L18',['c1l']),
      ('L19',['c2a','q4']),('L20',['c2b']),('L21',['c2c','c2d']),('L22',['c2e']),('L23',['c2f','q5']),('L24',['c2g']),
      ('L25',['c3a']),('L26',['c3b','c3c']),('L27',['c3d']),('L28',['c3e','q6']),('L29',['c3f']),('L30',['c3g','c3h']),('L31',['c3i','c3j']),
      ('L32',['c4a']),('L33',['c4b']),('L34',['c4c','q7']),('L35',['c4d','c4e']),('L36',['c4f']),
      ('L37',['c5a','c5b']),('L38',['c5c']),('L39',['c5d','c5e','c5f']),
      ('L40',['c6a','c6b','c6c']),('L41',['c6d','c6e']),('L42',['c6f','c6g']),('L43',[])]
    CHAP={'L06':(1,"The King's Test"),'L19':(2,'Envy Looks Sideways'),'L25':(3,'The Man Who Tried to Be Nice'),'L32':(4,'How Camillus Did It'),'L37':(5,'Mind vs Heart'),'L40':(6,'One Move for Today')}
    GAP_DEF=0.36; END=5.0
else:
    PLAN=[('S1',['sH']),('S2',['sA']),('S3',['c1f','q1']),('S4',['sB']),('S5',['q2']),('S6',['sT']),('S7',['sD']),('S8',['sC','sF']),('S9',[])]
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

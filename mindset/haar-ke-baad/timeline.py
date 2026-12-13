import json, sys
info=json.load(open('aud_info.json'))
MODE=sys.argv[1] if len(sys.argv)>1 else 'long'
if MODE=='long':
    PLAN=[('L01',['h1']),('L02',['n1']),('L03',['n2']),('L04',['n3']),('L05',['n4']),
      ('L06',['c1a']),('L07',['c1b']),('L08',['c1c']),('L09',['c1d']),('L10',['c1e']),('L11',['c1f']),('L12',['c1g','q1']),('L13',['c1h']),('L14',['c1i']),('L15',['c1j']),
      ('L16',['c2a']),('L17',['c2b','q2']),('L18',['c2c']),('L19',['c2d']),('L20',['c2e']),('L21',['c2f']),('L22',['c2g']),('L23',['c2h']),('L24',['c2j','q4']),('L25',['c2k']),
      ('L26',['c3a','c3b']),('L27',['c3c']),('L28',['c3d']),('L29',['c3e']),('L30',['c3f','q5a']),('L31',['c3g','q5']),('L32',['c3h']),('L33',['c3i']),('L34',['c3j']),('L35',['c3k']),
      ('L36',['c4a']),('L37',['c4b']),('L38',['c4c']),('L39',['c4d']),('L40',['c4f','q6']),('L41',['c4g','q7']),('L42',['c4h']),('L43',['c4i','c4j']),('L44',['c4k']),('L45',['c4l','q8']),('L46',['c4m']),
      ('L47',['c5a']),('L48',['c5b']),('L49',['c5c']),('L50',['c5d','c5e']),('L51',['c5f','c5g']),
      ('L52',['c6a','c6b']),('L53',['c6c']),('L54',['c6d','c6e']),('L55',['c6f','c6g']),('L56',[])]
    CHAP={'L06':(1,'The Day Rome Ran'),'L16':(2,'Not the Capitol'),'L26':(3,'The View From the Plain'),'L36':(4,'The Falcon and the Owls'),'L47':(5,'Mind vs Heart'),'L52':(6,'One Move for Tonight')}
    GAP_DEF=0.29; END=4.6
else:
    PLAN=[('S1',['sH']),('S2',['sA']),('S3',['sC']),('S4',['c4f','q6']),('S5',['sB','q7']),('S6',['sT']),('S7',['sD']),('S8',['sF']),('S9',[])]
    CHAP={}; GAP_DEF=0.2; END=2.3
T=0.15; lines={}; scenes=[]
for sid,ids in PLAN:
    if sid in CHAP and scenes: T+=1.25   # breath + chapter card before narration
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

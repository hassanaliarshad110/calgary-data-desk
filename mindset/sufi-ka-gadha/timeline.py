import json
info=json.load(open('aud_info.json'))
GAP={'n2':0.2,'n3':0.15,'n4':0.12,'q1':0.15,'n5':0.18,'n6':0.15,'n7':0.15,'n8':0.15,'n9':0.18,'n10':0.2,'q2':0.12,'n11':0.22,'n12':0.18,'n13':0.18,'n14':0.18,'n15':0.18}
PLAN=[('sc1',['h1']),('sc2',['n2']),('sc3',['n3','n4']),('sc4',['q1']),('sc5',['n5']),('sc6',['n6']),('sc7',['n7']),('sc8',['n8']),('sc9',['n9']),('sc10',['n10','q2']),('sc11',['n11']),('sc12',['n12']),('sc13',['n13']),('sc14',['n14']),('sc15',['n15'])]
T=0.05; lines={}; scenes=[]
for sid,ids in PLAN:
    for i in ids:
        if lines: T+=GAP.get(i,0.03)
        lines[i]=dict(start=round(T,3),dur=info[i]['dur'],kind=info[i]['kind'],words=info[i]['words'],cap=info[i]['cap']); T+=info[i]['dur']
    if scenes: scenes[-1]['dur']=round(lines[ids[0]]['start']-0.06-scenes[-1]['start'],3)
    scenes.append(dict(id=sid,start=round(lines[ids[0]]['start']-0.06 if scenes else 0,3),lines=ids))
TOTAL=round(T+2.05,3); scenes[-1]['dur']=round(TOTAL-scenes[-1]['start'],3)
open('timeline.js','w').write('const SCENES='+json.dumps(scenes)+';\nconst LINES='+json.dumps(lines,ensure_ascii=False)+';\nconst TOTAL='+str(TOTAL)+';\n')
json.dump(dict(scenes=scenes,lines={k:{kk:vv for kk,vv in v.items() if kk!='words'} for k,v in lines.items()},total=TOTAL),open('timeline.json','w'),indent=0)
print('total',TOTAL); [print(s['id'],s['start'],s['dur'],s['lines']) for s in scenes]

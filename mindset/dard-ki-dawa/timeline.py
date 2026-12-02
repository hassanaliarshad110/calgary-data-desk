import json
info=json.load(open('aud_info.json'))
GAP={'q1':0.12,'n6':0.1,'n9':0.1,'q2':0.12,'n10':0.08,'n11':0.1}
PLAN=[('sc1',['h1']),('sc2',['n2']),('sc3',['n3','n4']),('sc4',['n5']),('sc5',['q1']),('sc6',['n6']),('sc7',['n7','n8']),('sc8',['n9','q2']),('sc9',['n10','n10b']),('sc10',['n11']),('sc11',['n12']),('sc12',['n13'])]
T=0.05; lines={}; scenes=[]
for sid,ids in PLAN:
    for i in ids:
        if lines: T+=GAP.get(i,0.03)
        lines[i]=dict(start=round(T,3),dur=info[i]['dur'],kind=info[i]['kind'],words=info[i]['words'],cap=info[i]['cap']); T+=info[i]['dur']
    if scenes: scenes[-1]['dur']=round(lines[ids[0]]['start']-0.06-scenes[-1]['start'],3)
    scenes.append(dict(id=sid,start=round(lines[ids[0]]['start']-0.06 if scenes else 0,3),lines=ids))
TOTAL=round(max(T+0.35, lines['n13']['start']+2.2),3); scenes[-1]['dur']=round(TOTAL-scenes[-1]['start'],3)
open('timeline.js','w').write('const SCENES='+json.dumps(scenes)+';\nconst LINES='+json.dumps(lines,ensure_ascii=False)+';\nconst TOTAL='+str(TOTAL)+';\n')
json.dump(dict(scenes=scenes,lines={k:{kk:vv for kk,vv in v.items() if kk!='words'} for k,v in lines.items()},total=TOTAL),open('timeline.json','w'),indent=0)
print('total',TOTAL); [print(s['id'],s['start'],s['dur'],s['lines']) for s in scenes]

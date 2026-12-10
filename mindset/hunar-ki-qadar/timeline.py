import json
info=json.load(open('aud_info.json'))
w=info['n2']['words']; k=[x[2] for x in w].index('twenty-one'); w[k][2]='21'
GAP={'n2':0.3,'q1':0.35,'n3':0.3,'n4':0.35,'n5':0.3,'n6':0.4,'n7':0.4,'n8':0.4,'n9':0.35,'n10':0.3}
PLAN=[('sc1',['h1']),('sc2',['n2']),('sc3',['q1']),('sc4',['n3']),('sc5',['n4']),('sc6',['n5']),('sc7',['n6']),('sc8',['n7']),('sc9',['n8']),('sc10',['n9']),('sc11',['n10'])]
T=0.05; lines={}; scenes=[]
for sid,ids in PLAN:
    for i in ids:
        if lines: T+=GAP.get(i,0.03)
        lines[i]=dict(start=round(T,3),dur=info[i]['dur'],kind=info[i]['kind'],words=info[i]['words'],cap=info[i]['cap']); T+=info[i]['dur']
    if scenes: scenes[-1]['dur']=round(lines[ids[0]]['start']-0.06-scenes[-1]['start'],3)
    scenes.append(dict(id=sid,start=round(lines[ids[0]]['start']-0.06 if scenes else 0,3),lines=ids))
TOTAL=round(max(T+0.5, lines['n10']['start']+2.6),3); scenes[-1]['dur']=round(TOTAL-scenes[-1]['start'],3)
open('timeline.js','w').write('const SCENES='+json.dumps(scenes)+';\nconst LINES='+json.dumps(lines,ensure_ascii=False)+';\nconst TOTAL='+str(TOTAL)+';\n')
json.dump(dict(scenes=scenes,lines={k:{kk:vv for kk,vv in v.items() if kk!='words'} for k,v in lines.items()},total=TOTAL),open('timeline.json','w'),indent=0)
print('total',TOTAL); [print(s['id'],s['start'],s['dur'],s['lines']) for s in scenes]

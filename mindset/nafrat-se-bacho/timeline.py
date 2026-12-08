import json
info=json.load(open('aud_info.json'))
w=info['n4']['words']
if w[0][2]=='Five': w[0]=[w[0][0],round(w[1][0]+w[1][1]-w[0][0],3),'500']; del w[1]
w=info['n4']['words']; k=[x[2] for x in w].index('nineteen'); w[k][2]='19'
GAP={'n2':0.25,'n3':0.2,'n4':0.25,'q1':0.3,'n5':0.25,'n6':0.2,'q2':0.25,'n7':0.3,'n8':0.25,'n9':0.25,'n10':0.25,'n11':0.25}
PLAN=[('sc1',['h1']),('sc2',['n2']),('sc3',['n3']),('sc4',['n4']),('sc5',['q1']),('sc6',['n5']),('sc7',['n6','q2']),('sc8',['n7']),('sc9',['n8']),('sc10',['n9']),('sc11',['n10']),('sc12',['n11'])]
T=0.05; lines={}; scenes=[]
for sid,ids in PLAN:
    for i in ids:
        if lines: T+=GAP.get(i,0.03)
        lines[i]=dict(start=round(T,3),dur=info[i]['dur'],kind=info[i]['kind'],words=info[i]['words'],cap=info[i]['cap']); T+=info[i]['dur']
    if scenes: scenes[-1]['dur']=round(lines[ids[0]]['start']-0.06-scenes[-1]['start'],3)
    scenes.append(dict(id=sid,start=round(lines[ids[0]]['start']-0.06 if scenes else 0,3),lines=ids))
TOTAL=round(max(T+0.4, lines['n11']['start']+2.4),3); scenes[-1]['dur']=round(TOTAL-scenes[-1]['start'],3)
open('timeline.js','w').write('const SCENES='+json.dumps(scenes)+';\nconst LINES='+json.dumps(lines,ensure_ascii=False)+';\nconst TOTAL='+str(TOTAL)+';\n')
json.dump(dict(scenes=scenes,lines={k:{kk:vv for kk,vv in v.items() if kk!='words'} for k,v in lines.items()},total=TOTAL),open('timeline.json','w'),indent=0)
print('total',TOTAL); [print(s['id'],s['start'],s['dur'],s['lines']) for s in scenes]

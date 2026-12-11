import json
info=json.load(open('aud_info.json'))
def rep(lid, frm, to, drop=0):
    w=info[lid]['words']; k=[x[2] for x in w].index(frm); w[k][2]=to
    for _ in range(drop): w[k][1]=w[k+1][0]+w[k+1][1]-w[k][0]; del w[k+1]
rep('n2','two','217',2); rep('n2','B.C.','BC.'); rep('n6','One,','1,'); rep('n6','fifty-three.','53.')
GAP={'q1':0.3,'q2':0.2}
PLAN=[('sc1',['h1']),('sc2',['n2']),('sc3',['n3']),('sc4',['n4']),('sc5',['n5']),('sc6',['n6']),('sc7',['q1']),('sc8',['n7']),('sc9',['n8']),('sc10',['n9','q2']),('sc11',['n10']),('sc12',['n11']),('sc13',['n12'])]
T=0.05; lines={}; scenes=[]
for sid,ids in PLAN:
    for i in ids:
        if lines: T+=GAP.get(i,0.15)
        lines[i]=dict(start=round(T,3),dur=info[i]['dur'],kind=info[i]['kind'],words=info[i]['words'],cap=info[i]['cap']); T+=info[i]['dur']
    if scenes: scenes[-1]['dur']=round(lines[ids[0]]['start']-0.06-scenes[-1]['start'],3)
    scenes.append(dict(id=sid,start=round(lines[ids[0]]['start']-0.06 if scenes else 0,3),lines=ids))
TOTAL=round(max(T+0.3, lines['n12']['start']+2.5),3); scenes[-1]['dur']=round(TOTAL-scenes[-1]['start'],3)
open('timeline.js','w').write('const SCENES='+json.dumps(scenes)+';\nconst LINES='+json.dumps(lines,ensure_ascii=False)+';\nconst TOTAL='+str(TOTAL)+';\n')
json.dump(dict(scenes=scenes,lines={k:{kk:vv for kk,vv in v.items() if kk!='words'} for k,v in lines.items()},total=TOTAL),open('timeline.json','w'),indent=0)
print('total',TOTAL); [print(s['id'],s['start'],s['dur'],s['lines']) for s in scenes]

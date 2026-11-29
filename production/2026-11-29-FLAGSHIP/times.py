import json,sys
VD=json.load(open('/home/claude/sp_out/durs.json'))['v']
IDX={'Q':13,'C':14,'T1':15,'T2':16,'T0':0}
O={'wide':['L%d'%i for i in range(13)]+['Q','C'],'short':'L0,L1,L2,L5,L6,L7,L8,L9,L10,Q,C'.split(','),'teaser':['T0','T1','T2']}
def sched(cut):
    order=O[cut]; gap=.35 if cut=='teaser' else .4; tail=1.4 if cut=='teaser' else 1.3; t=.3; st=[]
    for i,id in enumerate(order):
        k=IDX.get(id, int(id[1:]) if id[0]=='L' else 0)
        if id=='Q': g=.25
        elif cut=='teaser': g={'T0':.8,'T1':.7}.get(id, tail if i==len(order)-1 else gap)
        else: g=.8 if i+1<len(order) and order[i+1] in ('L7','L12') else (tail if i==len(order)-1 else gap)
        st.append((id,k,t)); t+=VD[k]+g
    return st,t
if __name__=='__main__':
    st,tot=sched(sys.argv[1]); print(','.join('%.2f'%(s+VD[k]*float(sys.argv[2])) for id,k,s in st)); print(' '.join(id for id,_,_ in st), tot, file=sys.stderr)

# preview many shots of one episode, one set at a time: prv.py ep fraction names...
import os,sys; os.environ.setdefault('W','640'); os.environ.setdefault('SPP','8')
a=sys.argv[1:]; sys.argv=['x']
import eps; from eps import *
fr=[float(x) for x in a[1].split(',')]; P=plan(a[0]); T=[p for p in P if p['n'] in a[2:]]
if not a[2:]: print(a[0],'total',P[-1]['T']+P[-1]['D']); [print(p['n'],p['T'],p['D']) for p in P]; sys.exit()
build(T[0]['set'],''.join(p['need'] for p in T)); os.makedirs('prev',exist_ok=True); import traceback
for p in T:
    n=round(p['D']*FPS); w=[min(n-1,int(x*n)) for x in fr]
    for h in('HQ','HM','HF'):
        if h in eps.__dict__: eps.__dict__[h].cape.X=None
    if p['n'][0]=='s' and p['n'] in SIM: Z.cape.X=None
    try:
        for f in range(max(0,min(w)-22) if p['n'] in SIM else min(w),max(w)+1):
            if f in w or p['n'] in SIM: frame(p,f)
            if f in w: C.scene.render.filepath=os.path.abspath(f"prev/{p['n']}_{w.index(f)}.jpg"); bpy.ops.render.render(write_still=True); print('OK',p['n'],f,flush=True)
    except Exception: traceback.print_exc(); print('ERR',p['n'])

import json, math, collections
o_lat,o_lon=51.0447,-114.0719; kx=111320*math.cos(math.radians(o_lat))
a=[]
for o in [0,50000,100000]: a+=json.load(open(f'st_{o}.json'))
geo=json.load(open('/home/claude/studio/motion/geo/calgary_base.json'))
segs=[]; stats=collections.Counter()
for s in a:
    ln=s.get('line')
    if not ln: continue
    cls=s.get('ctp_class') or ''
    if cls=='PedestrianBridge': continue
    lane = 1 if cls=='Lanes (Alleys)' else 0
    major = 1 if cls in ('Arterial Street','Skeletal Road','Industrial Arterial','Urban Boulevard','Parkway','Local Arterial') else 0
    for part in ln['coordinates']:
        pts=[(round((p[0]-o_lon)*kx),round((p[1]-o_lat)*110574)) for p in part]
        if len(pts)<2: continue
        # classify: length-weighted deviation from N-S/E-W axes, and turning
        L=0; dev=0; turn=0; prev=None
        for (x1,y1),(x2,y2) in zip(pts,pts[1:]):
            d=math.hypot(x2-x1,y2-y1)
            if d<1: continue
            b=math.degrees(math.atan2(x2-x1,y2-y1))%90
            dv=min(b,90-b); L+=d; dev+=dv*d
            if prev is not None:
                tb=abs((math.degrees(math.atan2(x2-x1,y2-y1))-prev+180)%360-180); turn+=tb
            prev=math.degrees(math.atan2(x2-x1,y2-y1))
        if L<1: continue
        dev/=L
        g = 1 if (dev<4 and turn<12) else 0
        stats[(g,lane)]+=L
        flat=[c for p in pts for c in p]
        segs.append([g,lane,major]+flat)
print(len(segs), {k:round(v/1000) for k,v in stats.items()})
json.dump(segs, open('assets/streets_raw.json','w'), separators=(',',':'))

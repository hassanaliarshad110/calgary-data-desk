# Build a projected, simplified map of Canada (provinces/territories) from Natural Earth (public domain).
import json, math, sys
src = '/home/claude/lib/acquired/geo/naturalearth/ne_50m_admin_1_states_provinces.geojson'
d = json.load(open(src))
# Statistics Canada Lambert conformal conic
phi1, phi2, phi0, lam0 = map(math.radians, (49, 77, 63.390675, -91.866667))
n = math.log(math.cos(phi1)/math.cos(phi2))/math.log(math.tan(math.pi/4+phi2/2)/math.tan(math.pi/4+phi1/2))
F = math.cos(phi1)*math.tan(math.pi/4+phi1/2)**n/n
r0 = F/math.tan(math.pi/4+phi0/2)**n
def proj(lon, lat):
    p, l = math.radians(lat), math.radians(lon)
    r = F/math.tan(math.pi/4+p/2)**n
    return r*math.sin(n*(l-lam0)), r0 - r*math.cos(n*(l-lam0))
def simplify(pts, eps):
    if len(pts) < 4: return pts
    def rdp(a):
        if len(a) < 3: return a
        (x1,y1),(x2,y2) = a[0], a[-1]; dx,dy = x2-x1,y2-y1; L = math.hypot(dx,dy) or 1e-12
        dm, im = 0, 0
        for i in range(1,len(a)-1):
            dd = abs(dy*a[i][0]-dx*a[i][1]+x2*y1-y2*x1)/L
            if dd > dm: dm, im = dd, i
        return rdp(a[:im+1])[:-1]+rdp(a[im:]) if dm > eps else [a[0],a[-1]]
    return rdp(pts)
provs = {}
allp = []
for f in d['features']:
    if f['properties'].get('admin') != 'Canada': continue
    name = f['properties']['name']; g = f['geometry']
    polys = g['coordinates'] if g['type']=='MultiPolygon' else [g['coordinates']]
    out = []
    for poly in polys:
        ring = [proj(*c[:2]) for c in poly[0]]
        allp += ring; out.append(ring)
    provs[name] = out
xs=[p[0] for p in allp]; ys=[p[1] for p in allp]
x0,x1,y0,y1 = min(xs),max(xs),min(ys),max(ys); S = max(x1-x0,y1-y0)
def norm(p): return [round((p[0]-x0)/S*1000,1), round((y1-p[1])/S*1000,1)]   # y down, north up
res = {}; total=0
for k,polys in provs.items():
    rr=[]
    for ring in polys:
        pts=[norm(p) for p in ring]
        if pts[0]==pts[-1]: pts=pts[:-1]
        h=len(pts)//2
        nr = simplify(pts[:h+1],1.0)[:-1]+simplify(pts[h:]+[pts[0]],1.0)[:-1]
        # drop tiny islands
        if len(nr) < 4: continue
        a = abs(sum(nr[i][0]*nr[i-1][1]-nr[i-1][0]*nr[i][1] for i in range(len(nr))))/2
        if a < 6: continue
        rr.append(nr); total += len(nr)
    res[k]=rr
cities = {'Calgary':(-114.07,51.05),'Edmonton':(-113.49,53.55),'Red Deer':(-113.81,52.27),'Vancouver':(-123.12,49.28),'Victoria':(-123.37,48.43),
 'Toronto':(-79.38,43.65),'Ottawa':(-75.70,45.42),'Montreal':(-73.57,45.50),'Quebec City':(-71.21,46.81),'Summerland':(-119.68,49.60),
 'Winnipeg':(-97.14,49.90),'Regina':(-104.61,50.45),'Halifax':(-63.57,44.65),"St. John's":(-52.71,47.56)}
C = {k: norm(proj(*v)) for k,v in cities.items()}
W = (x1-x0)/S*1000; Hh=(y1-y0)/S*1000
json.dump({'w':round(W,1),'h':round(Hh,1),'prov':res,'city':C,'credit':'Natural Earth (public domain)'}, open('canada_geo.json','w'), separators=(',',':'))
print(len(res), total, round(W), round(Hh), C['Calgary'])

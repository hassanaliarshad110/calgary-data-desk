"""python3 render_decks.py [deck ...] -> out/<deck>.pdf + out/<deck>/slide_NN.jpg. Flags overflow. Fonts: Fira Sans (system)."""
import os, sys, html
from PIL import Image
from playwright.sync_api import sync_playwright
H=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,H)
from decks import DECKS
LOGO=open(H+'/logo.svg').read(); e=html.escape
CSS="""*{box-sizing:border-box;margin:0;padding:0}
body{width:1080px;height:1350px;font-family:'Fira Sans';color:#F8FAFC;overflow:hidden;background:radial-gradient(1200px 900px at 85% 0%,#1B4479 0%,rgba(27,68,121,0) 60%),linear-gradient(160deg,#12305A 0%,#0A1A33 70%)}
.top{position:absolute;left:80px;right:80px;top:70px;display:flex;align-items:center;gap:22px}.top svg{width:74px;height:74px;border-radius:16px}
.brand b{display:block;font-weight:800;font-size:34px}.brand span{display:block;font-weight:500;font-size:22px;color:#F3D791;margin-top:2px}
.page{margin-left:auto;font-weight:700;font-size:24px;color:#94A3B8}
.main{position:absolute;left:80px;right:80px;top:210px;bottom:220px;display:flex;flex-direction:column;justify-content:center}
.kicker{font-weight:800;font-size:32px;color:#D9A93E;margin-bottom:34px}
.big{font-weight:900;font-size:210px;line-height:.95;letter-spacing:-4px}.big.m{font-size:165px}
.label{font-weight:700;font-size:48px;color:#F3D791;margin-top:18px}.title{font-weight:900;font-size:92px;line-height:1.04;letter-spacing:-1.5px}.title.s{font-size:76px}
.sub,.body{font-weight:500;font-size:40px;line-height:1.35;color:#CBD5E1;margin-top:36px}
.note{margin-top:44px;font-weight:700;font-size:28px;color:#0A1A33;background:#F3D791;padding:10px 22px;border-radius:10px;align-self:flex-start}
.items{margin-top:34px;display:flex;flex-direction:column;gap:20px}.item{background:rgba(255,255,255,.06);border-radius:18px;padding:20px 30px}
.item b{display:block;font-weight:800;font-size:42px}.item span{display:block;font-weight:500;font-size:31px;color:#CBD5E1;margin-top:4px}
.two{display:flex;flex-direction:column;gap:34px}.two div{background:rgba(255,255,255,.06);border-radius:18px;padding:34px 40px}.two b{display:block;font-weight:900;font-size:150px;line-height:1}.two span{display:block;font-weight:700;font-size:38px;color:#CBD5E1;margin-top:10px}
.bars{display:flex;flex-direction:column;gap:40px;margin-top:20px}.lab{display:flex;justify-content:space-between;align-items:baseline;font-weight:700;font-size:40px;margin-bottom:12px}.lab em{font-style:normal;font-weight:900;font-size:64px}
.track{height:70px;background:rgba(255,255,255,.07);border-radius:12px;overflow:hidden}.fill{height:100%;background:#64748B;border-radius:12px}.hi .fill{background:#D9A93E}.hi .lab{color:#F3D791}
.quote{font-weight:800;font-size:60px;line-height:1.22}
.url{margin-top:60px;align-self:flex-start;font-weight:900;font-size:56px;color:#0A1A33;background:#D9A93E;padding:22px 40px;border-radius:16px}
.foot{position:absolute;left:80px;right:80px;bottom:56px;border-top:2px solid rgba(255,255,255,.12);padding-top:24px;display:flex;justify-content:space-between;gap:30px;align-items:flex-end}
.src{font-weight:500;font-size:22px;line-height:1.35;color:#A9B7CB;max-width:700px}.site{font-weight:800;font-size:26px;color:#F3D791}"""
def num(v,u,d):
    s=f'{v:,.{d}f}'
    return {'%':s+'%','~%':'~'+s+'%','$':'$'+s,'$B':'$'+s+'B','pts':s,'+%':'+'+s+'%'}[u]
def body(s):
    t=s['t']; k=f'<div class="kicker">{e(s["kicker"])}</div>' if s.get('kicker') else ''; n=f'<div class="note">{e(s["note"])}</div>' if s.get('note') else ''
    big=f'<div class="big{" m" if len(s.get("big",""))>5 else ""}">{e(s["big"])}</div>' if s.get('big') else ''
    if t=='cover': return k+big+f'<div class="title{" s" if big else ""}">{e(s["title"])}</div><div class="sub">{e(s["sub"])}</div>'
    if t=='stat': return k+big+f'<div class="label">{e(s["label"])}</div><div class="body">{e(s["body"])}</div>'+n
    if t=='list': return k+f'<div class="title s">{e(s["title"])}</div><div class="items">'+''.join(f'<div class="item"><b>{e(a)}</b><span>{e(b)}</span></div>' for a,b in s['items'])+'</div>'
    if t=='split': return k+'<div class="two">'+''.join(f'<div><b>{e(a)}</b><span>{e(b)}</span></div>' for a,b in (s['a'],s['b']))+'</div>'+n
    if t=='bars':
        mx=max(r[1] for r in s['rows'])
        return k+'<div class="bars">'+''.join(f'<div class="{"hi" if hi else ""}"><div class="lab"><span>{e(l)}</span><em>{num(v,s["unit"],s.get("dec",0))}</em></div><div class="track"><div class="fill" style="width:{100*v/mx:.2f}%"></div></div></div>' for l,v,hi in s['rows'])+'</div>'+n
    if t=='quote': return k+f'<div class="quote">{e(s["text"])}</div>'
    if t=='cta': return f'<div class="title">{e(s["title"])}</div><div class="sub">{e(s["sub"])}</div><div class="url">calgaryinsight.ca</div>'
def main(names):
    with sync_playwright() as p:
        import shutil
        b=p.chromium.launch(**({'executable_path':'/usr/bin/google-chrome'} if os.path.exists('/usr/bin/google-chrome') else {})); pg=b.new_page(viewport={'width':1080,'height':1350})
        for nm in names:
            d=DECKS[nm]; o=f'{H}/out/{nm}'; os.makedirs(o,exist_ok=True); fs=[]
            for i,s in enumerate(d['slides']):
                pg.set_content(f'<meta charset=utf-8><style>{CSS}</style><div class="top">{LOGO}<div class="brand"><b>Calgary Insight</b><span>The city, ward by ward</span></div><div class="page">{i+1} / {len(d["slides"])}</div></div><div class="main">{body(s)}</div><div class="foot"><div class="src">Source: {e(d["src"])}. Independent; not affiliated with The City of Calgary.</div><div class="site">calgaryinsight.ca</div></div>')
                pg.evaluate('document.fonts.ready'); pg.wait_for_timeout(120)
                if pg.evaluate("(()=>{const m=document.querySelector('.main');const f=document.querySelector('.foot').getBoundingClientRect().top;const l=[...m.children].pop().getBoundingClientRect().bottom;const a=m.children[0].getBoundingClientRect().top;return l>f-10||a<160||m.scrollWidth>m.clientWidth+2})()"): print('OVERFLOW',nm,i+1)
                f=f'{o}/slide_{i+1:02d}.jpg'; pg.screenshot(path=f,type='jpeg',quality=92); fs.append(f)
            ims=[Image.open(f).convert('RGB') for f in fs]; ims[0].save(f'{H}/out/{nm}.pdf',save_all=True,append_images=ims[1:],resolution=144); print('ok',nm,len(fs))
        b.close()
main(sys.argv[1:] or list(DECKS))

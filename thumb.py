from PIL import Image,ImageDraw,ImageFont,ImageEnhance
F='/home/claude/susu/fonts/Bangers.ttf'
def crop(f,cx,cy,w,W,H):   # cx,cy centre and w width in fractions of the still
    im=Image.open(f'th/{f}.jpg').convert('RGB'); iw,ih=im.size; cw=w*iw; ch=cw*H/W; x=min(max(cx*iw-cw/2,0),iw-cw); y=min(max(cy*ih-ch/2,0),ih-ch)
    im=im.crop((int(x),int(y),int(x+cw),int(y+ch))).resize((W,H),Image.LANCZOS); return ImageEnhance.Contrast(ImageEnhance.Color(im).enhance(1.22)).enhance(1.06)
def text(d,xy,t,maxw,s,fill,an='mm'):
    while d.textlength(t,font=ImageFont.truetype(F,s))>maxw: s-=4
    f=ImageFont.truetype(F,s); d.text((xy[0]+6,xy[1]+8),t,font=f,fill='#000',stroke_width=s//9,stroke_fill='#000',anchor=an); d.text(xy,t,font=f,fill=fill,stroke_width=s//10,stroke_fill='#3a0d10',anchor=an)
def make(n,L,R,t1,t2):
    W,H=1280,720; a=crop(*L,760,H); b=crop(*R,760,H); o=Image.new('RGB',(W,H)); o.paste(b,(520,0)); m=Image.new('L',(760,H),0); ImageDraw.Draw(m).polygon([(0,0),(720,0),(580,H),(0,H)],fill=255); o.paste(a,(0,0),m); d=ImageDraw.Draw(o); d.line([(722,-5),(578,H+5)],fill='#ffd21f',width=16)
    text(d,(W/2,H-88),t1+' '+t2,1200,150,'#ffd21f'); o.save(f'thumb_{n}.jpg',quality=92)
    W,H=1080,1920; a=crop(*L,W,1010); b=crop(*R,W,1010); o=Image.new('RGB',(W,H)); o.paste(b,(0,910)); m=Image.new('L',(W,1010),0); ImageDraw.Draw(m).polygon([(0,0),(W,0),(W,900),(0,1000)],fill=255); o.paste(a,(0,0),m); d=ImageDraw.Draw(o); d.line([(-5,1000),(W+5,900)],fill='#ffd21f',width=18)
    text(d,(W/2,880),t1,1000,190,'#ffffff'); text(d,(W/2,1060),t2,1000,190,'#ffd21f'); o.save(f'cover_{n}.jpg',quality=90)
make('fin',('s2_0079',.50,.42,.52),('s4_0043',.52,.42,.56),'MAMA KO','PATA CHAL GAYA!')
make('e1',('a4_0033',.33,.50,.50),('f12_0079',.47,.45,.33),'MAMA BHI','HERO THI!')
make('e2',('c12_0095',.46,.50,.50),('c13_0043',.50,.42,.50),'PAANI CHOR','PAKDA GAYA!')
o=Image.new('RGB',(1920,900)); 
for i,n in enumerate(('fin','e1','e2')): o.paste(Image.open(f'thumb_{n}.jpg').resize((640,360)),(i*640,0)); o.paste(Image.open(f'cover_{n}.jpg').resize((303,539)),(i*640+160,361))
o.save('t_thumbs.jpg')

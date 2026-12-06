import sys,glob
from PIL import Image, ImageDraw
fs=sys.argv[3:] if len(sys.argv)>3 else sorted(glob.glob(sys.argv[2]))
out=sys.argv[1]; cols=4 if 'l_' in fs[0] else 5
im0=Image.open(fs[0]); w,h=im0.size; sc=(640/w) if w>h else (300/w); tw,th=int(w*sc),int(h*sc)
rows=(len(fs)+cols-1)//cols; S=Image.new('RGB',(cols*tw,rows*th))
for i,f in enumerate(fs):
    im=Image.open(f).resize((tw,th)); ImageDraw.Draw(im).text((8,8),f.split('/')[-1],fill=(255,255,0)); S.paste(im,((i%cols)*tw,(i//cols)*th))
S.save(out,quality=85); print(out,S.size)

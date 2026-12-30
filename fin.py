import subprocess,os
from PIL import Image,ImageDraw,ImageFont
F='/home/claude/susu/fonts/'; B=[f for f in os.listdir(F) if 'aloo' in f][0]
def ft(s):
    f=ImageFont.truetype(F+B,s)
    try: f.set_variation_by_axes([800])
    except Exception: pass
    return f
C=dict(SAKINA='#1f9c8c',MAMA='#d63f84',QASIM='#d81f2b')
SUB=[('SAKINA','Mama! Upar dekho!',.3,1.75),('MAMA','Haaye! Ye to seedha meri taraf aa raha hai!',1.85,4.35),('QASIM','Mama!',4.75,5.6),('QASIM','SUUU-SUUU-MAN!',7.25,8.9),('MAMA','Mera… Qasim?!',13.55,15.2),('QASIM','Mama… mujhe to bas suusuu aayi thi!',16.75,19.1),('MAMA','To isliye… din mein ATHARAH baar?!',20.15,22.4),('MAMA','Ye raaz… ab hum teeno ka hai.',23.25,25.6)]
inp=[];fc='';last='[g]'
for i,(w,s,a,b) in enumerate(SUB):
    im=Image.new('RGBA',(1920,190),(0,0,0,0)); d=ImageDraw.Draw(im); f=ft(62); g=ft(34); tw=d.textlength(s,f); cw=d.textlength(w,g)+36; x=(1920-tw-cw-18)/2
    d.rounded_rectangle((x,66,x+cw,122),18,fill=C[w]); d.text((x+18,94),w,font=g,fill='white',anchor='lm'); d.text((x+cw+18,94),s,font=f,fill='white',stroke_width=7,stroke_fill='#1a1020',anchor='lm'); im.save(f'sub{i}.png'); inp+=['-i',f'sub{i}.png']; fc+=f"{last}[{i+7}]overlay=0:875:enable='between(t,{a},{b})'[o{i}];"; last=f'[o{i}]'
v=[]; 
for i in range(1,7): v+=['-i',f'o/s{i}.mp4']
pre=''.join(f'[{i}]' for i in range(6))+"concat=n=6:v=1,format=gbrp,split[a][b];[b]scale=480:270,curves=all='0/0 0.72/0 1/0.9',gblur=9,scale=1920:1080[bl];[a][bl]blend=all_mode=screen:all_opacity=0.55,format=yuv420p,eq=saturation=1.08:contrast=1.03[g];"
subprocess.run(['ffmpeg','-v','error','-y',*v,'-i','mix.wav',*inp,'-filter_complex',(pre+fc).rstrip(';'),'-map',last,'-map','6:a','-af','loudnorm=I=-14:TP=-1.2,aresample=44100','-c:v','libx264','-crf','19','-preset','medium','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-shortest','-movflags','+faststart','Susuman_3D_Reveal_Test.mp4'],check=True)

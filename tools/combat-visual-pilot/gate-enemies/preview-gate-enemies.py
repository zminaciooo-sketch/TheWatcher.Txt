"""Draw-only visual review of compact gate-enemy atlases; not a gameplay recording."""
from pathlib import Path
from PIL import Image,ImageDraw,ImageFont,ImageEnhance
import io,subprocess
P=Path(__file__).parent
kinds=['fast','brute','spit','dash','elite'];views=['front','rear'];sizes={'fast':54,'brute':108,'spit':72,'dash':84,'elite':132}
cells={ (k,v):Image.open(P/f'{k}-{v}.png').convert('RGBA') for k in kinds for v in views}
W,H=960,480
tile=Image.open(P.parent/'gate-floor/floor-tile.png').convert('RGB').resize((256,256),Image.Resampling.LANCZOS)
ground=Image.new('RGB',(W,H))
for y in range(0,H,256):
    for x in range(0,W,256):ground.paste(tile,(x,y))
ground=ImageEnhance.Brightness(ground).enhance(.58)
fontpath='/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'
font=ImageFont.truetype(fontpath,16);small=ImageFont.truetype(fontpath,12);large=ImageFont.truetype(fontpath,23)
def frame(i):
    if i<18:act='idle';phase=i/18;offset=0;n=8
    elif i<48:act='walk';phase=(i-18)/30;offset=8;n=12
    elif i<60:act='attack';phase=(i-48)/12;offset=20;n=12
    else:act='windup';phase=(i-60)/12;offset=32;n=8
    im=ground.copy();d=ImageDraw.Draw(im);d.rectangle((0,0,W,54),fill='#171416');d.text((20,13),'Gate enemies — animation atlas proof',font=large,fill='#f0e2c2')
    d.text((W-280,19),act.upper()+' / DRAW-ONLY PREVIEW',font=small,fill='#d5bc8e')
    for ki,k in enumerate(kinds):
        x=ki*192+96
        d.text((x,65),k.upper(),anchor='mt',font=font,fill='#f0e2c2')
        for vi,v in enumerate(views):
            y=vi*188+236;sz=int(sizes[k]*1.18)
            idx=(offset+min(n-1,int((phase*(2 if act=='walk' else 1)%1)*n))) if act!='windup' or k=='dash' else 0
            c=96;a=cells[k,v];sx=idx%4*c;sy=idx//4*c;f=a.crop((sx,sy,sx+c,sy+c)).resize((sz,sz),Image.Resampling.LANCZOS)
            d.ellipse((x-sz*.19,y-sz*.056,x+sz*.19,y+sz*.056),fill='#161312')
            im.paste(f,(x-sz//2,int(y-sz*116/160)),f);d.text((x,y+16),v,font=small,anchor='mt',fill='#dbd2c2')
    return im

if __name__=='__main__':
    out=P/'gate-enemy-atlas-preview.mp4'
    cmd=['ffmpeg','-hide_banner','-loglevel','error','-y','-f','image2pipe','-vcodec','png','-r','15','-i','-','-c:v','libx264','-preset','fast','-crf','20','-pix_fmt','yuv420p','-movflags','+faststart',str(out)]
    p=subprocess.Popen(cmd,stdin=subprocess.PIPE)
    for i in range(72):
        b=io.BytesIO();frame(i).save(b,format='PNG');p.stdin.write(b.getvalue())
    p.stdin.close();assert p.wait()==0
    frame(30).save(P/'gate-enemies-floor-inspection.jpg',quality=92)

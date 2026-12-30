"""Non-shipping visual prototype: use original atlas cuts and articulated anchors.
Run python rig-pilot.py. Pillow and scipy are needed.
"""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
import numpy as np
from scipy.ndimage import label, binary_dilation
import math
P=Path(__file__).parent
im=Image.open(P/'knight-rig-source.png').convert('RGBA')
N=320
names=['reference','head','torso','cape','arm1','fore1','arm2','fore2','thigh1','shin1','thigh2','shin2','sword','shield','helmet','sash']
parts={}
for n,name in enumerate(names):
    j,i=divmod(n,4)
    w,h=im.size
    c=im.crop((round(i*w/4),round(j*h/4),round((i+1)*w/4),round((j+1)*h/4)))
    pix=np.array(c); a=pix[:,:,3]
    lab,_=label(a>64); count=np.bincount(lab.ravel());count[0]=0
    active=binary_dilation(lab==count.argmax(),iterations=2)
    pix[:,:,3]=np.where(active,a,0)
    parts[name]=Image.fromarray(pix)
# Two-point affine mapping, source cell coordinate anchors -> frame joints.
def piece(out,name,p,q,x,y,palette=None):
    px,py=p;qx,qy=q; xx,xy=x;yx,yy=y
    u=complex(qx-px,qy-py); v=complex(yx-xx,yy-xy)
    m=v/u; off=complex(xx,xy)-m*complex(px,py)
    inv=1/m; z=-off*inv
    coeff=(inv.real,-inv.imag,z.real,inv.imag,inv.real,z.imag)
    src=parts[name]
    if palette and name in ('torso','cape','arm1','arm2','sash','shield'):
        data=np.asarray(src).astype(float).copy()
        r,g,b=data[:,:,:3].transpose(2,0,1)
        # Restricted red-cloth mask, not a universal recolour; evaluated on future source sheets individually.
        strength=np.clip((r-g-8)/28,0,1)*np.clip((r-b-5)/25,0,1)
        strength*=np.clip((g-b+10)/30,0,1)
        lum=.2126*r+.7152*g+.0722*b
        col=np.array(palette)/(.2126*palette[0]+.7152*palette[1]+.0722*palette[2])
        target=lum[:,:,None]*col[None,None,:]
        data[:,:,:3]=np.clip(data[:,:,:3]*(1-strength[:,:,None])+target*strength[:,:,None],0,255)
        src=Image.fromarray(data.astype('uint8'),'RGBA')
    out.alpha_composite(src.transform((N,N), Image.Transform.AFFINE, coeff,resample=Image.Resampling.BICUBIC))
def pose(t,action,shield=False,helmet=False,palette=None):
    a=2*math.pi*t
    wave=math.sin(a); opposite=-wave
    bob=2*math.cos(2*a) if action=='walk' else 1.7*math.sin(a)
    if action=='attack':
        # anticipation, snap to strike, recover. No game timing change.
        ang=[-25,-60,-90,-70,0,65,75,42,12,0,0,0]
        k=min(len(ang)-1,t*len(ang)); i=int(k); f=k-i
        swing=ang[i]*(1-f)+ang[min(i+1,len(ang)-1)]*f
        bob=-math.sin(math.pi*t)*3
    else: swing=0
    out=Image.new('RGBA',(N,N)); body=lambda x,y:(x,y+bob)
    def drawpart(name,p,q,x,y):piece(out,name,p,q,x,y,palette)
    lh=body(144,165);rh=body(171,162)
    ln=body(141+wave*(12 if action=='walk' else 0),198);rn=body(171+opposite*(12 if action=='walk' else 0),193)
    lf=(142+wave*(22 if action=='walk' else 0),233-max(wave,0)*(8 if action=='walk' else 0));rf=(175+opposite*(22 if action=='walk' else 0),225-max(opposite,0)*(8 if action=='walk' else 0))
    rs=body(176,104); re=body(185+(opposite*7 if action=='walk' else 0),134);rw=body(190+(opposite*12 if action=='walk' else 0),158)
    ls=body(128,107)
    if action=='attack':
        r=math.radians(swing-2)
        le=(ls[0]+28*math.sin(r),ls[1]+28*math.cos(r))
        wr=math.radians(swing+25)
        lw=(le[0]+34*math.sin(wr),le[1]+34*math.cos(wr))
    else:
        le=body(125+(wave*8 if action=='walk' else 0),136);lw=body(134+(wave*13 if action=='walk' else 0),165)
    drawpart('cape',(224,45),(95,270),body(170,97),body(111+3*wave,198))
    drawpart('thigh2',(130,42),(190,260),rh,rn)
    drawpart('shin2',(151,37),(164,246),rn,rf)
    drawpart('thigh1',(153,48),(136,264),lh,ln)
    drawpart('shin1',(153,40),(146,246),ln,lf)
    drawpart('arm2',(136,54),(205,254),rs,re)
    drawpart('fore2',(112,57),(207,265),re,rw)
    drawpart('torso',(166,36),(176,278),body(154,88),body(157,181))
    if helmet: drawpart('helmet',(160,253),(155,55),body(154,97),body(151,48))
    else: drawpart('head',(175,276),(160,77),body(154,95),body(151,46))
    drawpart('arm1',(186,60),(100,254),ls,le)
    drawpart('fore1',(105,64),(199,265),le,lw)
    r=math.radians(swing+48 if action=='attack' else 38)
    tip=(lw[0]+88*math.sin(r),lw[1]+88*math.cos(r))
    drawpart('sword',(83,100),(292,287),lw,tip)
    if shield: drawpart('shield',(160,38),(159,296),(rw[0]-7,rw[1]-35),(rw[0]-7,rw[1]+40))
    return out
if __name__=='__main__':
    # Baked transparent strip. All frames share foot-space anchors; the renderer never changes collision positions.
    clips={a:[pose(i/n,a) for i in range(n)] for a,n in [('idle',8),('walk',12),('attack',12)]}
    for a,frames in clips.items():
        atlas=Image.new('RGBA',(N*4,N*math.ceil(len(frames)/4)))
        for i,fr in enumerate(frames):atlas.alpha_composite(fr,((i%4)*N,(i//4)*N))
        # downsample to practical runtime size, 4x4 pixel padding would be added for texture atlas
        atlas.resize((atlas.width//2,atlas.height//2),Image.Resampling.LANCZOS).save(P/f'knight-{a}-atlas.png',optimize=True)
        blue=Image.new('RGBA',atlas.size)
        for i in range(len(frames)):
            f=pose(i/len(frames),a,True,True,(42,99,144))
            blue.alpha_composite(f,((i%4)*N,(i//4)*N))
        blue.resize((blue.width//2,blue.height//2),Image.Resampling.LANCZOS).save(P/f'knight-blue-{a}-atlas.png',optimize=True)
    # Size comparison and proof that the same skeleton can swap kit.
    contact=Image.new('RGB',(960,440),'#352f29');d=ImageDraw.Draw(contact)
    specs=[('idle',0,False,False,None),('walk',3,True,True,(42,99,144)),('attack',5,False,False,None)]
    for i,(action,n,shield,helmet,pal) in enumerate(specs):
        frame=pose(n/(8 if action=='idle' else 12),action,shield,helmet,pal)
        contact.paste(frame,(320*i,20),frame);d.text((320*i+12,12),action.upper()+(' | kit swap' if helmet else ''),fill='#f0e2c2')
        for j,s in enumerate([96,64,40]):
            f=frame.resize((s,s),Image.Resampling.LANCZOS)
            contact.paste(f,(320*i+j*100+10,330),f)
            d.text((320*i+j*100+10,425),str(s)+'px cell',fill='#f0e2c2')
    contact.save(P/'knight-rig-inspection.jpg',quality=93)
    # Animated preview of the same rig in original and recoloured, helmeted variant.
    # This is visual-only timing, NOT an actual damage or collision model.
    frames=[]
    for action,seq in clips.items():
        for i,f in enumerate(seq):
            base=Image.new('RGB',(640,320),'#312b25');d=ImageDraw.Draw(base)
            d.ellipse((118,217,197,245),fill='#211e1a')
            d.ellipse((438,217,517,245),fill='#211e1a')
            base.paste(f,(0,0),f)
            variant=pose(i/len(seq),action,True,True,(42,99,144))
            base.paste(variant,(320,0),variant)
            # Illustrative sword slash: artistic accent follows attack pose, not a collision shape.
            if action=='attack' and 4<=i<=6:
                fx=Image.new('RGBA',base.size);fd=ImageDraw.Draw(fx)
                for x in [0,320]:
                    opacity=int(180*(1-abs(i-5)/3))
                    fd.arc((75+x,76,237+x,211),start=306,end=420,fill=(245,214,124,opacity),width=10)
                    fd.arc((79+x,80,233+x,207),start=306,end=420,fill=(255,245,210,opacity),width=3)
                base=Image.alpha_composite(base.convert('RGBA'),fx).convert('RGB');d=ImageDraw.Draw(base)
            d.text((18,12),'2D rig pilot | '+action.upper(),fill='#ffeece')
            d.text((18,286),'Original kit',fill='#ffeece')
            d.text((338,286),'Same rig | helmet, shield, blue cloth',fill='#ffeece')
            frames.append(base)
    frames[0].save(P/'knight-motion-preview.gif',save_all=True,append_images=frames[1:],duration=85,loop=0,disposal=2)

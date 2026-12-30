"""Experimental four exact named gate lord arts. Reuse earlier grunt/heavy
and spectral arm pieces, new unique heads/torso in one illustrated atlas.
Animation only: no skill, attack geometry or state mutation."""
from pathlib import Path
from PIL import Image,ImageDraw
from scipy.ndimage import label,binary_dilation
import numpy as np
import math,json,hashlib
P=Path(__file__).parent
N=320; C=160; COLS=4
TYPES=('secondself','flies','planting','footfall');VIEWS=('front','rear')
NAMES={'secondself':'Mirror Fiend','flies':'Carrion Saint','planting':'Night Gardener','footfall':'Marrow Colossus'}
ACTIONS={'idle':8,'walk':12,'attack':12}
source={};anchors={}
def clean(src,cols,rows,col,row,matte=False,yb=None,crop=True):
    ys=yb or [round(i*src.height/rows) for i in range(rows+1)]
    cell=src.crop((round(col*src.width/cols),ys[row],round((col+1)*src.width/cols),ys[row+1]))
    pix=np.array(cell);a=pix[:,:,3]
    if matte:
        z=pix.astype(float);rgb=z[:,:,:3];lum=rgb@np.array([.299,.587,.114]);sat=rgb.max(2)-rgb.min(2)
        m1=np.clip((z[:,:,3]-135)/75,0,1)
        m2=np.maximum.reduce([np.clip((246-lum)/45,0,1),np.clip(sat/28,0,1),np.clip((z[:,:,3]-229)/20,0,1)])
        pix[:,:,3]=np.uint8(np.clip(z[:,:,3]*m1*m2+.5,0,255));a=pix[:,:,3]
    lab,_=label(a>64);counts=np.bincount(lab.ravel());counts[0]=0
    assert counts.max()>100
    pix[:,:,3]=np.where(binary_dilation(lab==counts.argmax(),iterations=3 if matte else 2),a,0)
    im=Image.fromarray(pix);return im.crop(im.getbbox()) if crop else im

def put(key,im,pq,normalized=True):
    source[key]=im;anchors[key]=tuple((p[0]*im.width,p[1]*im.height) for p in pq) if normalized else pq
def recolor(im,mult,lumMix=0,boost=0):
    pix=np.array(im,dtype=float);rgb=pix[:,:,:3];lum=(rgb@np.array([.299,.587,.114]))[:,:,None]
    pix[:,:,:3]=np.clip((rgb*(1-lumMix)+lum*lumMix)*np.array(mult)+boost,0,255)
    return Image.fromarray(np.uint8(pix+.5))
a=Image.open(P/'mirror-saint-gardener-colossus-source.png').convert('RGBA')
heavy=Image.open(P.parent/'gate-enemies/gate-enemy-kit-b.png').convert('RGBA')
grunt=Image.open(P.parent/'gate-grunt-source.png').convert('RGBA')
wraith=Image.open(P.parent/'gate-bosses-b/drowned-choir-lantern-eater-source.png').convert('RGBA')
# Real alpha zero gutters rather than ideal equal rows, preserving neck sockets.
yb=[0,272,628,891,a.height]
head_pq={'secondself':((.44,.91),(.62,.15)),'flies':((.51,.91),(.56,.12)),'planting':((.43,.92),(.57,.14)),'footfall':((.47,.91),(.60,.14))}
torso_pq={'secondself':((.74,.055),(.48,.75)),'flies':((.81,.06),(.47,.86)),'planting':((.78,.06),(.42,.88)),'footfall':((.73,.055),(.49,.77))}
rear_head_pq={'secondself':((.47,.93),(.58,.12)),'flies':((.48,.93),(.55,.13)),'planting':((.48,.92),(.58,.14)),'footfall':((.50,.92),(.59,.13))}
rear_torso_pq={'secondself':((.78,.055),(.49,.75)),'flies':((.80,.06),(.48,.86)),'planting':((.78,.07),(.42,.88)),'footfall':((.76,.06),(.48,.77))}
ga={
 'front':{'arm_near':((111,43),(229,264)),'arm_far':((94,42),(207,263)),'leg_near':((127,38),(156,270)),'leg_far':((119,35),(155,263))},
 'rear':{'arm_near':((116,42),(222,262)),'arm_far':((102,42),(211,265)),'leg_near':((126,43),(151,267)),'leg_far':((131,40),(160,264))}
}
names={'arm_near':3,'arm_far':4,'leg_near':5,'leg_far':6}
for vi,view in enumerate(VIEWS):
    for col,k in enumerate(TYPES):
        for row,part,pq in [(vi*2,'head',(head_pq if vi==0 else rear_head_pq)[k]),(vi*2+1,'torso',(torso_pq if vi==0 else rear_torso_pq)[k])]:
            put((k,view,part),clean(a,4,4,col,row,yb=yb),pq)
    for part,n0 in names.items():
        n=n0+vi*8;row,col=divmod(n,4)
        put(('secondself',view,part),recolor(clean(grunt,4,4,col,row,crop=False),(.85,.76,1.02),.45),ga[view][part],False)
    for typ,pq in [('arm',((.40,.10),(.83,.88))),('leg',((.36,.09),(.67,.91)))]:
        row=vi*2+int(typ=='leg')
        im=recolor(clean(heavy,3,4,2,row),(1.27,1.15,.88),.88,14)
        for side in ('near','far'):put(('footfall',view,typ+'_'+side),im,pq)
    # Saint's chitin-colored ghost claws come from Choir; Gardener's bark claws
    # are the Lantern Eater's non-lantern arm, not a new random prop.
    for side,col in [('near',2),('far',3)]:
        pq=((.30,.12),(.85,.89)) if vi==0 else ((.72,.10),(.15,.91))
        im=recolor(clean(wraith,4,4,col,vi,True),(.78,.89,.54),.65)
        put(('flies',view,'arm_'+side),im,pq)
        pq=((.26,.13),(.84,.88)) if vi==0 else ((.76,.12),(.18,.89))
        im=recolor(clean(wraith,4,4,3,2+vi,True),(.67,.90,.57),.65)
        put(('planting',view,'arm_'+side),im,pq)

def piece(out,k,view,part,A,B):
    key=(k,view,part);p,q=anchors[key];u=complex(q[0]-p[0],q[1]-p[1]);v=complex(B[0]-A[0],B[1]-A[1]);m=v/u;inv=1/m;z=-(complex(*A)-m*complex(*p))*inv
    out.alpha_composite(source[key].transform((N,N),Image.Transform.AFFINE,(inv.real,-inv.imag,z.real,inv.imag,inv.real,z.imag),resample=Image.Resampling.BICUBIC))

def pose(k,t,action,view):
    u=2*math.pi*t;s=math.sin(u);walk=action=='walk';attack=action=='attack'
    R=math.sin(math.pi*t)**2 if attack else 0
    out=Image.new('RGBA',(N,N));d=lambda part,A,B:piece(out,k,view,part,A,B)
    if k=='secondself':
        # Tall narrow demon body, quick feint-like strike (no baked clone).
        bob=3*math.cos(2*u) if walk else 1.7*math.sin(u);shift=13*R;dip=-5*R
        B=lambda x,y:(x+shift,y+bob+dip)
        d('leg_far',B(163,161),(179-s*(13 if walk else 0),228-max(-s,0)*(7 if walk else 0)))
        d('arm_far',B(125,110),B(99-s*(9 if walk else 0)+32*R,196-26*R))
        d('leg_near',B(137,160),(128+s*(13 if walk else 0),235-max(s,0)*(8 if walk else 0)))
        d('torso',B(177,89),B(143,171));d('head',B(176,106),B(188,37))
        d('arm_near',B(176,113),B(207+s*(9 if walk else 0)+43*R,204-52*R))
    elif k=='footfall':
        # Broad massive body and two staggered stamping feet.
        bob=2*math.cos(2*u) if walk else 1.3*math.sin(u);shift=5*R;dip=-7*R
        B=lambda x,y:(x+shift,y+bob+dip)
        step=0
        if attack:step=24*math.sin(math.pi*min(t/.58,1))**2 if t<.58 else 15*math.sin(math.pi*max(0,(t-.52)/.48))**2
        d('leg_far',B(174,167),(195-s*(9 if walk else 0),228-max(-s,0)*(5 if walk else 0)-step*.45))
        d('arm_far',B(116,113),B(79-s*(5 if walk else 0),202-26*R))
        d('leg_near',B(130,167),(112+s*(9 if walk else 0),235-max(s,0)*(5 if walk else 0)-step))
        d('torso',B(179,87),B(145,172));d('head',B(178,106),B(190,38))
        d('arm_near',B(191,115),B(229+s*(5 if walk else 0),206-26*R))
    else:
        wob=math.sin(u)*(5 if walk else 2.5)
        bob=3.5*math.cos(u) if walk else 2.4*math.sin(u)
        B=lambda x,y:(x+wob,y+bob)
        saint=(k=='flies')
        # Saint opens both hands, Gardener reaches downward to plant.
        dy=-48*R if saint else 20*R
        if view=='front':
            d('arm_far',B(132,117),B(88-11*R,198+dy))
            d('torso',B(182,90),B(132-6*R,228+2*R))
            d('head',B(177,106),B(181+(4 if saint else 8)*R,38-4*R))
            d('arm_near',B(180,116),B(220+18*R,198+dy))
        else:
            d('arm_far',B(180,117),B(225+10*R,196+dy))
            d('torso',B(182,90),B(132-6*R,228+2*R))
            d('head',B(177,106),B(181+(4 if saint else 8)*R,38-4*R))
            d('arm_near',B(134,117),B(88-15*R,198+dy))
    return out

def main():
    audit={'types':{},'anchor':[80,116],'cell':160,'cols':4,'offset':{'idle':0,'walk':8,'attack':20},'limits':'test-only; no actual gate renderer integration; mirrored opposite diagonals','sourceRowBoundaries':yb}
    contact=Image.new('RGB',(960,len(TYPES)*2*220),'#352f29');draw=ImageDraw.Draw(contact)
    total=0;allhashes=set()
    for ki,k in enumerate(TYPES):
        audit['types'][k]={'name':NAMES[k]}
        for vi,view in enumerate(VIEWS):
            stack=[]
            for ai,(act,n) in enumerate(ACTIONS.items()):
                frames=[];hashes=set()
                for i in range(n):
                    t=i/(n-1 if act=='attack' else n)
                    im=pose(k,t,act,view).resize((C,C),Image.Resampling.LANCZOS)
                    ys,xs=np.where(np.array(im.getchannel('A'))>1)
                    assert min(xs)>0 and max(xs)<159 and min(ys)>0 and max(ys)<159,(k,view,act,i,tuple(map(int,(min(xs),min(ys),max(xs),max(ys)))))
                    digest=hashlib.sha256(im.tobytes()).hexdigest();hashes.add(digest);allhashes.add(digest)
                    frames.append(im);stack.append(im);total+=1
                assert len(hashes)>=n/2,(k,view,act,len(hashes))
                f=frames[n//2 if act=='attack' else 3 if act=='walk' else 0].resize((220,220),Image.Resampling.LANCZOS)
                row=ki*2+vi;x=ai*320+50;y=row*220+5
                contact.paste(f,(x,y),f);draw.text((ai*320+8,row*220+8),f'{NAMES[k]} / {view} {act}',fill='#f0e2c2')
                audit['types'][k].setdefault(view,{})[act]={'frames':n,'distinct':len(hashes)}
            out=Image.new('RGBA',(4*C,math.ceil(len(stack)/4)*C))
            for i,f in enumerate(stack):out.alpha_composite(f,((i%4)*C,(i//4)*C))
            dest=P/f'{k}-{view}.png';out.save(dest,optimize=True)
            loaded=Image.open(dest);loaded.load();assert loaded.size==(640,1280) and loaded.mode=='RGBA'
    contact.save(P/'gate-boss-c-motion-inspection.jpg',quality=92)
    audit.update({'frames':total,'globallyDistinct':len(allhashes),'borderClear':True,'exactDimensions':[640,1280]})
    (P/'gate-boss-c-qa.json').write_text(json.dumps(audit,indent=2)+'\n');print(total,'frames','unique',len(allhashes))
if __name__=='__main__':main()

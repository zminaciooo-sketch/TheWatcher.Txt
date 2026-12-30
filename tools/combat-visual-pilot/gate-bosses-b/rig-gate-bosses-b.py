"""Experimental four named gate lords. Exact named SIG_MON mapping only.
Rust Paladin uses the Warden/Brute heavy limb rig. Ash Hound uses quadruped
joint layout from the Stag. Two new floating wraith bodies share anchor/motion
logic but use unique illustrated head groups, robes and arms."""
from pathlib import Path
from PIL import Image,ImageDraw
from scipy.ndimage import label,binary_dilation
import numpy as np
import math,json,hashlib
P=Path(__file__).parent
N=320; C=160; COLS=4
TYPES=('oathiron','toground','lastverse','lightsout');VIEWS=('front','rear')
NAMES={'oathiron':'Rust Paladin','toground':'Ash Hound','lastverse':'Drowned Choir','lightsout':'Lantern Eater'}
ACTIONS={'idle':8,'walk':12,'attack':12}
source={};anchors={}
def clean(src,cols,rows,col,row,matte=False):
    cell=src.crop((round(col*src.width/cols),round(row*src.height/rows),round((col+1)*src.width/cols),round((row+1)*src.height/rows)))
    pix=np.array(cell);a=pix[:,:,3]
    if matte:
        # The wraith sheet has a pale partially opaque matte. Separate it
        # while retaining saturated spectral color and high-alpha eye glints.
        z=pix.astype(float);rgb=z[:,:,:3];lum=rgb@np.array([.299,.587,.114]);sat=rgb.max(2)-rgb.min(2)
        m1=np.clip((z[:,:,3]-135)/75,0,1)
        m2=np.maximum.reduce([np.clip((246-lum)/45,0,1),np.clip(sat/28,0,1),np.clip((z[:,:,3]-229)/20,0,1)])
        pix[:,:,3]=np.uint8(np.clip(z[:,:,3]*m1*m2+.5,0,255));a=pix[:,:,3]
    lab,_=label(a>64);counts=np.bincount(lab.ravel());counts[0]=0
    assert counts.max()>100
    pix[:,:,3]=np.where(binary_dilation(lab==counts.argmax(),iterations=3 if matte else 2),a,0)
    im=Image.fromarray(pix);return im.crop(im.getbbox())

def put(key,im,pq):
    source[key]=im;anchors[key]=tuple((p[0]*im.width,p[1]*im.height) for p in pq)
def recolor(im,mult):
    pix=np.array(im,dtype=float);pix[:,:,:3]=np.clip(pix[:,:,:3]*np.array(mult),0,255)
    return Image.fromarray(np.uint8(pix+.5))
a=Image.open(P/'rust-paladin-ash-hound-source.png').convert('RGBA')
heavy=Image.open(P.parent/'gate-enemies/gate-enemy-kit-b.png').convert('RGBA')
wraith=Image.open(P/'drowned-choir-lantern-eater-source.png').convert('RGBA')
for vi,view in enumerate(VIEWS):
    put(('oathiron',view,'head'),clean(a,4,4,vi*2,0),((.36,.91),(.61,.13)) if vi==0 else ((.49,.91),(.51,.13)))
    put(('oathiron',view,'torso'),clean(a,4,4,1+vi*2,0),((.74,.07),(.49,.76)))
    for typ,pq in [('arm',((.40,.10),(.83,.88))),('leg',((.36,.09),(.67,.91)))]:
        row=vi*2+int(typ=='leg')
        im=recolor(clean(heavy,3,4,2,row),(1.05,.80,.62))
        for side in ('near','far'):put(('oathiron',view,typ+'_'+side),im,pq)
    specs=(('head',((.44,.94),(.75,.16))),('torso',((.91,.13),(.23,.44))),('front_near',((.67,.08),(.54,.91))),('front_far',((.26,.08),(.64,.91))),('hind_near',((.62,.08),(.34,.91))),('hind_far',((.41,.08),(.67,.91)))) if vi==0 else (('head',((.42,.94),(.73,.14))),('torso',((.91,.10),(.22,.42))),('front_near',((.27,.08),(.38,.93))),('front_far',((.38,.08),(.63,.91))),('hind_near',((.56,.08),(.39,.92))),('hind_far',((.47,.08),(.62,.92))))
    for j,(part,pq) in enumerate(specs):
        n=4+vi*6+j;row,col=divmod(n,4);put(('toground',view,part),clean(a,4,4,col,row),pq)
    for k,row in [('lastverse',vi),('lightsout',2+vi)]:
        if k=='lastverse':
            pq=[((.62,.89),(.53,.13)),((.88,.085),(.36,.88)),((.30,.12),(.85,.89)),((.30,.12),(.85,.89))]
            if vi:pq[2]=pq[3]=((.72,.10),(.15,.91))
        else:
            pq=[((.49,.92),(.60,.17)),((.87,.085),(.37,.88)),((.31,.22),(.80,.51)),((.26,.13),(.84,.88))]
            if vi:pq[2]=((.67,.22),(.23,.49));pq[3]=((.76,.12),(.18,.89))
        for col,part in enumerate(('head','torso','arm_near','arm_far')):
            put((k,view,part),clean(wraith,4,4,col,row,True),pq[col])

def piece(out,k,view,part,A,B):
    key=(k,view,part);p,q=anchors[key];u=complex(q[0]-p[0],q[1]-p[1]);v=complex(B[0]-A[0],B[1]-A[1]);m=v/u;inv=1/m;z=-(complex(*A)-m*complex(*p))*inv
    out.alpha_composite(source[key].transform((N,N),Image.Transform.AFFINE,(inv.real,-inv.imag,z.real,inv.imag,inv.real,z.imag),resample=Image.Resampling.BICUBIC))

def pose(k,t,action,view):
    u=2*math.pi*t;s=math.sin(u);walk=action=='walk';attack=action=='attack'
    R=math.sin(math.pi*t)**2 if attack else 0
    out=Image.new('RGBA',(N,N));d=lambda part,A,B:piece(out,k,view,part,A,B)
    if k=='oathiron':
        bob=2*math.cos(2*u) if walk else 1.6*math.sin(u)
        shift=7*R;dip=-4*R
        B=lambda x,y:(x+shift,y+bob+dip)
        d('leg_far',B(174,172),(191-s*(10 if walk else 0),229-max(-s,0)*(5 if walk else 0)))
        d('arm_far',B(122,113),B(86-s*(5 if walk else 0)+35*R,203-52*R))
        d('leg_near',B(133,170),(116+s*(10 if walk else 0),235-max(s,0)*(5 if walk else 0)))
        d('torso',B(179,88),B(149,173));d('head',B(178,101),B(191,35))
        lift=math.sin(math.pi*min(t/.44,1))**2 if attack and t<.44 else 0
        slam=math.sin(math.pi*max(0,min((t-.34)/.66,1)))**2 if attack else 0
        d('arm_near',B(192,119),B(227+s*(5 if walk else 0)-25*lift+30*slam,218-58*lift+10*slam))
    elif k=='toground':
        # Lower, longer predatory quadruped than stag; quick running steps and pounce.
        bob=3.5*math.cos(2*u) if walk else 1.7*math.sin(u)
        shift=14*R;dip=11*R
        B=lambda x,y:(x+shift,y+bob+dip)
        def hoof(x,y,phase):
            st=math.sin(u+phase) if walk else 0
            return (x+st*19+(12*R if x>150 else -10*R),y-max(st,0)*7)
        d('front_far',B(213,156),hoof(233,219,math.pi));d('hind_far',B(127,157),hoof(140,219,0))
        d('torso',B(211,139),B(103,164))
        d('front_near',B(192,163),hoof(207,235,0));d('hind_near',B(103,165),hoof(89,235,math.pi))
        d('head',B(202,151),B(235+12*R,89+20*R))
    else:
        # Floating robe with separate hood and arms; slight vertical motion
        # and a read-only cast flourish. No real telegraph/rain/spiral is drawn.
        wob=math.sin(u)*(5 if walk else 2.5)
        bob=3.5*math.cos(u) if walk else 2.4*math.sin(u)
        B=lambda x,y:(x+wob,y+bob)
        choir=(k=='lastverse')
        if view=='front':
            d('arm_far',B(132,117),B(88-11*R,198-45*R))
            d('torso',B(182,91),B(115-6*R,226+3*R))
            d('head',B(179,106),B(181+(4 if choir else 8)*R,38-4*R))
            if choir:d('arm_near',B(180,116),B(220+18*R,203-58*R))
            else:d('arm_near',B(180,116),B(216+12*R,164-24*R))
        else:
            d('arm_far',B(180,117),B(225+10*R,196-42*R))
            d('torso',B(182,91),B(115-6*R,226+3*R))
            d('head',B(179,106),B(181+(4 if choir else 8)*R,38-4*R))
            if choir:d('arm_near',B(134,117),B(88-15*R,203-58*R))
            else:d('arm_near',B(134,117),B(95-12*R,165-24*R))
    return out

def main():
    audit={'types':{},'anchor':[80,116],'cell':160,'cols':4,'offset':{'idle':0,'walk':8,'attack':20},'limits':'test-only; no actual gate renderer integration; mirrored opposite diagonals'}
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
    contact.save(P/'gate-boss-b-motion-inspection.jpg',quality=92)
    audit.update({'frames':total,'globallyDistinct':len(allhashes),'borderClear':True,'exactDimensions':[640,1280]})
    (P/'gate-boss-b-qa.json').write_text(json.dumps(audit,indent=2)+'\n');print(total,'frames','unique',len(allhashes))
if __name__=='__main__':main()

"""Experimental, test-only three named gate lords.
Warden: P3 humanoid limb approach reuses basic brute arm/leg art.
Stag: new quadruped with four articulated full legs, head/neck, torso.
Serpent: new jointed coiled body, neck, and tail.
No collision, telegraph, projectile or simulation behavior is authored here."""
from pathlib import Path
from PIL import Image,ImageDraw,ImageFont,ImageEnhance
from scipy.ndimage import label,binary_dilation
import numpy as np
import math,json,hashlib
P=Path(__file__).parent
N=320; C=160; COLS=4
TYPES=('portcullis','antler','shatter');VIEWS=('front','rear')
NAMES={'portcullis':'Gate Warden','antler':'Bonewood Stag','shatter':'Glass Serpent'}
ACTIONS={'idle':8,'walk':12,'attack':12}
source={};anchors={}
def clean(src,cols,rows,col,row):
    cell=src.crop((round(col*src.width/cols),round(row*src.height/rows),round((col+1)*src.width/cols),round((row+1)*src.height/rows)))
    pix=np.array(cell);a=pix[:,:,3];lab,_=label(a>64);counts=np.bincount(lab.ravel());counts[0]=0
    assert counts.max()>100
    pix[:,:,3]=np.where(binary_dilation(lab==counts.argmax(),iterations=2),a,0)
    im=Image.fromarray(pix);return im.crop(im.getbbox())

def put(key,im,pq):
    source[key]=im;anchors[key]=tuple((p[0]*im.width,p[1]*im.height) for p in pq)
def recolor(im,mult):
    pix=np.array(im,dtype=float);pix[:,:,:3]=np.clip(pix[:,:,:3]*np.array(mult),0,255)
    return Image.fromarray(np.uint8(pix+.5))
a=Image.open(P/'gate-warden-stag-source.png').convert('RGBA')
heavy=Image.open(P.parent/'gate-enemies/gate-enemy-kit-b.png').convert('RGBA')
serpent=Image.open(P/'glass-serpent-source.png').convert('RGBA')
for vi,view in enumerate(VIEWS):
    # Warden shoulder opening is visibly high/right, with rust grille covering ribs.
    put(('portcullis',view,'head'),clean(a,4,4,vi*2,0),((.36,.91),(.61,.13)) if vi==0 else ((.51,.91),(.51,.13)))
    put(('portcullis',view,'torso'),clean(a,4,4,1+vi*2,0),((.74,.07),(.49,.76)))
    for typ,pq in [('arm',((.40,.10),(.83,.88))),('leg',((.36,.09),(.67,.91)))]:
        row=vi*2+int(typ=='leg')
        im=recolor(clean(heavy,3,4,2,row),(1.05,.82,.67))
        for side in ('near','far'):put(('portcullis',view,typ+'_'+side),im,pq)
    # Stag sequence follows 4x4 atlas cells 4..15; creature profile faces right.
    specs=(('head',((.43,.94),(.62,.10))),('torso',((.91,.13),(.23,.44))),('front_near',((.66,.08),(.54,.91))),('front_far',((.26,.08),(.64,.91))),('hind_near',((.62,.08),(.34,.91))),('hind_far',((.41,.08),(.67,.91)))) if vi==0 else (('head',((.49,.94),(.55,.10))),('torso',((.91,.10),(.22,.42))),('front_near',((.27,.08),(.38,.93))),('front_far',((.38,.08),(.63,.91))),('hind_near',((.56,.08),(.39,.92))),('hind_far',((.47,.08),(.62,.92))))
    for j,(part,pq) in enumerate(specs):
        n=4+vi*6+j;row,col=divmod(n,4);put(('antler',view,part),clean(a,4,4,col,row),pq)
    for col,(part,pq) in enumerate((('head',((.13,.91),(.78,.20))),('body',((.91,.10),(.12,.90))),('tail',((.87,.13),(.08,.92))))):
        put(('shatter',view,part),clean(serpent,3,2,col,vi),pq)

def piece(out,k,view,part,A,B):
    key=(k,view,part);p,q=anchors[key];u=complex(q[0]-p[0],q[1]-p[1]);v=complex(B[0]-A[0],B[1]-A[1]);m=v/u;inv=1/m;z=-(complex(*A)-m*complex(*p))*inv
    out.alpha_composite(source[key].transform((N,N),Image.Transform.AFFINE,(inv.real,-inv.imag,z.real,inv.imag,inv.real,z.imag),resample=Image.Resampling.BICUBIC))

def pose(k,t,action,view):
    u=2*math.pi*t;s=math.sin(u);walk=action=='walk';attack=action=='attack'
    R=math.sin(math.pi*t)**2 if attack else 0
    out=Image.new('RGBA',(N,N));d=lambda part,A,B:piece(out,k,view,part,A,B)
    if k=='portcullis':
        # Heavy articulated sentinel, lift hands as if summoning a wall. This does
        # not depict a wall itself, lest it be confused with real attack geometry.
        bob=2*math.cos(2*u) if walk else 1.6*math.sin(u)
        shift=7*R;dip=-4*R
        B=lambda x,y:(x+shift,y+bob+dip)
        d('leg_far',B(174,172),(191-s*(10 if walk else 0),229-max(-s,0)*(5 if walk else 0)))
        d('arm_far',B(122,113),B(86-s*(5 if walk else 0)+35*R,203-52*R))
        d('leg_near',B(133,170),(116+s*(10 if walk else 0),235-max(s,0)*(5 if walk else 0)))
        d('torso',B(179,88),B(149,173));d('head',B(178,101),B(191,35))
        d('arm_near',B(184,115),B(218+s*(5 if walk else 0)+23*R,205-54*R))
    elif k=='antler':
        # Four independently articulating leg segments. Pose uses a planted
        # foot plane and diagonal trot. Neck dips on windup/strike.
        bob=3*math.cos(2*u) if walk else 1.7*math.sin(u)
        shift=10*R;dip=14*R
        B=lambda x,y:(x+shift,y+bob+dip)
        def hoof(x,y,phase):
            st=math.sin(u+phase) if walk else 0
            return (x+st*14+(8*R if x>150 else -6*R),y-max(st,0)*7)
        d('front_far',B(211,143),hoof(229,219,math.pi));d('hind_far',B(130,148),hoof(141,219,0))
        d('torso',B(207,117),B(112,154))
        d('front_near',B(192,148),hoof(201,235,0));d('hind_near',B(105,155),hoof(91,235,math.pi))
        d('head',B(202,132),B(222+12*R,38+20*R))
    else:
        # Continuous three-piece serpentine chain. Tail and head share each
        # body socket so undulation never detaches a segment.
        wob=math.sin(u)*(7 if walk else 2.5)
        body_neck=(196+wob,137-4*R);body_tail=(111-wob*.6,222)
        # Tail broad socket overlaps the coil's lower-left cut, head neck
        # overlaps its upper-right cut; no exposed open cylinder after layering.
        d('tail',(body_tail[0]+7,body_tail[1]-7),(55+8*math.sin(u+.6),226+8*math.cos(u)))
        d('body',body_neck,body_tail)
        d('head',(body_neck[0]-8,body_neck[1]+6),(226+wob*.5+22*R,56+25*R))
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
    contact.save(P/'gate-boss-motion-inspection.jpg',quality=92)
    audit.update({'frames':total,'globallyDistinct':len(allhashes),'borderClear':True,'exactDimensions':[640,1280]})
    (P/'gate-boss-qa.json').write_text(json.dumps(audit,indent=2)+'\n');print(total,'frames','unique',len(allhashes))
if __name__=='__main__':main()

"""Experimental, test-only expansion of P3's gate grunt rig. No game state writes.
PNG source atlas A: fast/brute/spit head + torso in four rows; B: dash/elite
head + torso and brute limbs. Shared grunt limbs provide fast, spit and dash;
brute uses the original heavy replacement limbs, elite reuses them darker.
Motion is keyframe artwork, NOT collision or telegraph geometry."""
from pathlib import Path
from PIL import Image,ImageDraw
from scipy.ndimage import label,binary_dilation
import numpy as np
import math,json,hashlib,argparse
P=Path(__file__).parent
N=320; C=160; COLS=4
TYPES=('fast','brute','spit','dash','elite');VIEWS=('front','rear')
# Runtime-compatible compact atlas cell count and offset. Dash's extra windup lives after the shared 32.
ACTIONS={'idle':8,'walk':12,'attack':12}

def cleaned_cell(src,cols,rows,col,row,crop=False):
    cell=src.crop((round(col*src.width/cols),round(row*src.height/rows),round((col+1)*src.width/cols),round((row+1)*src.height/rows)))
    pix=np.array(cell);a=pix[:,:,3];lab,_=label(a>64);counts=np.bincount(lab.ravel());counts[0]=0
    assert counts.max()>100
    pix[:,:,3]=np.where(binary_dilation(lab==counts.argmax(),iterations=2),a,0)
    im=Image.fromarray(pix)
    return im.crop(im.getbbox()) if crop else im

# Source body attachment points are relative to its cropped opaque bounds.
# The vector runs from neck socket (upper right) to waist center; for head
# neck root (lower left) to crown. Different shape-specific anchors keep jaws
# and neck openings seated; separate torso includes its own loincloth.
head_anchors={
    'fast':((.31,.91),(.62,.15)),
    'brute':((.40,.89),(.56,.13)),
    'spit':((.27,.91),(.58,.14)),
    'dash':((.35,.90),(.63,.13)),
    'elite':((.38,.93),(.62,.14)),
}
torso_anchors={
    'fast':((.81,.095),(.45,.77)),
    'brute':((.84,.12),(.48,.75)),
    'spit':((.81,.095),(.50,.75)),
    'dash':((.84,.105),(.45,.77)),
    'elite':((.79,.11),(.49,.77)),
}
# Rear-view socket changes with its own artwork, independent of front mirrored view.
rear_head_anchors={
    'fast':((.36,.91),(.64,.13)),
    'brute':((.43,.91),(.55,.14)),
    'spit':((.30,.90),(.61,.15)),
    'dash':((.38,.92),(.62,.15)),
    'elite':((.43,.92),(.60,.14)),
}
rear_torso_anchors={
    'fast':((.84,.105),(.48,.76)),
    'brute':((.84,.105),(.51,.76)),
    'spit':((.83,.11),(.51,.76)),
    'dash':((.84,.10),(.45,.76)),
    'elite':((.79,.105),(.49,.75)),
}
source={}; anchors={}
def put(key,im,pq,normalized=True):
    source[key]=im
    anchors[key]=tuple((p[0]*im.width,p[1]*im.height) for p in pq) if normalized else pq
for sheet_name,kinds in [('gate-enemy-kit-a.png',('fast','brute','spit')),('gate-enemy-kit-b.png',('dash','elite'))]:
    atlas=Image.open(P/sheet_name).convert('RGBA')
    for col,k in enumerate(kinds):
        for vi,view in enumerate(VIEWS):
            for row,part,pq in [(vi*2,'head',(head_anchors if vi==0 else rear_head_anchors)[k]),(vi*2+1,'torso',(torso_anchors if vi==0 else rear_torso_anchors)[k])]:
                put((k,view,part),cleaned_cell(atlas,3,4,col,row,True),pq)

# Established P3 anchor layout; use the raw 4x4 source without recropping those cells.
grunt=Image.open(P.parent/'gate-grunt-source.png').convert('RGBA')
grunt_anchors={
 'front':{'arm_near':((111,43),(229,264)),'arm_far':((94,42),(207,263)),'leg_near':((127,38),(156,270)),'leg_far':((119,35),(155,263))},
 'rear':{'arm_near':((116,42),(222,262)),'arm_far':((102,42),(211,265)),'leg_near':((126,43),(151,267)),'leg_far':((131,40),(160,264))}
}
names={'arm_near':3,'arm_far':4,'leg_near':5,'leg_far':6}
tint={'fast':(1.05,1.00,.91),'spit':(.83,.94,.76),'dash':(.83,.62,.56)}
def recolor(im,mult):
    pix=np.array(im,dtype=float);pix[:,:,:3]=np.clip(pix[:,:,:3]*np.array(mult),0,255)
    return Image.fromarray(np.uint8(pix+.5))
for k in ('fast','spit','dash'):
    for vi,view in enumerate(VIEWS):
        for part,n0 in names.items():
            n=n0+vi*8;row,col=divmod(n,4)
            put((k,view,part),recolor(cleaned_cell(grunt,4,4,col,row),tint[k]),grunt_anchors[view][part],False)
atlas=Image.open(P/'gate-enemy-kit-b.png').convert('RGBA')
for k in ('brute','elite'):
    for vi,view in enumerate(VIEWS):
        for typ,pq in [('arm',((.40,.10),(.83,.88))),('leg',((.36,.09),(.67,.91)))]:
            row=vi*2+int(typ=='leg')
            im=cleaned_cell(atlas,3,4,2,row,True)
            if k=='elite':im=recolor(im,(.89,.83,.98))
            for side in ('near','far'):
                put((k,view,typ+'_'+side),im,pq)

# Body points are on the P3's 320 source canvas: same 116/160 planted foot anchor.
# World scale remains a renderer choice based upon SVK.r. Art does not alter radii.
spec={
 'fast': {'head':((174,103),(193,55)),'torso':((176,92),(141,169)),'shoulder_far':(125,110),'shoulder_near':(172,113),'hip_far':(160,166),'hip_near':(136,164),'feet_far':(179,231),'feet_near':(125,235),'hand_far':(99,197),'hand_near':(199,202),'step':17,'arm':15,'reach':37,'bob':4,'leany':0},
 'brute':{'head':((177,101),(185,43)),'torso':((176,88),(143,171)),'shoulder_far':(121,113),'shoulder_near':(177,115),'hip_far':(164,171),'hip_near':(133,169),'feet_far':(185,230),'feet_near':(122,235),'hand_far':(93,200),'hand_near':(212,202),'step':9,'arm':5,'reach':42,'bob':2,'leany':0},
 'spit':{'head':((174,108),(195,64)),'torso':((175,97),(145,170)),'shoulder_far':(127,114),'shoulder_near':(174,118),'hip_far':(165,168),'hip_near':(139,165),'feet_far':(180,232),'feet_near':(127,235),'hand_far':(105,193),'hand_near':(193,204),'step':11,'arm':7,'reach':10,'bob':2,'leany':0},
 'dash':{'head':((177,111),(199,65)),'torso':((177,100),(142,171)),'shoulder_far':(127,119),'shoulder_near':(173,123),'hip_far':(164,168),'hip_near':(135,167),'feet_far':(181,230),'feet_near':(125,235),'hand_far':(95,197),'hand_near':(207,200),'step':15,'arm':12,'reach':48,'bob':3,'leany':8},
 'elite':{'head':((172,106),(188,43)),'torso':((174,91),(145,170)),'shoulder_far':(122,116),'shoulder_near':(176,116),'hip_far':(165,167),'hip_near':(133,167),'feet_far':(183,231),'feet_near':(121,235),'hand_far':(98,201),'hand_near':(210,205),'step':10,'arm':6,'reach':43,'bob':2.5,'leany':0}
}
def piece(out,k,view,part,A,B):
    key=(k,view,part);p,q=anchors[key];u=complex(q[0]-p[0],q[1]-p[1]);v=complex(B[0]-A[0],B[1]-A[1]);m=v/u;inv=1/m;z=-(complex(*A)-m*complex(*p))*inv
    out.alpha_composite(source[key].transform((N,N),Image.Transform.AFFINE,(inv.real,-inv.imag,z.real,inv.imag,inv.real,z.imag),resample=Image.Resampling.BICUBIC))

def pose(k,t,action,view):
    s=spec[k];a=2*math.pi*t;w=math.sin(a);walk=action=='walk';attack=action=='attack'
    # Slow heavy slam, poison recoil/front pump, fast contact swipe, dash lunge
    # differ without generating motion frames; all retain exact planted foot origin.
    R=math.sin(math.pi*t)**2 if attack else 0
    if k=='brute' and attack:R=math.sin(math.pi*t)**3
    if k=='spit' and attack:R=math.sin(math.pi*t)**2
    bob=s['bob']*math.cos(2*a) if walk else 1.6*math.sin(a)
    shift=11*R;dip=-4*R
    if k=='spit' and attack:shift=-5*math.sin(2*math.pi*t)+4*R;dip=-3*R
    if k=='dash' and attack:shift=16*R;dip=5*R
    if action=='windup':shift=-10*math.sin(math.pi*t/2);dip=10*math.sin(math.pi*t/2)
    B=lambda p:(p[0]+shift,p[1]+bob+dip)
    F=lambda p,sgn:(p[0]+sgn*w*(s['step'] if walk else 0),p[1]-max(sgn*w,0)*(7 if walk else 0))
    im=Image.new('RGBA',(N,N));d=lambda k0,A,Z:piece(im,k,view,k0,A,Z)
    d('leg_far',B(s['hip_far']),F(s['feet_far'],-1))
    far=s['hand_far'];near=s['hand_near'];rr=s['reach']*R
    far=(far[0]+(-w*s['arm'] if walk else 0)+rr*.40,far[1]-rr*.50)
    near=(near[0]+(w*s['arm'] if walk else 0)+rr,near[1]-rr*1.12)
    if k=='brute' and attack:
        # Draw fist back and lift, then slam down/forward, then recover.
        lift=math.sin(math.pi*min(t/.44,1))**2 if t<.44 else 0
        slam=math.sin(math.pi*max(0,min((t-.34)/.66,1)))**2
        near=(s['hand_near'][0]-27*lift+39*slam,s['hand_near'][1]-62*lift+17*slam)
    if k=='spit' and attack:near=(near[0]+2*R,near[1]+4*R)
    if action=='windup':near=(near[0]-22*t,near[1]-9*t)
    d('arm_far',B(s['shoulder_far']),B(far))
    d('leg_near',B(s['hip_near']),F(s['feet_near'],1))
    d('torso',B(s['torso'][0]),B(s['torso'][1]))
    head_tip=s['head'][1]
    if k=='spit' and attack:head_tip=(head_tip[0]+14*R,head_tip[1]-10*R)
    d('head',B(s['head'][0]),B(head_tip))
    d('arm_near',B(s['shoulder_near']),B(near))
    return im

def main():
    parser=argparse.ArgumentParser();parser.add_argument('--individual',action='store_true',help='also save 160px action strips in review-only directory');args=parser.parse_args()
    audit={'types':{},'anchor':[80,116],'cell':96,'cols':4,'limits':'test-only; no actual gate renderer integration; mirrored opposite diagonals'}
    contact=Image.new('RGB',(960,len(TYPES)*2*188),'#352f29');draw=ImageDraw.Draw(contact)
    tiny=Image.new('RGB',(960,len(TYPES)*104+12),'#171416');dt=ImageDraw.Draw(tiny)
    total=0;allhashes=set()
    for ki,k in enumerate(TYPES):
        audit['types'][k]={}
        for vi,view in enumerate(VIEWS):
            acts=dict(ACTIONS)
            if k=='dash':acts['windup']=8
            stack=[]
            for ai,(action,n) in enumerate(acts.items()):
                frames=[];hashes=set()
                for i in range(n):
                    t=i/(n-1 if action in ('attack','windup') else n)
                    im=pose(k,t,action,view).resize((C,C),Image.Resampling.LANCZOS)
                    ys,xs=np.where(np.array(im.getchannel('A'))>1)
                    assert min(xs)>0 and max(xs)<159 and min(ys)>0 and max(ys)<159,(k,view,action,i,tuple(map(int,(min(xs),min(ys),max(xs),max(ys)))))
                    digest=hashlib.sha256(im.tobytes()).hexdigest();hashes.add(digest);allhashes.add(digest)
                    frames.append(im);stack.append(im.resize((96,96),Image.Resampling.LANCZOS));total+=1
                assert len(hashes)>=n/2,(k,view,action,len(hashes))
                if args.individual:
                    d=P/'action-strips';d.mkdir(exist_ok=True)
                    out=Image.new('RGBA',(COLS*C,math.ceil(n/COLS)*C))
                    for i,f in enumerate(frames):out.alpha_composite(f,((i%COLS)*C,(i//COLS)*C))
                    out.save(d/f'{k}-{view}-{action}.png',optimize=True)
                if action in ('idle','walk','attack'):
                    f=frames[n//2 if action=='attack' else 3 if action=='walk' else 0].resize((185,185),Image.Resampling.LANCZOS)
                    row=ki*2+vi;x=ai*320+64;y=row*188+10
                    contact.paste(f,(x,y),f);draw.text((ai*320+12,row*188+6),f'{k.upper()} / {view} {action}',fill='#f0e2c2')
                    if action=='idle':
                        for j,size in enumerate((48,64,80)):
                            f=frames[0].resize((size,size),Image.Resampling.LANCZOS)
                            x=vi*480+j*118+60;y=ki*104+14
                            tiny.paste(f,(x,y),f);dt.text((x,y+79),f'{size}px',fill='#ac9b87')
                        dt.text((vi*480+8,ki*104+5),f'{k} {view}',fill='#f0e2c2')
                audit['types'][k].setdefault(view,{})[action]={'frames':n,'distinct':len(hashes)}
            out=Image.new('RGBA',(4*96,math.ceil(len(stack)/4)*96))
            for i,f in enumerate(stack):out.alpha_composite(f,((i%4)*96,(i//4)*96))
            dest=P/f'{k}-{view}.png';out.save(dest,optimize=True)
            loaded=Image.open(dest);loaded.load();assert loaded.size==out.size and loaded.mode=='RGBA'
    contact.save(P/'gate-enemy-motion-inspection.jpg',quality=92);tiny.save(P/'gate-enemy-size-inspection.jpg',quality=92)
    audit.update({'frames':total,'globallyDistinct':len(allhashes),'borderClear':True,'offset':{'idle':0,'walk':8,'attack':20,'dashWindup':32}})
    (P/'gate-enemy-qa.json').write_text(json.dumps(audit,indent=2)+'\n');print(total,'frames','unique',len(allhashes))
if __name__=='__main__':main()

"""Experimental three final exact gate lord IDs: two serpents with new head
and body plus shared tinted glass tail, one squat four-legged toad.
No actual simulation, warning/projectile geometry or clock writes."""
from pathlib import Path
from PIL import Image,ImageDraw
from scipy.ndimage import label,binary_dilation
import numpy as np
import math,json,hashlib
P=Path(__file__).parent
N=320; C=160; COLS=4
TYPES=('brine','undertow','everyeye');VIEWS=('front','rear')
NAMES={'brine':'Salt Wyrm','undertow':'Laughing Tide','everyeye':'Thousand-Eyed Toad'}
ACTIONS={'idle':8,'walk':12,'attack':12}
source={};anchors={}
def clean(src,cols,rows,col,row,xb=None,yb=None):
    xs=xb or [round(i*src.width/cols) for i in range(cols+1)]
    ys=yb or [round(i*src.height/rows) for i in range(rows+1)]
    cell=src.crop((xs[col],ys[row],xs[col+1],ys[row+1]))
    pix=np.array(cell);a=pix[:,:,3];lab,_=label(a>64);counts=np.bincount(lab.ravel());counts[0]=0
    assert counts.max()>100
    pix[:,:,3]=np.where(binary_dilation(lab==counts.argmax(),iterations=2),a,0)
    im=Image.fromarray(pix);return im.crop(im.getbbox())

def put(key,im,pq):
    source[key]=im;anchors[key]=tuple((p[0]*im.width,p[1]*im.height) for p in pq)
def recolor(im,mult,lumMix=0,boost=0):
    pix=np.array(im,dtype=float);rgb=pix[:,:,:3];lum=(rgb@np.array([.299,.587,.114]))[:,:,None]
    pix[:,:,:3]=np.clip((rgb*(1-lumMix)+lum*lumMix)*np.array(mult)+boost,0,255)
    return Image.fromarray(np.uint8(pix+.5))
a=Image.open(P/'salt-wyrm-laughing-tide-toad-source.png').convert('RGBA')
serpent=Image.open(P.parent/'gate-bosses/glass-serpent-source.png').convert('RGBA')
# Measure actual minimum-alpha gutters so none of the components are cut at
# nominal grid boundaries (row 4 starts 12 px earlier, column 2 11 px later).
xb=[0,315,641,930,a.width];yb=[0,320,630,923,a.height]
for vi,view in enumerate(VIEWS):
    for row,k in enumerate(('brine','undertow')):
        # Preserve the shared three-piece coil/neck/tail socket hierarchy.
        put((k,view,'head'),clean(a,4,4,vi*2,row,xb,yb),((.15,.90),(.79,.20)))
        put((k,view,'body'),clean(a,4,4,vi*2+1,row,xb,yb),((.91,.10),(.12,.90)))
        im=clean(serpent,3,2,2,vi)
        if k=='brine':im=recolor(im,(1.02,1.02,.92),.88,12)
        else:im=recolor(im,(.48,.90,.97),.88,-4)
        # Hide the reused tail's open cut by tapering its root alpha. It
        # overlaps the new coil in front, with continuous scaled scales.
        z=np.array(im,dtype=float);yy,xx=np.indices((im.height,im.width));p0=np.array([.87*im.width,.13*im.height]);q0=np.array([.08*im.width,.92*im.height])
        v=q0-p0;t=((xx-p0[0])*v[0]+(yy-p0[1])*v[1])/(v@v)
        z[:,:,3]*=np.clip((t+.03)/.16,0,1);im=Image.fromarray(np.uint8(z+.5))
        put((k,view,'tail'),im,((.87,.13),(.08,.92)))
    row=2+vi
    put(('everyeye',view,'head'),clean(a,4,4,0,row,xb,yb),((.38,.92),(.68,.22)))
    put(('everyeye',view,'body'),clean(a,4,4,1,row,xb,yb),((.55,.08),(.44,.91)))
    for typ,col,pq in [('fore',2,((.33,.12),(.54,.91))),('hind',3,((.56,.10),(.42,.91)))]:
        im=clean(a,4,4,col,row,xb,yb)
        for side in ('near','far'):
            put(('everyeye',view,typ+'_'+side),im,pq)

def piece(out,k,view,part,A,B):
    key=(k,view,part);p,q=anchors[key];u=complex(q[0]-p[0],q[1]-p[1]);v=complex(B[0]-A[0],B[1]-A[1]);m=v/u;inv=1/m;z=-(complex(*A)-m*complex(*p))*inv
    out.alpha_composite(source[key].transform((N,N),Image.Transform.AFFINE,(inv.real,-inv.imag,z.real,inv.imag,inv.real,z.imag),resample=Image.Resampling.BICUBIC))

def pose(k,t,action,view):
    u=2*math.pi*t;s=math.sin(u);walk=action=='walk';attack=action=='attack'
    R=math.sin(math.pi*t)**2 if attack else 0
    out=Image.new('RGBA',(N,N));d=lambda part,A,B:piece(out,k,view,part,A,B)
    if k in ('brine','undertow'):
        # Both serpentine forms share the existing socket hierarchy but swim
        # differently. Salt wyrm is rigid/slow; Tide sways more fluidly.
        tide=k=='undertow'
        wob=math.sin(u)*(10 if tide and walk else 5 if walk else 3)
        body_neck=(196+wob,137-4*R);body_tail=(111-wob*.6,222)
        # Match broad body socket and thinner tail overlap. No sig geometry baked.
        if tide:
            d('body',body_neck,body_tail)
            d('tail',(body_tail[0]+20,body_tail[1]-10),(52+13*math.sin(u+.6),226+8*math.cos(u)))
            d('head',(body_neck[0]-8,body_neck[1]+6),(226+wob*.5+16*R,56+25*R))
        else:
            d('body',body_neck,body_tail)
            d('tail',(body_tail[0]+20,body_tail[1]-10),(55+5*math.sin(u+.6),226+4*math.cos(u)))
            d('head',(body_neck[0]-8,body_neck[1]+6),(226+wob*.5+26*R,56+23*R))
    else:
        # Squat toad with heavy four-leg pose. Paws alternate roll/lift as body
        # rocks; casting lifts the many-eyed skull. No additional projectile.
        bob=5*math.cos(2*u) if walk else 2.4*math.sin(u);shift=4*R;dip=5*R
        B=lambda x,y:(x+shift,y+bob+dip)
        def paw(x,y,phase):
            st=math.sin(u+phase) if walk else 0
            return (x+st*10,y-max(st,0)*5-4*R)
        d('fore_far',B(205,163),paw(234,218,math.pi))
        d('hind_far',B(116,155),paw(98,219,0))
        d('body',B(175,118),B(154,212))
        d('hind_near',B(125,170),paw(98,235,math.pi))
        d('fore_near',B(189,174),paw(219,235,0))
        d('head',B(183,167),B(207+5*R,91-12*R))
    return out

def main():
    audit={'types':{},'anchor':[80,116],'cell':160,'cols':4,'offset':{'idle':0,'walk':8,'attack':20},'limits':'test-only; no actual gate renderer integration; mirrored opposite diagonals','sourceRowBoundaries':yb,'sourceColumnBoundaries':xb}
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
    contact.save(P/'gate-boss-d-motion-inspection.jpg',quality=92)
    audit.update({'frames':total,'globallyDistinct':len(allhashes),'borderClear':True,'exactDimensions':[640,1280]})
    (P/'gate-boss-d-qa.json').write_text(json.dumps(audit,indent=2)+'\n');print(total,'frames','unique',len(allhashes))
if __name__=='__main__':main()

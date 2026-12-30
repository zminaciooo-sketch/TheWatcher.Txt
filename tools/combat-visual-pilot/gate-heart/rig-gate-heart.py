"""Heart of the Gate draw-only directional atlas. No game timing or damage geometry."""
from pathlib import Path
from PIL import Image,ImageDraw
from scipy.ndimage import label,binary_dilation
import numpy as np
import math,json,hashlib
P=Path(__file__).parent
N=320; C=160; COLS=4
TYPES=('breathin',);VIEWS=('front','rear')
NAMES={'breathin':'The Heart of the Gate'}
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

a=Image.open(P/'heart-of-gate-source.png').convert('RGBA')
xb=[0,a.width//2,a.width];yb=[0,653,a.height]
for vi,view in enumerate(VIEWS):
    put(('breathin',view,'body'),clean(a,2,2,vi,0,xb,yb),((.50,.12),(.50,.89)))
    put(('breathin',view,'left'),clean(a,2,2,0,1,xb,yb),((.80,.15),(.20,.88)))
    put(('breathin',view,'right'),clean(a,2,2,1,1,xb,yb),((.20,.15),(.80,.88)))
def piece(out,k,view,part,A,B):
    key=(k,view,part);p,q=anchors[key];u=complex(q[0]-p[0],q[1]-p[1]);v=complex(B[0]-A[0],B[1]-A[1]);m=v/u;inv=1/m;z=-(complex(*A)-m*complex(*p))*inv
    out.alpha_composite(source[key].transform((N,N),Image.Transform.AFFINE,(inv.real,-inv.imag,z.real,inv.imag,inv.real,z.imag),resample=Image.Resampling.BICUBIC))


def pose(k,t,action,view):
    u=2*math.pi*t;s=math.sin(u);walk=action=='walk';attack=action=='attack'
    R=math.sin(math.pi*t)**2 if attack else 0
    out=Image.new('RGBA',(N,N));d=lambda part,A,B:piece(out,k,view,part,A,B)
    # Floating core rises, swells and closes its appendages on the artwork-only cast.
    bob=(5 if walk else 3)*math.sin(u)-9*R
    sway=(4 if walk else 1.5)*math.sin(u)
    beat=2.2*math.cos(2*u) + 10*R
    x=160+sway;y=143+bob
    d('left',(x-46,y-17),(x-99+22*R,y+69-15*R+9*s))
    d('right',(x+46,y-17),(x+99-22*R,y+69-15*R-9*s))
    d('body',(x,y-76-beat),(x,y+65+beat))
    # Pulse existing painted red crystals only: no external aura or warning geometry.
    pix=np.array(out,dtype=float);rgb=pix[:,:,:3]
    mask=np.clip((rgb[:,:,0]-np.maximum(rgb[:,:,1],rgb[:,:,2])*.95)/70,0,1)
    lum=(.08+.08*math.cos(u)+.20*R)*mask
    rgb += (255-rgb)*lum[:,:,None]*np.array([.88,.18,.12])
    return Image.fromarray(np.uint8(np.clip(pix+.5,0,255)))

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
    contact.save(P/'gate-heart-motion-inspection.jpg',quality=92)
    audit.update({'frames':total,'globallyDistinct':len(allhashes),'borderClear':True,'exactDimensions':[640,1280]})
    (P/'gate-heart-qa.json').write_text(json.dumps(audit,indent=2)+'\n');print(total,'frames','unique',len(allhashes))
if __name__=='__main__':main()

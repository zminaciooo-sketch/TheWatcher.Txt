"""Actual field Ash Hound and Lantern Wraith, directional 32-frame compact sprites.
One original 4x4 component source. No simulation or projectile creation.
"""
from pathlib import Path
from PIL import Image,ImageDraw
from scipy.ndimage import label,binary_dilation
import numpy as np,math,sys
P=Path(__file__).parent;source=P/'field-beast-source.png';target=P.parent.parent/'www/art/combat'
N=320;CLIPS={'idle':8,'walk':12,'attack':12};PART={};ANCHORS={}
# Source grid follows request: hound front body/head/foreleg, hound rear body/head/hindleg,
# wraith front body/sleeve/lantern and rear body/sleeve/lantern. Pairs below calibrated on normalized cells.
A={
 'hound-front-body':((264,157),(126,201)),'hound-front-head':((104,251),(298,168)),
 'hound-rear-body':((256,161),(115,204)),'hound-rear-head':((126,261),(192,46)),
 'hound-fore':((176,42),(214,287)),'hound-hind':((190,44),(211,282)),
 'wraith-front-body':((198,29),(135,273)),'wraith-rear-body':((205,29),(137,276)),
 'wraith-front-arm':((51,163),(258,65)),'wraith-rear-arm':((51,167),(271,60)),
 'wraith-front-lantern':((161,21),(159,275)),'wraith-rear-lantern':((163,20),(163,278))
}
KNEE={'hound-fore':(160,166),'hound-hind':(136,181)}

def install():
 im=Image.open(source).convert('RGBA');w,h=im.size
 keys=[None,'hound-front-body','hound-front-head','hound-fore',None,'hound-rear-body','hound-rear-head','hound-hind',None,'wraith-front-body','wraith-front-arm','wraith-front-lantern',None,'wraith-rear-body','wraith-rear-arm','wraith-rear-lantern']
 for i,k in enumerate(keys):
  if not k:continue
  r,c=divmod(i,4);y=[0,200,386,586,800];f=im.crop((round(c*w/4),round(y[r]*h/800),round((c+1)*w/4),round(y[r+1]*h/800))).resize((320,320),Image.Resampling.LANCZOS);a=np.array(f);alpha=a[:,:,3]
  lab,_=label(alpha>90);cnt=np.bincount(lab.ravel());cnt[0]=0;a[:,:,3]=np.where(binary_dilation(lab==cnt.argmax(),iterations=2),alpha,0);PART[k]=Image.fromarray(a);ANCHORS[k]=A[k]
  if k in KNEE:
   knee=KNEE[k];lo=a.copy();hi=a.copy();lo[:knee[1]-7,:,3]=0;hi[knee[1]+7:,:,3]=0
   PART[k+'upper']=Image.fromarray(hi);ANCHORS[k+'upper']=(A[k][0],knee);PART[k+'lower']=Image.fromarray(lo);ANCHORS[k+'lower']=(knee,A[k][1])

def piece(im,k,p,q):
 a,b=ANCHORS[k];u=complex(b[0]-a[0],b[1]-a[1]);v=complex(q[0]-p[0],q[1]-p[1]);m=v/u;iv=1/m;z=-(complex(*p)-m*complex(*a))*iv
 im.alpha_composite(PART[k].transform((N,N),Image.Transform.AFFINE,(iv.real,-iv.imag,z.real,iv.imag,iv.real,z.imag),resample=Image.Resampling.BICUBIC))
def curve(t,keys):
 for (a,x),(b,y) in zip(keys,keys[1:]):
  if t<=b:
   s=max(0,min(1,(t-a)/(b-a)));s=s*s*(3-2*s);return x+(y-x)*s
 return keys[-1][1]

def hound(t,action,v):
 im=Image.new('RGBA',(N,N));walk=action=='walk';attack=action=='attack';phase=t*2*math.pi
 bob=3*math.cos(2*phase) if walk else 1.5*math.sin(phase);lunge=curve(t,[(0,0),(.2,-8),(.46,20),(.65,13),(1,0)]) if attack else 0
 def B(x,y):return(x+lunge,y+bob)
 def leg(name,root,hoof,phaseOffset):
  a=phase+phaseOffset;stride=22*math.sin(a) if walk else 0;lift=16*max(0,math.cos(a)) if walk else 0
  r=B(*root);f=(hoof[0]+stride+lunge,hoof[1]-lift);k=((r[0]+f[0])/2+7*max(0,math.cos(a)) if walk else (r[0]+f[0])/2,(r[1]+f[1])/2)
  piece(im,name+'upper',r,k);piece(im,name+'lower',k,f)
 leg('hound-hind',(105,166),(100,220),0);leg('hound-fore',(188,165),(191,222),math.pi)
 piece(im,'hound-'+v+'-body',B(204,155),B(105,158))
 leg('hound-hind',(119,170),(114,233),math.pi);leg('hound-fore',(201,170),(207,235),0)
 dy=curve(t,[(0,0),(.22,-7),(.50,10),(.72,4),(1,0)]) if attack else 0
 piece(im,'hound-'+v+'-head',B(193,158),B(260,137+dy) if v=='front' else B(233,95+dy));return im

def wraith(t,action,v):
 im=Image.new('RGBA',(N,N));walk=action=='walk';attack=action=='attack';phase=2*math.pi*t
 bob=6*math.sin(phase) if walk else 3*math.sin(phase);stretch=curve(t,[(0,0),(.2,-8),(.46,20),(.62,20),(1,0)]) if attack else 0
 def B(x,y):return(x+stretch*.25,y+bob)
 shoulder=B(166,99);hand=B(197+stretch,109-stretch*.8)
 if v=='front':piece(im,'wraith-'+v+'-arm',shoulder,hand)
 piece(im,'wraith-'+v+'-body',B(151,43),B(125,219))
 if v=='rear':piece(im,'wraith-'+v+'-arm',shoulder,hand)
 tip=(hand[0]+5*math.sin(phase),hand[1]+55);piece(im,'wraith-'+v+'-lantern',hand,tip)
 return im

def main():
 install();contact=Image.new('RGB',(960,520),'#38332d');g=ImageDraw.Draw(contact)
 for row,(w,v) in enumerate([(w,v) for w in ('hound','wraith') for v in ('front','rear')]):
  for col,(action,t) in enumerate([('idle',0),('walk',.3),('attack',.22),('attack',.56)]):
   f=(hound if w=='hound' else wraith)(t,action,v).resize((130,130),Image.Resampling.LANCZOS);x=col*240+55;y=row*130;contact.paste(f,(x,y),f);g.text((col*240+3,row*130+4),w+' '+v+' '+action,fill='white')
 contact.save(P/'field-beast-inspection.jpg',quality=93)
 if '--preview' in sys.argv:return
 count=0
 for w in ('hound','wraith'):
  for v in ('front','rear'):
   out=Image.new('RGBA',(4*96,8*96));j=0;fcn=hound if w=='hound' else wraith
   for action,n in CLIPS.items():
    for i in range(n):
     f=fcn(i/(n-1 if action=='attack' else n),action,v).resize((96,96),Image.Resampling.LANCZOS);a=np.array(f.getchannel('A'));ys,xs=np.where(a>0);assert min(xs)>0 and max(xs)<95 and min(ys)>0 and max(ys)<95,(w,v,action,i,(min(xs),min(ys),max(xs),max(ys)))
     out.alpha_composite(f,((j%4)*96,(j//4)*96));j+=1;count+=1
   out.save(target/f'field-{w}-{v}.png',optimize=True)
 print(count,'field beast compact frames, all cell borders clear')
if __name__=='__main__':main()

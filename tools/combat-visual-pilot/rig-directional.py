"""Refinement of the non-shipping knight pilot. Same motion family and kit, two illustrated viewing directions.
Run: python tools/combat-visual-pilot/rig-directional.py (Pillow, NumPy, scipy).
The original front/source sheet remains unmodified. The new rear sheet has a translucent grey matte
even though alpha was requested; isolate the high-alpha connected part, remap only the soft fringe.
"""
from pathlib import Path
from PIL import Image, ImageDraw
import numpy as np
from scipy.ndimage import label, binary_dilation
import math
P=Path(__file__).parent
N=320; C=160; COLS=4
NAMES=['reference','head','torso','cape','arm1','fore1','arm2','fore2','thigh1','shin1','thigh2','shin2','sword','shield','helmet','sash']
CLIPS={'idle':12,'walk':16,'attack':16}
# Original 4x4 sheet cell coordinates, hand-calibrated. Each pair is attachment / axis.
ANCHORS={
 'front':{'head':((175,276),(160,77)),'torso':((166,36),(176,278)),'cape':((224,45),(95,270)),'arm1':((186,60),(100,254)),'fore1':((105,64),(199,265)),'arm2':((136,54),(205,254)),'fore2':((112,57),(207,265)),'thigh1':((153,48),(136,264)),'shin1':((153,40),(146,246)),'thigh2':((130,42),(190,260)),'shin2':((151,37),(164,246)),'sword':((83,100),(292,287)),'shield':((160,38),(159,296)),'helmet':((160,253),(155,55))},
 'rear':{'head':((163,270),(153,80)),'torso':((162,40),(154,282)),'cape':((212,44),(87,275)),'arm1':((179,58),(112,265)),'fore1':((110,66),(220,258)),'arm2':((135,57),(220,260)),'fore2':((111,64),(213,263)),'thigh1':((153,45),(133,275)),'shin1':((145,38),(140,270)),'thigh2':((138,44),(185,269)),'shin2':((145,37),(140,270)),'sword':((86,94),(291,294)),'shield':((165,32),(160,300)),'helmet':((156,247),(151,64))}
}
def extract(view):
 im=Image.open(P/('knight-rig-source.png' if view=='front' else 'knight-rear-source.png')).convert('RGBA')
 out={};w,h=im.size
 for i,name in enumerate(NAMES):
  row,col=divmod(i,4);imc=im.crop((round(col*w/4),round(row*h/4),round((col+1)*w/4),round((row+1)*h/4)))
  pix=np.array(imc);alpha=pix[:,:,3]
  lab,_=label(alpha>(64 if view=='front' else 180));counts=np.bincount(lab.ravel());counts[0]=0
  active=binary_dilation(lab==counts.argmax(),iterations=2)
  if view=='rear':alpha=np.clip((alpha.astype(float)-130)/112*255,0,255).astype(np.uint8)
  pix[:,:,3]=np.where(active,alpha,0);out[name]=Image.fromarray(pix)
 return out
PART={v:extract(v) for v in ANCHORS}
def tint(src,name,palette):
 if not palette or name not in ('torso','cape','arm1','arm2','sash','shield'):return src
 pix=np.array(src).astype(float);r,g,b=pix[:,:,:3].transpose(2,0,1)
 # Red cloth is much redder than grey armour and differs from warm gold trim.
 strength=np.clip((r-g-13)/30,0,1)*np.clip((r-b-9)/30,0,1)
 strength*=np.clip((b-g+21)/20,0,1)
 lum=.2126*r+.7152*g+.0722*b
 col=np.array(palette)/(.2126*palette[0]+.7152*palette[1]+.0722*palette[2])
 pix[:,:,:3]=np.clip(pix[:,:,:3]*(1-strength[:,:,None])+lum[:,:,None]*col[None,None,:]*strength[:,:,None],0,255)
 return Image.fromarray(pix.astype('uint8'),'RGBA')
def piece(im,view,name,x,y,palette=None):
 p,q=ANCHORS[view][name]
 u=complex(q[0]-p[0],q[1]-p[1]);v=complex(y[0]-x[0],y[1]-x[1]);m=v/u;inv=1/m;z=-(complex(*x)-m*complex(*p))*inv
 coeff=(inv.real,-inv.imag,z.real,inv.imag,inv.real,z.imag)
 im.alpha_composite(tint(PART[view][name],name,palette).transform((N,N),Image.Transform.AFFINE,coeff,resample=Image.Resampling.BICUBIC))
def curve(t,keys):
 # Monotone smoothstep segments keep anticipation/contact/recovery smooth while preserving exact key times.
 for (a,x),(b,y) in zip(keys,keys[1:]):
  if t<=b:
   s=max(0,min(1,(t-a)/(b-a)));s=s*s*(3-2*s);return x+(y-x)*s
 return keys[-1][1]
def joint_pose(t,action,view):
 a=2*math.pi*t;w=math.sin(a);walk=action=='walk';attack=action=='attack'
 bob=(2.0*math.cos(2*a) if walk else 1.3*math.sin(a)) if not attack else -math.sin(math.pi*t)*3.5
 # A gentle breathing offset, but feet stay planted. Walk alternates heel lift and stride rather than only lateral drift.
 direction=1 if view=='front' else -1
 xshift=curve(t,[(0,0),(.27,-3),(.52,7),(.72,4),(1,0)]) if attack else 0
 B=lambda x,y:(x+xshift,y+bob)
 p={'lh':B(144,165),'rh':B(171,162),'ln':B(141+(w*9 if walk else 0),198+(direction*w*3 if walk else 0)),'rn':B(171+(-w*9 if walk else 0),193-(direction*w*3 if walk else 0)),
    'lf':(142+w*(18 if walk else 0),233+direction*w*(6 if walk else 0)-max(w,0)*(8 if walk else 0)),
    'rf':(175-w*(18 if walk else 0),225-direction*w*(6 if walk else 0)-max(-w,0)*(8 if walk else 0)),
    'rs':B(176,104),'re':B(185-(w*6 if walk else 0),134),'rw':B(190-(w*9 if walk else 0),158),
    'ls':B(128,107),'le':B(125+(w*7 if walk else 0),136),'lw':B(134+(w*9 if walk else 0),165),
    'neck':B(154,95),'skull':B(151,46),'torso1':B(154,88),'torso2':B(157,181)}
 # Front view: near arm is viewer-left. Rear: near arm is viewer-right. Shared timing, distinct projected motion.
 near='l' if view=='front' else 'r'
 if attack:
  angle=curve(t,[(0,-4),(.22,-67),(.34,-84),(.52,69),(.64,77),(1,-4)]) if view=='front' else curve(t,[(0,12),(.22,56),(.34,95),(.52,118),(.64,80),(1,12)])
  theta=math.radians(angle);s=p[near+'s'];e=(s[0]+28*math.sin(theta),s[1]+28*math.cos(theta));phi=math.radians(angle+(18 if view=='front' else -12));wrist=(e[0]+34*math.sin(phi),e[1]+34*math.cos(phi));p[near+'e']=e;p[near+'w']=wrist
  edge=math.radians(angle+(48 if view=='front' else 20))
 else:edge=math.radians(38 if view=='front' else 48)
 wrist=p[near+'w'];p['tip']=(wrist[0]+65*math.sin(edge),wrist[1]+65*math.cos(edge))
 p['cape1']=B(170,97);p['cape2']=B(111+(3*w if walk else 1.8*w),198)
 return p
def pose(t,action,view,kit='red'):
 p=joint_pose(t,action,view);im=Image.new('RGBA',(N,N));blue=kit=='blue';palette=(42,99,144) if blue else None
 def d(name,a,b):piece(im,view,name,p[a],p[b],palette)
 def direct(name,a,b):piece(im,view,name,a,b,palette)
 if view=='front':d('cape','cape1','cape2')
 d('thigh2','rh','rn');d('shin2','rn','rf');d('thigh1','lh','ln');d('shin1','ln','lf')
 if view=='front':d('arm2','rs','re');d('fore2','re','rw')
 else:d('arm1','ls','le');d('fore1','le','lw')
 d('torso','torso1','torso2')
 if view=='rear':d('cape','cape1','cape2')
 if blue:d('helmet','neck','skull')
 else:d('head','neck','skull')
 if view=='front':d('arm1','ls','le');d('fore1','le','lw');d('sword','lw','tip');other=p['rw']
 else:d('arm2','rs','re');d('fore2','re','rw');d('sword','rw','tip');other=p['lw']
 if blue:direct('shield',(other[0]-7,other[1]-35),(other[0]-7,other[1]+40))
 return im
def main():
 contact=Image.new('RGB',(960,440),'#352f29');draw=ImageDraw.Draw(contact)
 for row,view in enumerate(('front','rear')):
  for col,(action,t,kit) in enumerate([('idle',0,'red'),('walk',.3,'blue'),('attack',.52,'red')]):
   f=pose(t,action,view,kit).resize((210,210),Image.Resampling.LANCZOS);x=col*320+55;y=row*220+10
   contact.paste(f,(x,y),f);draw.text((col*320+10,row*220+6),view.upper()+' / '+action.upper(),fill='#f0e2c2')
 contact.save(P/'directional-rig-inspection.jpg',quality=92)
 for view in ('front','rear'):
  for kit in ('red','blue'):
   for action,n in CLIPS.items():
    out=Image.new('RGBA',(COLS*C,math.ceil(n/COLS)*C))
    for i in range(n):
     # Attack explicitly includes final recovery pose; looping clips exclude duplicate endpoint.
     t=i/(n-1 if action=='attack' else n);f=pose(t,action,view,kit).resize((C,C),Image.Resampling.LANCZOS)
     out.alpha_composite(f,((i%COLS)*C,(i//COLS)*C))
    out.save(P/f'directional-{view}-{kit}-{action}.png',optimize=True)
 print('12 directional atlases, 176 total animation frames; facing contains original front + new rear art')
if __name__=='__main__':main()

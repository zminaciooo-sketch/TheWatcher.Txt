"""Bow and staff weapon families, on the validated levy spine, shared feet and directional rig.
Reuses committed item icons; no new generation. Drawn bowstring and brief cast flare are cosmetic.
Run from anywhere: python tools/combat-visual-pilot/rig-ranged.py
"""
from pathlib import Path
import importlib.util, math
import numpy as np
from PIL import Image,ImageDraw
P=Path(__file__).parent
spec=importlib.util.spec_from_file_location('levy',P/'rig-kit-levy.py');L=importlib.util.module_from_spec(spec);spec.loader.exec_module(L);D=L.D
art=P.parent.parent/'www/art/item'
# Bow is diagonal, its low-alpha prepainted taut string is removed inside the straight tip-to-tip strip.
bow=np.array(Image.open(art/'bow.png').convert('RGBA')); staff=Image.open(art/'staff.png').convert('RGBA')
Y,X=np.indices(bow.shape[:2]);p=np.array([19.,245.]);q=np.array([236.,10.]);dx,dy=q-p
along=((X-p[0])*dx+(Y-p[1])*dy)/(dx*dx+dy*dy);dist=abs((X-p[0])*dy-(Y-p[1])*dx)/math.hypot(dx,dy)
bow[:,:,3]=np.where((along>.08)&(along<.92)&(dist<3.1),0,bow[:,:,3]);bow=Image.fromarray(bow)
for v in ('front','rear'):
 D.PART[v]['bow']=bow;D.ANCHORS[v]['bow']=((109,129),(236,10))
 D.PART[v]['staff']=staff;D.ANCHORS[v]['staff']=((102,154),(228,18))
 D.PART[v]['crossbow']=Image.open(art/'crossbow.png').convert('RGBA');D.ANCHORS[v]['crossbow']=((100,185),(198,46))
 D.PART[v]['wand']=Image.open(art/'wand.png').convert('RGBA');D.ANCHORS[v]['wand']=((71,196),(222,11))
def mapped(v,name,at,tip,xy):
 p,q=D.ANCHORS[v][name];m=complex(tip[0]-at[0],tip[1]-at[1])/complex(q[0]-p[0],q[1]-p[1]);z=complex(*at)+m*(complex(*xy)-complex(*p));return z.real,z.imag
def pose(t,action,view,kit='red',weapon='bow'):
 p=D.joint_pose(t,'idle' if action=='attack' else action,view);im=Image.new('RGBA',(D.N,D.N));blue=kit=='blue';palette=(42,99,144) if blue else None
 attack=action=='attack';near='l' if view=='front' else 'r';far='r' if near=='l' else 'l'
 a=(-.20 if view=='front' else -.48)
 # Two physically different motion paths. Bow braces, draws and releases; staff raises, then extends at cast.
 if weapon=='bow':
  reach=D.curve(t,[(0,0),(.25,7),(.50,14),(.62,14),(1,0)]) if attack else 0
  draw=D.curve(t,[(0,0),(.24,2),(.48,35),(.60,35),(.69,0),(1,0)]) if attack else 0
  arc=(math.cos(a),math.sin(a));grip=(188+reach*arc[0],138+reach*arc[1]);axis=(-.12 if view=='front' else -.34,-.99);top=(grip[0]+axis[0]*52,grip[1]+axis[1]*52)
  bottom=mapped(view,'bow',grip,top,(19,245));end=mapped(view,'bow',grip,top,(236,10));mid=((end[0]+bottom[0])/2-draw*arc[0],(end[1]+bottom[1])/2-draw*arc[1])
  p[far+'w']=grip;p[near+'w']=mid
 elif weapon=='crossbow':
  reach=D.curve(t,[(0,0),(.25,6),(.5,12),(.63,12),(.72,-8),(1,0)]) if attack else 0
  angle=D.curve(t,[(0,-.55),(.32,-.25),(.56,-.1),(.72,-.44),(1,-.55)]) if attack else -.55
  grip=(177+reach,149);tip=(grip[0]+53*math.cos(angle),grip[1]+53*math.sin(angle));p[near+'w']=grip;p[far+'w']=(grip[0]+20*math.cos(angle),grip[1]+20*math.sin(angle))
 else:
  swing=D.curve(t,[(0,0),(.25,-17),(.52,20),(.65,20),(1,0)]) if attack else 0
  angle=D.curve(t,[(0,-1.30),(.28,-1.65),(.52,-.65),(.65,-.65),(1,-1.30)]) if attack else -1.30
  grip=(192+swing,152);length=36 if weapon=='wand' else 70;tip=(grip[0]+length*math.cos(angle),grip[1]+length*math.sin(angle));p[far+'w']=grip;p[near+'w']=(140+max(0,swing),145 if attack else 164)
 for side in ('l','r'):
  x,y=p[side+'s'];xx,yy=p[side+'w'];p[side+'e']=((x+xx)/2+(-7 if side=='l' else 7),(y+yy)/2+12)
 def d(name,a,b):D.piece(im,view,name,p[a],p[b],palette)
 if view=='front':d('cape','cape1','cape2')
 d('thigh2','rh','rn');d('shin2','rn','rf');d('thigh1','lh','ln');d('shin1','ln','lf')
 if view=='front':d('arm2','rs','re')
 else:d('arm1','ls','le')
 d('torso','torso1','torso2')
 if view=='rear':d('cape','cape1','cape2')
 d('helmet' if blue and weapon in ('bow','crossbow') else 'head','neck','skull')
 if view=='front':d('arm1','ls','le')
 else:d('arm2','rs','re')
 if weapon=='bow':
  D.piece(im,view,'bow',grip,top)
  g=ImageDraw.Draw(im);g.line((end,mid,bottom),fill=(215,202,166,200),width=1)
  if attack and .22<t<.67:
   tip2=(grip[0]+arc[0]*21,grip[1]+arc[1]*21);g.line((mid,tip2),fill=(213,183,120,255),width=2)
   g.polygon((tip2,(tip2[0]-7,tip2[1]-3),(tip2[0]-7,tip2[1]+4)),fill=(211,218,222,255))
 else:
  D.piece(im,view,weapon,grip,tip)
  if weapon in ('staff','wand') and attack and .39<t<.74:
   a=int(180*math.sin((t-.39)/.35*math.pi));r=4+3*math.sin((t-.39)/.35*math.pi);g=ImageDraw.Draw(im);x,y=tip;g.ellipse((x-r,y-r,x+r,y+r),fill=(151,199,255,a));g.line((x-r*1.6,y,x+r*1.6,y),fill=(217,235,255,a),width=1);g.line((x,y-r*1.6,x,y+r*1.6),fill=(217,235,255,a),width=1)
 if view=='front':d('fore2','re','rw');d('fore1','le','lw')
 else:d('fore1','le','lw');d('fore2','re','rw')
 return im

def main():
 import sys
 weapons=['bow','staff','crossbow','wand'] if len(sys.argv)==1 else sys.argv[1:]
 assert all(w in ('bow','staff','crossbow','wand') for w in weapons)
 contact=Image.new('RGB',(800,240*len(weapons)),'#38332d');g=ImageDraw.Draw(contact)
 for row,(w,v) in enumerate([(w,v) for w in weapons for v in ('front','rear')]):
  for col,(action,t) in enumerate([('idle',0),('walk',.3),('attack',.53),('attack',.72)]):
   f=pose(t,action,v,'red' if col%2==0 else 'blue',w).resize((115,115),Image.Resampling.LANCZOS);x=col*200+45;y=row*120
   contact.paste(f,(x,y),f);g.text((col*200+3,row*120+4),w+' '+v+' '+action,fill='white')
 contact.save(P/('ranged-expansion-inspection.jpg' if set(weapons)=={'crossbow','wand'} else 'ranged-rig-inspection.jpg'),quality=93)
 count=0
 for w in weapons:
  for v in ('front','rear'):
   for kit in ('red','blue'):
    out=Image.new('RGBA',(4*96,11*96));j=0
    for action,n in D.CLIPS.items():
     for i in range(n):
      f=pose(i/(n-1 if action=='attack' else n),action,v,kit,w).resize((96,96),Image.Resampling.LANCZOS);a=np.array(f.getchannel('A'));ys,xs=np.where(a>0);assert min(xs)>0 and max(xs)<95 and min(ys)>0 and max(ys)<95,(w,v,kit,action,i,(min(xs),min(ys),max(xs),max(ys)))
      out.alpha_composite(f,((j%4)*96,(j//4)*96));j+=1;count+=1
    out.save(P.parent.parent/'www/art/combat'/f'ranged-{w}-{v}-{kit}.png',optimize=True)
 print(count,'compact ranged frames, all cell borders clear')
if __name__=='__main__':main()

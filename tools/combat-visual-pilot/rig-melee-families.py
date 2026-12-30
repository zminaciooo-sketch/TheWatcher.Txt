"""Twin daggers and heavy hammer/axe animations on the existing directional skeleton.
Reuse the committed inventory illustrations. Single dagger silhouette isolated from crossed pair.
"""
from pathlib import Path
import importlib.util,math,sys
from PIL import Image,ImageDraw
import numpy as np
P=Path(__file__).parent
def imp(name,file):
 spec=importlib.util.spec_from_file_location(name,P/file);d=importlib.util.module_from_spec(spec);spec.loader.exec_module(d);return d
L=imp('levy','rig-kit-levy.py');D=L.D;H=imp('heavy','rig-directional.py');art=P.parent.parent/'www/art/item';target=P.parent.parent/'www/art/combat'
dag=Image.open(art/'daggers.png').convert('RGBA');mask=Image.new('L',dag.size);d=ImageDraw.Draw(mask);d.polygon([(222,0),(255,24),(243,48),(215,80),(211,98),(200,113),(180,112),(35,240),(26,243),(35,228),(153,90),(143,78),(170,60),(184,47)],fill=255);dag.putalpha(Image.fromarray(np.minimum(np.array(mask),np.array(dag.getchannel('A')))))
for m in (D,H):
 for v in ('front','rear'):
  m.PART[v]['dagger']=dag;m.ANCHORS[v]['dagger']=((203,50),(35,239))
  m.PART[v]['hammer']=Image.open(art/'hammer.png').convert('RGBA');m.ANCHORS[v]['hammer']=((104,180),(199,27))
  m.PART[v]['axe']=Image.open(art/'greataxe.png').convert('RGBA');m.ANCHORS[v]['axe']=((101,176),(185,29))
def pose(t,action,view,kit='red',weapon='dagger'):
 M=D if weapon=='dagger' else H;p=M.joint_pose(t,'idle' if action=='attack' else action,view);im=Image.new('RGBA',(M.N,M.N));blue=kit=='blue';palette=(42,99,144) if blue else None
 attack=action=='attack';near='l' if view=='front' else 'r';far='r' if near=='l' else 'l'
 def d(name,a,b):M.piece(im,view,name,p[a],p[b],palette)
 if weapon=='dagger':
  # Close stance with short alternating thrust/slash: first wrist pushes, other crosses, both recover together.
  for side,phase,sgn in [(near,0,-1),(far,.18,1)]:
   s=p[side+'s'];q=max(0,min(1,(t-phase)/(1-phase))) if attack else 0
   ext=M.curve(q,[(0,0),(.20,-7),(.42,25),(.60,15),(1,0)]) if attack else 0
   ang=M.curve(q,[(0,.50),(.23,-.60),(.43,-.12),(.63,.5),(1,.5)]) if attack else .5
   if side==far:ang=-ang*.5
   wx=s[0]+sgn*7+ext*math.cos(ang);wy=s[1]+50+ext*math.sin(ang)
   p[side+'w']=(wx,wy);p[side+'e']=((s[0]+wx)/2+sgn*7,(s[1]+wy)/2+10);p[side+'tip']=(wx+34*math.cos(ang+.25),wy+34*math.sin(ang+.25))
 else:
  # Heavy weapon is visibly two-handed. Lift overhead, forward sweep/drop and recover; axe sweeps wider, hammer drops steeper.
  angle=M.curve(t,[(0,-1.02),(.22,-2.14),(.35,-2.32),(.55,.35 if weapon=='axe' else .72),(.68,.42 if weapon=='axe' else .92),(1,-1.02)]) if attack else -1.02
  reach=M.curve(t,[(0,0),(.23,-13),(.36,-11),(.55,19),(.69,16),(1,0)]) if attack else 0
  grip=(177+reach,150-12*math.sin(math.pi*t) if attack else 150);v=(math.cos(angle),math.sin(angle));tip=(grip[0]+75*v[0],grip[1]+75*v[1]);p[near+'w']=grip;p[far+'w']=(grip[0]+26*v[0],grip[1]+26*v[1])
  for side in ('l','r'):
   x,y=p[side+'s'];xx,yy=p[side+'w'];p[side+'e']=((x+xx)/2+(-7 if side=='l' else 7),(y+yy)/2+9)
 if view=='front':d('cape','cape1','cape2')
 d('thigh2','rh','rn');d('shin2','rn','rf');d('thigh1','lh','ln');d('shin1','ln','lf')
 if view=='front':d('arm2','rs','re')
 else:d('arm1','ls','le')
 d('torso','torso1','torso2')
 if view=='rear':d('cape','cape1','cape2')
 d('helmet' if blue and weapon!='dagger' else 'head','neck','skull')
 if view=='front':d('arm1','ls','le')
 else:d('arm2','rs','re')
 if weapon=='dagger':
  for side,fore in [(far,'fore2' if far=='r' else 'fore1'),(near,'fore1' if near=='l' else 'fore2')]:
   M.piece(im,view,'dagger',p[side+'w'],p[side+'tip']);d(fore,side+'e',side+'w')
 else:
  M.piece(im,view,weapon,grip,tip)
  if view=='front':d('fore2','re','rw');d('fore1','le','lw')
  else:d('fore1','le','lw');d('fore2','re','rw')
 return im

def main():
 weapons=sys.argv[1:] or ['dagger','hammer','axe'];contact=Image.new('RGB',(800,len(weapons)*240),'#38332d');g=ImageDraw.Draw(contact)
 for row,(w,v) in enumerate([(w,v) for w in weapons for v in ('front','rear')]):
  for col,(action,t) in enumerate([('idle',0),('walk',.3),('attack',.35),('attack',.56)]):
   f=pose(t,action,v,'red' if col%2==0 else 'blue',w).resize((115,115),Image.Resampling.LANCZOS);x=col*200+45;y=row*120;contact.paste(f,(x,y),f);g.text((col*200+3,row*120+4),w+' '+v+' '+action,fill='white')
 contact.save(P/'melee-family-inspection.jpg',quality=93)
 count=0
 for w in weapons:
  for v in ('front','rear'):
   for kit in ('red','blue'):
    out=Image.new('RGBA',(4*96,11*96));j=0
    for action,n in D.CLIPS.items():
     for i in range(n):
      f=pose(i/(n-1 if action=='attack' else n),action,v,kit,w).resize((96,96),Image.Resampling.LANCZOS);a=np.array(f.getchannel('A'));ys,xs=np.where(a>0);assert min(xs)>0 and max(xs)<95 and min(ys)>0 and max(ys)<95,(w,v,kit,action,i,(min(xs),min(ys),max(xs),max(ys)))
      out.alpha_composite(f,((j%4)*96,(j//4)*96));j+=1;count+=1
    out.save(target/f'melee-{w}-{v}-{kit}.png',optimize=True)
 print(count,'compact melee frames, all cell borders clear')
if __name__=='__main__':main()

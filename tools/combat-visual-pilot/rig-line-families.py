"""Rapier one-handed lunge and halberd/glaive bilateral thrust, actual existing item art.
Same compact atlas clip layout and stable world anchor as P5.
"""
from pathlib import Path
import importlib.util,math,sys
from PIL import Image,ImageDraw
import numpy as np
P=Path(__file__).parent
def imp(name,file):
 spec=importlib.util.spec_from_file_location(name,P/file);d=importlib.util.module_from_spec(spec);spec.loader.exec_module(d);return d
L=imp('levy','rig-kit-levy.py');D=L.D;H=imp('heavy','rig-directional.py');art=P.parent.parent/'www/art/item';target=P.parent.parent/'www/art/combat'
for m in (D,H):
 for v in ('front','rear'):
  for w,a in [('rapier',((58,200),(238,12))),('halberd',((99,165),(207,10))),('glaive',((101,166),(235,11)))]:
   m.PART[v][w]=Image.open(art/(w+'.png')).convert('RGBA');m.ANCHORS[v][w]=a

def pose(t,action,view,kit='red',weapon='rapier'):
 M=D if weapon=='rapier' else H;p=M.joint_pose(t,'idle' if action=='attack' else action,view);im=Image.new('RGBA',(M.N,M.N));blue=kit=='blue';palette=(42,99,144) if blue else None
 attack=action=='attack';near='l' if view=='front' else 'r';far='r' if near=='l' else 'l'
 def d(name,a,b):M.piece(im,view,name,p[a],p[b],palette)
 ext=M.curve(t,[(0,0),(.23,-10),(.45,29 if weapon=='rapier' else 24),(.55,29 if weapon=='rapier' else 24),(.75,5),(1,0)]) if attack else 0
 angle=(-.13 if view=='front' else -.45) if attack else -.86
 if attack:angle+=M.curve(t,[(0,-.55),(.24,-.25),(.45,0),(.65,0),(1,-.55)])
 v=(math.cos(angle),math.sin(angle));grip=((164 if weapon=='rapier' else 158)+ext*v[0],143+ext*v[1]);tip=(grip[0]+(79 if weapon=='rapier' else 87)*v[0],grip[1]+(79 if weapon=='rapier' else 87)*v[1]);p[near+'w']=grip
 if weapon!='rapier':p[far+'w']=(grip[0]+27*v[0],grip[1]+27*v[1])
 # Rapier uses one hand; free arm pulls backward during the lunge and remains distinct from pole arms.
 elif attack:p[far+'w']=(p[far+'s'][0]-ext*.55,p[far+'s'][1]+49)
 for side in ('l','r'):
  x,y=p[side+'s'];xx,yy=p[side+'w'];p[side+'e']=((x+xx)/2+(-7 if side=='l' else 7),(y+yy)/2+11)
 if view=='front':d('cape','cape1','cape2')
 d('thigh2','rh','rn');d('shin2','rn','rf');d('thigh1','lh','ln');d('shin1','ln','lf')
 if view=='front':d('arm2','rs','re')
 else:d('arm1','ls','le')
 d('torso','torso1','torso2')
 if view=='rear':d('cape','cape1','cape2')
 d('helmet' if blue and weapon!='rapier' else 'head','neck','skull')
 if view=='front':d('arm1','ls','le')
 else:d('arm2','rs','re')
 M.piece(im,view,weapon,grip,tip)
 if view=='front':d('fore2','re','rw');d('fore1','le','lw')
 else:d('fore1','le','lw');d('fore2','re','rw')
 return im

def main():
 weapons=sys.argv[1:] or ['rapier','halberd','glaive'];contact=Image.new('RGB',(800,len(weapons)*240),'#38332d');g=ImageDraw.Draw(contact)
 for row,(w,v) in enumerate([(w,v) for w in weapons for v in ('front','rear')]):
  for col,(action,t) in enumerate([('idle',0),('walk',.3),('attack',.22),('attack',.50)]):
   f=pose(t,action,v,'red' if col%2==0 else 'blue',w).resize((115,115),Image.Resampling.LANCZOS);x=col*200+45;y=row*120;contact.paste(f,(x,y),f);g.text((col*200+3,row*120+4),w+' '+v+' '+action,fill='white')
 contact.save(P/'line-family-inspection.jpg',quality=93)
 count=0
 for w in weapons:
  for v in ('front','rear'):
   for kit in ('red','blue'):
    out=Image.new('RGBA',(4*96,11*96));j=0
    for action,n in D.CLIPS.items():
     for i in range(n):
      f=pose(i/(n-1 if action=='attack' else n),action,v,kit,w).resize((96,96),Image.Resampling.LANCZOS);a=np.array(f.getchannel('A'));ys,xs=np.where(a>0);assert min(xs)>0 and max(xs)<95 and min(ys)>0 and max(ys)<95,(w,v,kit,action,i,(min(xs),min(ys),max(xs),max(ys)))
      out.alpha_composite(f,((j%4)*96,(j//4)*96));j+=1;count+=1
    out.save(target/f'line-{w}-{v}-{kit}.png',optimize=True)
 print(count,'compact line-family frames, all cell borders clear')
if __name__=='__main__':main()

"""Non-shipping second weapon family: spear thrust with two grip points.
Reuses existing inventory artwork (no generation), directional body parts and timing curves.
"""
from pathlib import Path
import importlib.util
from PIL import Image,ImageDraw
from scipy.ndimage import label,binary_dilation
import numpy as np
import math
P=Path(__file__).parent
spec=importlib.util.spec_from_file_location('directional',P/'rig-directional.py');D=importlib.util.module_from_spec(spec);spec.loader.exec_module(D)
sheet=Image.open(P.parent/'art-production/batch6-weapons-sheet.png').convert('RGBA')
cell=sheet.crop((round(sheet.width/4),0,round(sheet.width/2),round(sheet.height/2)))
pix=np.array(cell);a=pix[:,:,3];lab,_=label(a>64);counts=np.bincount(lab.ravel());counts[0]=0;pix[:,:,3]=np.where(binary_dilation(lab==counts.argmax(),iterations=2),a,0)
for view in ('front','rear'):
 D.PART[view]['spear']=Image.fromarray(pix)
 D.ANCHORS[view]['spear']=((190,254),(416,10))
def pose(t,action,view,kit='red'):
 p=D.joint_pose(t,'idle' if action=='attack' else action,view);im=Image.new('RGBA',(D.N,D.N));blue=kit=='blue';palette=(42,99,144) if blue else None
 def d(name,a,b):D.piece(im,view,name,p[a],p[b],palette)
 def direct(name,a,b):D.piece(im,view,name,a,b,palette)
 # A distinct weapon motion: chamber spear close, push along its axis, return. No sword-like angular sweep.
 attack=action=='attack'
 ext=D.curve(t,[(0,0),(.25,-10),(.45,25),(.57,25),(.77,5),(1,0)]) if attack else 0
 angle=(-.10 if view=='front' else -.52) if attack else (-.72 if view=='front' else -.98)
 if attack:angle+=D.curve(t,[(0,-.55),(.24,-.25),(.45,0),(.65,0),(1,-.55)])
 v=(math.cos(angle),math.sin(angle)); near='l' if view=='front' else 'r'; far='r' if near=='l' else 'l'
 # Hold both gloves along the shaft, physically separated by 28 source/world drawing pixels.
 origin=(150 if view=='front' else 162,145+1.4*math.sin(2*math.pi*t))
 grip=(origin[0]+ext*v[0],origin[1]+ext*v[1]);tip=(grip[0]+88*v[0],grip[1]+88*v[1])
 p[near+'w']=grip;p[far+'w']=(grip[0]+28*v[0],grip[1]+28*v[1])
 for side in ('l','r'):
  x,y=p[side+'s'];xx,yy=p[side+'w'];p[side+'e']=((x+xx)/2+(-7 if side=='l' else 7),(y+yy)/2+13)
 if view=='front':d('cape','cape1','cape2')
 d('thigh2','rh','rn');d('shin2','rn','rf');d('thigh1','lh','ln');d('shin1','ln','lf')
 if view=='front':d('arm2','rs','re')
 else:d('arm1','ls','le')
 d('torso','torso1','torso2')
 if view=='rear':d('cape','cape1','cape2')
 d('helmet' if blue else 'head','neck','skull')
 if view=='front':d('arm1','ls','le')
 else:d('arm2','rs','re')
 direct('spear',grip,tip)
 # Hands above shaft. Shield deliberately removed for this two-handed pose.
 if view=='front':d('fore2','re','rw');d('fore1','le','lw')
 else:d('fore1','le','lw');d('fore2','re','rw')
 return im
def main():
 contact=Image.new('RGB',(960,440),'#352f29');draw=ImageDraw.Draw(contact)
 for row,view in enumerate(('front','rear')):
  for col,(action,t,kit) in enumerate([('idle',0,'red'),('walk',.3,'blue'),('attack',.5,'red')]):
   f=pose(t,action,view,kit).resize((210,210),Image.Resampling.LANCZOS);x=col*320+55;y=row*220+10
   contact.paste(f,(x,y),f);draw.text((col*320+10,row*220+6),view.upper()+' / SPEAR '+action.upper(),fill='#f0e2c2')
 contact.save(P/'spear-rig-inspection.jpg',quality=92)
 nframes=0
 for view in ('front','rear'):
  for kit in ('red','blue'):
   for action,n in D.CLIPS.items():
    out=Image.new('RGBA',(D.COLS*D.C,math.ceil(n/D.COLS)*D.C))
    for i in range(n):
     t=i/(n-1 if action=='attack' else n);f=pose(t,action,view,kit).resize((D.C,D.C),Image.Resampling.LANCZOS)
     a=np.array(f.getchannel('A'));ys,xs=np.where(a>0);assert min(xs)>0 and max(xs)<159 and min(ys)>0 and max(ys)<159,(view,kit,action,i,(min(xs),min(ys),max(xs),max(ys)))
     out.alpha_composite(f,((i%D.COLS)*D.C,(i//D.COLS)*D.C));nframes+=1
    out.save(P/f'spear-{view}-{kit}-{action}.png',optimize=True)
 print(nframes,'spear frames, atlas borders clear')
if __name__=='__main__':main()

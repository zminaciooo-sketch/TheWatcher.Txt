"""Experimental interchangeable tier-1 kit. Shared directional skeleton + sword/spear motion.
One 4x4 source atlas, one reusable set of limbs per view; mirrored source limbs for opposite side.
"""
from pathlib import Path
from PIL import Image,ImageDraw,ImageOps
from scipy.ndimage import label,binary_dilation
import numpy as np
import importlib.util
import math
P=Path(__file__).parent
def imp(name,file):
 spec=importlib.util.spec_from_file_location(name,P/file);d=importlib.util.module_from_spec(spec);spec.loader.exec_module(d);return d
D=imp('directional','rig-directional.py')
W=imp('weapon','rig-weapon-family.py')
src=Image.open(P/'levy-kit-source.png').convert('RGBA')
names=['torso','upper','fore','thigh','shin','helmet','shield','cape']
parts={}
for n in range(16):
 view='front' if n<8 else 'rear';row,col=divmod(n,4)
 cell=src.crop((round(col*src.width/4),round(row*src.height/4),round((col+1)*src.width/4),round((row+1)*src.height/4)))
 pix=np.array(cell);a=pix[:,:,3];lab,_=label(a>64);counts=np.bincount(lab.ravel());counts[0]=0
 pix[:,:,3]=np.where(binary_dilation(lab==counts.argmax(),iterations=2),a,0)
 key=names[n%8]
 # Generator includes a sleeve fragment on the torso sides. Mask the portion served by articulated arms.
 if key=='torso':
  mask=Image.new('L',cell.size,0);draw=ImageDraw.Draw(mask)
  if view=='front':draw.polygon([(153,0),(314,0),(314,314),(77,314),(96,221),(109,157),(125,106),(131,43)],fill=255)
  else:draw.polygon([(0,0),(208,0),(215,41),(222,98),(223,166),(228,216),(277,298),(277,314),(0,314)],fill=255)
  pix[:,:,3]=np.minimum(pix[:,:,3],np.array(mask))
 parts[view,key]=Image.fromarray(pix)
anchors={
 'front':{'torso':((208,38),(183,282)),'upper':((175,58),(112,270)),'fore':((112,64),(211,277)),'thigh':((147,45),(163,278)),'shin':((151,40),(154,260)),'helmet':((157,281),(154,57)),'shield':((160,38),(160,283)),'cape':((217,45),(97,272))},
 'rear':{'torso':((176,34),(169,278)),'upper':((142,56),(201,271)),'fore':((113,53),(211,274)),'thigh':((142,53),(169,270)),'shin':((156,39),(149,265)),'helmet':((156,281),(154,53)),'shield':((156,40),(155,282)),'cape':((170,42),(96,272))}
}
def install(module):
 for view in ('front','rear'):
  for key in ('torso','helmet','shield','cape'):
   module.PART[view][key]=parts[view,key];module.ANCHORS[view][key]=anchors[view][key]
  for base,k1,k2 in [('upper','arm1','arm2'),('fore','fore1','fore2'),('thigh','thigh1','thigh2'),('shin','shin1','shin2')]:
   part=parts[view,base];a=anchors[view][base]
   # Near source arm is viewer-left in front, viewer-right in rear.
   near,far=(k1,k2) if view=='front' else (k2,k1)
   module.PART[view][near]=part;module.ANCHORS[view][near]=a
   module.PART[view][far]=ImageOps.mirror(part);module.ANCHORS[view][far]=tuple((part.width-1-x,y) for x,y in a)
install(D);install(W.D)
# Generic red travelers retain uncovered original heads, blue levy variant gets the kettle helmet.
# Both use cheap torso/limbs. Blue one-hand kit uses round shield; spear has both hands on shaft, no shield.
def pose(t,action,view,kit='red',weapon='sword'):
 return (D.pose if weapon=='sword' else W.pose)(t,action,view,kit)
def main():
 contact=Image.new('RGB',(960,440),'#352f29');draw=ImageDraw.Draw(contact)
 for row,view in enumerate(('front','rear')):
  for col,(action,t,kit,weapon) in enumerate([('idle',0,'red','sword'),('walk',.3,'blue','sword'),('attack',.5,'blue','spear')]):
   f=pose(t,action,view,kit,weapon).resize((210,210),Image.Resampling.LANCZOS);x=col*320+55;y=row*220+10
   contact.paste(f,(x,y),f);draw.text((col*320+10,row*220+6),view.upper()+' / '+kit.upper()+' '+weapon.upper(),fill='#f0e2c2')
 contact.save(P/'levy-kit-inspection.jpg',quality=92)
 sizes=Image.new('RGB',(780,220),'#4a4937');sd=ImageDraw.Draw(sizes)
 for col,h in enumerate([24,40,64]):
  for row,(view,kit,weapon) in enumerate([('front','red','sword'),('rear','blue','spear')]):
   frame=pose(.3,'walk',view,kit,weapon);scale=h/190;f=frame.resize((round(320*scale),round(320*scale)),Image.Resampling.LANCZOS)
   x=col*260+90;y=row*100
   sizes.paste(f,(x,y),f);sd.text((col*260+5,row*100+10),str(h)+'px height '+view,fill='#f0e2c2')
 sizes.save(P/'levy-kit-small-scale.jpg',quality=93)
 count=0
 for view in ('front','rear'):
  for kit in ('red','blue'):
   for weapon in ('sword','spear'):
    for action,n in D.CLIPS.items():
     out=Image.new('RGBA',(D.COLS*D.C,math.ceil(n/D.COLS)*D.C))
     for i in range(n):
      f=pose(i/(n-1 if action=='attack' else n),action,view,kit,weapon).resize((D.C,D.C),Image.Resampling.LANCZOS)
      a=np.array(f.getchannel('A'));ys,xs=np.where(a>0);assert min(xs)>0 and max(xs)<159 and min(ys)>0 and max(ys)<159,(view,kit,weapon,action,i)
      out.alpha_composite(f,((i%D.COLS)*D.C,(i//D.COLS)*D.C));count+=1
     out.save(P/f'levy-{weapon}-{view}-{kit}-{action}.png',optimize=True)
 print(count,'levy/travel kit frames, atlas borders clear')
if __name__=='__main__':main()

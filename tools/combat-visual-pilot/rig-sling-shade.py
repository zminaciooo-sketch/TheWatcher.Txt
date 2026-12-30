"""Final registered troop-family gaps: Hollow Slinger and spectral Shade.
Reuse shared character rig and existing field wraith components / sword item art.
"""
from pathlib import Path
import importlib.util,math,sys
from PIL import Image,ImageDraw
import numpy as np
P=Path(__file__).parent
spec=importlib.util.spec_from_file_location('levy',P/'rig-kit-levy.py');L=importlib.util.module_from_spec(spec);spec.loader.exec_module(L);D=L.D
spec=importlib.util.spec_from_file_location('beasts',P/'rig-field-beasts.py');B=importlib.util.module_from_spec(spec);spec.loader.exec_module(B)
art=P.parent.parent/'www/art/item';target=P.parent.parent/'www/art/combat'
def sling(t,action,view,kit='red'):
 p=D.joint_pose(t,'idle' if action=='attack' else action,view);im=Image.new('RGBA',(320,320));palette=(42,99,144) if kit=='blue' else None;near='l' if view=='front' else 'r'
 def d(name,a,b):D.piece(im,view,name,p[a],p[b],palette)
 attack=action=='attack';ang=D.curve(t,[(0,1.0),(.20,-2.3),(.37,-1.7),(.54,.1),(.72,.6),(1,1.0)]) if attack else 1.0
 ext=D.curve(t,[(0,0),(.2,-8),(.55,23),(.72,12),(1,0)]) if attack else 0;grip=(169+ext,138-17*math.sin(math.pi*t) if attack else 138)
 p[near+'w']=grip;x,y=p[near+'s'];p[near+'e']=((x+grip[0])/2+(-7 if near=='l' else 7),(y+grip[1])/2+9)
 if view=='front':d('cape','cape1','cape2')
 d('thigh2','rh','rn');d('shin2','rn','rf');d('thigh1','lh','ln');d('shin1','ln','lf')
 if view=='front':d('arm2','rs','re')
 else:d('arm1','ls','le')
 d('torso','torso1','torso2')
 if view=='rear':d('cape','cape1','cape2')
 d('head','neck','skull')
 if view=='front':d('arm1','ls','le')
 else:d('arm2','rs','re')
 # Cosmetic hand-held leather cord and pouch silhouette from h2b portrait direction. Native shot is independent.
 length=39 if attack else 28;end=(grip[0]+length*math.cos(ang),grip[1]+length*math.sin(ang));v=(-math.sin(ang),math.cos(ang));g=ImageDraw.Draw(im)
 if not attack or t<.58 or t>.82:
  a=(end[0]+5*v[0],end[1]+5*v[1]);b=(end[0]-5*v[0],end[1]-5*v[1]);g.line((grip,a),fill='#30241a',width=2);g.line((grip,b),fill='#77583d',width=2);g.line((grip,b),fill='#aa8966',width=1);g.polygon((a,(end[0]+5*math.cos(ang),end[1]+5*math.sin(ang)),b),fill='#8a694b',outline='#2b2019')
 else:g.line((grip,end),fill='#b4936c',width=1)
 if view=='front':d('fore2','re','rw');d('fore1','le','lw')
 else:d('fore1','le','lw');d('fore2','re','rw')
 return im

def install_shade():
 B.install();im=Image.open(art/'longsword.png').convert('RGBA');a=np.array(im).astype(float);lum=a[:,:,0]*.2126+a[:,:,1]*.7152+a[:,:,2]*.0722;a[:,:,:3]=np.stack((lum*.85,lum*.95,lum*1.12),axis=2);B.PART['shade-sword']=Image.fromarray(np.clip(a,0,255).astype('uint8'));B.ANCHORS['shade-sword']=((59,199),(235,17))
def shade(t,action,v):
 im=Image.new('RGBA',(320,320));walk=action=='walk';attack=action=='attack';phase=2*math.pi*t;bob=5*math.sin(phase) if walk else 3*math.sin(phase);ext=B.curve(t,[(0,0),(.22,-8),(.50,20),(.64,15),(1,0)]) if attack else 0
 def F(x,y):return(x+ext*.25,y+bob)
 shoulder=F(166,99);hand=F(190+ext,128);ang=B.curve(t,[(0,-1.1),(.23,-2.2),(.35,-2.4),(.55,.35),(.72,.5),(1,-1.1)]) if attack else -1.1;tip=(hand[0]+67*math.cos(ang),hand[1]+67*math.sin(ang))
 B.piece(im,'wraith-'+v+'-body',F(151,43),F(125,219));B.piece(im,'shade-sword',hand,tip);B.piece(im,'wraith-'+v+'-arm',shoulder,hand);return im

def pack():
 install_shade();contact=Image.new('RGB',(960,520),'#38332d');g=ImageDraw.Draw(contact)
 for row,(w,v) in enumerate([(w,v) for w in ('sling','shade') for v in ('front','rear')]):
  for col,(action,t) in enumerate([('idle',0),('walk',.3),('attack',.22),('attack',.56)]):
   f=(sling(t,action,v,'red' if col%2==0 else 'blue') if w=='sling' else shade(t,action,v)).resize((130,130),Image.Resampling.LANCZOS);x=col*240+55;y=row*130;contact.paste(f,(x,y),f);g.text((col*240+3,row*130+4),w+' '+v+' '+action,fill='white')
 contact.save(P/'sling-shade-inspection.jpg',quality=93)
 count=0
 for w in ('sling','shade'):
  clips=D.CLIPS if w=='sling' else B.CLIPS
  for v in ('front','rear'):
   for kit in (('red','blue') if w=='sling' else (None,)):
    out=Image.new('RGBA',(4*96,math.ceil(sum(clips.values())/4)*96));j=0
    for action,n in clips.items():
     for i in range(n):
      t=i/(n-1 if action=='attack' else n);f=(sling(t,action,v,kit) if w=='sling' else shade(t,action,v)).resize((96,96),Image.Resampling.LANCZOS);a=np.array(f.getchannel('A'));ys,xs=np.where(a>0);assert min(xs)>0 and max(xs)<95 and min(ys)>0 and max(ys)<95,(w,v,kit,action,i,(min(xs),min(ys),max(xs),max(ys)))
      out.alpha_composite(f,((j%4)*96,(j//4)*96));j+=1;count+=1
    f='ranged-sling-'+v+'-'+kit if w=='sling' else 'field-shade-'+v;out.save(target/(f+'.png'),optimize=True)
 print(count,'compact sling/shade frames, all cell borders clear')
if __name__=='__main__':pack()

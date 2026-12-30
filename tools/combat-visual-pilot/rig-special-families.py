"""Iron fan spread, articulated chain-whip lash and thrown knife release using existing item art.
Same compact clip layout as P5. Chain links reuse actual art colors and handle, articulated by bezier.
"""
from pathlib import Path
import importlib.util,math,sys
from PIL import Image,ImageDraw
import numpy as np
P=Path(__file__).parent
spec=importlib.util.spec_from_file_location('levy',P/'rig-kit-levy.py');L=importlib.util.module_from_spec(spec);spec.loader.exec_module(L);D=L.D;art=P.parent.parent/'www/art/item';target=P.parent.parent/'www/art/combat'
def isolated(file,poly):
 im=Image.open(art/(file+'.png')).convert('RGBA');m=Image.new('L',im.size);ImageDraw.Draw(m).polygon(poly,fill=255);im.putalpha(Image.fromarray(np.minimum(np.array(m),np.array(im.getchannel('A')))));return im
# Retain a single knife from the actual belt illustration and the whip's actual leather handle.
knife=isolated('knives',[(136,91),(158,88),(164,110),(164,143),(171,174),(162,224),(153,223),(144,189),(142,151),(133,128),(136,115)])
whip=isolated('whip',[(90,102),(105,108),(109,126),(72,177),(51,204),(20,238),(8,231),(12,205),(35,173),(59,136),(73,119)])
for v in ('front','rear'):
 for w,im,a in [('fan',Image.open(art/'fan.png').convert('RGBA'),((128,195),(127,65))),('knives',knife,((148,125),(158,220))),('whip',whip,((64,154),(96,110)))]:
  D.PART[v][w]=im;D.ANCHORS[v][w]=a

def chain(im,grip,handle_tip,end,attack,t):
 # Art-derived dark iron and neutral speculars. Real simulation has its own separate arc; this is only a cosmetic moving chain.
 x,y=handle_tip;ex,ey=end
 # One controlled continuous curve, coiled at rest, extended at lash; fixed body anchor and no dynamic gameplay.
 if attack:
  bend=25*math.cos(2*math.pi*t);p1=(x+26,y+bend);p2=(ex-20,ey-bend*.6)
 else:p1=(x+40,y-50);p2=(ex+36,ey+25)
 points=[]
 for i in range(13):
  q=i/12;r=1-q;points.append((r**3*x+3*r*r*q*p1[0]+3*r*q*q*p2[0]+q**3*ex,r**3*y+3*r*r*q*p1[1]+3*r*q*q*p2[1]+q**3*ey))
 g=ImageDraw.Draw(im)
 for i,(a,b) in enumerate(zip(points,points[1:])):
  mx,my=(a[0]+b[0])/2,(a[1]+b[1])/2;u=complex(b[0]-a[0],b[1]-a[1]);u=u/abs(u) if abs(u) else 1;v=u*1j
  length=max(2.5,abs(complex(b[0]-a[0],b[1]-a[1]))*.58);wide=2.1 if i%2==0 else .9;center=complex(mx,my)
  pts=[center+u*(length*math.cos(k*math.pi/6))+v*(wide*math.sin(k*math.pi/6)) for k in range(13)];pts=[(p.real,p.imag) for p in pts]
  g.line(pts,fill=(38,30,25,255),width=3,joint='curve');g.line(pts,fill=(159,155,146,255),width=1,joint='curve')
 g.polygon((end,(ex-6,ey-2),(ex-4,ey+5)),fill=(154,153,142,255),outline=(55,48,41,255))
def pose(t,action,view,kit='red',weapon='fan'):
 p=D.joint_pose(t,'idle' if action=='attack' else action,view);im=Image.new('RGBA',(D.N,D.N));blue=kit=='blue';palette=(42,99,144) if blue else None
 attack=action=='attack';near='l' if view=='front' else 'r';far='r' if near=='l' else 'l'
 def d(name,a,b):D.piece(im,view,name,p[a],p[b],palette)
 if weapon=='fan':
  ang=D.curve(t,[(0,-1.25),(.22,-2.0),(.38,-2.25),(.57,.15),(.72,.58),(1,-1.25)]) if attack else -1.25
  ext=D.curve(t,[(0,0),(.25,-8),(.55,23),(.7,12),(1,0)]) if attack else 0;grip=(170+ext,142);tip=(grip[0]+29*math.cos(ang),grip[1]+29*math.sin(ang))
 elif weapon=='whip':
  ang=D.curve(t,[(0,-1.2),(.30,-2.25),(.55,-.10),(.72,.38),(1,-1.2)]) if attack else -1.2
  ext=D.curve(t,[(0,0),(.25,-8),(.55,19),(.72,11),(1,0)]) if attack else 0;grip=(167+ext,151);tip=(grip[0]+21*math.cos(ang),grip[1]+21*math.sin(ang));length=D.curve(t,[(0,28),(.32,38),(.56,79),(.72,57),(1,28)]) if attack else 28;end=(tip[0]+length*math.cos(ang),tip[1]+length*math.sin(ang))
 else:
  ang=D.curve(t,[(0,-1),(.24,-2.0),(.45,-1.7),(.56,-.1),(.70,.4),(1,-1)]) if attack else -.9
  ext=D.curve(t,[(0,0),(.24,-7),(.55,26),(.72,9),(1,0)]) if attack else 0;grip=(166+ext,140-8*math.sin(math.pi*t));tip=(grip[0]+24*math.cos(ang),grip[1]+24*math.sin(ang))
 p[near+'w']=grip;x,y=p[near+'s'];p[near+'e']=((x+grip[0])/2+(-7 if near=='l' else 7),(y+grip[1])/2+10)
 if attack:p[far+'w']=(p[far+'w'][0]-ext*.25,p[far+'w'][1])
 if view=='front':d('cape','cape1','cape2')
 d('thigh2','rh','rn');d('shin2','rn','rf');d('thigh1','lh','ln');d('shin1','ln','lf')
 if view=='front':d('arm2','rs','re')
 else:d('arm1','ls','le')
 d('torso','torso1','torso2')
 if view=='rear':d('cape','cape1','cape2')
 d('head','neck','skull')
 if view=='front':d('arm1','ls','le')
 else:d('arm2','rs','re')
 if weapon=='whip':chain(im,grip,tip,end,attack,t)
 if weapon!='knives' or not attack or t<.53 or t>.86:D.piece(im,view,weapon,grip,tip)
 if view=='front':d('fore2','re','rw');d('fore1','le','lw')
 else:d('fore1','le','lw');d('fore2','re','rw')
 return im

def main():
 weapons=sys.argv[1:] or ['fan','whip','knives'];contact=Image.new('RGB',(800,len(weapons)*240),'#38332d');g=ImageDraw.Draw(contact)
 for row,(w,v) in enumerate([(w,v) for w in weapons for v in ('front','rear')]):
  for col,(action,t) in enumerate([('idle',0),('walk',.3),('attack',.22),('attack',.56)]):
   f=pose(t,action,v,'red' if col%2==0 else 'blue',w).resize((115,115),Image.Resampling.LANCZOS);x=col*200+45;y=row*120;contact.paste(f,(x,y),f);g.text((col*200+3,row*120+4),w+' '+v+' '+action,fill='white')
 contact.save(P/'special-family-inspection.jpg',quality=93)
 count=0
 for w in weapons:
  for v in ('front','rear'):
   for kit in ('red','blue'):
    out=Image.new('RGBA',(4*96,11*96));j=0
    for action,n in D.CLIPS.items():
     for i in range(n):
      f=pose(i/(n-1 if action=='attack' else n),action,v,kit,w).resize((96,96),Image.Resampling.LANCZOS);a=np.array(f.getchannel('A'));ys,xs=np.where(a>0);assert min(xs)>0 and max(xs)<95 and min(ys)>0 and max(ys)<95,(w,v,kit,action,i,(min(xs),min(ys),max(xs),max(ys)))
      out.alpha_composite(f,((j%4)*96,(j//4)*96));j+=1;count+=1
    prefix='ranged' if w=='knives' else 'melee';out.save(target/f'{prefix}-{w}-{v}-{kit}.png',optimize=True)
 print(count,'compact specialty frames, all cell borders clear')
if __name__=='__main__':main()

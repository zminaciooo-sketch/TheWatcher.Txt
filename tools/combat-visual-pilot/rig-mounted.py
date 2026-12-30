"""Mounted cavalry: shared articulated rider and one coherent horse component atlas.
The horse has four independently animated legs plus torso, neck/head and tail; all mechanics remain native.
"""
from pathlib import Path
import importlib.util,math,sys
from PIL import Image,ImageDraw
from scipy.ndimage import label,binary_dilation
import numpy as np
P=Path(__file__).parent
spec=importlib.util.spec_from_file_location('directional',P/'rig-directional.py');D=importlib.util.module_from_spec(spec);spec.loader.exec_module(D)
spec=importlib.util.spec_from_file_location('weapon',P/'rig-weapon-family.py');W=importlib.util.module_from_spec(spec);spec.loader.exec_module(W)
source=P/'mounted-horse-source.png';target=P.parent.parent/'www/art/combat'
# Original grid ordering. Manual anchors in each normalized 320px cell follow source anatomy.
parts=['mountedref','horsetorso','horsehead','horsefore','horsehind','horseforefar','horsehindfar','horsetail']
ANCHORS={
 'front':{'horsetorso':((257,168),(83,169)),'horsehead':((118,279),(280,234)),'horsefore':((164,37),(174,290)),'horsehind':((151,40),(146,290)),'horseforefar':((145,42),(166,292)),'horsehindfar':((163,39),(167,292)),'horsetail':((190,29),(145,288))},
 'rear':{'horsetorso':((254,151),(86,170)),'horsehead':((151,288),(265,227)),'horsefore':((165,38),(171,292)),'horsehind':((153,42),(147,292)),'horseforefar':((144,38),(147,292)),'horsehindfar':((153,45),(164,292)),'horsetail':((194,28),(142,291))}
}
KNEE={'front':{'horsefore':(153,168),'horsehind':(126,199),'horseforefar':(151,168),'horsehindfar':(145,198)},'rear':{'horsefore':(148,165),'horsehind':(127,194),'horseforefar':(142,168),'horsehindfar':(148,194)}}

def install():
 im=Image.open(source).convert('RGBA');w,h=im.size
 for i,name in enumerate(parts+parts):
  if name=='mountedref':continue
  v='front' if i<8 else 'rear';r,c=divmod(i,4);f=im.crop((round(c*w/4),round(r*h/4),round((c+1)*w/4),round((r+1)*h/4))).resize((320,320),Image.Resampling.LANCZOS);a=np.array(f);alpha=a[:,:,3]
  # Keep the largest component; transparent fringe preserved, isolated component dust removed.
  lab,_=label(alpha>90);cnt=np.bincount(lab.ravel());cnt[0]=0;a[:,:,3]=np.where(binary_dilation(lab==cnt.argmax(),iterations=2),alpha,0);D.PART[v][name]=Image.fromarray(a);D.ANCHORS[v][name]=ANCHORS[v][name]
  if name=='horsetorso':
   # Mild vertical squash around the flank joints preserves saddle placement while exposing longer lower legs.
   sq=.82;orig=D.PART[v][name];body=orig.resize((320,round(320*sq)),Image.Resampling.LANCZOS);canvas=Image.new('RGBA',(320,320));off=round(165*(1-sq));canvas.alpha_composite(body,(0,off));D.PART[v][name]=canvas;D.ANCHORS[v][name]=tuple((x,round(y*sq+off)) for x,y in ANCHORS[v][name])
  if name in KNEE[v]:
   knee=KNEE[v][name];lo=a.copy();hi=a.copy();lo[:knee[1]-7,:,3]=0;hi[knee[1]+7:,:,3]=0
   D.PART[v][name+'upper']=Image.fromarray(hi);D.ANCHORS[v][name+'upper']=(ANCHORS[v][name][0],knee)
   D.PART[v][name+'lower']=Image.fromarray(lo);D.ANCHORS[v][name+'lower']=(knee,ANCHORS[v][name][1])
  D.PART[v]['spear']=W.D.PART[v]['spear'];D.ANCHORS[v]['spear']=W.D.ANCHORS[v]['spear']

def pose(t,action,view,kit='red',weapon='sword'):
 im=Image.new('RGBA',(320,320));blue=kit=='blue';palette=(42,99,144) if blue else None
 walk=action=='walk';attack=action=='attack';phase=2*math.pi*t
 bob=3.0*math.cos(2*phase) if walk else 1.4*math.sin(phase)
 lean=4*math.sin(math.pi*t) if attack else 0
 def B(x,y):return (x+lean,y+bob)
 def draw(name,p,q):D.piece(im,view,name,p,q,palette)
 # Four separate planted hoof paths, alternating diagonals and with temporary airborne phases.
 # Coordinates remain a visual convention anchored at foot y232, not unit collision or simulation.
 def leg(name,root,x,y,offset):
  a=phase+offset;stride=18*math.sin(a) if walk else 0;lift=14*max(0,math.cos(a)) if walk else 0
  r=B(*root);hoof=(x+stride+lean,y-lift);knee=((r[0]+hoof[0])/2+(max(0,math.cos(a))*12 if walk else 0),(r[1]+hoof[1])/2-2)
  draw(name+'upper',r,knee);draw(name+'lower',knee,hoof)
 # Render far hooves and tail behind the torso and the near limbs atop it. Rear view moves tail forward in z-order.
 if view=='front':draw('horsetail',B(96,145),B(67+6*math.sin(phase),218))
 leg('horseforefar',(177,149),176,226,math.pi);leg('horsehindfar',(110,151),102,223,0)
 draw('horsetorso',B(186,142),B(101,149))
 if view=='rear':draw('horsetail',B(96,145),B(67+6*math.sin(phase),218))
 # Near legs placed in front of body. Horse anatomy from same source, not four unrelated sprites.
 leg('horsehind',(119,153),112,234,math.pi);leg('horsefore',(192,151),194,236,0)
 # Rider upper and lower body share existing directional anchors. A bent seated leg wraps the saddle.
 # Far rider leg is largely obscured; near bent leg remains visible on horse flank.
 draw('cape',B(148,60),B(105,142));draw('thigh2',B(137,109),B(159,139));draw('shin2',B(159,139),B(152,171))
 draw('torso',B(140,49),B(143,117));draw('thigh1',B(134,111),B(151,147));draw('shin1',B(151,147),B(143,182))
 # Neck in front of rider's far knee/hand; rider's head unobscured.
 draw('horsehead',B(184,143),B(224,116+2*math.sin(phase)))
 draw('helmet' if blue else 'head',B(139,54),B(136,13))
 near='arm1' if view=='front' else 'arm2';fore='fore1' if view=='front' else 'fore2';far='arm2' if view=='front' else 'arm1';farfore='fore2' if view=='front' else 'fore1'
 ns=B(119 if view=='front' else 159,68);fs=B(159 if view=='front' else 119,69);fe=B(174,92);fw=B(184,110)
 draw(far,fs,fe);draw(farfore,fe,fw)
 if weapon=='sword':
  ang=D.curve(t,[(0,.6),(.23,-2.0),(.35,-2.24),(.55,.38),(.73,.65),(1,.6)]) if attack else .6
  ext=D.curve(t,[(0,0),(.23,-6),(.55,23),(.7,12),(1,0)]) if attack else 0
  wrist=B(157+ext,100);tip=(wrist[0]+53*math.cos(ang),wrist[1]+53*math.sin(ang))
 else:
  ang=D.curve(t,[(0,-.8),(.23,-.38),(.45,-.08),(.57,-.08),(1,-.8)]) if attack else -.8
  ext=D.curve(t,[(0,0),(.23,-8),(.45,20),(.57,20),(1,0)]) if attack else 0
  wrist=B(151+ext,101);tip=(wrist[0]+92*math.cos(ang),wrist[1]+92*math.sin(ang))
 elbow=((ns[0]+wrist[0])/2-6,(ns[1]+wrist[1])/2+10);draw(near,ns,elbow);draw('sword' if weapon=='sword' else 'spear',wrist,tip);draw(fore,elbow,wrist)
 # Keep rider cap and weapon tip inside atlas edges without moving the canonical planted-foot anchor.
 scale=.94;return im.transform((320,320),Image.Transform.AFFINE,(1/scale,0,160-160/scale,0,1/scale,232-232/scale),resample=Image.Resampling.BICUBIC)

def main():
 install();weapons=['sword','lance'];contact=Image.new('RGB',(960,520),'#38332d');g=ImageDraw.Draw(contact)
 for row,(w,v) in enumerate([(w,v) for w in weapons for v in ('front','rear')]):
  for col,(action,t) in enumerate([('idle',0),('walk',.3),('attack',.22),('attack',.56)]):
   f=pose(t,action,v,'red' if col%2==0 else 'blue',w).resize((130,130),Image.Resampling.LANCZOS);x=col*240+55;y=row*130;contact.paste(f,(x,y),f);g.text((col*240+3,row*130+4),w+' '+v+' '+action,fill='white')
 contact.save(P/'mounted-rig-inspection.jpg',quality=93)
 if '--preview' in sys.argv:return
 count=0
 for w in weapons:
  for v in ('front','rear'):
   for kit in ('red','blue'):
    out=Image.new('RGBA',(4*96,11*96));j=0
    for action,n in D.CLIPS.items():
     for i in range(n):
      f=pose(i/(n-1 if action=='attack' else n),action,v,kit,w).resize((96,96),Image.Resampling.LANCZOS);a=np.array(f.getchannel('A'));ys,xs=np.where(a>0);assert min(xs)>0 and max(xs)<95 and min(ys)>0 and max(ys)<95,(w,v,kit,action,i,(min(xs),min(ys),max(xs),max(ys)))
      out.alpha_composite(f,((j%4)*96,(j//4)*96));j+=1;count+=1
    out.save(target/f'mounted-{w}-{v}-{kit}.png',optimize=True)
 print(count,'mounted compact frames, all cell borders clear')
if __name__=='__main__':main()

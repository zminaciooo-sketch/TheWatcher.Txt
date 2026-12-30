"""One reusable robe kit from existing portrait fabric and levy cloth; original joints/weapons unchanged.
Build sword, spear and staff front/rear runtime atlases and exact semantic masks.
No external/generated imagery, all cuts sourced from existing approved artwork.
"""
from pathlib import Path
import importlib.util, math
import numpy as np
from PIL import Image,ImageDraw,ImageOps
P=Path(__file__).parent;ART=P.parent.parent/'www/art';OUT=ART/'combat'
def imp(name):
 spec=importlib.util.spec_from_file_location(name,P/f'rig-{name}.py');m=importlib.util.module_from_spec(spec);spec.loader.exec_module(m);return m
L=imp('kit-levy');R=imp('ranged');I=imp('identity-masks');I.CLOTH.add('robeSkirt')
# Use clothed portrait's exact dress material and trim. The 512 bust's collar/upper chest is
# retargeted to the existing torso plate; the lower coat is cut from approved levy cape cloth.
fit=ART/'part/v2/m/fit';trim=Image.open(fit/'robe.png').convert('RGBA');tint=Image.open(fit/'robe.tint.png').convert('RGBA');a=np.array(tint,dtype=float);lum=a[:,:,:3].mean(2);a[:,:,:3]=np.clip(lum[:,:,None]/190*np.array([127,51,61]),0,255);front=Image.fromarray(a.astype('uint8'),'RGBA');front.alpha_composite(trim);front=front.crop((60,353,460,512))

def install(D):
 original=D.piece
 for view in ('front','rear'):
  old=D.PART[view]['torso'];w,h=old.size
  # Original body cutout is a conservative silhouette stencil. Keep original shoulder geometry,
  # and give the cloth torso the existing robe's real collar/trim in the front view.
  if view=='front':
   image=Image.new('RGBA',(w,h));scaled=front.resize((round(w*.82),round(h*.83)),Image.Resampling.LANCZOS);image.alpha_composite(scaled,(round(w*.11),round(h*.14)))
   oa=np.array(old.getchannel('A'));ia=np.array(image.getchannel('A'));image.putalpha(Image.fromarray(np.minimum(oa,ia)))
   # Existing plate underneath fills any small open edges, but the red robe face dominates the bust.
   base=old.copy();base.alpha_composite(image);D.PART[view]['torso']=base
  else:
   # Rear robe does not show a front collar. Bring material from the existing cape into the torso cutout.
   cape=D.PART[view]['cape'];c=cape.crop((round(cape.width*.24),round(cape.height*.27),round(cape.width*.74),round(cape.height*.84))).resize((w,h),Image.Resampling.LANCZOS)
   ca=np.array(c);base=np.array(old);alpha=base[:,:,3].copy();blend=ca[:,:,3]/255;blend*=alpha/255;base[:,:,:3]=(base[:,:,:3]*(1-blend[:,:,None])+ca[:,:,:3]*blend[:,:,None]).astype('uint8');D.PART[view]['torso']=Image.fromarray(base,'RGBA')
  # A single lower skirt panel from the rear cape's visible folds. Split cloth at centre,
  # mirrored left/right for a plausible front or back drape; taper at waist, expose boots.
  cap=D.PART['rear']['cape'];cw,ch=cap.size;fold=cap.crop((round(cw*.16),round(ch*.26),round(cw*.73),round(ch*.92))).resize((124,245),Image.Resampling.LANCZOS)
  skirt=Image.new('RGBA',(320,320));skirt.alpha_composite(fold,(42,32));skirt.alpha_composite(ImageOps.mirror(fold),(154,32));mask=Image.new('L',skirt.size);dr=ImageDraw.Draw(mask);dr.polygon([(116,30),(204,30),(211,88),(263,263),(230,280),(180,278),(160,285),(139,278),(87,280),(54,263),(109,88)],fill=255);skirt.putalpha(Image.fromarray(np.minimum(np.array(mask),np.array(skirt.getchannel('A')))))
  D.PART[view]['robeSkirt']=skirt;D.ANCHORS[view]['robeSkirt']=((160,30),(160,282))
 def piece(im,view,name,x,y,palette=None):
  if name=='torso':
   # Waist-to-hem follows the native animated torso axis. Existing limb/weapon poses untouched.
   dx,dy=y[0]-x[0],y[1]-x[1];top=(x[0]+dx*.64,x[1]+dy*.64);hem=(x[0]+dx*1.40,x[1]+dy*1.40)
   original(im,view,'robeSkirt',top,hem,palette)
  original(im,view,name,x,y,palette)
 D.piece=piece
for D in (L.D,L.W.D,R.D):install(D)
F={'robe-sword':lambda *args:L.pose(*args,'sword'),'robe-spear':lambda *args:L.pose(*args,'spear'),'robe-staff':lambda *args:R.pose(*args,'staff')}

def render(mask=False):
 for name,pose in F.items():
  for view in ('front','rear'):
   out=Image.new('RGB' if mask else 'RGBA',(384,1056));k=0
   for action,n in [('idle',12),('walk',16),('attack',16)]:
    for i in range(n):
     frame=pose(i/(n-1 if action=='attack' else n),action,view,'red')
     if mask:
      black=Image.new('RGBA',frame.size,(0,0,0,255));black.alpha_composite(frame);frame=black.convert('RGB')
     # Same final 96px runtime dimensions, preserve a clear cell gutter.
     frame=frame.resize((96,96),Image.Resampling.LANCZOS)
     if not mask:
      a=frame.getchannel('A');a.paste(0,(0,0,96,1));a.paste(0,(0,95,96,96));a.paste(0,(0,0,1,96));a.paste(0,(95,0,96,96));frame.putalpha(a)
     out.paste(frame,(k%4*96,k//4*96));k+=1
   out.save(OUT/(f'identity-{name}-{view}.png' if mask else f'{name}-{view}-red.png'),optimize=True)
  print('mask' if mask else 'art',name,flush=True)
if __name__=='__main__':
 render()
 for D in (L.D,L.W.D,R.D):I.attach(D)
 ImageDraw.Draw=I.BlackDraw;render(True)

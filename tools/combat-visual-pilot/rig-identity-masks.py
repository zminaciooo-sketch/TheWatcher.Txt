"""Semantic colour masks derived from original rig part composition. No new art or poses.
RGB channels encode visible skin/hair/cloth coverage; foreground equipment occludes masks exactly.
Run from anywhere: python tools/combat-visual-pilot/rig-identity-masks.py
"""
from pathlib import Path
import importlib.util, math
import numpy as np
from PIL import Image,ImageDraw
P=Path(__file__).parent
OUT=P.parent.parent/'www/art/combat'
def imp(name):
 spec=importlib.util.spec_from_file_location(name,P/f'rig-{name}.py');m=importlib.util.module_from_spec(spec);spec.loader.exec_module(m);return m
D=imp('directional');L=imp('kit-levy');W=imp('weapon-family');R=imp('ranged');M=imp('melee-families');N=imp('line-families');S=imp('special-families')
# Head artwork calibrated on original 320x320 source cells; the collar, eyes and metal stay original.
HEAD={'front':[(55,48),(179,44),(265,76),(280,153),(267,193),(246,206),(234,175),(215,171),(205,212),(187,203),(174,177),(145,188),(128,205),(105,201),(105,230),(77,201),(65,150)],
      'rear':[(53,48),(175,43),(263,64),(278,128),(259,176),(236,182),(218,199),(213,216),(195,228),(179,251),(158,238),(133,249),(108,240),(88,213),(65,190),(53,131)]}
realDraw=ImageDraw.Draw
CLOTH={'torso','cape','arm1','arm2','sash','shield'}
def attach(module):
 heads={id(parts['head']):view for view,parts in module.PART.items()}
 memo={}
 def tint(src,name,palette):
  k=(id(src),name)
  if k in memo:return memo[k]
  pix=np.array(src).astype(float);r,g,b=pix[:,:,:3].transpose(2,0,1);a=pix[:,:,3]
  mask=np.zeros_like(pix);mask[:,:,3]=a
  if name=='head':
   view=heads[id(src)];w,h=src.size;hp=Image.new('L',(w,h));realDraw(hp).polygon([(round(x*w/320),round(y*h/320)) for x,y in HEAD[view]],fill=255);hair=np.array(hp)/255
   skin=np.clip((r-b-18)/20,0,1)*np.clip((r-g-8)/18,0,1)*np.clip((r-67)/40,0,1)*(1-hair)
   # Exclude lower collar, and keep iris/pupil/line details untouched.
   yy=np.arange(h)[:,None]*320/h;skin*=np.clip((281-yy)/12,0,1)
   mask[:,:,0]=skin*255;mask[:,:,1]=hair*255
  elif name in CLOTH:
   strength=np.clip((r-g-13)/30,0,1)*np.clip((r-b-9)/30,0,1)*np.clip((b-g+21)/20,0,1);mask[:,:,2]=strength*255
  out=Image.fromarray(mask.astype('uint8'),'RGBA');memo[k]=out;return out
 module.tint=tint
for module in (D,L.D,L.W.D,W.D,R.D,M.D,M.H,N.D,N.H,S.D):attach(module)
F={'directional':D.pose,'levy-sword':lambda *args:L.pose(*args,'sword'),'levy-spear':lambda *args:L.pose(*args,'spear'),'spear':W.pose}
F.update({'ranged-'+k:lambda *args,k=k:R.pose(*args,k) for k in ('bow','crossbow','staff','wand')})
F.update({'melee-'+k:lambda *args,k=k:M.pose(*args,k) for k in ('dagger','axe','hammer')})
F.update({'line-'+k:lambda *args,k=k:N.pose(*args,k) for k in ('rapier','halberd','glaive')})
F.update({('ranged-' if k=='knives' else 'melee-')+k:lambda *args,k=k:S.pose(*args,k) for k in ('fan','whip','knives')})
# The ranged bowstring/arrow, spell glint and whip chain are drawn directly, not via a source part.
# Their coverage still occludes underlying masks: paint those exact draw calls black, retaining alpha.
class BlackDraw:
 def __init__(self,*args,**kw):self.d=realDraw(*args,**kw)
 def __getattr__(self,name):
  f=getattr(self.d,name)
  def call(*args,**kw):
   for k in ('fill','outline'):
    if k in kw and kw[k] is not None:
     c=kw[k];kw[k]=(0,0,0,c[3] if isinstance(c,tuple) and len(c)>3 else 255)
   return f(*args,**kw)
  return call
if __name__=='__main__':
 ImageDraw.Draw=BlackDraw
 import sys
 names=sys.argv[1:] or list(F)
 for name in names:
  for view in ('front','rear'):
   atlas=Image.new('RGB',(384,1056));k=0
   for action,n in [('idle',12),('walk',16),('attack',16)]:
    for i in range(n):
     frame=F[name](i/(n-1 if action=='attack' else n),action,view,'red')
     black=Image.new('RGBA',frame.size,(0,0,0,255));black.alpha_composite(frame);frame=black.convert('RGB')
     # Existing runtime uses a two-step downsample for directional / levy / spear, others direct.
     if name in ('directional','spear','levy-sword','levy-spear'):frame=frame.resize((160,160),Image.Resampling.LANCZOS)
     frame=frame.resize((96,96),Image.Resampling.LANCZOS);atlas.paste(frame,(k%4*96,k//4*96));k+=1
   atlas.save(OUT/f'identity-{name}-{view}.png',optimize=True)
  print(name,flush=True)

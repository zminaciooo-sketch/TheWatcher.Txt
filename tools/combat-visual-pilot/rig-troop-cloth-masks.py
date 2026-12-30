"""Selective cloth coverage for generic field troops, retaining actual blue helmet/shield geometry.
Reuse existing red hero semantic B mask where it matches red generic base art. Generate only missing blue
and red mounted/sling coverage, directly from original rig part composition (no art generation).
"""
from pathlib import Path
import importlib.util, math
import numpy as np
from PIL import Image,ImageDraw
P=Path(__file__).parent;OUT=P.parent.parent/'www/art/combat'
def imp(file,name):
 spec=importlib.util.spec_from_file_location(name,P/file);m=importlib.util.module_from_spec(spec);spec.loader.exec_module(m);return m
I=imp('rig-identity-masks.py','identity');M=imp('rig-mounted.py','mounted');Q=imp('rig-sling-shade.py','sling')
M.install()
# Deliberately exclude head, helmet, shield, weapon, hands, horse/saddle and direct effects.
CLOTH={'torso','cape','arm1','arm2','sash'}
def attach(module):
 memo={}
 def tint(src,name,palette):
  k=(id(src),name)
  if k in memo:return memo[k]
  pix=np.array(src).astype(float);r,g,b=pix[:,:,:3].transpose(2,0,1);a=pix[:,:,3]
  mask=np.zeros_like(pix);mask[:,:,3]=a
  if name in CLOTH:
   # Same authored source cloth discriminator used by original team-specific red/blue rig tint.
   strength=np.clip((r-g-13)/30,0,1)*np.clip((r-b-9)/30,0,1)*np.clip((b-g+21)/20,0,1);mask[:,:,:3]=strength[:,:,None]*255
  out=Image.fromarray(mask.astype('uint8'),'RGBA');memo[k]=out;return out
 module.tint=tint
for module in (I.D,I.L.D,I.L.W.D,I.W.D,I.R.D,I.M.D,I.N.H,M.D,Q.D):attach(module)
F={k:I.F[k] for k in ('directional','levy-sword','levy-spear','spear','ranged-bow','ranged-crossbow','ranged-staff','melee-dagger','line-halberd')}
F.update({'mounted-'+w:lambda *args,w=w:M.pose(*args,w) for w in ('sword','lance')});F['ranged-sling']=Q.sling
if __name__=='__main__':
 ImageDraw.Draw=I.BlackDraw
 import sys
 names=sys.argv[1:] or list(F)
 for name in names:
  for v in ('front','rear'):
   for kit in (('red','blue') if name.startswith('mounted-') or name=='ranged-sling' else ('blue',)):
    atlas=Image.new('L',(384,1056));j=0
    for action,n in [('idle',12),('walk',16),('attack',16)]:
     for i in range(n):
      frame=F[name](i/(n-1 if action=='attack' else n),action,v,kit)
      black=Image.new('RGBA',frame.size,(0,0,0,255));black.alpha_composite(frame);frame=black.convert('L')
      if name in ('directional','spear','levy-sword','levy-spear'):frame=frame.resize((160,160),Image.Resampling.LANCZOS)
      frame=frame.resize((96,96),Image.Resampling.LANCZOS);atlas.paste(frame,(j%4*96,j//4*96));j+=1
    atlas.save(OUT/f'cloth-{name}-{v}-{kit}.png',optimize=True)
  print(name,flush=True)

"""Validate complete generic troop mask coverage, protected pixels and actual faction colour variants."""
from pathlib import Path
from PIL import Image,ImageDraw
import json,importlib.util
import numpy as np
P=Path(__file__).parent;ART=P.parent.parent/'www/art/combat'
spec=importlib.util.spec_from_file_location('cloth',P/'rig-troop-cloth-masks.py');T=importlib.util.module_from_spec(spec);spec.loader.exec_module(T)
F=T.F
PALETTE={'crown':'#d9a441','ashen':'#6f9fe0','red':'#e0523f','dawn':'#eadfc4','hollow':'#9a7fc0','free':'#3fb8ae'}
def getmask(k):
 if k.endswith('-red') and not k.startswith(('mounted-','ranged-sling-')):return np.array(Image.open(ART/('identity-'+k[:-4]+'.png')).convert('RGB'))[:,:,2]
 return np.array(Image.open(ART/('cloth-'+k+'.png')).convert('L'))
def colorize(arr,m,h):
 a=arr.astype(float);p=a[:,:,:3];t=np.array([int(h[i:i+2],16) for i in [1,3,5]]);l=t@np.array([.2126,.7152,.0722]);lum=p@np.array([.2126,.7152,.0722]);lit=np.minimum(235,lum*np.clip(l,65,155)/69)/max(1,l);w=m/255;w[(w<.09)|(arr[:,:,3]==0)]=0
 p[:]=p*(1-w[:,:,None])+np.minimum(255,lit[:,:,None]*t)*w[:,:,None]
 return np.rint(a).clip(0,255).astype('uint8')
summary={};keys=[]
for family in F:
 for v in ('front','rear'):
  for kit in ('red','blue'):
   k=f'{family}-{v}-{kit}';keys.append(k);src=np.array(Image.open(ART/(k+'.png')).convert('RGBA'));m=getmask(k);assert src.shape==(1056,384,4) and m.shape==(1056,384)
   counts=[]
   for i in range(44):
    x,y=i%4*96,i//4*96;counts.append(int(((m[y:y+96,x:x+96]>=23)&(src[y:y+96,x:x+96,3]>64)).sum()))
   assert min(counts)>5,(k,min(counts))
   colored=colorize(src,m,PALETTE['crown'] if kit=='red' else PALETTE['hollow']);changed=np.any(src[:,:,:3]!=colored[:,:,:3],axis=2);assert not np.any(changed&(m<23)),k;assert np.array_equal(src[:,:,3],colored[:,:,3]);summary[k]={'minimum_cloth_pixels':min(counts),'changed_pixels':int(changed.sum()),'unmasked_changed':int((changed&(m<23)).sum())}
# Render representative exact equipment/skin/horse negatives independently; no visible interior mask overlap.
PROTECTED={'head','helmet','shield','sword','spear','dagger','hammer','axe','staff','bow','crossbow','halberd','glaive','rapier','fore1','fore2','horsehead','horsetorso','horseforeupper','horseforelower','horsehindupper','horsehindlower','horseforefarupper','horseforefarlower','horsehindfarupper','horsehindfarlower','horsetail'}
def attach(module):
 memo={}
 def tint(src,name,palette):
  k=(id(src),name)
  if k not in memo:
   a=np.array(src);a[:,:,:3]=255 if name in PROTECTED else 0;memo[k]=Image.fromarray(a,'RGBA')
  return memo[k]
 module.tint=tint
for module in (T.I.D,T.I.L.D,T.I.L.W.D,T.I.W.D,T.I.R.D,T.I.M.D,T.I.N.H,T.M.D,T.Q.D):attach(module)
ImageDraw.Draw=T.I.BlackDraw
protection=[]
for fam in ('directional','levy-sword','ranged-bow','mounted-lance'):
 for v in ('front','rear'):
  for kit in ('red','blue'):
   for i in (0,35):
    action='idle' if i==0 else 'attack';t=0 if i==0 else (i-28)/15;frame=F[fam](t,action,v,kit);black=Image.new('RGBA',frame.size,(0,0,0,255));black.alpha_composite(frame);frame=black.convert('L')
    if fam in ('directional','spear','levy-sword','levy-spear'):frame=frame.resize((160,160),Image.Resampling.LANCZOS)
    protected=np.array(frame.resize((96,96),Image.Resampling.LANCZOS));k=f'{fam}-{v}-{kit}';m=getmask(k);x,y=i%4*96,i//4*96;m=m[y:y+96,x:x+96];count=int(((protected>=245)&(m>=23)).sum());protection.append({'key':k,'frame':i,'protected_interior':int((protected>=245).sum()),'cloth_overlap':count,'max_cloth_on_protected':int(m[protected>=245].max(initial=0))})
    assert count==0,(k,i,count)
ImageDraw.Draw=T.I.realDraw
out=Image.new('RGB',(960,520),'#39352f');g=ImageDraw.Draw(out)
for row,(fam,v,kit) in enumerate([('directional','front','blue'),('levy-sword','rear','red'),('ranged-bow','front','blue'),('mounted-lance','rear','red')]):
 k=f'{fam}-{v}-{kit}';src=np.array(Image.open(ART/(k+'.png')).convert('RGBA'));m=getmask(k)
 for i,(name,col) in enumerate([('original',None),*PALETTE.items()]):
  t=src if col is None else colorize(src,m,col);im=Image.fromarray(t).crop((0,0,96,96)).resize((118,118),Image.Resampling.LANCZOS);x=i*137;y=row*130;out.paste(im,(x+8,y+5),im);g.text((x+4,y+2),name,fill='#e8dcc0')
out.save(P/'troop-cloth-color-inspection.jpg',quality=93)
(P/'troop-cloth-mask-qa.json').write_text(json.dumps({'actual_generic_atlas_keys':len(keys),'new_masks':len(list(ART.glob('cloth-*.png'))),'reused_red_semantic_masks':len(keys)-len(list(ART.glob('cloth-*.png'))),'frames':len(keys)*44,'palette':PALETTE,'coverage':summary,'protected_checks':protection},indent=2)+'\n')
print(len(keys),'generic atlases',len(keys)*44,'frames; all unmasked pixels unchanged; protected interior checks',len(protection))

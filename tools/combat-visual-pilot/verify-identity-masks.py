"""Validate complete mask coverage and inspect representative custom palettes. No new art."""
from pathlib import Path
from PIL import Image,ImageDraw
import numpy as np,json
P=Path(__file__).parent;ART=P.parent.parent/'www/art/combat'
# The original palette proof covers 17 families; the separately verified robe kit has its own QA.
files=sorted(f for f in ART.glob('identity-*.png') if not f.name.startswith(('identity-robe-','identity-heavy-','identity-light-','identity-no-weapon-')));assert len(files)==34
summary={}
for f in files:
 mask=np.array(Image.open(f).convert('RGB'));source=np.array(Image.open(ART/(f.stem.removeprefix('identity-')+'-red.png')).convert('RGBA'));assert mask.shape==(1056,384,3) and source.shape==(1056,384,4)
 coverage=[]
 for n in range(44):
  x,y=n%4*96,n//4*96;m=mask[y:y+96,x:x+96];a=source[y:y+96,x:x+96,3]
  # At least one real pixel of each visible material at every pose; source alpha distinguishes transparent gutters.
  counts=((m>28)&(a[:,:,None]>40)).sum(axis=(0,1));assert counts[1]>5 and counts[2]>5,(f,n,counts);coverage.append(counts.tolist())
 summary[f.name]={'minimum_skin_hair_cloth_pixels':np.min(coverage,axis=0).tolist()}
(P/'hero-identity-mask-qa.json').write_text(json.dumps({'masks':len(files),'frames':len(files)*44,'compressed_bytes':sum(f.stat().st_size for f in files),'coverage':summary},indent=2)+'\n')
out=Image.new('RGB',(960,440),'#39352f');g=ImageDraw.Draw(out)
colors=[('original',None),('silver / dark / blue',('#5a3826','#d9dbe6','#3f6fb5')),('gold / fair / green',('#ecc3a3','#e8bd56','#467a55')),('red / tan / cream',('#c98f63','#b8352b','#eadfc4'))]
for row,view in enumerate(['front','rear']):
 for col,(name,c) in enumerate(colors):
  base=Image.open(ART/f'directional-{view}-red.png').convert('RGBA');m=np.array(Image.open(ART/f'identity-directional-{view}.png'))/255;a=np.array(base,dtype=float);lum=a[:,:,0]*.2126+a[:,:,1]*.7152+a[:,:,2]*.0722
  if c:
   t=np.array([[int(h[i:i+2],16) for i in [1,3,5]] for h in c]);s=m.sum(2);z=a[:,:,:3]*(1-np.minimum(1,s[:,:,None]))
   for j,ref in enumerate([151,70,69]):z+=np.clip(lum[:,:,None]/ref*t[j],0,255)*m[:,:,j,None]/np.maximum(1,s[:,:,None])
   a[:,:,:3]=z;base=Image.fromarray(a.astype('uint8'),'RGBA')
  for idx,f in enumerate([0,35]):
   x,y=f%4*96,f//4*96;sprite=base.crop((x,y,x+96,y+96)).resize((120,120),Image.Resampling.NEAREST);out.paste(sprite,(col*240+idx*116,row*220+45),sprite)
  g.text((col*240+10,row*220+10),view+' / '+name,fill='white')
out.save(P/'hero-identity-inspection.jpg',quality=95)
print(len(files),'validated masks /',len(files)*44,'frames')

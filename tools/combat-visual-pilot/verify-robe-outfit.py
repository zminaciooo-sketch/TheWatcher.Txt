"""Check all 264 authored robe poses and their semantic masks; inspect actual kit silhouettes."""
from pathlib import Path
from PIL import Image,ImageDraw
import numpy as np,json
P=Path(__file__).parent;ART=P.parent.parent/'www/art/combat';families=['robe-sword','robe-spear','robe-staff'];summary={}
for family in families:
 for view in ['front','rear']:
  f=ART/f'{family}-{view}-red.png';im=np.array(Image.open(f).convert('RGBA'));mp=ART/f'identity-{family}-{view}.png';mask=np.array(Image.open(mp).convert('RGB'));assert im.shape==(1056,384,4) and mask.shape==(1056,384,3);counts=[]
  for n in range(44):
   x,y=n%4*96,n//4*96;a=im[y:y+96,x:x+96,3];m=mask[y:y+96,x:x+96];assert a.max()>200 and not(a[0].any() or a[-1].any() or a[:,0].any() or a[:,-1].any());c=((m>28)&(a[:,:,None]>40)).sum(axis=(0,1));assert c[1]>5 and c[2]>5,(family,view,n,c);counts.append(c.tolist())
  summary[f.name]={'frames':44,'minimum_skin_hair_cloth_pixels':np.min(counts,axis=0).tolist()}
(P/'robe-outfit-mask-qa.json').write_text(json.dumps({'atlases':len(summary),'poses':264,'masks':6,'coverage':summary},indent=2)+'\n')
o=Image.new('RGB',(960,440),'#413b31');g=ImageDraw.Draw(o)
for r,v in enumerate(['front','rear']):
 for i,n in enumerate(['directional','levy-sword','robe-sword','robe-staff']):
  a=Image.open(ART/f'{n}-{v}-red.png').convert('RGBA');g.text((i*240+5,r*220+5),v+' '+n,fill='white')
  for j,k in enumerate([0,35]):
   x,y=k%4*96,k//4*96;c=a.crop((x,y,x+96,y+96)).resize((120,120),Image.Resampling.NEAREST);o.paste(c,(i*240+j*116,r*220+40),c)
o.save(P/'robe-outfit-inspection.jpg',quality=95);print('6 art + 6 masks, 264 verified poses')

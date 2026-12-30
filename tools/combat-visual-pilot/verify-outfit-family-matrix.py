"""Validate only missing outfit-family combinations, keeping original and first robe proof independent."""
from pathlib import Path
from PIL import Image,ImageDraw
import numpy as np,json
P=Path(__file__).parent;ART=P.parent.parent/'www/art/combat'
bases={**{f'ranged-{x}':'light' for x in ('bow','crossbow','staff','wand','knives')},**{f'melee-{x}':'light' for x in ('dagger','fan','whip')},**{f'melee-{x}':'heavy' for x in ('axe','hammer')},'line-rapier':'light','line-halberd':'heavy','line-glaive':'heavy'}
variants=[(f'{kit}-{base}',base) for base,default in bases.items() for kit in ('light','heavy','robe') if kit!=default and not(kit=='robe' and base=='ranged-staff')];assert len(variants)==25
summary={};files=[]
for family,base in variants:
 for view in ('front','rear'):
  f=ART/f'{family}-{view}-red.png';mp=ART/f'identity-{family}-{view}.png';original=ART/f'{base}-{view}-red.png';files += [f,mp]
  im=np.array(Image.open(f).convert('RGBA'));ref=np.array(Image.open(original).convert('RGBA'));mask=np.array(Image.open(mp).convert('RGB'));assert im.shape==(1056,384,4) and mask.shape==(1056,384,3);counts=[];delta=[]
  for n in range(44):
   x,y=n%4*96,n//4*96;a=im[y:y+96,x:x+96,3];m=mask[y:y+96,x:x+96];assert a.max()>200 and not(a[0].any() or a[-1].any() or a[:,0].any() or a[:,-1].any());c=((m>28)&(a[:,:,None]>40)).sum(axis=(0,1));assert c[1]>5 and c[2]>5,(family,view,n,c);counts.append(c.tolist());delta.append(int(np.count_nonzero(np.any(im[y:y+96,x:x+96]!=ref[y:y+96,x:x+96],axis=2))))
  assert min(delta)>5,(family,view,delta);summary[f.name]={'frames':44,'minimum_skin_hair_cloth_pixels':np.min(counts,axis=0).tolist(),'minimum_changed_pixels_vs_existing_kit':min(delta)}
(P/'outfit-family-matrix-qa.json').write_text(json.dumps({'new_combinations':25,'art_atlases':50,'mask_atlases':50,'poses':2200,'compressed_bytes':sum(f.stat().st_size for f in files),'coverage':summary},indent=2)+'\n')
o=Image.new('RGB',(5*224,5*155),'#413b31');g=ImageDraw.Draw(o)
for i,(family,_) in enumerate(variants):
 x,y=i%5*224,i//5*155;g.text((x+4,y+3),family,fill='white')
 for j,view in enumerate(('front','rear')):
  im=Image.open(ART/f'{family}-{view}-red.png').convert('RGBA');k=35;xx,yy=k%4*96,k//4*96;f=im.crop((xx,yy,xx+96,yy+96)).resize((112,112),Image.Resampling.NEAREST);o.paste(f,(x+j*112,y+27),f)
o.save(P/'outfit-family-matrix-inspection.jpg',quality=95)
if (P/'outfit-matrix-crops').is_dir():
 crops=P/'outfit-matrix-crops';items=sorted(crops.glob('*-attack.png'));o=Image.new('RGB',(7*126,2*165),'#34302a');g=ImageDraw.Draw(o)
 for i,f in enumerate(items):
  x,y=i%7*126,i//7*165;g.text((x+3,y+3),f.stem.removesuffix('-attack').replace('ranged-','').replace('melee-','').replace('line-',''),fill='white');im=Image.open(f).convert('RGB');o.paste(im.resize((126,143),Image.Resampling.NEAREST),(x,y+18))
 o.save(P/'actual-gate-outfit-matrix-inspection.jpg',quality=95)
print('25 missing combos, 50 art + 50 masks / 2200 validated poses')

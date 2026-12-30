"""Validate shared weaponless plates, exact semantic material/foreground masks, and real screenshot evidence."""
from pathlib import Path
from PIL import Image,ImageDraw
import numpy as np,json,itertools
P=Path(__file__).parent;ART=P.parent.parent/'www/art';C=ART/'combat';meta=json.loads((P/'weapon-layer-layout.json').read_text());families={'directional':'sword','levy-sword':'sword','robe-sword':'sword','spear':'spear','levy-spear':'spear','robe-spear':'spear','line-glaive':'glaive','light-line-glaive':'glaive','robe-line-glaive':'glaive','ranged-bow':'bow','heavy-ranged-bow':'bow','robe-ranged-bow':'bow'};summary={};files=[]
for id,(family,gx,gy,tx,ty,*rest) in meta['items'].items():
 a=np.array(Image.open(ART/'item'/f'{id}.png').convert('RGBA'))[:,:,3];assert a.shape==(256,256)
 for x,y in [(gx,gy),(tx,ty)]+([tuple(rest)] if rest else []):assert a[max(0,y-7):y+8,max(0,x-7):x+8].max()>60,(id,x,y)
for family,kind in families.items():
 for view in ('front','rear'):
  f=C/f'no-weapon-{family}-{view}-red.png';mp=C/f'identity-no-weapon-{family}-{view}.png';original=C/f'{family}-{view}-red.png';files += [f,mp]
  im=np.array(Image.open(f).convert('RGBA'));ref=np.array(Image.open(original).convert('RGBA'));mask=np.array(Image.open(mp).convert('RGB'));assert im.shape==(1056,384,4) and mask.shape==(1056,384,3);counts=[];delta=[];fg=None
  if kind!='sword':
   fgf=C/f'weapon-foreground-{family}-{view}.png';files.append(fgf);fg=np.array(Image.open(fgf).convert('RGBA'))[:,:,3];assert fg.shape==(1056,384)
  for n in range(44):
   x,y=n%4*96,n//4*96;a=im[y:y+96,x:x+96,3];m=mask[y:y+96,x:x+96];assert a.max()>200 and not(a[0].any() or a[-1].any() or a[:,0].any() or a[:,-1].any());c=((m>28)&(a[:,:,None]>40)).sum(axis=(0,1));assert c[1]>5 and c[2]>5,(family,view,n,c);counts.append(c.tolist());delta.append(int(np.count_nonzero(np.any(im[y:y+96,x:x+96]!=ref[y:y+96,x:x+96],axis=2))))
   if fg is not None:
    fa=fg[y:y+96,x:x+96];assert (fa>40).sum()>5;assert not np.any((fa>40)&(a==0)),(family,view,n)
   anchors=meta['positions'][kind][view];assert len(anchors)==44 and all(0<=v<=96 for v in anchors[n])
  assert min(delta)>3,(family,view,delta);summary[f.name]={'frames':44,'minimum_skin_hair_cloth_pixels':np.min(counts,axis=0).tolist(),'minimum_changed_pixels_vs_native_weapon':min(delta),'foreground_occlusion':fg is not None}
assert len(files)==66
report={'items':len(meta['items']),'weapon_relics':8,'shared_weaponless_atlases':24,'semantic_masks':24,'foreground_masks':18,'poses':1056,'compressed_bytes':sum(f.stat().st_size for f in files),'coverage':summary}
# The inline layout must be exactly the generated native pose metadata.
js=(ART.parent/'combat2d.js').read_text();assert 'const WEAPON_LAYER_DATA='+json.dumps(meta,separators=(',',':'))+';' in js
z=P/'weapon-layer-crops';groups=[('Plate',['longsword','oathkeeper','skysplitter']),('Gambeson',['saber','windreaver','worldsedge']),('Plate',['spear','gatefang','prayerspear']),('Plate',['glaive','stairbrand']),('Plate',['bow','heartstring'])]
if z.is_dir():
 o=Image.new('RGB',(7*240,2*165),'#34302a');g=ImageDraw.Draw(o);i=0;differences={}
 for armor,ids in groups:
  frames={id:[Image.open(z/f'{id}-{armor}-idle.png').convert('RGB'),Image.open(z/f'{id}-{armor}-attack.png').convert('RGB')] for id in ids}
  for id in ids:
   x,y=i%7*240,i//7*165;g.text((x+3,y+3),id+' / '+armor,fill='white')
   for j,im in enumerate(frames[id]):o.paste(im.resize((120,136),Image.Resampling.NEAREST),(x+j*120,y+20))
   i+=1
  for a,b in itertools.combinations(ids,2):
   d=int(np.sum(np.max(np.abs(np.array(frames[a][0]).astype(int)-np.array(frames[b][0]).astype(int)),axis=2)>12));assert d>0 if a=='bow' else d>=3,(a,b,d);differences[f'{a}/{b}']=d
 o.save(P/'actual-weapon-relic-comparison.jpg',quality=95);report['actual_stationary_screenshot_changed_pixels']=differences
 # Same relic in all three kit options, actual stationary and attack captures.
 o=Image.new('RGB',(3*240,4*165),'#34302a');g=ImageDraw.Draw(o)
 for r,id in enumerate(['oathkeeper','gatefang','stairbrand','heartstring']):
  for c,armor in enumerate(['Gambeson','Plate','Battle Robe']):
   x,y=c*240,r*165;g.text((x+3,y+3),id+' / '+armor,fill='white')
   for j,state in enumerate(['idle','attack']):
    im=Image.open(z/f'{id}-{armor.replace(" ","-")}-{state}.png').convert('RGB');o.paste(im.resize((120,136),Image.Resampling.NEAREST),(x+j*120,y+20))
 o.save(P/'actual-relic-three-kits-inspection.jpg',quality=95)
# Independently reconstruct the exact item placement at native atlas resolution. This checks
# the bow's fine source ornament even when only a few final on-screen pixels differ.
def composite(id,base,view,n):
 cfg=meta['items'][id];kind,gx,gy,tx,ty,*rest=cfg;src=Image.open(ART/'item'/f'{id}.png').convert('RGBA')
 if rest:
  bx,by=rest;dx,dy=tx-bx,ty-by;Y,X=np.indices((256,256));den=dx*dx+dy*dy;t=((X-bx)*dx+(Y-by)*dy)/den;dist=np.abs((X-bx)*dy-(Y-by)*dx)/np.sqrt(den);p=np.array(src);p[:,:,3]=np.where((t>.08)&(t<.92)&(dist<3.6),0,p[:,:,3]);src=Image.fromarray(p,'RGBA')
 x,y,px,py=meta['positions'][kind][view][n];m=complex(px-x,py-y)/complex(tx-gx,ty-gy);inv=1/m;z=-(complex(x,y)-m*complex(gx,gy))*inv
 weapon=src.transform((96,96),Image.Transform.AFFINE,(inv.real,-inv.imag,z.real,inv.imag,inv.real,z.imag),resample=Image.Resampling.BICUBIC)
 X,Y=n%4*96,n//4*96;rect=(X,Y,X+96,Y+96);body=Image.open(C/f'no-weapon-{base}-{view}-red.png').convert('RGBA').crop(rect)
 if kind!='sword':
  fg=np.array(Image.open(C/f'weapon-foreground-{base}-{view}.png').convert('RGBA').crop(rect))[:,:,3];pa=np.array(weapon);pa[:,:,3]=(pa[:,:,3].astype(float)*(1-fg/255)).astype('uint8');weapon=Image.fromarray(pa,'RGBA')
 body.alpha_composite(weapon);return body
pairs=[('longsword','oathkeeper','directional'),('longsword','skysplitter','directional'),('saber','windreaver','levy-sword'),('saber','worldsedge','levy-sword'),('spear','gatefang','spear'),('spear','prayerspear','spear'),('glaive','stairbrand','line-glaive'),('bow','heartstring','heavy-ranged-bow')]
qa={};o=Image.new('RGB',(4*270,2*165),'#34302a');g=ImageDraw.Draw(o)
for i,(a,b,base) in enumerate(pairs):
 diff=[]
 for view in ('front','rear'):
  for n in range(44):
   x=np.array(composite(a,base,view,n)).astype(int);y=np.array(composite(b,base,view,n)).astype(int);active=(x[:,:,3]>20)|(y[:,:,3]>20);diff.append(int(np.sum(active&(np.max(np.abs(x-y),axis=2)>12))))
 assert min(diff)>0,(a,b,min(diff));qa[f'{a}/{b}']={'minimum':min(diff),'maximum':max(diff)}
 x,y=i%4*270,i//4*165;g.text((x+3,y+3),a+' / '+b,fill='white')
 for j,id in enumerate([a,b]):
  im=composite(id,base,'front',35).resize((130,130),Image.Resampling.NEAREST);o.paste(im,(x+j*135,y+20),im)
o.save(P/'weapon-layer-native-atlas-inspection.jpg',quality=95);report['native_atlas_pixels_changed_per_pose']=qa
(P/'weapon-layer-qa.json').write_text(json.dumps(report,indent=2)+'\n');print({k:v for k,v in report.items() if k!='coverage'})

"""Generate exact 4x4 atlas layouts from 3 reviewed source sheets."""
from PIL import Image,ImageDraw
from scipy.ndimage import label,binary_dilation
import numpy as np
from pathlib import Path
import json,hashlib
P=Path(__file__).resolve().parent
DEST=P.parents[2]/'www/art/map'; DEST.mkdir(parents=True,exist_ok=True)
qa=[]
for k in ('trees','peaks','fields'):
 im=Image.open(P/f'{k}.webp').convert('RGBA'); w,h=im.size
 atlas=Image.new('RGBA',(512,512)); cells=[]
 for row in range(4):
  for col in range(4):
   box=(col*w//4,row*h//4,(col+1)*w//4,(row+1)*h//4)
   tile=im.crop(box);a=np.array(tile)
   labs,n=label(a[:,:,3]>50);freq=np.bincount(labs.ravel());freq[0]=0
   # Only main silhouette; keep 2px adjacent original antialias, remove faint detached background flecks.
   main=labs==freq.argmax(); mask=binary_dilation(main,iterations=2)
   a[:,:,3]=np.where(mask & (a[:,:,3]>8),a[:,:,3],0)
   a[a[:,:,3]==0]=0
   tile=Image.fromarray(a,'RGBA');b=tile.getbbox()
   assert b and b[0]>0 and b[1]>0 and b[2]<tile.width and b[3]<tile.height,(k,row,col,b)
   tile=tile.crop(b);tile.thumbnail((106,106),Image.Resampling.LANCZOS)
   # center ground anchor x=64, y=116, with uniform cell gutters.
   cell=Image.new('RGBA',(128,128));cell.alpha_composite(tile,((128-tile.width)//2,116-tile.height))
   bb=cell.getbbox();assert min(bb[0],bb[1],128-bb[2],128-bb[3])>=10
   pix=np.array(cell);coverage=float((pix[:,:,3]>128).mean());assert .2<coverage<.7
   cells.append(dict(row=row,col=col,source_crop=box,content_bbox=b,alpha_bbox=bb,coverage=round(coverage,4),sha256=hashlib.sha256(cell.tobytes()).hexdigest()))
   atlas.alpha_composite(cell,(col*128,row*128))
 assert len({c['sha256'] for c in cells})==16
 dest=DEST/f'{k}.png';atlas.save(dest,optimize=True)
 qa.append(dict(atlas=dest.name,size=atlas.size,source=f'{k}.webp',sha256=hashlib.sha256(dest.read_bytes()).hexdigest(),cells=cells))
(P/'qa.json').write_text(json.dumps(qa,indent=2)+'\n')
# review whole 128px stamps, and 12/20px miniatures on equivalent terrain.
review=Image.new('RGB',(960,520),'#2b2b21');draw=ImageDraw.Draw(review)
for i,(k,ground) in enumerate(zip(('trees','peaks','fields'),('wood','peak','town'))):
 atlas=Image.open(DEST/f'{k}.png')
 draw.text((i*320+12,5),k,fill='white')
 view=atlas.resize((288,288),Image.Resampling.LANCZOS);review.paste(view,(i*320+16,24),view)
 # use canonical terrain adjacent to staging, when reviewing prior to integration.
 ref=P.parents[3]/'watcher-main/www/art/map'/f'ground-{ground}.jpg'
 if not ref.exists():ref=DEST/f'ground-{ground}.jpg'
 if ref.exists(): bg=Image.open(ref).resize((300,180))
 else:bg=Image.new('RGB',(300,180),'#706b50')
 review.paste(bg,(i*320+10,330))
 for s,y in ((12,360),(20,425)):
  draw.text((i*320+18,y-18),str(s)+'px',fill='white')
  for n in range(16):
   r,c=divmod(n,4);pic=atlas.crop((c*128,r*128,(c+1)*128,(r+1)*128)).resize((s,s),Image.Resampling.LANCZOS)
   review.paste(pic,(i*320+20+(n%8)*33,y+n//8*25),pic)
review.save(P/'review.jpg',quality=95)
print('48 unique cells in 3 atlases')

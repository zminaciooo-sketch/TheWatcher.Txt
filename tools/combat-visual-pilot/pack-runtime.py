"""Pack approved prototype frames into compact opt-in runtime sheets.
16 humanoid sheets (family×facing×team), 2 grunt sheets, 1 VFX atlas, 1 repeated slate floor.
384px wide (four 96px cells); shared ground anchor scales from source 160px cells.
Rebuild: python tools/combat-visual-pilot/pack-runtime.py
"""
from pathlib import Path
from PIL import Image
import math
P=Path(__file__).parent
OUT=P.parent.parent/'www/art/combat'
OUT.mkdir(exist_ok=True,parents=True)
C=96;SOURCE_C=160;COLS=4
def pack(prefix,dst,clips):
 total=sum(n for _,n in clips);out=Image.new('RGBA',(COLS*C,math.ceil(total/COLS)*C));k=0
 for action,n in clips:
  im=Image.open(P/f'{prefix}-{action}.png').convert('RGBA')
  assert im.width==SOURCE_C*COLS and im.height==SOURCE_C*math.ceil(n/COLS)
  for i in range(n):
   x=i%COLS*SOURCE_C;y=i//COLS*SOURCE_C
   frame=im.crop((x,y,x+SOURCE_C,y+SOURCE_C)).resize((C,C),Image.Resampling.LANCZOS)
   # Downsampling can create tiny Lanczos fringes. Retain one-pixel transparent gutter.
   a=frame.getchannel('A');a.paste(0,(0,0,C,1));a.paste(0,(0,C-1,C,C));a.paste(0,(0,0,1,C));a.paste(0,(C-1,0,C,C));frame.putalpha(a)
   assert frame.getbbox() is not None
   out.alpha_composite(frame,(k%COLS*C,k//COLS*C));k+=1
 out.save(OUT/f'{dst}.png',optimize=True)
for family in ('directional','spear','levy-sword','levy-spear'):
 for view in ('front','rear'):
  for kit in ('red','blue'):
   key=f'{family}-{view}-{kit}';pack(key,key,[('idle',12),('walk',16),('attack',16)])
for view in ('front','rear'):pack(f'grunt-{view}',f'grunt-{view}',[('idle',8),('walk',12),('attack',12)])
# 128px VFX source cells; preserve independent tile boundaries.
src=Image.open(P/'vfx/vfx-atlas.png').convert('RGBA');assert src.size==(1024,768)
out=Image.new('RGBA',(512,384))
for i in range(12):
 x=i%4*256;y=i//4*256;out.alpha_composite(src.crop((x,y,x+256,y+256)).resize((128,128),Image.Resampling.LANCZOS),(i%4*128,i//4*128))
out.save(OUT/'vfx.png',optimize=True)
# Runtime 512px tile, same tile world extent as source test with pattern scaled appropriately.
floor=Image.open(P/'gate-floor/floor-tile.png').convert('RGB').resize((512,512),Image.Resampling.LANCZOS);floor.save(OUT/'gate-floor.png',optimize=True)
files=sorted(OUT.glob('*.png'));assert len(files)>=20
print('Packed',len(files),'images,',sum(p.stat().st_size for p in files),'compressed bytes')

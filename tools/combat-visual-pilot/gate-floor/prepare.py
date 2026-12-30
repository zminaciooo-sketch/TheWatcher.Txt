"""Mirrored periodic tile: duplicate and reflect two axes for equal opposite edges."""
from PIL import Image,ImageOps
from pathlib import Path
import numpy as np
P=Path(__file__).parent
im=Image.open(P/'source.png').convert('RGB').resize((512,512),Image.Resampling.LANCZOS)
out=Image.new('RGB',(1024,1024))
out.paste(im,(0,0));out.paste(ImageOps.mirror(im),(512,0))
out.paste(ImageOps.flip(im),(0,512));out.paste(ImageOps.flip(ImageOps.mirror(im)),(512,512))
a=np.array(out);assert (a[0]==a[-1]).all() and (a[:,0]==a[:,-1]).all()
out.save(P/'floor-tile.png',optimize=True)
print('1024×1024 repeat; all opposite edge pixels and internal mirror borders match exactly')

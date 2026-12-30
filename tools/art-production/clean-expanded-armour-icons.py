from pathlib import Path
from PIL import Image
from scipy import ndimage
import numpy as np
root=Path(__file__).resolve().parents[2]
for name in 'gambeson brigandine lamellar pilgrimcoat hide duelcoat'.split():
 p=root/'www/art/item'/f'{name}.png';a=np.array(Image.open(p).convert('RGBA'));m,_=ndimage.label(a[:,:,3]>100);counts=np.bincount(m.ravel());counts[0]=0;mask=ndimage.binary_dilation(m==counts.argmax(),iterations=2)
 a[~mask]=0;im=Image.fromarray(a);im=im.crop(im.getbbox());im.thumbnail((236,236));out=Image.new('RGBA',(256,256));out.alpha_composite(im,((256-im.width)//2,(256-im.height)//2));out.save(p,optimize=True)

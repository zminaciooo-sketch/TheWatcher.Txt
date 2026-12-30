"""Reproduce the 512px tile set from approved lossless source art."""
import json, hashlib
from pathlib import Path
import numpy as np
from PIL import Image
ROOT=Path(__file__).resolve().parent
OUT=ROOT.parents[2]/'www/art/map'
OUT.mkdir(exist_ok=True,parents=True)
targets={'wood':(84,119,69),'peak':(149,143,125),'ruin':(133,128,100),'town':(159,170,99),'port':(143,166,111),'keep':(145,160,91),'sea':(66,102,114)}
stats={}
def tile(im,kind):
    a=np.asarray(im.resize((512,512),Image.Resampling.LANCZOS),dtype=np.float32)
    # Anchor the illustrated texture to the native muted biome palette while keeping its broad pigment.
    mean=a.mean(axis=(0,1))
    a=(a-mean)*.78+np.array(targets[kind])*.68+mean*.32
    # Symmetric cosine crossfade on paired opposing strips. Each outermost pixel is the
    # same average as its opposite neighbour, so a repeating texture has no hard seam.
    for axis in (1,0):
        b=a.swapaxes(0,axis)
        for i in range(40):
            w=.25*(1+np.cos(np.pi*i/39))
            l=b[i].copy();r=b[-1-i].copy()
            b[i]=l*(1-w)+r*w;b[-1-i]=r*(1-w)+l*w
    return Image.fromarray(np.uint8(np.clip(np.rint(a),0,255)))
for source in json.loads((ROOT/'sources.json').read_text()):
    im=Image.open(ROOT/source['file']).convert('RGB')
    assert hashlib.sha256((ROOT/source['file']).read_bytes()).hexdigest()==source['sha256']
    for kind,rect in source['cells'].items():
        out=OUT/f'ground-{kind}.jpg';tile(im.crop(rect),kind).save(out,quality=95,subsampling=0,optimize=True)
        a=np.asarray(Image.open(out),dtype=float)
        dx=np.abs(a[:,0]-a[:,-1]);dy=np.abs(a[0]-a[-1])
        stats[kind]={'size':list(Image.open(out).size),'mean':a.mean(axis=(0,1)).round(2).tolist(),'std':a.std(axis=(0,1)).round(2).tolist(),'seam_x_mae':round(dx.mean(),3),'seam_y_mae':round(dy.mean(),3),'bytes':out.stat().st_size,'sha256':hashlib.sha256(out.read_bytes()).hexdigest()}
        assert dx.mean()<2 and dy.mean()<2
(ROOT/'tile-audit.json').write_text(json.dumps(stats,indent=2)+'\n')
print(json.dumps(stats,indent=2))

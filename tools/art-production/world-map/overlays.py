from pathlib import Path
import json,hashlib
import numpy as np
from PIL import Image
ROOT=Path(__file__).resolve().parent
OUT=ROOT.parents[2]/'www/art/map'
audit={}
for item in json.loads((ROOT/'overlay-sources.json').read_text()):
    k=item['key'];p=ROOT/item['file'];assert hashlib.sha256(p.read_bytes()).hexdigest()==item['sha256']
    im=Image.open(p).convert('RGBA')
    if k=='road':
        # Retain transparent margins; make the terminal pixels fully periodic in premultiplied RGBA.
        a=np.array(im.resize((256,64),Image.Resampling.LANCZOS),dtype=float)
        a[:,:,:3]*=a[:,:,3:]/255
        for i in range(16):
            w=.25*(1+np.cos(np.pi*i/15));l=a[:,i].copy();r=a[:,-1-i].copy()
            a[:,i]=l*(1-w)+r*w;a[:,-1-i]=r*(1-w)+l*w
        a[:,:,:3]=np.divide(a[:,:,:3]*255,a[:,:,3:],out=np.zeros_like(a[:,:,:3]),where=a[:,:,3:]>0)
        a=np.uint8(np.clip(np.rint(a),0,255));assert np.array_equal(a[:,0],a[:,-1]);assert a[0,:,3].max()==0 and a[-1,:,3].max()==0
        im=Image.fromarray(a)
    else:
        im=im.resize((1600,720),Image.Resampling.LANCZOS)
        a=np.array(im);assert a[75:-75,100:-100,3].max()<=1
        a[a[:,:,3]<=1]=0;im=Image.fromarray(a);assert a[75:-75,100:-100,3].max()==0
    f=OUT/(k+'.png');im.save(f,optimize=True)
    audit[k]={'size':list(im.size),'alpha_zero_pct':round(float((np.asarray(im)[:,:,3]==0).mean())*100,3),'sha256':hashlib.sha256(f.read_bytes()).hexdigest(),'bytes':f.stat().st_size}
(ROOT/'overlay-audit.json').write_text(json.dumps(audit,indent=2)+'\n')
print(audit)

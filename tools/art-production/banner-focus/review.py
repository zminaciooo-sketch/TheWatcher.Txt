from PIL import Image,ImageDraw
from pathlib import Path
import json
root=Path(__file__).resolve().parent
repo=root.parents[2]
res=json.loads((root/'proof.json').read_text())['cases']
for kind in ('modal','sheet'):
    cases=[x for x in res if x['width']==800 and x['kind']==kind]
    out=Image.new('RGB',(960,((len(cases)+1)//2)*134),'#191715')
    d=ImageDraw.Draw(out)
    for i,r in enumerate(cases):
        im=Image.open(repo/'www/art/scene'/f"{r['key']}.jpg")
        w,h=im.size;x=(i%2)*480+8;y=i//2*134
        for j,focus in enumerate([50,r['declared']]):
            ratio=r['banner'][1]/r['banner'][0]
            hh=round(w*ratio);top=round((h-hh)*focus/100)
            cr=im.crop((0,top,w,top+hh)).resize((460,round(460*ratio)))
            out.paste(cr,(x,y+j*54))
        d.text((x,y+112),f"{r['key']}  50% -> {r['declared']}%",fill='white')
    out.save(root/f'{kind}-crop-review.jpg',quality=86)

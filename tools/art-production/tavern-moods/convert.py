#!/usr/bin/env python3
"""Convert selected original imagegen sources to scene banner format with reference JPEG quantization."""
from pathlib import Path
from PIL import Image,ImageOps,ImageDraw
import json,hashlib
R=Path(__file__).resolve().parent; ROOT=R.parents[2]; dest=ROOT/'www/art/scene'; ref=Image.open(dest/'tavern.jpg'); meta={}; modes=['rough','merry','quiet','sharp','old']
for m in modes:
 p=R/f'source/tavern-{m}.png'; fin=dest/f'tavern-{m}.jpg'; im=Image.open(p).convert('RGB');assert im.size==(2048,768)
 out=im.resize((1200,450),Image.Resampling.LANCZOS);out.save(fin,qtables=ref.quantization,subsampling=2,optimize=True,progressive=False)
 meta[m]={'source':str(p.relative_to(ROOT)),'sourceSHA256':hashlib.sha256(p.read_bytes()).hexdigest(),'sourceSize':im.size,'asset':str(fin.relative_to(ROOT)),'assetSHA256':hashlib.sha256(fin.read_bytes()).hexdigest(),'assetSize':out.size,'assetBytes':fin.stat().st_size}
(R/'conversion.json').write_text(json.dumps(meta,indent=2)+'\n')
canvas=Image.new('RGB',(960,186*5),'#171312');draw=ImageDraw.Draw(canvas)
for i,m in enumerate(modes):
 im=Image.open(dest/f'tavern-{m}.jpg');canvas.paste(im.resize((456,171)),(0,i*186));draw.text((3,i*186+172),m,fill='white')
 canvas.paste(ImageOps.fit(im,(300,118),Image.Resampling.LANCZOS),(540,i*186+25));draw.text((540,i*186+146),'300 x 118 cover crop',fill='white')
canvas.save(R/'review.jpg',quality=90)

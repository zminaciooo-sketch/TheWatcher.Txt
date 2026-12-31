"""Populate deliberately reusable identity-independent layers using identical v2 contract.
Only absent files copied; generated face, eye and base garment slots remain distinct.
Record exact source paths and hashes for every alias; git stores existing blobs once.
"""
import json,sys,hashlib,shutil
from pathlib import Path
src=Path(sys.argv[1]);dst=Path(sys.argv[2])
m=src/'m'; f=src/'f'
female_hf={'curtain','fringe','hime','messy','sidepart'}
female_hb={'long','wavy','twin','braid','cascade'}
reused={}
for x in sorted(m.rglob('*.png')):
 rel=x.relative_to(m);target=dst/rel
 if target.exists():continue
 t,name=rel.parts
 sex='m'
 if t=='hf' and rel.stem in female_hf:sex='f'
 elif t=='hb' and rel.stem in female_hb:sex='f'
 elif t=='brow' and rel.stem in {'arched','thin','straight'}:sex='f'
 elif t=='nose' and rel.stem in {'line','button'}:sex='f'
 elif t=='lips':sex='f'
 # Existing gear and neutral-compatible shoulders share their approved artwork.
 chosen=src/sex/rel
 assert chosen.is_file()
 target.parent.mkdir(parents=True,exist_ok=True);shutil.copyfile(chosen,target)
 reused[str(rel)]={'source':'part/v2/'+sex+'/'+str(rel),'sha256':hashlib.sha256(target.read_bytes()).hexdigest()}
Path(sys.argv[3]).write_text(json.dumps(reused,indent=2,sort_keys=True)+'\n')
print(f'{len(reused)} aliases, {len(list(dst.rglob("*.png")))} total')

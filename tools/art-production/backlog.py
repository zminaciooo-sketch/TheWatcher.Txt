"""Reconcile production backlog with the current art brief, generated slot report and actual manifest."""
from pathlib import Path
import json,re
root=Path(__file__).resolve().parents[2]
manifest=set(json.loads((root/'www/art/manifest.json').read_text()))
slots=(root/'reports/Art slots.md').read_text()
groups={}
def add(group,keys):
 groups.setdefault(group,set()).update(keys)
def pair(group,kind,names,tints=(),sexes='mf'):
 for s in sexes:
  for n in names:add(group,[f'part/v2/{s}/{kind}/{n}.png'])
  for n in tints:add(group,[f'part/v2/{s}/{kind}/{n}.tint.png'])
pair('1. Faces and eyes','face','sharp round square long'.split())
pair('1. Faces and eyes','eyes','round droopy narrow wide'.split(),'round droopy narrow wide'.split())
pair('2. Everyday outfits','fit','robe coat cloak rags gown'.split(),'robe coat cloak rags gown'.split())
pair('3. Distinct hair','hf','buzz slick spiky sidepart'.split(),sexes='m')
pair('3. Distinct hair','hf','fringe hime sidepart'.split(),sexes='f')
pair('3. Distinct hair','hb','bob ponytail braid bun mane'.split())
# Additional names in ART.md. Exclude already scheduled filenames, but retain current coverage.
for k,v in {'hb':'bob long wavy ponytail twin braid bun mane cascade','hf':'short messy sidepart curtain fringe swept spiky slick hime buzz','brow':'arched straight thick thin slashed','nose':'line button hook','beard':'stubble mustache goatee full','ears':'elf beast','mark':'scar cheekscar freckles mole tattoo warpaint rune blush','acc':'glasses monocle eyepatch blindfold mask earring','head':'circlet crown horns demonhorns halo hood hat headband hairpin','face':'oval','eyes':'sharp','fit':'tunic armor','lips':'neutral'}.items():pair('4. Remaining listed portrait layers',k,v.split())
pair('4. Remaining listed portrait layers','eyes',['sharp'],['sharp'])
pair('4. Remaining listed portrait layers','fit',['tunic','armor'],['tunic','armor'])
for match in re.finditer(r'^\| `((?:skill|item|fit|wpn|trk)/[^ `]+\.png)` \|',slots,re.M):
 f=match.group(1)
 if f.startswith('skill/'):add('5. Skill icons',[f])
 elif f.startswith('item/good-'):add('12. Trade goods icons',[f])
 elif f.startswith('item/'):add('6. Items and relics',[f])
 else:add('7. Worn gear',[f'part/v2/{s}/{f}' for s in 'mf'])
for match in re.finditer(r'^\| `(scene/(?:town|tavern)-[^ `]+\.jpg)` \|',slots,re.M):add('8. Town and tavern scene variations',[match.group(1)])
for match in re.finditer(r'^\| `(scene/(?:village|castle)-[^ `]+\.jpg)` \|',slots,re.M):add('9. Village and castle scene variations',[match.group(1)])
for match in re.finditer(r'^\| `(tree/[^ `]+\.png)` \|',slots,re.M):
 f=match.group(1);add('11. Ways of life boons' if f.split('/')[1].split('.')[0] in ('command','trade','shadow','crown','fellow') else '10. Elemental boons',[f])
for match in re.finditer(r'^\| `(map/[^ `]+\.(?:jpg|png))` \|',slots,re.M):add('13. World map artwork',[match.group(1)])
# D-50 third profile: every existing canonical v2 m/f filename has a matching neutral layer.
for f in manifest:
 if f.startswith(('part/v2/m/','part/v2/f/')) and f.endswith('.png'):add('14. Neutral portrait profile (D-50)',['part/v2/n/'+f.split('/',3)[3]])
groups=dict(sorted(groups.items(),key=lambda g:int(g[0].split('.')[0])))
seen=set()
md=['# Artwork production backlog','','Source of truth: latest HANDOFF.md, ART.md, reports/Portrait art brief.md, and generated reports/Art slots.md. Run this after rebuilding the manifest. Existing-file status is not a new artistic approval; review all new assets before checking them in.','','Do portrait batches 1→4, with the Batch 1 gallery gate, followed by skill/item/worn art by coverage and current handoff priorities. No duplicate generation, no renderer/gameplay changes without need.','','| Batch | Files present | Remaining |','|---|---:|---:|']
for g,ss in groups.items():
 ss.difference_update(seen);seen.update(ss)
 n=len(ss&manifest)
 md.append(f'| {g} | {n}/{len(ss)} | {len(ss)-n} |')
md+=['','## Exact registered filenames','']
for g,ss in groups.items():
 md.append('### '+g)
 for f in sorted(ss):md.append(f'- [{"x" if f in manifest else " "}] `{f}`')
 md.append('')
md+=['## Deferred or unregistered work','- Existing base title/scenes, map icons, troop cards and battle ground: already shipped per ART.md; distinct town/tavern scenes are assigned in batch 8, villages/castles in batch 9; new tree/goods/map batches are listed separately.','- Victory, defeat and captive banners: reserved; do not generate unless used.','- Element and synergy icon slots are reserved, not currently shown; see Art slots.md.','- Gate visual logical slots are tracked separately in reports/Art slots.md, not counted as duplicate portrait/item requirements. Animated combat families and exact named gate bosses use packed sheets, gifts may reuse skill icons. See reports/2D combat art and animation brief.md. Named-cast exact outfit/appearance and other unregistered world features still need concrete specifications. Map prepared files marked ready for wiring in the generated slot report are not claimed live.','- Optional tint masks beyond required iris and cloth pairs depend on the chosen art and renderer.','']
(root/'reports/Artwork production backlog.md').write_text('\n'.join(md))
print('Registered requirements:',len(seen),'present',len(seen&manifest))

"""SFX-2 authored cue recipes. Layered CC0 foley, not music or generated voices.
Every ID is a native event, a shared fallback, or a take of an existing cue.
"""
def expand(D,L,R,B,K,M,F):
 def put(n,*layers):
  assert n not in D,n
  D[n]=list(layers)
 def impact(material,weight='medium',take=0):return K(f'impact-sounds_impact{material}_{weight}_{take:03}')
 def sw(n=2):return B('swish_'+str(n))
 def swing(n=0):return R('battle/swing'+(str(n) if n>1 else ''))
 def metal(n=0):return R('inventory/metal-small'+str(n+1))
 def glass(n=0):return impact('Glass','medium',n)
 def bell(n=0):return impact('Bell','heavy',n)
 def zap(n=1):return K('digital-audio_zap'+str(n))
 def beast(n):return R('NPC/gutteral beast/mnstr'+str(n))
 def shade(n):return R('NPC/shade/shade'+str(n))
 def bubble(n=1):return R('inventory/bubble'+(str(n) if n>1 else ''))
 spell=R('battle/spell');magic=R('battle/magic1')
 fire='fs:fire'
 # Shared physical families: new source takes, not merely pitch-shifted duplicates.
 for i in range(3,6):
  j=i-3
  put(f'sword-{i}',L(swing((j+1)%3),.65),L(impact('Metal','medium',j+2),.9,.05+.02*j))
  put(f'dagger-{i}',L(sw(2+j),.65,0,1.4),L(impact('Metal','light',j+2),.7,.035,1.16))
  put(f'spear-{i}',L(swing(j),1,0,1.17),L(impact('Wood','medium',j+2),.65,.07,1.1))
  put(f'hammer-{i}',L(sw(2+j),.55,0,.7),L(impact('Metal','heavy',j),.85,.12,.78),L(impact('Wood','heavy',j+1),.6,.12,.83))
  put(f'axe-{i}',L(sw(2+j),.8,0,.86),L(K('rpg-audio_chop'),.8,.07,.87),L(impact('Wood','heavy',j+1),.5,.09))
  put(f'stone-step-{i}',L(K(f'impact-sounds_footstep_concrete_{[0,2,4][j]:03}')))
  put(f'step-{i}',L(K(f'impact-sounds_footstep_grass_{[0,2,4][j]:03}')))
  put(f'thud-{i}',L(impact('Soft','heavy',j+2),1,0,.91))
  put(f'fall-{i}',L(impact('Soft','medium',j+2),.85),L(R('inventory/chainmail2'),.42,.09,.9))
  put(f'monster-{i}',L(beast(i+6),1,0,.94))
 for i in range(2,5):
  j=i-2
  put(f'brute-{i}',L(R('NPC/giant/giant'+str(i)),1,0,.88),L(impact('Wood','heavy',j),.26,.04))
  put(f'shade-{i}',L(shade(i+5),.9,0,.93),L(magic,.32,.03,.65,True))
  put(f'maul-{i}',L(impact('Punch','heavy',j+2),.88,0,.85),L(R('NPC/beetle/bite-small'+str(i if i<4 else 3)),.3,.04,.86))
 for sex,action,ids in [('male','hurt',[1,2,4,5,6,7]),('male','effort',[0,2,4,5,6,7]),('female','hurt',[(1,2),(1,3),(2,1),(2,3),(3,1),(3,3)]),('female','effort',[(1,2),(1,3),(2,1),(2,2),(2,3),(3,3)])]:
  for n,a in enumerate(ids,3):
   source=M(('hurt' if action=='hurt' else 'attack')+str(a)) if sex=='male' else F(f'RPG Voice Starter Pack/Type {a[0]}/{"damaged" if action=="hurt" else "attack"}{a[1]}.wav')
   put(f'{sex}-{action}-{n}',L(source))
 # 16 actual weapons each get two specific takes. Long / short / flexible / projectile are distinguishable.
 wep={
 'saber':[(swing(2),1.2,[]),(sw(4),1.17,[])],
 'longsword':[(sw(2),.89,[]),(sw(3),.94,[])],
 'twin-daggers':[(swing(2),1.45,[L(sw(4),.65,.09,1.5)]),(swing(3),1.40,[L(swing(2),.7,.07,1.55)])],
 'iron-fan':[(K('rpg-audio_cloth2'),1.2,[L(sw(4),.75,.035,1.3)]),(K('rpg-audio_cloth3'),1.17,[L(swing(2),.8,.04,1.25)])],
 'spear':[(swing(3),1.3,[]),(sw(4),1.24,[])],
 'glaive':[(sw(2),.82,[L(sw(3),.65,.14,1)]),(swing(3),.89,[L(sw(4),.55,.16,1.05)])],
 'war-bow':[(B('Bow'),1,[L(K('rpg-audio_clothBelt'),.16,.025,1.3)]),(B('Bow'),.92,[L(K('rpg-audio_clothBelt2'),.2,.015)])],
 'staff':[(magic,.83,[L(sw(2),.25,.04,1.2)]),(spell,.72,[L(magic,.45,.07,1.1)])],
 'war-hammer':[(sw(2),.62,[L(R('inventory/chainmail1'),.3,.025,.75)]),(sw(3),.64,[L(sw(4),.5,.06,.69)])],
 'halberd':[(sw(4),.82,[L(swing(3),.5,.07,.93)]),(sw(2),.87,[L(swing(0),.55,.03,.94)])],
 'rapier':[(swing(2),1.6,[L(sw(3),.25,.03,1.4)]),(swing(3),1.5,[L(sw(4),.25,.04,1.35)])],
 'crossbow':[(K('rpg-audio_metalLatch'),1.35,[L(B('Bow'),.85,.055,1.2)]),(K('rpg-audio_metalClick'),1,[L(B('Bow'),.88,.045,1.12)])],
 'throwing-knives':[(sw(4),1.55,[L(K('rpg-audio_drawKnife2'),.28,0,1.4)]),(swing(2),1.55,[L(K('rpg-audio_drawKnife3'),.3,0,1.3)])],
 'wand':[(spell,1.35,[L(zap(2),.25,.025,1.3)]),(magic,1.42,[L(zap(1),.25,.04,1.27)])],
 'greataxe':[(sw(3),.68,[L(swing(0),.56,.04,.72)]),(sw(4),.72,[L(sw(2),.48,.06,.73)])],
 'chain-whip':[(R('inventory/chainmail2'),1.4,[L(sw(4),.85,.08,1.4)]),(R('inventory/chainmail1'),1.52,[L(swing(3),.9,.09,1.5)])]}
 for n,variants in wep.items():
  for i,(src,rate,tail) in enumerate(variants,1):put(f'swing.{n}-{i}',L(src,1,0,rate),*tail)
 # Field formations have separate contact textures; no duplicate copies of gate swings.
 for role,sources in {
 'inf.sword':[('Metal','medium',0),('Metal','medium',4)],
 'spr.spear':[('Wood','medium',0),('Metal','light',3)],
 'cav.sword':[('Metal','heavy',1),('Wood','heavy',3)],
 'arc.sword':[('Metal','light',4),('Wood','light',1)],
 'mag.sword':[('Metal','light',2),('Wood','light',4)]}.items():
  for i,(mat,weight,take) in enumerate(sources,1):put(f'wpn.{role}-{i}',L(sw(i+2),.55,0,1.1 if role.startswith('arc') else .9),L(impact(mat,weight,take),1,.08))
 # Two variations of each elemental palette; these also serve actual passive gate gifts.
 palette={
 'fire':[(fire,1.13),(fire,.91)], 'light':[(zap(1),1.3),(zap(2),1.05)],
 'wind':[(sw(2),.82),(sw(4),.8)],'div':[(bell(0),1.16),(bell(3),1.06)],
 'ice':[(glass(2),1.08),(impact('Glass','light',3),.86)],
 'steel':[(impact('Metal','medium',3),1),(R('battle/sword-unsheathe4'),1)],
 'poison':[(bubble(2),.85),(bubble(3),.92)],'chaos':[(shade(8),.9),(magic,.71)],
 'ward':[(spell,.87),(bell(2),1.2)]}
 for el,tones in palette.items():
  for i,(src,rate) in enumerate(tones,2):put(f'{el}-{i}',L(src,.92,0,rate,el=='chaos' and i==3),L(tones[3-i][0] if i==2 else tones[0][0],.48,.10,1.06))
 # Hand-directed active skill cues: each has its own meaningful envelope and secondary texture.
 # Slot family must match WWSound.skill (including off-tree fallback skills).
 skill={
 'fire':{'ember':(fire,1.55,magic,.14),'burn':(fire,.77,fire,.24),'kindle':(fire,1.13,bell(2),.18),'cauter':(fire,1.38,spell,.12),'sun':(fire,.79,bell(3),.23),'phoenix':(fire,.72,spell,.32)},
 'light':{'storm':(zap(1),.86,impact('Metal','heavy',3),.055),'static':(zap(2),1.35,zap(1),.11),'chain':(zap(1),1.1,zap(2),.12),'spark':(zap(2),1.5,glass(1),.08),'judg':(zap(1),.71,impact('Wood','heavy',4),.12),'surge':(zap(2),.8,zap(1),.20)},
 'wind':{'slash':(sw(4),1.30,impact('Metal','light',1),.06),'veil':(sw(2),.9,sw(3),.14),'step':(sw(4),1.6,K('rpg-audio_cloth4'),.03),'gale':(sw(3),.83,sw(2),.16),'tempest':(sw(2),.64,sw(4),.22),'eye':(sw(3),.67,spell,.24)},
 'div':{'smite':(bell(0),1.2,impact('Metal','heavy',3),.07),'mend':(spell,1.13,bell(2),.13),'rlance':(bell(1),1.5,magic,.08),'ward':(bell(3),.9,spell,.14),'wrath':(bell(4),.73,fire,.21),'aegis':(spell,.76,bell(4),.30)},
 'ice':{'frost':(impact('Glass','light',1),1.22,glass(0),.06),'rime':(glass(4),1.05,spell,.08),'blizz':(sw(2),.68,glass(2),.19),'mirror':(glass(3),.9,glass(4),.10),'zero':(impact('Glass','heavy',0),.73,glass(2),.26),'winter':(sw(3),.68,impact('Glass','heavy',3),.31)},
 'steel':{'memory':(R('battle/sword-unsheathe5'),.88,impact('Metal','medium',3),.13),'rally':(R('inventory/chainmail1'),.88,'fs:horn',.1),'whirl':(sw(2),.95,sw(4),.14),'drum':(impact('Wood','heavy',2),.74,impact('Wood','heavy',3),.20),'thousand':(sw(4),1.4,sw(3),.07),'glory':('fs:horn',1.08,R('inventory/chainmail2'),.12),
 'mark':(K('rpg-audio_drawKnife3'),1.05,sw(4),.05),'exec':(sw(2),.78,impact('Metal','heavy',4),.13),'volley':(B('Bow'),1.2,B('Bow'),.065),'grave':(shade(13),.79,impact('Wood','heavy',1),.13)},
 'poison':{'venom':(swing(2),1.22,bubble(3),.07),'antid':(R('inventory/bottle'),1.05,bubble(2),.08),'miasma':(bubble(3),.66,sw(2),.16),'smoke':(sw(3),.85,bubble(2),.09),'tide':(bubble(1),.66,bubble(3),.28),'plague':(bubble(3),.73,shade(11),.28)},
 'chaos':{'drain':(shade(8),1.01,spell,.19),'frenzy':(beast(8),1.27,impact('Metal','medium',1),.12),'hex':(shade(12),1.12,magic,.08),'pact':(shade(9),.93,bell(0),.2),'unmake':(shade(14),.71,impact('Glass','heavy',2),.23),'rebirth':(magic,.76,spell,.35)},
 'ward':{'iron':(R('inventory/chainmail2'),.91,impact('Metal','medium',1),.075),'mist':(sw(2),.84,spell,.10)}}
 for el,ids in skill.items():
  for name,(s,r,t,delay) in ids.items():
   layers=[L(s,.86,0,r),L(t,.7,delay,1.01)]
   if name in ['chain','thousand','volley','tempest']:layers+=[L(t,.55,delay*2.15,1.22)]
   if name=='drum':layers += [L(impact('Wood','heavy',4),.76,.39,.71)]
   put(f'skill.{el}.{name}',*layers)
 # Synergies: element A + element B + low physical burst. Named combinations remain recognisable.
 pair_names=['fire+light','fire+wind','div+fire','fire+ice','fire+steel','fire+poison','chaos+fire','light+wind','div+light','ice+light','light+steel','light+poison','chaos+light','div+wind','ice+wind','steel+wind','poison+wind','chaos+wind','div+ice','div+steel','div+poison','chaos+div','ice+steel','ice+poison','chaos+ice','poison+steel','chaos+steel','chaos+poison']
 for pair in pair_names:
  a,b=pair.split('+')
  s,r=palette[a][0];t,q=palette[b][1]
  put('syn.'+pair,L(s,.85,0,r*.91),L(t,.87,.115,q*.93),L(impact('Wood','heavy',2),.32,.16,.78))
 # Unique boss and named character signatures guided by actual descriptions and native telegraph patterns.
 sig={
 'portcullis':('area',R('inventory/chainmail2'),.7,impact('Metal','heavy',4),.22),
 'antler':('rush',beast(10),.9,impact('Wood','heavy',3),.21),
 'lastverse':('area',shade(6),.82,bell(3),.21),
 'lightsout':('area',sw(3),.67,glass(4),.15),
 'brine':('area',bubble(3),.7,sw(2),.19),
 'toground':('rush',R('NPC/misc/wolfman'),1.05,sw(4),.14),
 'oathiron':('area',R('battle/sword-unsheathe4'),.72,impact('Metal','heavy',0),.24),
 'secondself':('rush',shade(13),.9,shade(11),.26),
 'flies':('mend',shade(15),.9,bubble(3),.21),
 'everyeye':('area',R('NPC/beetle/bite-small2'),.87,B('Bow'),.12),
 'shatter':('area',glass(0),.8,impact('Glass','heavy',4),.27),
 'planting':('area',impact('Wood','light',2),.64,impact('Wood','heavy',4),.33),
 'footfall':('area',R('NPC/giant/giant5'),.75,impact('Wood','heavy',1),.29),
 'undertow':('pull',bubble(1),.61,sw(3),.21),
 'breathin':('mend',shade(14),.63,impact('Wood','heavy',0),.32),
 'oathbound':('rush',R('inventory/chainmail1'),.72,sw(2),.17),
 'galelost':('area',sw(2),.78,sw(4),.16),
 'bowshadow':('area',B('Bow'),.79,B('Bow'),.14),
 'archmage':('area',magic,.78,zap(2),.18),
 'castellan':('area',R('inventory/chainmail2'),.78,impact('Metal','heavy',2),.16),
 'graveless':('pull',shade(9),.7,bell(4),.21),
 'firstsmith':('area',fire,.67,impact('Metal','heavy',3),.31),
 'oru':('area',K('rpg-audio_creak3'),.76,K('rpg-audio_doorClose_3'),.23),
 'selvane':('rush',shade(7),1.1,sw(3),.22),
 'watcher':('mend',shade(10),.64,bell(2),.29),
 'aldric':('area',R('battle/sword-unsheathe5'),.85,bell(0),.19),
 'ysolde':('rush',sw(4),1.2,sw(3),.13),
 'garrick':('rush',sw(2),1.12,R('inventory/chainmail1'),.15),
 'veyra':('area',fire,.78,glass(1),.23),
 'kael':('area',fire,1.04,sw(2),.17),
 'hyerin':('area',bell(3),1.17,spell,.2),
 'rurik':('rush','fs:horn',1.28,impact('Wood','heavy',3),.21),
 'corvin':('rush',sw(4),1.4,shade(5),.11),
 'jaeho':('area',impact('Wood','heavy',1),.74,impact('Wood','heavy',4),.26),
 'matthias':('area',bell(4),.86,spell,.23),
 'liora':('mend',spell,.83,bell(1),.26),
 'dorian':('area',shade(12),.76,impact('Wood','heavy',2),.22),
 'vesna':('pull',bell(2),.69,bubble(3),.23),
 'ravenna':('area',K('rpg-audio_drawKnife2'),1.05,impact('Metal','light',4),.16),
 'cassian':('area',sw(4),1.35,swing(2),.10),
 'lucan':('rush',sw(3),1.26,sw(4),.18),
 'bastien':('area',impact('Wood','heavy',3),.67,impact('Metal','heavy',1),.34),
 'kestrel':('area',K('rpg-audio_metalLatch'),.92,impact('Wood','light',3),.14),
 'c_sword':('area',sw(2),1.02,sw(3),.12),
 'c_mage':('area',magic,.85,fire,.16),
 'c_rogue':('rush',sw(4),1.52,sw(3),.09),
 'c_priest':('area',bell(1),1.05,spell,.18),
 'c_monk':('area',impact('Wood','heavy',0),.78,impact('Punch','heavy',1),.17),
 'c_hunter':('area',B('Bow'),1.12,B('Bow'),.17),
 'c_noble':('area',R('inventory/chainmail1'),1.04,sw(2),.15),
 'c_scholar':('area',magic,1.2,zap(2),.14),
 'c_smith':('area',impact('Metal','heavy',2),.92,impact('Metal','heavy',3),.25),
 'c_farmer':('rush',impact('Wood','medium',0),.75,sw(3),.18),
 'c_any':('rush',sw(2),.93,impact('Wood','medium',3),.20)}
 for n,(fam,s,r,t,delay) in sig.items():
  layers=[L(s,.88,0,r),L(t,.77,delay,1.04)]
  if n in ['antler','oathbound','ysolde','rurik','everyeye','bowshadow','cassian','c_hunter','c_farmer','c_any']:layers.append(L(t,.62,delay*2.2,.94))
  put(f'sig.{fam}.{n}',*layers)
 # Service and landmark foley; one shot on actual action, not an always-on loop.
 towns={
 'smith':[(impact('Metal','heavy',4),R('inventory/metal-ringing')),(impact('Metal','medium',3),impact('Metal','heavy',2))],
 'herb':[(R('inventory/bottle'),bubble(2)),(R('inventory/bottle'),bubble(3))],
 'book':[(K('rpg-audio_bookOpen'),K('rpg-audio_bookFlip3')),(K('rpg-audio_bookFlip1'),K('rpg-audio_bookClose'))],
 'charm':[(R('inventory/beads'),bell(2)),(R('inventory/beads'),R('inventory/metal-ringing'))],
 'grain':[(R('inventory/cloth-heavy'),impact('Soft','medium',4)),(K('rpg-audio_cloth3'),impact('Soft','heavy',3))],
 'salt':[(R('inventory/cloth'),K('rpg-audio_handleCoins')),(R('inventory/wood-small'),R('inventory/coin3'))],
 'loom':[(K('rpg-audio_cloth2'),K('rpg-audio_cloth4')),(R('inventory/cloth'),K('rpg-audio_cloth3'))]}
 for n,vs in towns.items():
  for i,(a,b) in enumerate(vs,1):put(f'town.{n}-{i}',L(a,.86),L(b,.76,.14))
 for n,a,b in [('gate.open',K('rpg-audio_doorOpen_2'),shade(11)),('gate.close',K('rpg-audio_doorClose_4'),bell(0)),('gate.lord',R('NPC/giant/giant4'),impact('Wood','heavy',0)),('duel.open',R('battle/sword-unsheathe5'),bell(3))]:
  put(n,L(a,.88,0,.85),L(b,.67,.17,.9))
 for k,a,b in [('grunt',beast(3),beast(5)),('fast',beast(7),beast(9)),('brute',R('NPC/ogre/ogre3'),R('NPC/ogre/ogre5')),('spit',bubble(3),R('NPC/beetle/bite-small3')),('dash',sw(3),sw(4)),('elite',R('NPC/giant/giant1'),R('NPC/giant/giant3'))]:
  for i,src in enumerate([a,b],1):put(f'beast.gate.{k}-{i}',L(src,1,0,.87 if k in ['brute','elite'] else 1.12))

"""Settlement services: once per actual successful native village/castle action.
Layered CC0 foley, not background music. Recipes deliberately avoid duplicate files.
"""
def settlements(D,L,R,B,K):
 def put(n,*layers):
  assert n not in D,n
  D[n]=list(layers)
 def k(s):return K('rpg-audio_'+s)
 def i(mat,w,n):return K(f'impact-sounds_impact{mat}_{w}_{n:03}')
 # Two layers per short service cue.
 d={
 'village.orchard':(k('creak2'),.88,i('Wood','medium',3),.20),
 'village.sheep':(k('cloth3'),.93,K('impact-sounds_footstep_grass_002'),.14),
 'village.bees':(R('inventory/bottle'),.91,R('inventory/bubble2'),.10),
 'village.river':(i('Wood','light',2),.73,R('inventory/bubble3'),.13),
 'village.charcoal':('fs:fire',1.45,i('Wood','light',1),.10),
 'village.shrine':(R('inventory/beads'),1.08,i('Bell','heavy',3),.12),
 'village.horses':(k('metalPot2'),.80,i('Wood','medium',2),.09),
 'village.hops':(k('creak1'),.91,i('Wood','heavy',3),.15),
 'castle.yard':(B('swish_3'),1.03,i('Wood','medium',1),.10),
 'castle.armoury':(R('inventory/chainmail2'),.88,i('Metal','medium',2),.13),
 'castle.table':(k('metalPot3'),1.05,R('inventory/wood-small'),.17),
 'castle.chapel':(i('Bell','heavy',4),.84,R('inventory/beads'),.21),
 'castle.stables':(k('beltHandle2'),.88,i('Metal','light',2),.15),
 'castle.watch':(K('impact-sounds_footstep_concrete_002'),.92,k('creak3'),.13)}
 for name,(a,r,b,t) in d.items():put('town.'+name,L(a,.88,0,r),L(b,.70,t,1.02))

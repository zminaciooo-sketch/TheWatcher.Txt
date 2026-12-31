# Sound effect slots (D-24)

Current SFX-4: **378 files**, 3,219,606 runtime bytes, 200 distinct CC0 inputs. SFX-4 adds two native Rally treatments, preserving all 376 previous clips. See SOUND.md and www/snd/provenance.json. Tables below retain family fallbacks; exact skill/signature/weapon slot files now take precedence.

## Actual arena weapon routing

| Weapon | Sample cue | Native playback |
|---|---|---|
| Saber | sword-swing | yes |
| Longsword | sword-swing | yes |
| Twin Daggers | dagger-swing | yes |
| Iron Fan | fan | yes |
| Spear | spear-swing | yes |
| Glaive | spear-swing | yes |
| War Bow | bow | yes |
| Staff | staff | yes |
| War Hammer | heavy-swing | yes |
| Halberd | spear-swing | yes |
| Rapier | spear-swing | yes |
| Crossbow | crossbow | yes |
| Throwing Knives | thrower | yes |
| Wand | wand | yes |
| Greataxe | axe-swing | yes |
| Chain Whip | whip | yes |

## Active skills

| ID | Audio family |
|---|---|
| aegis | div |
| antid | poison |
| blizz | ice |
| burn | fire |
| cauter | fire |
| chain | light |
| drain | chaos |
| drum | steel |
| ember | fire |
| exec | steel |
| eye | wind |
| frenzy | chaos |
| frost | ice |
| gale | wind |
| glory | steel |
| grave | steel |
| hex | chaos |
| iron | ward |
| judg | light |
| kindle | fire |
| mark | steel |
| memory | steel |
| mend | div |
| miasma | poison |
| mirror | ice |
| mist | ward |
| pact | chaos |
| phoenix | fire |
| plague | poison |
| rally | steel |
| rebirth | chaos |
| rime | ice |
| rlance | div |
| slash | wind |
| smite | div |
| smoke | poison |
| spark | light |
| static | light |
| step | wind |
| storm | light |
| sun | fire |
| surge | light |
| tempest | wind |
| thousand | steel |
| tide | poison |
| unmake | chaos |
| veil | wind |
| venom | poison |
| volley | steel |
| ward | div |
| whirl | steel |
| winter | ice |
| wrath | div |
| zero | ice |

## Signature skills

| ID | Audio family |
|---|---|
| aldric | sig-area |
| antler | sig-rush |
| archmage | sig-area |
| bastien | sig-area |
| bowshadow | sig-area |
| breathin | sig-mend |
| brine | sig-area |
| c_any | sig-rush |
| c_farmer | sig-rush |
| c_hunter | sig-area |
| c_mage | sig-area |
| c_monk | sig-area |
| c_noble | sig-area |
| c_priest | sig-area |
| c_rogue | sig-rush |
| c_scholar | sig-area |
| c_smith | sig-area |
| c_sword | sig-area |
| cassian | sig-area |
| castellan | sig-area |
| corvin | sig-rush |
| dorian | sig-area |
| everyeye | sig-area |
| firstsmith | sig-area |
| flies | sig-mend |
| footfall | sig-area |
| galelost | sig-area |
| garrick | sig-rush |
| graveless | sig-pull |
| hyerin | sig-area |
| jaeho | sig-area |
| kael | sig-area |
| kestrel | sig-area |
| lastverse | sig-area |
| lightsout | sig-area |
| liora | sig-mend |
| lucan | sig-rush |
| matthias | sig-area |
| oathbound | sig-rush |
| oathiron | sig-area |
| oru | sig-area |
| planting | sig-area |
| portcullis | sig-area |
| ravenna | sig-area |
| rurik | sig-rush |
| secondself | sig-rush |
| selvane | sig-rush |
| shatter | sig-area |
| toground | sig-rush |
| undertow | sig-pull |
| vesna | sig-pull |
| veyra | sig-area |
| watcher | sig-mend |
| ysolde | sig-rush |

## Additional sound groups

- Field weapon/creature types, ranged impacts and signature casts; generic field troops share category cues.
- Gate companions (shot/blast/ward), storm, nova, impact, heart, shards, footsteps, coins, chest latch, lord and duel slip.
- Character hurt and effort: non-verbal male/female variants; neutral hit fallback.
- Legacy UI/system/hero cues all mapped (synthetic fallback when samples not ready or unavailable).

## SFX-2 exact event coverage

| Native slot | Coverage |
|---|---:|
| `swing.<weapon>` | 16/16 weapons; two takes each |
| `skill.<element>.<id>` | 54/54 active skills |
| `sig.<family>.<id>` | 54/54 signatures incl. 15 gate lords |
| `syn.<sorted pair>` | 28/28 automatic bursts |
| `town.<trade>` | 7/7 service actions; two takes each |
| `town.village.<kind>` | 8/8 native livelihood services |
| `town.castle.<kind>` | 6/6 native castle services; failed chance retains bad |
| `beast.gate.<kind>` | six native base enemies; two takes each |
| `wpn.<type>.<family>` | ten formation-specific takes |
| `voice.<sex>.<action>` | 4 families × eight takes |
| `gate.open/close/lord`, `duel.open` | 4 distinct scene cues |

No known assigned exact event is missing. Ambience loops are not implemented; mix on physical Android, distinct new director events and further ambience are possible follow-ups. No new game state or soundtrack modifications.

## SFX-4 native field Rally

| Slot | Takes | Native event |
|---|---:|---|
| `battle.rally` | 2 | once-per-battle successful Rally; duplicate / blocked / bot muted |

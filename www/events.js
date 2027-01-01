'use strict';
/* Scenes. The same format is used by imported packs (packs cannot use the c: condition). */
const EV=[
{id:'awake',only:1,title:`[You have awakened]`,text:`A pane of light opens where no light should be. The clerk testing your talent stops writing. "That can't be the rank," she says, and reaches slowly for the alarm bell.`,choices:[
 {t:`Smile and ask her to keep a secret`,check:{stat:'cha',dc:8},ok:{text:`She lowers her hand. "I never saw you." You leave with a common card and an uncommon ally.`,fx:{karma:5,wit:3}},bad:{text:`She rings it anyway. You are three streets away before the guards arrive, and your face is on a poster by dusk.`,fx:{fame:10,agi:3}}},
 {t:`Let the bell ring. Let them all see`,ok:{text:`By nightfall every guild in the city knows your name. Some send flowers. One sends a knife with a ribbon on it.`,fx:{fame:18,cha:3,follow:{id:'knife',in:3}}}},
 {t:`Break the testing stone`,check:{stat:'str',dc:10},ok:{text:`It cracks clean in half. Officially, there was a malfunction.`,fx:{str:4,karma:-3}},bad:{text:`You break two fingers. The stone is fine. The clerk, laughing too hard to ring anything, lets you go.`,fx:{hp:-15,luck:4}}}]},
{id:'knife',only:1,who:'enemy',title:`A knife with a ribbon`,text:`The ribbon was from {who}. {They} are waiting in your room, sitting on your bed, eating your bread. "I wanted to see if you'd be worth the trouble."`,choices:[
 {t:`Offer {them} the butter`,check:{stat:'cha',dc:18},ok:{text:`{Who} laughs, caught off guard. Nobody dies tonight.`,fx:{bond:45,owe:1}},bad:{text:`"Pity," {they} say, and move.`,fx:{fight:1}}},
 {t:`Close the door behind you`,ok:{text:`You turn the key. {Who} stands up, smiling.`,fx:{fight:1}}}]},
{id:'child',tier:[1,3],title:`The thief by the well`,text:`A hungry child has your purse in one hand and a rusted nail in the other, pointed at you. The town guard has seen it too.`,choices:[
 {t:`Tell the guard it was a gift`,ok:{text:`The child stares at you as if memorising your face.`,fx:{gold:-20,karma:10,spawn:'child',bond:40,follow:{id:'childback',in:36}}}},
 {t:`Take the purse back and walk away`,ok:{text:`You hear the guard's boots behind you. You do not turn around.`,fx:{karma:-8,spawn:'child',bond:-50,follow:{id:'childfoe',in:36}}}},
 {t:`Teach the child to steal properly`,check:{stat:'agi',dc:14},ok:{text:`By evening you are both richer and the guard has lost his belt.`,fx:{gold:40,agi:3,spawn:'child',bond:55,follow:{id:'childback',in:36}}},bad:{text:`The lesson becomes a chase. The child escapes. You pay the fine.`,fx:{gold:-30,hp:-10,luck:2}}}]},
{id:'childback',only:1,title:`A debt from the well`,text:`A grown stranger kneels in your doorway and sets down a rusted nail. {Who}. "You lied for me once. I have spent nine years becoming useful."`,choices:[
 {t:`Take {them} as a companion`,ok:{text:`{They} do not smile often. {They} are smiling now.`,fx:{bond:40,owe:2,join:1,party:1,fame:8}}},
 {t:`Tell {them} to go and live freely`,ok:{text:`{They} leave the nail on your table. You keep it.`,fx:{bond:20,owe:3,karma:12}}}]},
{id:'childfoe',only:1,title:`The nail`,text:`Your guards are asleep and will not wake. {Who} rolls a rusted nail between two fingers. "You won't remember me. That's the part I hated most."`,choices:[
 {t:`"I remember the well."`,check:{stat:'cha',dc:40},ok:{text:`The nail stops turning. {They} cry, furious about it, and you sit together until morning.`,fx:{bond:80,karma:10,owe:1}},bad:{text:`"Then you knew," {they} say, "and it was still nothing to you."`,fx:{fight:1}}},
 {t:`Draw your weapon`,ok:{text:`So be it.`,fx:{fight:1}}}]},
{id:'gate',tier:[1,2],title:`The unranked gate`,text:`A tear in the air hums at the edge of the Bonewood. The guild has marked it harmless. The birds have marked it otherwise.`,choices:[
 {t:`Go in alone`,check:{stat:'agi',dc:18},ok:{text:`It was never harmless. You come out at dawn with a core the size of a fist and no witnesses.`,fx:{gold:90,mag:5,str:3,item:1}},bad:{text:`You come out at dawn. That is the kindest thing to be said about it.`,fx:{hp:-35,mag:5}}},
 {t:`Sell its location`,ok:{text:`The party that bought the map never returns. Their families ask who sold it.`,fx:{gold:120,karma:-15}}},
 {t:`Warn the village`,ok:{text:`They leave grumbling. On the third night the gate bursts and finds only empty houses.`,fx:{fame:14,karma:15,threat:-4}}}]},
{id:'guild',tier:[1,2],title:`Three contracts`,text:`A guild agent lays three contracts on the table. The first is generous, the second is honest, and the third is blank.`,choices:[
 {t:`Sign the generous one`,ok:{text:`You read the last page a week later. You belong to them for a year. They do pay well.`,fx:{gold:160,str:4,karma:-3}}},
 {t:`Sign the honest one`,ok:{text:`Hard work, fair shares, and a captain who learns everyone's name.`,fx:{gold:50,fame:12,str:3,agi:3}}},
 {t:`Write your own terms`,check:{stat:'wit',dc:20},ok:{text:`The agent reads it twice, swallows, and signs.`,fx:{gold:110,fame:16,wit:4}},bad:{text:`"Ambitious," the agent says, and takes all three away.`,fx:{wit:3}}}]},
{id:'mentor',tier:[1,2],who:'strong',title:`Someone worth learning from`,text:`{Who} watches you train and finally sighs. "You have a god's gift and a farmer's footwork. It is painful to look at."`,choices:[
 {t:`Bow and ask to be taught`,ok:{text:`{They} are merciless. In a month you can barely lift your arms. In two, others can barely follow them.`,fx:{str:6,agi:6,bond:25,learn:1}}},
 {t:`Challenge {them}`,check:{stat:'str',dc:35},ok:{text:`You land one clean hit. {Who} touches the bruise, grinning.`,fx:{fame:15,str:5,bond:30}},bad:{text:`You wake up looking at the sky. {They} have left you a salve and a list of corrections.`,fx:{hp:-20,agi:5,bond:10}}}]},
{id:'spark',adult:1,who:'single',title:`Rain on the balcony`,text:`The feast is too loud, so you both ended up out here. {Who} says something quiet about never being asked what {they} want. Then {they} look at you a little too long.`,choices:[
 {t:`"What do you want?"`,check:{stat:'cha',dc:18},ok:{text:`{They} answer without words. In the morning the rain has stopped, and neither of you is in a hurry to leave.`,fx:{bond:50,love:1,emo:{love:30,joy:25}}},bad:{text:`The door opens, someone calls, and the moment folds itself away.`,fx:{bond:10}}},
 {t:`Give {them} your coat and go inside`,ok:{text:`{They} keep the coat.`,fx:{bond:20,karma:3}}},
 {t:`Use the moment to learn {their} secrets`,check:{stat:'wit',dc:20},ok:{text:`You learn three things that could ruin {them}. {They} realise it a second too late.`,fx:{bond:-35,wit:4,gold:60,karma:-10}},bad:{text:`"Is that all this was?" {They} pour the wine over the rail.`,fx:{bond:-40}}}]},
{id:'lovers',adult:1,who:'lover',/* DT21-R05: not asked of someone already married to you */c:m=>!adults().some(x=>rel(m,x).t==='spouse'),title:`The question at breakfast`,text:`{Who} has been quiet all morning. "Everyone near you ends up in a song or a grave," {they} say. "Which am I?"`,choices:[
 {t:`Ask {them} to marry you`,ok:{text:`"Idiot," {they} say. "Yes." The bells carry to the next valley.`,fx:{marry:1,emo:{joy:40},bond:30}}},
 {t:`Promise nothing`,ok:{text:`{They} nod, as if you had confirmed something, already pouring the tea.`,fx:{bond:-25,emo:{grief:25}}}},
 {t:`Train {them} until neither can happen`,ok:{text:`{They} are better at it than you expected, and far too fond of winning.`,fx:{bond:15,str:4,buff:12}}}]},
{id:'friendask',who:'friend',title:`A favor, no questions`,text:`{Who} arrives at midnight with blood on both sleeves. "I need you to say I was here all evening."`,choices:[
 {t:`Lie for {them}`,check:{stat:'cha',dc:22},ok:{text:`The magistrate believes you. {Who} will not forget it.`,fx:{owe:2,bond:20,karma:-4}},bad:{text:`The story falls apart by noon. You are both fined, and somehow closer for it.`,fx:{owe:1,gold:-60,bond:15}}},
 {t:`Ask whose blood it is`,ok:{text:`{They} tell you. You wish you had not asked, and help {them} wash anyway.`,fx:{owe:1,wit:3,bond:10}}},
 {t:`Turn {them} in`,ok:{text:`{They} do not resist. {They} look at you until the cart turns the corner.`,fx:{bond:-90,fame:10,gold:80,follow:{id:'betrayed',in:16}}}}]},
{id:'betrayed',only:1,title:`Four years is not long`,text:`{Who} is thinner. {They} have brought six people who owe {them} favors from prison. "I practised forgiving you," {they} say. "I was never any good at it."`,choices:[
 {t:`Face {them} alone`,ok:{text:`{They} wave the others back. This part is personal.`,fx:{fight:1}}},
 {t:`Kneel and accept judgement`,check:{stat:'luck',dc:22},ok:{text:`The blade stops at your neck. It costs {them} something to lower it.`,fx:{bond:60,karma:15}},bad:{text:`It does not stop soon enough.`,fx:{hp:-55,bond:30}}}]},
{id:'spared_friend',only:1,title:`The one you spared`,text:`{Who} has crossed half the realm to find you. "You had me beaten and you let me stand up again. I have been trying to deserve it."`,choices:[
 {t:`"Then stand with me"`,ok:{text:`{They} take the place at your left, the side you leave open when you strike.`,fx:{bond:70,owe:2,join:1,party:1}}},
 {t:`"You already do"`,ok:{text:`You talk until the fire is out. {Who} leaves lighter than before.`,fx:{bond:60,owe:1,karma:8}}}]},
{id:'spared_foe',only:1,title:`The one you spared`,text:`{Who} stands in the ash of your storehouse. "You left me alive so I could feel it. I felt it. Every day."`,choices:[
 {t:`Finish what you started`,ok:{text:`Neither of you is the person from that first fight.`,fx:{fight:1}}},
 {t:`Pay for what you did`,ok:{text:`You name a sum that hurts. {They} take it, hating that it helps.`,fx:{gold:-150,bond:45,karma:8}}}]},
{id:'auction',tier:[2,4],title:`The masked auction`,text:`Lot nine is a sealed cage. The auctioneer calls it "a beast of rare blood". Behind the bars, someone is counting quietly to stay calm.`,choices:[
 {t:`Buy the cage, open it, hand over the key`,ok:{text:`The room goes silent. The stranger steps out, takes your arm like nobility, and walks out beside you.`,fx:{gold:-120,karma:18,spawn:'exile',bond:65,owe:2,fame:10}}},
 {t:`Burn the auction house`,check:{stat:'mag',dc:26},ok:{text:`Forty cages, forty open doors. The masks melt very quickly.`,fx:{fame:30,karma:12,mag:6,threat:-3}},bad:{text:`The wards hold. You escape through a window you had not planned on using.`,fx:{hp:-35,fame:14}}},
 {t:`Bid on lot ten instead`,ok:{text:`Lot ten is a weapon that hums. You sleep badly for a month.`,fx:{gold:-100,item:2,karma:-14}}}]},
{id:'song',tier:[2,3],title:`They got the song wrong`,text:`A bard in Greywater is singing about you. In this version you are taller, crueller, and have killed a man who is currently standing beside you ordering soup.`,choices:[
 {t:`Join in on the chorus`,ok:{text:`By closing time the song has six new verses, most of them unrepeatable.`,fx:{fame:22,cha:4}}},
 {t:`Pay for a kinder version`,ok:{text:`The kinder version is less catchy, but children sing it.`,fx:{gold:-50,fame:14,karma:8}}},
 {t:`Tell the bard the crueller one is true`,ok:{text:`The room empties. Your reputation has never been better or worse.`,fx:{fame:26,karma:-12}}}]},
{id:'spy',tier:[2,4],who:'any',title:`The second set of books`,text:`You find proof that {who} has been selling your movements to the Hollow Court. {They} do not know that you know.`,choices:[
 {t:`Feed {them} false plans`,check:{stat:'wit',dc:28},ok:{text:`An ambush lands on an empty road. You are waiting behind it.`,fx:{wit:6,gold:100,fame:12}},bad:{text:`{They} see through it within the week, and vanish.`,fx:{bond:-50,hp:-15}}},
 {t:`Ask {them} why`,ok:{text:`A sister, a debt, a locked room. It is a small story, and it is true. You pay the debt.`,fx:{gold:-90,bond:70,owe:2}}},
 {t:`Make an example of {them}`,ok:{text:`The execution is quick and public. Nobody sells your secrets again. Nobody tells you any, either.`,fx:{kill:1,karma:-25,fame:15}}}]},
{id:'council',tier:[3,5],title:`The empty chair`,text:`The rulers have left one chair empty at their table. It is lower than the others by the width of a hand.`,choices:[
 {t:`Sit, and say nothing about it`,check:{stat:'wit',dc:28},ok:{text:`By the second hour they are leaning down to hear you. By the third, they are asking.`,fx:{fame:25,cha:6}},bad:{text:`You learn that patience can also be mistaken for permission.`,fx:{fame:-8,wit:5}}},
 {t:`Stand the whole meeting`,ok:{text:`It is a long meeting. They tire of looking up.`,fx:{fame:20,str:4}}},
 {t:`Cut the legs off every chair`,check:{stat:'str',dc:30},ok:{text:`One swing. Five rulers, all the same height at last.`,fx:{fame:40,karma:-6,war:1}},bad:{text:`You get through two chairs. It is the thought that offends.`,fx:{fame:15,war:1}}}]},
{id:'famine',tier:[3,5],title:`The grain ledger`,text:`There is enough grain for your people or for the refugees at the gate. The ledger is certain about this. The steward has checked it four times.`,choices:[
 {t:`Open the gates`,ok:{text:`It is a hard winter with a great many funerals, and in spring there are twice as many hands for the plough.`,fx:{karma:22,gold:-120,fame:20,threat:-5}}},
 {t:`Keep them shut`,ok:{text:`Your people eat. At night they can hear the gate, and then they cannot.`,fx:{karma:-22,gold:60}}},
 {t:`Take a rival's granary`,ok:{text:`It is war, but it is war on a full stomach.`,fx:{war:1,gold:150,fame:12}}}]},
{id:'coup',only:1,title:`Your own banner, turned`,text:`The hall doors are barred from the inside. {Who} is wearing your colors and will not meet your eyes. "The faction needs a different hand," {they} say.`,choices:[
 {t:`Settle it now, in front of everyone`,ok:{text:`The crowd makes a circle without being asked.`,fx:{fight:1}}},
 {t:`Talk to the soldiers, not to {them}`,check:{stat:'cha',dc:32},ok:{text:`One spear lowers, then thirty. {Who} is left holding a very lonely sword.`,fx:{fame:20,bond:-20}},bad:{text:`The soldiers hear you out. Then one opens the door and points.`,fx:{exile:1,fame:-15}}},
 {t:`Give {them} half`,ok:{text:`It is not trust. It is better organised than trust.`,fx:{bond:35,gold:-100}}}]},
{id:'saint',tier:[3,5],title:`Someone built a shrine`,text:`It has your face on it, or near enough. Forty people kneel in the mud. An old woman asks you to bless a baby that is not breathing well.`,choices:[
 {t:`Send for a healer and hold the child`,ok:{text:`The baby lives. You did nothing but hold her. Nobody will ever believe that.`,fx:{karma:20,fame:30,threat:-4}}},
 {t:`Tell them you are no god`,ok:{text:`"That is what a god would say," the old woman tells the others.`,fx:{wit:5,fame:18}}},
 {t:`Accept the worship`,ok:{text:`Something high above you notices, and leans closer.`,fx:{mag:14,karma:-10,fame:35,threat:8}}}]},
{id:'dream',tier:[4,5],title:`A hand on the page`,text:`In the dream someone enormous is reading you. They turn back a page, change one word, and you wake up loving a song you used to hate.`,choices:[
 {t:`Shout at the reader`,check:{stat:'mag',dc:38},ok:{text:`The page tears. For one second you see an eye, startled, and it sees you.`,fx:{mag:16,fame:10,threat:5}},bad:{text:`You wake up hoarse, with ink under your nails.`,fx:{mag:8,hp:-10}}},
 {t:`Ask what happens next`,ok:{text:`"I was hoping you would tell me," it says, and sounds sincere.`,fx:{wit:10,luck:8}}}]},
{id:'rival',who:'rival'/* cycle 254, DT18-08: the life's own rival when it has one; any enemy otherwise */,tier:[1,5],title:`The rival arrives`,text:`{Who} blocks the bridge. "Every tavern says your name before mine now. I would like that to stop."`,choices:[
 {t:`Fight on the bridge`,ok:{text:`The ferrymen start taking bets.`,fx:{fight:1}}},
 {t:`Propose a contest instead`,check:{stat:'wit',dc:20},ok:{text:`Eleven rounds of cards, two of drinking. You win by one, and {who} demands a rematch like a friend would.`,fx:{bond:50,gold:40}},bad:{text:`{Who} wins, and is unbearable about it, but the bridge is open.`,fx:{gold:-50,bond:15}}},
 {t:`Let {them} have the bridge`,ok:{text:`You take the long way. It gives you time to think about what you are doing.`,fx:{fame:-6,wit:4,karma:3}}}]},
{id:'home',flag:'isekai',tier:[1,4],title:`A door with the wrong light`,text:`There is a door in the Drowned Abbey, and streetlight coming under it. You can hear a car. You can smell your old kitchen.`,choices:[
 {t:`Open it and look`,ok:{text:`Your room, exactly as it was, with someone asleep in your bed who has your face. They look happy. You close the door gently.`,fx:{wit:8,karma:5,emo:{grief:30}}}},
 {t:`Brick it up`,ok:{text:`It takes all night. Your hands bleed. When it is done you say this world's word for home, and mean it.`,fx:{str:8,luck:5}}},
 {t:`Call something through`,check:{stat:'mag',dc:24},ok:{text:`You come back with a box of matches, a novel and a bag of rice. The mages pay a fortune for the rice.`,fx:{gold:220,mag:6}},bad:{text:`Something answers from much nearer than the kitchen.`,fx:{hp:-30,threat:6,mag:6}}}]},
{id:'plaguetown',tier:[2,4],title:`The quiet town`,text:`Nobody in Cinder Row has slept for nine days. They are polite about it. They keep asking whether you are tired.`,choices:[
 {t:`Follow the asking to its source`,check:{stat:'mag',dc:26},ok:{text:`Under the well is a small god of wakefulness, starving. You feed it a lullaby. The town sleeps for a week.`,fx:{mag:9,fame:18,karma:8,threat:-5}},bad:{text:`You are found walking in circles four days later. You were not tired at all.`,fx:{hp:-30,mag:6}}},
 {t:`Seal the roads`,ok:{text:`It ends there. All of it, everyone, ends there.`,fx:{karma:-15,threat:-6}}},
 {t:`Bottle the well water`,ok:{text:`Generals pay very well for soldiers who do not sleep.`,fx:{gold:200,karma:-20,threat:5}}}]},
{id:'tournament',only:1,title:`The Lantern Tournament`,text:`It comes every third summer. Sixty-four names on the board. Yours is spelled wrong, and the odds beside it are insulting.`,choices:[
 {t:`Win it`,check:{stat:'str',dc:24},ok:{text:`They fix the spelling before the final. By the end nobody needs the board.`,fx:{fame:35,gold:120,str:4,item:1}},bad:{text:`Out in the quarter-final, to a decision even the winner looked embarrassed by.`,fx:{fame:10,hp:-20,agi:4}}},
 {t:`Bet on yourself, then win it narrowly`,check:{stat:'wit',dc:26},ok:{text:`Four matches of convincing panic. The bookmaker weeps.`,fx:{gold:260,fame:14,wit:4}},bad:{text:`You act panic so well that you lose.`,fx:{gold:-80,wit:2}}},
 {t:`Watch and take notes`,ok:{text:`You learn sixty-four ways to fall over, and why.`,fx:{agi:6,wit:4}}}]},
/* ----- tier one ----- */
{id:'youngmaster',tier:[1,2],title:`The young master's table`,text:`A silk-robed heir snaps his fan at your stew. "This table is mine. That bench is mine. In a sense, peasant, you are also mine. Move."`,choices:[
 {t:`Describe his future, politely`,check:{stat:'cha',dc:12},ok:{text:`You never raise your voice. He leaves pale, and his own servants are hiding smiles.`,fx:{fame:10,cha:4,follow:{id:'ymfather',in:5}}},bad:{text:`He laughs. His guards do not. You finish your stew on the floor.`,fx:{hp:-12,fame:-3}}},
 {t:`Break the fan. Then the table`,check:{stat:'str',dc:12},ok:{text:`The fan is in two pieces and the table in four. The innkeeper charges you for one of them.`,fx:{fame:14,gold:-15,str:3,follow:{id:'ymfather',in:5}}},bad:{text:`His guard catches your wrist. "Courting death," the heir sighs, delighted.`,fx:{hp:-20,agi:2}}},
 {t:`Move, and remember his face`,ok:{text:`You carry your bowl to the corner. Patience is also a technique.`,fx:{wit:4,karma:2}}}]},
{id:'ymfather',only:1,who:'strong',title:`You struck the son, so here is the father`,text:`The young master's house has hired {who} to explain things to you. {They} look almost apologetic. "It is nothing personal. They pay by the bone."`,choices:[
 {t:`"Then let us be professional"`,ok:{text:`{They} roll {their} shoulders. The street empties.`,fx:{fight:1}}},
 {t:`Offer double to walk away`,ok:{text:`{They} count it twice. "A pleasure. The house will be told you were terrifying."`,fx:{gold:-120,bond:20,fame:6}}},
 {t:`Ask what the house did to {them}`,check:{stat:'wit',dc:20},ok:{text:`A long silence, and then a longer story. By the end of it you have a new friend and the house has a new problem.`,fx:{bond:55,owe:1,wit:4}},bad:{text:`"Clever," {they} say. "It will not help."`,fx:{fight:1}}}]},
{id:'beggar',tier:[1,2],title:`The beggar under the bridge`,text:`An old man in rags holds out a cracked bowl. His hands are scarred the way only one profession scars them.`,choices:[
 {t:`Give him your last coins`,ok:{text:`He weighs the coins, then you. "Hm. Again tomorrow. Bring wine." A month later you know a sword form no school teaches.`,fx:{gold:-25,skill:'rand',karma:6}}},
 {t:`Ask who he used to be`,check:{stat:'wit',dc:14},ok:{text:`He names a title the history books buried. Then he corrects your stance with one finger.`,fx:{agi:6,str:4,wit:3}},bad:{text:`"Nobody. Go away." He was lying. You never find him again.`,fx:{luck:2}}},
 {t:`Walk on`,ok:{text:`Behind you, something that sounds like a sigh, and a breeze that cuts a leaf in half.`,fx:{luck:1}}}]},
{id:'bait',tier:[1,2],title:`The door closes behind you`,text:`The party you joined this morning has just sealed the boss room. With you inside it. "Sorry," someone calls through the stone. "Bait doesn't get a share."`,choices:[
 {t:`Kill the thing yourself`,ok:{text:`You turn around. It is already looking at you.`,fx:{fightM:{n:'Gate Tyrant',x:1.05,art:'demon'},fame:10}}},
 {t:`Talk to it`,check:{stat:'cha',dc:16},ok:{text:`It is bored, it turns out, and furious about the door too. It shows you another way out, and where the party left their packs.`,fx:{gold:140,cha:5,item:0}},bad:{text:`It does not talk. It does chew, slowly.`,fx:{hp:-40,agi:4}}},
 {t:`Find the crack in the wall`,check:{stat:'agi',dc:16},ok:{text:`You squeeze out into daylight an hour before they do. You are sitting on their cart when they arrive.`,fx:{agi:5,fame:8,gold:60}},bad:{text:`You get out. Most of you gets out.`,fx:{hp:-30,agi:3}}}]},
{id:'talksword',tier:[1,2],title:`The pawnshop sword`,text:`In a bin of bent ladles there is a sword priced at four coppers. It clears its throat. "Finally. Someone with a spine. Buy me before the fat one sells me as scrap."`,choices:[
 {t:`Buy it`,ok:{text:`It complains about the scabbard, your grip and the weather. It cuts like an argument you cannot win.`,fx:{gold:-4,item:1,slot:'w',iname:'The Pawnshop Sword',ibase:'Longsword',luck:2}}},
 {t:`Haggle, on principle`,check:{stat:'cha',dc:10},ok:{text:`Two coppers. The sword is offended for a week, then impressed.`,fx:{gold:-2,item:1,slot:'w',iname:'The Pawnshop Sword',ibase:'Longsword',cha:3}},bad:{text:`The shopkeeper notices the sword is talking and adds three zeroes.`,fx:{cha:2}}},
 {t:`Leave it. Talking swords are trouble`,ok:{text:`"Coward!" it shouts after you, muffled by ladles.`,fx:{wit:2}}}]},
{id:'pushups',tier:[1,2],title:`[Hidden quest]`,text:`[Preparation to become strong: 100 push-ups, 100 sit-ups, run until the sun rises. Failure: a suitable penalty.] The window hovers in front of your breakfast.`,choices:[
 {t:`Do it. All of it`,ok:{text:`You finish at dawn, sweating through your shirt. [Reward delivered.] You have never slept so well.`,fx:{str:6,agi:5}}},
 {t:`Finish breakfast first`,ok:{text:`[Penalty zone.] The floor is sand. The sand has legs.`,fx:{fightM:{n:'Penalty Centipede',x:.9,art:'wyrm'}}}},
 {t:`Argue with the window`,check:{stat:'wit',dc:14},ok:{text:`You find the loophole: it never said whose push-ups. [Patch pending.] Something up there is annoyed.`,fx:{wit:6,luck:4}},bad:{text:`[Appeal denied. Sit-ups doubled.]`,fx:{str:3,hp:-10}}}]},
{id:'herb',tier:[1,2],title:`Snowbloom`,text:`The herbalist's grandchild has drunk the wrong tincture. The only cure flowers on the north face of Lantern Pass, and it is already getting dark.`,choices:[
 {t:`Climb for it`,check:{stat:'agi',dc:14},ok:{text:`You come down at midnight with frost in your hair and a flower in your teeth. The child lives to be very loud.`,fx:{karma:14,fame:8,agi:4,item:'potion'}},bad:{text:`You fall twice. You bring the flower anyway. Some of the blood on it is yours.`,fx:{hp:-25,karma:14,agi:3}}},
 {t:`Buy the cure from the apothecary guild`,ok:{text:`It costs what a horse costs. The herbalist tries to pay you back for years.`,fx:{gold:-90,karma:10,owe:0}}},
 {t:`It is not your problem`,ok:{text:`You hear the bell from the road the next morning.`,fx:{karma:-12}}}]},
{id:'pill',tier:[1,3],title:`A pill of uncertain origin`,text:`"Opens all nine meridians," whispers the man in the alley. "Or eight. One customer exploded, but he was doing it wrong."`,choices:[
 {t:`Swallow it`,check:{stat:'luck',dc:14},ok:{text:`Fire, then clarity. You can feel the stars turning.`,fx:{mag:12,gold:-40}},bad:{text:`Fire, then more fire. You spend a week regretting it from a bathhouse.`,fx:{hp:-35,mag:4,gold:-40}}},
 {t:`Buy it and sell it to a rival`,ok:{text:`You never learn what it did to him. He does stop attending tournaments.`,fx:{gold:60,karma:-6}}},
 {t:`Report him to the watch`,ok:{text:`They seize forty pills. Thirty-nine reach the evidence room.`,fx:{karma:5,fame:4}}}]},
{id:'landlady',tier:[1,1],title:`Rent`,text:`Your landlady has blocked the stairs with a broom and her entire personality. "Three weeks. I do not care how many monsters you punched."`,choices:[
 {t:`Pay her`,ok:{text:`She counts it, sniffs, and leaves a bowl of dumplings outside your door.`,fx:{gold:-30,karma:2,hp:10}}},
 {t:`Offer to fix the roof instead`,ok:{text:`It takes four days. She supervises from a chair, with opinions.`,fx:{str:4,agi:2}}},
 {t:`Leave by the window`,check:{stat:'agi',dc:10},ok:{text:`You land in the alley like a cat. Like a cat that owes money.`,fx:{agi:3,karma:-2}},bad:{text:`She is waiting in the alley. She has always been waiting in the alley.`,fx:{gold:-45,hp:-5}}}]},
{id:'toll',tier:[1,2],title:`A toll on the old road`,text:`Six bandits and a log. Their leader reads from a card. "Your money or your... Daz, what's this word?"`,choices:[
 {t:`Pay the toll`,ok:{text:`They give you a receipt. It is the only honest paperwork you will see all year.`,fx:{gold:-25}}},
 {t:`Move the log`,ok:{text:`You throw it into the next valley. The bandits watch it go.`,fx:{fightM:{n:'Six Bandits and Daz',x:.75,art:'beast'},fame:6}}},
 {t:`Offer them real work`,check:{stat:'cha',dc:14},ok:{text:`By autumn they are the least dishonest caravan guards in the province, and they send you a cut.`,fx:{gold:90,fame:8,karma:8}},bad:{text:`"We HAVE work," says the leader, hurt, and takes your boots.`,fx:{gold:-40}}}]},
/* ----- tier two ----- */
{id:'bidding',tier:[2,3],title:`A bidding war`,text:`Two guildmasters have arrived at your door at the same time, with gifts, and are now pretending not to see each other.`,choices:[
 {t:`Take the richer offer`,ok:{text:`A signing bonus heavy enough to bend the table.`,fx:{gold:300,fame:8}}},
 {t:`Take the one with the better archive`,ok:{text:`Less gold. But their library has a locked floor, and you have the key now.`,fx:{skill:'rand',wit:5}}},
 {t:`Let them bid until one cries`,check:{stat:'wit',dc:22},ok:{text:`It takes three hours. You get the gold from one and the archive from the other.`,fx:{gold:260,skill:'rand',fame:10}},bad:{text:`They realise what you are doing and leave together, the best of friends.`,fx:{fame:-6}}}]},
{id:'breakcity',tier:[2,4],title:`Gate break in the market`,text:`The sky over the Salt Market cracks like an egg. Things pour out between the fruit stalls. People are running the wrong way.`,choices:[
 {t:`Hold the square`,ok:{text:`You plant your feet in the fountain and make yourself the only thing worth attacking.`,fx:{fightM:{n:'Market Swarm',x:1,art:'beast'},fame:25,karma:15,threat:-5}}},
 {t:`Get the people out`,check:{stat:'cha',dc:22},ok:{text:`Your voice carries. They follow it. The market burns and nobody is in it.`,fx:{karma:20,fame:18,cha:5}},bad:{text:`You save a street. There were four streets.`,fx:{karma:8,hp:-20}}},
 {t:`The jewellers have left their doors open`,ok:{text:`Nobody is counting, today.`,fx:{gold:350,karma:-25}}}]},
{id:'incognito',tier:[2,4],adult:1,who:'single',title:`A bad liar at the dice table`,text:`{Who} has lost a month's wages to you and is patting empty pockets. The hands are soft, the boots are worth more than the tavern, and "common traveller" was said a little too firmly.`,choices:[
 {t:`Forgive the debt`,ok:{text:`"I will repay this," {they} say, with the certainty of someone who owns a treasury.`,fx:{bond:35,owe:2,karma:4}}},
 {t:`Demand payment in secrets`,check:{stat:'wit',dc:22},ok:{text:`By midnight you know which lord is bankrupt and which bridge is unguarded.`,fx:{wit:6,gold:150,bond:10}},bad:{text:`{They} lie badly again. You let it go; it is too painful to watch.`,fx:{bond:15}}},
 {t:`Teach {them} to cheat properly`,ok:{text:`You have not laughed this much in a year. Neither, {they} admit, have {they}.`,fx:{bond:50,luck:4,emo:{joy:25}}}}]},
{id:'egg',tier:[2,3],title:`The egg in the loot`,text:`Under the boss's hoard there is an egg the size of a helmet. It is warm. It is ticking.`,choices:[
 {t:`Keep it by the fire`,ok:{text:`It hatches on the ninth night into something with too many opinions and small wings. It decides you are its mother.`,fx:{flag:'pet',str:6,mag:8,luck:6,emo:{joy:30}}}},
 {t:`Sell it to the Ashen Circle`,ok:{text:`They pay without haggling, which tells you that you should have asked for more.`,fx:{gold:320}}},
 {t:`Eat it`,ok:{text:`It tastes of lightning. Something very large, very far away, lifts its head.`,fx:{str:10,mag:10,karma:-12,threat:6}}}]},
{id:'credit',tier:[2,3],who:'enemy',title:`Stolen credit`,text:`The guild board says the Salt Wyrm was slain by {who}. You remember that fight. You remember {who} arriving after it.`,choices:[
 {t:`Produce the wyrm's core`,check:{stat:'wit',dc:20},ok:{text:`You set it on the counter. The board is repainted before lunch.`,fx:{fame:22,gold:80,bond:-20}},bad:{text:`{They} have a forged one. It is a better forgery than your original.`,fx:{fame:-6,bond:-15}}},
 {t:`Settle it outside`,ok:{text:`The whole guild hall follows you out.`,fx:{fight:1}}},
 {t:`Let {them} have it`,ok:{text:`A month later {they} are sent, on the strength of that record, after something much worse.`,fx:{karma:-3,wit:4,bond:-10}}}]},
{id:'ghostbook',tier:[2,4],title:`The unfinished manual`,text:`In a sealed study, a ghost sits over a manuscript, one chapter short. "I died before the last form," he says. "Four hundred years. I still cannot see how it ends."`,choices:[
 {t:`Work it out with him`,check:{stat:'wit',dc:22},ok:{text:`It takes three nights. When you find the last line he reads it aloud, laughs, and is gone. The manual stays.`,fx:{skill:'rand',wit:6,karma:8}},bad:{text:`You cannot see it either. He thanks you for the company.`,fx:{wit:4}}},
 {t:`Bury the book with proper rites`,ok:{text:`He fades mid-bow. You feel lighter for a month.`,fx:{karma:12,luck:8}}},
 {t:`Take the book and run`,ok:{text:`Four hundred years of frustration follow you home and sour the milk.`,fx:{mag:10,karma:-10,luck:-4}}}]},
{id:'brand',tier:[2,3],title:`Your face on a bottle`,text:`A wine merchant unrolls a label: you, heroic, slightly improved around the jaw. "Hero's Reserve. You do nothing. I pay you. Everyone drinks."`,choices:[
 {t:`Sign`,ok:{text:`It is bad wine. It sells enormously.`,fx:{gold:220,fame:10}}},
 {t:`Demand a share of every bottle`,check:{stat:'cha',dc:20},ok:{text:`He weeps, signs, and names his next child after you out of spite.`,fx:{gold:420,fame:12}},bad:{text:`He finds a different hero. Their jaw needed less improving.`,fx:{fame:-4}}},
 {t:`Refuse`,ok:{text:`"Integrity," he says, as if tasting something off.`,fx:{karma:4,fame:6}}}]},
{id:'festival',adult:1,who:'lover',title:`Lantern night`,text:`The river is full of paper lights. {Who} has won a carved fox at the ring toss and will not stop being smug about it.`,choices:[
 {t:`Dance until the musicians give up`,ok:{text:`They give up at dawn. You do not.`,fx:{bond:20,emo:{joy:40,love:20},agi:2}}},
 {t:`Slip away from the crowd together`,ok:{text:`The boathouse is dark and the lanterns drift past the window for a long time. Neither of you sees most of them.`,fx:{bond:28,emo:{joy:35,love:35}}}},
 {t:`Win {them} a second fox`,check:{stat:'luck',dc:16},ok:{text:`Now there are two foxes on the shelf at home, facing each other.`,fx:{bond:22,luck:3}},bad:{text:`Eleven tries. The stallholder gives you one out of pity.`,fx:{bond:14,gold:-20}}}]},
{id:'campfire',who:'party',title:`Second watch`,text:`{Who} is awake when you take the watch. The fire is low. "You never ask why I follow you," {they} say.`,choices:[
 {t:`Ask`,ok:{text:`It is a longer answer than you expected, and it changes how you hear {their} silences.`,fx:{bond:25,wit:3}}},
 {t:`"I assumed it was the food"`,ok:{text:`{They} throw a boot at you. It is the right answer.`,fx:{bond:18,emo:{joy:20}}}},
 {t:`Teach {them} what you know`,ok:{text:`By morning {their} guard is tighter and yours is too.`,fx:{bond:12,buff:10,agi:3}}}]},
{id:'partyrift',who:'party',title:`Something to settle`,text:`{Who} has packed before dawn. "There is a man in the south who owes me a death. I did not want to make it yours."`,choices:[
 {t:`"We go together"`,ok:{text:`It takes a week on the road and one very bad night. Afterwards {they} sleep for two days straight.`,fx:{fightM:{n:'The Man in the South',x:1.1,art:'demon'},bond:40,owe:2}}},
 {t:`Let {them} go`,ok:{text:`{They} leave the spare key under your cup.`,fx:{unparty:1,bond:10,buff:25,follow:{id:'partyback',in:10}}}},
 {t:`Talk {them} out of it`,check:{stat:'cha',dc:24},ok:{text:`"He is not worth what it would make of you." A long silence. The pack comes off.`,fx:{bond:20,karma:8}},bad:{text:`{They} hear you out, and go anyway, and do not look back.`,fx:{unparty:1,bond:-15}}}]},
{id:'partyback',only:1,title:`Back from the south`,text:`{Who} is at your gate, thinner, with a new scar and an old weight gone. "It is done. Is there still room at your fire?"`,choices:[
 {t:`"There always was"`,ok:{text:`{They} drop the pack where it used to sit.`,fx:{party:1,bond:30}}},
 {t:`"Rest first. Then decide"`,ok:{text:`{They} stay a month, mending. When {they} leave, it is as a friend.`,fx:{bond:20,owe:1}}}]},
{id:'firstdisciple',tier:[2,4],who:'strong',title:`A formal challenge`,text:`{Who} delivers the letter in person, in white, with witnesses. "My school says you are a fluke. I would prefer to know."`,choices:[
 {t:`Accept, here and now`,ok:{text:`The witnesses step back. One of them starts sketching.`,fx:{fight:1}}},
 {t:`Accept, with stakes`,check:{stat:'wit',dc:22},ok:{text:`You wager techniques. Whoever loses teaches. It is the most honest fight of your life, and you both leave knowing more.`,fx:{learn:1,bond:35,str:4}},bad:{text:`{They} decline the stakes and take offence at the suggestion.`,fx:{fight:1}}},
 {t:`Decline over tea`,ok:{text:`"A fluke would have been eager," {they} say at last, and bow.`,fx:{bond:20,wit:3}}}]},
/* ----- tier three ----- */
{id:'apprentice',tier:[3,5],title:`The child at the gate`,text:`A child has been kneeling outside your gate for three days in the rain. "Teach me," is all the child will say, to you or to the gate.`,choices:[
 {t:`Open the gate`,ok:{text:`You say you take no disciples. Then you correct the kneeling posture, which is how it starts.`,fx:{spawn:'child',bond:70,karma:8,follow:{id:'disciple',in:30}}}},
 {t:`Set an impossible task`,ok:{text:`"Fill this basket with river water." You forget about it. The child does not.`,fx:{spawn:'child',bond:50,wit:3,follow:{id:'disciple',in:30}}}},
 {t:`Send a meal and a refusal`,ok:{text:`On the fifth day the child is gone. The bowl has been washed.`,fx:{karma:2}}}]},
{id:'disciple',only:1,title:`The last lesson`,text:`{Who} bows, grown. "The basket is full, Master." It is, though it should leak. "I have come for the last lesson."`,choices:[
 {t:`"The last lesson is that you can beat me"`,ok:{text:`{They} do not want to. You make {them}.`,fx:{fight:1}}},
 {t:`Give {them} your weapon`,ok:{text:`You carried it through everything. It looks right in {their} hand.`,fx:{bond:40,buff:40,karma:10,fame:10}}},
 {t:`Ask {them} to walk with you`,ok:{text:`{They} fall into step half a pace behind, as if no time had passed.`,fx:{party:1,join:1,bond:30}}}]},
{id:'marriagepact',tier:[3,5],adult:1,who:'ruler',c:(m,p)=>!partner(m),title:`A proposal, with maps`,text:`{Who} arrives with two advisors, a treaty and no small talk. "Our borders touch. Our enemies are the same. I am told I am tolerable company. Marry me."`,choices:[
 {t:`Accept`,ok:{text:`The wedding is negotiated like a ceasefire. Somewhere in the second year, to your mutual surprise, it stops being politics.`,fx:{marry:1,bond:45,fame:25,pact:1}}},
 {t:`Counter with a trade pact`,check:{stat:'cha',dc:26},ok:{text:`{They} look relieved. So, you realise, are you.`,fx:{gold:300,bond:25,pact:1}},bad:{text:`"You have refused me in front of my advisors," {they} say pleasantly.`,fx:{bond:-40}}},
 {t:`Decline`,ok:{text:`{They} roll up the map. "A pity. You would have looked well on the coins."`,fx:{bond:-15}}}]},
{id:'taxrevolt',tier:[3,5],title:`Pitchforks`,text:`Three hundred farmers are at your gate with tools held the wrong way round. Their spokesman is shaking so hard he has dropped his speech twice.`,choices:[
 {t:`Go out alone and pick up the speech`,check:{stat:'cha',dc:24},ok:{text:`You read it aloud for him. Then you agree with most of it. They carry you to the tavern.`,fx:{karma:15,fame:20,gold:-80}},bad:{text:`Someone throws a turnip. It becomes a day of turnips.`,fx:{fame:-8,hp:-8,gold:-80}}},
 {t:`Halve the tax`,ok:{text:`Your steward faints. Your granaries are fuller by autumn than they have ever been.`,fx:{gold:-150,karma:12,fame:10}}},
 {t:`Send the riders`,ok:{text:`It takes one charge. The fields are quiet afterwards. They stay quiet when you ride past.`,fx:{karma:-30,gold:120,fame:8}}}]},
{id:'oldhero',tier:[3,5],who:'strong',title:`The one before you`,text:`{Who} sits down across your table uninvited and pours your wine. "They used to say about me what they say about you. I came to see whether they are wrong again."`,choices:[
 {t:`Cross blades`,ok:{text:`{They} set the cup down carefully. "Good. I was afraid you would be polite."`,fx:{fight:1}}},
 {t:`Pour {them} another`,ok:{text:`You drink until the stories run out. {They} have more than you. For now.`,fx:{bond:40,wit:6,learn:1}}},
 {t:`Ask what it cost {them}`,ok:{text:`{They} hold up a hand and count names on it until the fingers run out. You do not sleep that night.`,fx:{wit:8,karma:6,bond:25}}}]},
{id:'deserter',tier:[3,5],title:`The deserter`,text:`Your captains drag in a soldier who left his post mid-campaign. He does not deny it. "My daughter was born. I wanted to see her once in case I didn't come back."`,choices:[
 {t:`Send him home with a month's pay`,ok:{text:`The captains are appalled. The ranks are not. Your army fights for you differently after that.`,fx:{karma:14,fame:15,gold:-40}}},
 {t:`The law is the law`,ok:{text:`It is done at dawn. Nobody deserts again. Nobody sings on the march, either.`,fx:{karma:-18,fame:5}}},
 {t:`Make him stand the watch he missed, tenfold`,ok:{text:`Ten nights on the wall. On the eleventh his wife and daughter arrive; you had sent for them.`,fx:{karma:8,wit:4,fame:8}}}]},
{id:'draft',c:(m,p)=>{const f=F(m.fac);return f&&f.war&&f.leader!==m.id},title:`Marching orders`,text:`A sealed order from your faction: the war needs every blade, and yours has been noticed. The messenger waits for an answer, looking at your boots.`,choices:[
 {t:`Go to the front`,ok:{text:`It is mud and noise and a hill nobody will remember the name of.`,fx:{fightM:{n:'Enemy Vanguard',x:1,art:'golem'},fame:22,gold:80}}},
 {t:`Pay for a substitute`,ok:{text:`The messenger weighs the purse and decides you were never home.`,fx:{gold:-150}}},
 {t:`Refuse`,ok:{text:`"Then you have no banner," the messenger says, and takes your badge.`,fx:{exile:1,fame:-10}}}]},
{id:'refugees',c:()=>alive().some(c=>c.cal),title:`The road is full`,text:`They are coming down every road from where the calamity walks: carts, children, a man carrying a door for no reason he can explain.`,choices:[
 {t:`Stand rearguard until they pass`,ok:{text:`Things follow refugees. You are what they find instead.`,fx:{fightM:{n:'Calamity Spawn',x:.95,art:'demon'},karma:18,fame:20}}},
 {t:`Empty your purse into the carts`,ok:{text:`It is not enough. It is never enough. It is still the right amount.`,fx:{gold:-200,karma:20}}},
 {t:`Ask them everything they saw`,ok:{text:`It favours its left side. It stops when children sing. You write it all down.`,fx:{wit:10,threat:-6}}}]},
/* ----- tier four and five ----- */
{id:'envoy',tier:[4,5],title:`Half the world`,text:`The envoy has no face under the hood, only a courteous voice. "My master is reasonable. Stand aside, and the western half of everything is yours. It is a generous half."`,choices:[
 {t:`Kill the envoy`,ok:{text:`The hood turns. "That is also an answer."`,fx:{fightM:{n:'The Courteous Envoy',x:1.15,art:'wraith'},fame:30,threat:5}}},
 {t:`"I was going to take all of it"`,check:{stat:'cha',dc:34},ok:{text:`A pause. Then, very carefully: "I will convey that." It leaves faster than it came.`,fx:{fame:40,threat:-8,cha:8}},bad:{text:`It laughs, and the laugh costs you a year of sleep.`,fx:{hp:-25,threat:6}}},
 {t:`Accept`,ok:{text:`The contract signs itself in your handwriting. Power settles on you like a coat that was always your size.`,fx:{str:30,mag:30,karma:-60,threat:20}}}]},
{id:'heretic',tier:[4,5],title:`The writ`,text:`The Choir of Dawn has nailed a writ to your door. You are, it says, a heresy: a mortal with no ceiling. You are invited to kneel and be corrected.`,choices:[
 {t:`Debate them in their own cathedral`,check:{stat:'wit',dc:36},ok:{text:`You quote their own first prophet for an hour. By the end, half the choir is singing a different hymn.`,fx:{fame:45,wit:10,karma:10}},bad:{text:`They are better at this than you. You leave by a side door, uncorrected and unvictorious.`,fx:{fame:-10,wit:6}}},
 {t:`Burn the writ on the steps`,ok:{text:`You use it to light a lamp. That lamp becomes a symbol; nobody asked you first.`,fx:{fame:40,war:1}}},
 {t:`Kneel`,ok:{text:`The floor is cold. They are kind about it, which is worse.`,fx:{fame:-30,karma:10,mag:10}}}]},
{id:'deadarmy',tier:[4,5],who:'dead',title:`The dead are walking`,text:`They come out of every graveyard on the island in good order, and at their head is {who}, whom you knew. {They} salute. "We were told we were needed."`,choices:[
 {t:`Lay them back down`,check:{stat:'mag',dc:36},ok:{text:`One by one they thank you and lie down. {Who} goes last, and asks you to say hello to someone.`,fx:{karma:25,mag:12,threat:-12}},bad:{text:`You are not strong enough to make it gentle.`,fx:{fightM:{n:'The Mustered Dead',x:1.1,art:'wraith'},karma:5}}},
 {t:`Break them`,ok:{text:`They do not hate you for it. That is the hard part.`,fx:{fightM:{n:'The Mustered Dead',x:1.1,art:'wraith'},fame:30,threat:-10}}},
 {t:`Ask who gave the order`,ok:{text:`{Who} points straight up.`,fx:{wit:12,threat:6}}}]},
{id:'earthgate',tier:[3,5],title:`The grey city`,text:`This gate does not open on a dungeon. It opens on towers of glass, roads of black stone, and soldiers in green pointing loud iron sticks at you.`,choices:[
 {t:`Close it. Now`,check:{stat:'mag',dc:32},ok:{text:`It shuts on a shouted word you almost recognise. Something small and metal rolls to your feet, still warm.`,fx:{mag:12,threat:-6,item:2}},bad:{text:`It closes, eventually. Several loud things get through first.`,fx:{hp:-40,mag:8}}},
 {t:`Open negotiations`,ok:{text:`They want gold. You want the thing that makes cold light. Trade is trade in any world.`,fx:{gold:500,wit:8}}},
 {t:`Walk through`,ok:{text:`The iron sticks are loud. They are not, it turns out, enough.`,fx:{fightM:{n:'An Army of Another World',x:1.1,art:'golem'},fame:40,gold:300}}}]},
{id:'towerletter',tier:[3,5],title:`An invitation from the top`,text:`A letter, sealed in a wax you have never seen, falls out of the clear sky. "We have watched you climb. The landlord would like a word. Take the stairs."`,choices:[
 {t:`Take the stairs`,ok:{text:`For one night, the Tower lets you pass ten floors unchallenged. It wants you higher. You are not sure you like that.`,fx:{tower:10,luck:5}}},
 {t:`Write back: "Come down"`,ok:{text:`The reply is a single line. "Cheeky." It comes with a gift.`,fx:{item:3,cha:5}}}]},
{id:'seat',tier:[5,5],title:`An empty throne, offered`,text:`The clouds part into a hall. There is a fourth seat among the gods, and it is your size. "Stop climbing," says a voice like weather, "and sit. Is that not what all this was for?"`,choices:[
 {t:`"No."`,ok:{text:`The hall is gone. Your hands are shaking, and it is not fear.`,fx:{str:25,agi:25,mag:25,fame:30}}},
 {t:`Ask what the last one who sat there was called`,ok:{text:`Nobody answers. Nobody remembers. That is your answer.`,fx:{wit:25,luck:10}}},
 {t:`Sit, for a moment, to see`,ok:{text:`It is the most comfortable chair in creation. Standing up again is the hardest thing you have ever done.`,fx:{mag:45,karma:-10,hp:-30}}}]},
{id:'admin',tier:[4,5],title:`[Administrator has entered]`,text:`A window opens that is not like the others. Red border. [Anomalous growth detected. This instance will be rolled back. Please do not resist the rollback.]`,choices:[
 {t:`Resist the rollback`,ok:{text:`[Deploying correction.] Something with too many right angles steps out of the air.`,fx:{fightM:{n:'Correction Process',x:1.15,art:'god'},fame:20}}},
 {t:`Find the exploit`,check:{stat:'wit',dc:38},ok:{text:`You answer its confirmation prompt on its behalf. [Rollback complete.] Nothing has been rolled back except its permissions.`,fx:{wit:15,mag:20,charge:2}},bad:{text:`You lose a week. You are told it was a good week.`,fx:{hp:-30,wit:8}}},
 {t:`File a complaint`,ok:{text:`[Your feedback is important to us.] Astonishingly, a refund arrives.`,fx:{gold:777,luck:7}}}]},
{id:'staymortal',tier:[4,5],who:'friend',title:`While you are still you`,text:`{Who} finds you on the wall at night, looking at the sky the way you look at an opponent. "When you are done up there," {they} say, "will you still come down for supper?"`,choices:[
 {t:`Promise`,ok:{text:`"Then I will keep a place set." {They} do. Every night.`,fx:{bond:40,karma:15,emo:{joy:20}}}},
 {t:`"I don't know"`,ok:{text:`{They} nod. {They} stay on the wall with you anyway, until it gets cold.`,fx:{bond:15,wit:8}}},
 {t:`"Come with me"`,ok:{text:`You spend a season making {them} strong enough to follow. {They} complain the entire time.`,fx:{bond:30,buff:60,party:1}}}]},
/* ----- origin arcs ----- */
{id:'house1',flag:'fallen',tier:[1,3],who:'strong',title:`The steward's last errand`,text:`An old servant of your dead house finds you, coughing blood. He presses a signet into your hand and a name into your ear: {who}. "The order carried that seal. I saw it."`,choices:[
 {t:`Swear it on the ring`,ok:{text:`He dies easier for hearing it. The ring is heavier than it looks.`,fx:{bond:-60,str:5,follow:{id:'house2',in:14}}}},
 {t:`Let the dead rest`,ok:{text:`You bury him under his own name, which is more than your house got.`,fx:{karma:15,wit:6}}},
 {t:`Sell the ring`,ok:{text:`It buys a great deal. You never quite stop touching the finger where it would have been.`,fx:{gold:400,karma:-10}}}]},
{id:'house2',only:1,title:`The seal on the order`,text:`{Who} receives you in a hall that used to be yours. "I wondered which of you survived. For what it is worth, I argued for exile. I was outvoted. By me, in the end."`,choices:[
 {t:`Blood for blood`,ok:{text:`You draw in your father's hall.`,fx:{fight:1}}},
 {t:`Expose {them} before the court`,check:{stat:'wit',dc:30},ok:{text:`You lay the ring, the order and three witnesses before the throne. {Who} is led out in chains. Your name is read aloud again, for the first time in years.`,fx:{fame:50,karma:10,gold:300}},bad:{text:`The court finds the evidence "unfortunately lost".`,fx:{fight:1}}},
 {t:`Take the hall and leave {them} alive in it`,ok:{text:`{They} will serve at your table until one of you dies. You are not sure it is mercy. Neither are {they}.`,fx:{bond:20,fame:25,gold:200,owe:3}}}]},
{id:'heroine',flag:'villain',tier:[1,3],who:'strong',title:`The protagonist arrives`,text:`You know {who} from the book. Chapter nine: the hero confronts the villain on the academy steps. This is the academy. These are the steps. {They} are already drawing.`,choices:[
 {t:`Follow the script`,ok:{text:`In the book you lose this fight. You have read the book.`,fx:{fight:1}}},
 {t:`"I'm not who the story says"`,check:{stat:'cha',dc:22},ok:{text:`{They} hesitate. The narration, somewhere, skips a line. You buy {them} lunch.`,fx:{bond:60,karma:15,luck:6}},bad:{text:`"That is exactly what you say in chapter nine," {they} answer.`,fx:{fight:1}}},
 {t:`Play the part better than written`,ok:{text:`You monologue. You swirl the cape. The crowd is terrified, and so, a little, is the author.`,fx:{fame:30,karma:-15,cha:6}}}]},
{id:'deathflag',flag:'villain',tier:[2,4],title:`The page where you die`,text:`You remember this date. In the book, tonight, the villain is stabbed at a banquet by a servant nobody noticed. The invitation is on your desk.`,choices:[
 {t:`Go, and notice the servant`,check:{stat:'wit',dc:24},ok:{text:`You tip her a year's wages and ask her name. She had been planning it since chapter two. She resigns instead.`,fx:{karma:10,luck:10,wit:6}},bad:{text:`You watch every servant but one.`,fx:{hp:-50,wit:6}}},
 {t:`Stay home`,ok:{text:`The story adjusts. The roof of your study falls in at the exact hour.`,fx:{hp:-25,luck:8}}},
 {t:`Go armoured, and dare it`,ok:{text:`The plot sends something bigger than a servant.`,fx:{fightM:{n:'The Death Flag',x:1.1,art:'wraith'},fame:20,luck:10}}}]},
{id:'reg1',flag:'regressor',tier:[1,3],who:'any',title:`You remember this morning`,text:`In your first life, {who} went into the gate at Mistfall today and the ceiling came down. You were not there. You heard about it at the funeral.`,choices:[
 {t:`Stop {them} at the door`,ok:{text:`You cannot explain how you knew. {They} look at the collapsed gate, and then at you, for a long time.`,fx:{bond:55,owe:2,karma:10}}},
 {t:`Go in yourself, first`,check:{stat:'agi',dc:18},ok:{text:`You know where the ceiling breaks. You also know what was under it.`,fx:{item:2,gold:150,bond:30}},bad:{text:`You remembered the ceiling. You had forgotten the floor.`,fx:{hp:-35,item:1}}},
 {t:`Change nothing`,ok:{text:`It happens exactly as before. You wear the same coat to the funeral.`,fx:{kill:1,wit:8,karma:-15}}}]},
{id:'reg2',flag:'regressor',tier:[2,4],title:`It was supposed to be years away`,text:`The sky over the east is the colour you remember from the end. But that was a decade from now. Something has noticed that the story is being edited.`,choices:[
 {t:`Meet it early, while it is small`,ok:{text:`Small is relative.`,fx:{fightM:{n:'Herald of the End',x:1.1,art:'demon'},threat:-25,fame:35}}},
 {t:`Spend everything on preparation`,ok:{text:`Walls, wards, grain. When it comes, this time there will be something standing.`,fx:{gold:-300,threat:-15,karma:15,fame:15}}},
 {t:`Tell someone the truth`,ok:{text:`You say it all, the first life, the end. They believe you. You had forgotten what it was like not to carry it alone.`,fx:{wit:8,luck:8,emo:{grief:-40,joy:20}}}}]},
{id:'mob',flag:'monster',tier:[1,2],title:`Torches`,text:`They have come up the hill with fire and a priest. A beast has been taking sheep, and you are the only monster they know by name.`,choices:[
 {t:`Bring them the real beast's head`,ok:{text:`You were tracking it anyway.`,fx:{fightM:{n:'The Sheep-Taker',x:.95,art:'beast'},karma:15,fame:18}}},
 {t:`Show them what a monster is`,ok:{text:`You only raise your voice. The torches are found a mile away the next morning.`,fx:{fame:15,karma:-15}}},
 {t:`Leave before they arrive`,ok:{text:`You have done this before. You pack in the dark by habit.`,fx:{wit:3,emo:{grief:20}}}}]},
{id:'kidhorn',flag:'monster',tier:[1,4],title:`"Does it hurt?"`,text:`A small child has walked straight up to you in the market and put a sticky hand on your horn. Her mother is frozen four stalls away.`,choices:[
 {t:`Kneel so she can reach the other one`,ok:{text:`"They don't hurt," you tell her. "They itch in spring." She nods as if this were important. The market starts breathing again.`,fx:{karma:12,cha:6,emo:{joy:30}}}},
 {t:`"Only when people stare"`,ok:{text:`She turns and glares at the entire market on your behalf.`,fx:{cha:4,fame:6,emo:{joy:20}}}},
 {t:`Give her a horn-shaped sweet`,ok:{text:`By summer every child in town wants horns.`,fx:{gold:-5,fame:12,karma:8}}}]},
{id:'classmate',flag:'isekai',tier:[2,4],who:'enemy',title:`Someone else from home`,text:`{Who} says a word in a language nobody here speaks: your old city's name. "They summoned me too. They told me you were the demon I was brought here to kill."`,choices:[
 {t:`Answer in the old language`,check:{stat:'cha',dc:22},ok:{text:`You talk until dawn about trains and bad coffee. Neither of you has cried in years. You both make up for it.`,fx:{bond:80,owe:1,emo:{joy:30}}},bad:{text:`"They said you would try that," {they} say, and the homesickness in {their} voice is worse than the blade.`,fx:{fight:1}}},
 {t:`Fight`,ok:{text:`Two people from a world without magic, trying to kill each other with it.`,fx:{fight:1}}},
 {t:`Show {them} who really summoned you both`,check:{stat:'wit',dc:26},ok:{text:`The ritual circle has a signature. {They} read it twice. "Oh," {they} say. "Oh, they are going to regret that."`,fx:{bond:60,party:1,wit:6}},bad:{text:`The proof is thin. {They} leave unconvinced, but {they} leave.`,fx:{bond:10}}}]},
/* ----- family ----- */
{id:'kidawake',who:'child',title:`Your child's awakening`,text:`{Who} comes to find you, pale, holding out both hands. There is light pooling in them. "It won't stop. Is it supposed to not stop?"`,choices:[
 {t:`Train {them} yourself`,ok:{text:`You are a worse teacher than you are a fighter. {They} forgive you for it, eventually.`,fx:{bond:25,buff:35}}},
 {t:`Find {them} a real master`,ok:{text:`It costs a fortune, and the first letter home is four lines long. The fourth line is "I am happy."`,fx:{gold:-200,buff:55,bond:10}}},
 {t:`"You don't have to be like me"`,ok:{text:`{They} cry with relief. The light goes out gently. It will come back when {they} choose.`,fx:{bond:45,karma:10}}}]},
{id:'spousefear',who:'spouse',title:`The other side of the bed`,text:`{Who} is awake at three in the morning, watching you. "You came home with someone else's blood in your hair again. I am not complaining. I am counting."`,choices:[
 {t:`Stay home a season`,ok:{text:`You fix the gate. You learn which stair creaks. It is the strangest campaign of your life.`,fx:{bond:35,emo:{joy:30},hp:30}}},
 {t:`Tell {them} everything`,ok:{text:`Every fight, every close call. {They} listen to all of it, and then show you where to keep the bandages.`,fx:{bond:25,wit:4}}},
 {t:`"This is who you married"`,ok:{text:`"I know," {they} say. "That is why I count."`,fx:{bond:-10,str:3}}}]}
];
/* Crossroads shown to the Watcher. f returns the two people involved. */
const CROSS=[
{f:()=>{const c=pick(adults().filter(x=>Object.keys(x.rel).some(i=>C(i)?.alive&&x.rel[i].v<-35&&C(i).age>=18)));if(!c)return;const o=Object.keys(c.rel).map(C).filter(x=>x?.alive&&x.age>=18).sort((a,b)=>rel(c,a).v-rel(c,b).v)[0];return[c,o]},title:`A blade in the dark`,text:`{a} stands over {b}, who is asleep. {a} has waited a long time for this.`,ch:[[`Let it happen`,(a,b)=>{kill(b,`murdered in bed by ${a.name}`,a);emo(a,{anger:-40,grief:15})}],[`Still the hand`,(a,b)=>{bond(a,b,25);a.goal='peace';say(`${a.name} lowers the blade over ${b.name} and cannot say why.`,2,[a.id,b.id],'god')}],[`Wake the sleeper`,(a,b)=>duel(a,b,'in a dark bedroom')]]},
{f:()=>{const c=pick(adults().filter(x=>!partner(x))),o=c&&pick(adults().filter(x=>romOK(c,x)&&!partner(x)&&x.fac!==c.fac));return o&&[c,o]},title:`The wrong side of the river`,text:`{a} and {b} should be enemies. Instead they have met on the same bridge four nights running.`,ch:[[`Let love have them`,(a,b)=>{bond(a,b,75,'lover');a.goal=b.goal='love';emo(a,{love:40,joy:40});emo(b,{love:40,joy:40});say(`${a.name} and ${b.name} cross the river together.`,2,[a.id,b.id],'love')}],[`Let someone see them`,(a,b)=>{bond(a,b,40);emo(a,{fear:40});if(F(a.fac)&&F(b.fac))F(a.fac).host[b.fac]=F(b.fac).host[a.fac]=85;a.fac=null;say(`${a.name} is cast out for loving ${b.name}.`,2,[a.id,b.id],'love')}],[`Flood the bridge`,(a,b)=>{emo(a,{grief:35});emo(b,{grief:35});say(`The bridge is gone. ${a.name} and ${b.name} each think the other stopped coming.`,2,[a.id,b.id],'love')}]]},
{f:()=>{const c=pick(adults().filter(x=>power(x)<130));return c&&[c,c]},title:`Nobody special`,text:`{a} has no talent, no name and no luck. Tonight {a} looks straight up and asks for one chance.`,ch:[[`Grant a terrible gift`,a=>{a.skill=['Borrowed Divinity','S'];for(const k of['str','agi','mag'])a.stats[k]+=45;a.goal=pick(['power','throne','revenge']);a.fav=true;say(`Something answered ${a.name}.`,3,[a.id],'god')}],[`Make them the hero of an age`,a=>{a.fate='hero';a.fav=true;a.goal='power';say(`A prophecy nobody remembers writing now names ${a.name}.`,3,[a.id],'god')}],[`Say nothing`,a=>{emo(a,{grief:25,pride:20});a.goal='power';say(`${a.name} hears no answer, and decides to stop asking.`,2,[a.id])}]]},
{f:()=>{const f=pick(liveFacs().filter(x=>C(x.leader)?.alive&&adults().some(c=>c.fac===x.id&&c.id!==x.leader)));if(!f)return;return[pick(adults().filter(c=>c.fac===f.id&&c.id!==f.leader)),C(f.leader)]},title:`The cup`,text:`{a} has poisoned one of two cups. {b} is about to choose.`,ch:[[`Guide {b} to the poison`,(a,b)=>{const f=F(a.fac);if(kill(b,'a cup of wine, chosen freely',a)&&f){f.leader=a.id;say(`${a.name} takes the seat before the cup is cold.`,3,[a.id],'power')}}],[`Guide {b} to the clean cup`,(a,b)=>kill(a,'their own poison',b)],[`Spill both`,(a,b)=>{bond(a,b,-30);emo(b,{fear:35});say(`Two cups shatter at once between ${a.name} and ${b.name}. Neither mentions the smell.`,2,[a.id,b.id])}]]},
{f:()=>{const k=pick(alive().filter(c=>c.age>=8&&c.age<16));return k&&[k,k]},title:`A child at the testing stone`,text:`{a} is next in line at the awakening ceremony. The stone will show whatever you decide it shows.`,ch:[[`A blinding light`,a=>{for(const k in STATS)a.stats[k]+=30;a.sid=pick(skPool('S'));a.skill=[SK[a.sid].n,'S'];a.fav=true;say(`The testing stone cracks under ${a.name}'s hand. Every sect on the island sends a letter.`,3,[a.id],'power')}],[`Nothing at all`,a=>{emo(a,{grief:40,anger:30});a.traits=[...new Set([...a.traits,'Vengeful'])];say(`${a.name} awakens nothing. The other children are not kind about it.`,2,[a.id])}],[`Something wrong`,a=>{a.fate='villain';a.look.glow=true;a.look.eyeL=a.look.eyeR='#e0382f';say(`The stone turns black under ${a.name}'s hand. The priest drops it.`,3,[a.id],'god')}]]},
{f:()=>{const f=liveFacs().filter(x=>x.war)[0];return f&&C(f.leader)&&C(F(f.war)?.leader)&&[C(f.leader),C(F(f.war).leader)]},title:`Two tents, one hill`,text:`{a} and {b} have agreed to meet between the armies. Each has brought a treaty and a hidden knife.`,ch:[[`Let the treaty win`,(a,b)=>{const f=F(a.fac),e=F(b.fac);f.war=e.war=null;f.host[e.id]=e.host[f.id]=10;bond(a,b,40);say(`${a.name} and ${b.name} sign a peace on a drumhead.`,3,[a.id,b.id],'war')}],[`Let the knives win`,(a,b)=>duel(a,b,'at the peace talks')],[`Send a storm`,(a,b)=>{say(`Lightning burns both tents. Both armies call it an omen, each in its own favour.`,2,[a.id,b.id],'god');F(a.fac).host[b.fac]=F(b.fac).host[a.fac]=100}]]},
{f:()=>{const c=pick(adults().filter(x=>partner(x)&&rel(x,partner(x)).t==='spouse'));return c&&[c,partner(c)]},title:`A letter in the wrong hands`,text:`{b} has found a letter in {a}'s coat. It is addressed to someone else, and it is not about the weather.`,ch:[[`It is what it looks like`,(a,b)=>{bond(a,b,-80,'');emo(b,{anger:50,grief:40});b.goal='revenge';say(`${b.name} throws ${a.name}'s belongings into the street.`,2,[a.id,b.id],'love')}],[`It is a surprise gift, badly hidden`,(a,b)=>{bond(a,b,25);emo(b,{joy:30});say(`${b.name} never admits to having read the letter. ${a.name} never admits to knowing.`,1,[a.id,b.id],'love')}],[`Burn the letter unread`,(a,b)=>{bond(a,b,10);b.traits=[...new Set([...b.traits,'Stoic'])];say(`${b.name} burns a letter and asks no questions.`,1,[a.id,b.id])}]]},
{f:()=>{const c=pick(adults().filter(x=>x.age>55&&power(x)>250));const y=c&&pick(adults().filter(x=>x.age<26&&x!==c));return y&&[c,y]},title:`The old master's choice`,text:`{a} is dying slowly and has one technique left to pass on. {b} has been sweeping the yard for a year, hoping.`,ch:[[`Pass it on`,(a,b)=>{b.sid=a.sid;b.skill=[...a.skill];for(const k of['str','agi','mag'])b.stats[k]+=30;bond(a,b,60);b.fav=true;say(`${a.name} teaches ${b.name} the last form at dawn.`,2,[a.id,b.id],'power')}],[`Take it to the grave`,a=>{say(`${a.name} decides some things should end.`,2,[a.id])}],[`The student steals it`,(a,b)=>{b.sid=a.sid;b.skill=[...a.skill];b.karma-=30;bond(a,b,-80);b.traits=[...new Set([...b.traits,'Cunning'])];say(`${b.name} reads ${a.name}'s manual by candle and is gone by morning.`,2,[a.id,b.id],'power')}]]}
];

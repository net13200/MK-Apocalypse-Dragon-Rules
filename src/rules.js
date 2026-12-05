const MODULES = [
{
id:"factions", title:"Faction tokens", group:"Core rules", pages:"6, 47",
lesson:[
{h:"Setup and gaining tokens", p:6, pts:[
"Two factions, 12 tokens each: the Apocalypse Cult and the Council of the Void.",
"At the start of the game shuffle each faction's tokens into its own face-down pile.",
"Whatever gives you a token tells you which faction it comes from. Take the top token of that pile and place it face up in your play area.",
"If a pile runs out, reshuffle that faction's discards into a new pile."]},
{h:"Using them", p:6, pts:[
"Effects are on the Faction token reference cards.",
"Unless noted otherwise, use them only on your own turn.",
"You may not use more than one token with the same name in a turn.",
"Once used, discard the token.",
"Instead of using its ability, you may discard a token while interacting for 1 Fame or 3 Influence.",
"Like Skill tokens, you can use them while knocked out.",
"Each unused token is worth 1 Fame in final scoring."]},
{h:"Just Fame variant", p:6, pts:["You may play without Faction tokens: whenever you would gain one, gain 1 Fame instead."]},
{h:"FAQ: Scroll of Seeking", p:47, pts:["Inhabited sites: village, monastery, keep, mage tower, city, oasis, and refugee camp (Lost Legion)."]}
],
quiz:[
{q:"It's another player's turn. Can you use a Faction token?",o:["Yes, any time","Only if the token says so","Only during combat","Never"],a:1,e:"Unless otherwise noted, Faction tokens may only be used on your own turn.",p:6},
{q:"You hold two copies of the same Faction token. How many can you use this turn?",o:["Both","One","Two, but only in different phases","None, duplicates cancel"],a:1,e:"You may not use more than one token with the same name per turn.",p:6},
{q:"While interacting, what can you get by discarding an unused Faction token instead of using its ability?",o:["2 Fame","1 Fame or 3 Influence","1 Reputation","A random crystal"],a:1,e:"It may be discarded when interacting for either 1 Fame or 3 Influence.",p:6},
{q:"You're knocked out. Can you still use Faction tokens?",o:["Yes, like Skill tokens","No","Only Council tokens","Only to discard for Fame"],a:0,e:"Like Skill tokens, Faction tokens may be used while knocked out.",p:6},
{q:"How much are unused Faction tokens worth in final scoring?",o:["Nothing","1 Fame each","2 Fame each","3 Fame each"],a:1,e:"Each unused Faction token at game end is worth 1 Fame.",p:6},
{q:"The Apocalypse pile is empty and you gain an Apocalypse token. What happens?",o:["You gain nothing","Take a Council token instead","Reshuffle the Apocalypse discards into a new pile","Gain 1 Fame instead"],a:2,e:"Reshuffle the discarded tokens from that faction to form a new draw pile.",p:6}
]},
{
id:"coral", title:"Coral and Set Aside", group:"Core rules", pages:"5, 7, 46, 47",
lesson:[
{h:"Coral", p:7, pts:["Treat Coral like any other Hero.","One of her unique Basic Action cards, Quick-Witted, has a new effect: Set Aside (the effect itself is printed on the card).","Her components: Hero card, 16 Basic Action cards, 11 Skill tokens with 2 description cards, a figure and a Round Order token (p. 5)."]},
{h:"Set Aside", p:7, pts:[
"The card is not shuffled into your Deed deck at the start of each Round. Set it aside before you shuffle.",
"While it's set aside, whenever you would draw from your Deed deck, including each card of your opening hand, you may put it into your hand instead.",
"If your Deed deck is empty and you would draw, you must take it.",
"Another effect can still shuffle it into your deck, for example the Night Tactic Long Night."]},
{h:"FAQ: Tempered Steel", p:46, pts:["If you play the basic effect in your Attack phase, you just get the Attack value. For example, an Ambush bonus played earlier this turn can apply to it.","In PvP: Block 2 in the Melee Attacks phase, then Attack 1 on your next Attack; or Block 1, then Attack 2."]},
{h:"FAQ: Coordinated Attack", p:46, pts:["To decide whether an attack gets +1, compare its original value (before any +1) with the original values of attacks you've already played.","The Skill's own Attack 1 counts. So a card played sideways for Attack 1 gets no +1.","Example against a High Dragon (Armor 9): Skill 1 + sideways 1 + Determination 2+1 + Improvisation 3+1 = 9."]},
{h:"FAQ: Combat Healer", p:46, pts:["You still can't assign damage to the same Unit twice in one combat.","But you can, for example, wound Utem Swordsmen for Block 6, prevent that wound with the Skill, then assign damage to them later in the same combat."]},
{h:"FAQ: Commandeer Vessel", p:46, pts:[
"A coastline space is a space on the edge of the map, continuing from the coastline on the portal tile.",
"Movement along revealed coastline spaces works like Wings of Wind: decide how many Move points to spend and which space you end in. You don't count as having been in the spaces between.",
"Unlike Wings of Wind, you can do it several times and explore in between, as with normal movement. Usually, move one coastline space at a time.",
"In Against the Horsemen, every space on the map's edge counts as coastline (p. 28)."]},
{h:"FAQ: Improve Fate and Change Fate", p:47, pts:["The card you discard may not be a Wound."]}
],
quiz:[
{q:"A Set Aside card is waiting and you draw your opening hand. What can you do?",o:["Nothing until the Round's first turn","For any draw, take the set-aside card instead","Only take it as your last card","Only take it if the deck is empty"],a:1,e:"Any time you'd draw from the Deed deck, including your opening hand, you may take it instead.",p:7},
{q:"Your Deed deck is empty, a card is set aside, and an effect makes you draw. What happens?",o:["You may take it","You must take it","You draw nothing","You shuffle your discard pile"],a:1,e:"If the Deed deck is empty and you would draw, you must put the set-aside card into your hand.",p:7},
{q:"Can a Set Aside card end up shuffled into your Deed deck?",o:["Never","Yes, by another effect such as Long Night","Only at the end of a Day","Only if you choose"],a:1,e:"Another effect, such as the Night Tactic Long Night, can still shuffle it in.",p:7},
{q:"Coordinated Attack: you play the Skill (Attack 1) and a card sideways (Attack 1). Does the sideways card get +1?",o:["Yes","No, its original value matches the Skill's Attack 1","Only against Fortified enemies","Only in the Ranged phase"],a:1,e:"The Skill's Attack 1 counts, so a sideways Attack 1 isn't a different value and gets no +1.",p:46},
{q:"Combat Healer: can you assign damage to the same Unit twice in one combat?",o:["Yes, with Combat Healer","No, but after the Skill prevents a self-inflicted wound the Unit can still take damage later","No, and the Unit can't be used again","Yes, if it's unwounded"],a:1,e:"Double assignment is still not allowed. But you can wound Utem Swordsmen for Block 6, prevent it with the Skill, then assign damage to them later.",p:46},
{q:"Commandeer Vessel movement is most like which effect?",o:["Flight","Wings of Wind, but repeatable with exploring in between","Teleport to any space","Underground Travel"],a:1,e:"Like Wings of Wind you skip the spaces between. Unlike it, you may do it several times and explore in between.",p:46},
{q:"Improve Fate / Change Fate: may you discard a Wound to them?",o:["Yes","No","Only at Night","Only one Wound per turn"],a:1,e:"The card you discard may not be a Wound.",p:47},
{q:"Tempered Steel in PvP: what is the basic effect?",o:["Block 2 then Attack 1, or Block 1 then Attack 2","Attack 3","Block 3","It has no effect in PvP"],a:0,e:"Block 2 in the Melee Attacks phase then Attack 1 on your next Attack, or Block 1 then Attack 2.",p:46}
]},
{
id:"possessed", title:"Possessed enemies", group:"Core rules", pages:"7, 47, 48",
lesson:[
{h:"How they're built", p:7, pts:[
"Shuffle the 12 possessed tokens face down at the start. If you run out, reshuffle the discards.",
"If all possessed tokens are in use, the enemy simply isn't possessed.",
"A possessed enemy is a normal circular enemy token placed on top of a possessed token.",
"The text that tells you to draw a possessed enemy says which circular enemy colour to draw and which faction's token it gives.",
"Example: an Apocalypse-possessed brown enemy is a possessed token plus a brown enemy. Defeating it gives an Apocalypse Faction token in addition to the other rewards."]},
{h:"What the possessed token changes", p:7, pts:[
"Armor modifier: shown as −1, +1 or +2.",
"Attack modifier: applies to the topmost attack if the enemy has several. If the topmost attack is a Summon, it modifies the summoned enemy's topmost attack instead.",
"Psychic Attack 1–4: an extra attack that never benefits from the enemy's offensive abilities.",
"Fame modifier: shown as −1 or +1.",
"Every possessed enemy gives a Faction token when defeated."]},
{h:"FAQ", p:47, pts:["Elusive enemies (Lost Legion): both Armor values get the same modifier.","Krang's Puppet Master: you keep only the circular enemy token. The possession ends when the enemy is defeated."]}
],
quiz:[
{q:"All 12 possessed tokens are in play and a rule says to draw a possessed enemy. What do you do?",o:["Reshuffle the discards","Don't add a possessed token: it's a normal enemy","Take one off the map","Use a Faction token instead"],a:1,e:"If all possessed tokens are in use, don't place one with the enemy.",p:7},
{q:"A possessed token gives +1 Attack to an enemy whose topmost attack is a Summon. What gets +1?",o:["Nothing","The enemy's second attack","The summoned enemy's topmost Attack","The Summon gains Fire"],a:2,e:"If the topmost attack is a Summon, the summoned enemy's topmost Attack is modified instead.",p:7},
{q:"An enemy with Brutal gets a possessed token with Psychic Attack 2. Is the Psychic Attack Brutal?",o:["Yes","No: Psychic Attacks never gain offensive abilities","Only at Night","Only if blocked inefficiently"],a:1,e:"The Psychic Attack does not benefit from any of the enemy's offensive abilities.",p:7},
{q:"An Elusive enemy gets a possessed token with +1 Armor. What changes?",o:["Only its higher Armor","Only its lower Armor","Both Armor values +1","Neither"],a:2,e:"Both Armor values are modified by the same amount.",p:47},
{q:"You take a possessed enemy with Krang's Puppet Master. What do you keep?",o:["Both tokens","Only the circular enemy token","Only the possessed token","Nothing"],a:1,e:"You only get the circular token; the possession ends once the enemy is defeated.",p:47},
{q:"What does every possessed enemy always give when defeated, besides its Fame?",o:["A random crystal","A Faction token","A Wound for each player","1 Reputation"],a:1,e:"Each possessed enemy gives a Faction token when defeated, from the faction named by the effect that created it.",p:7},
{q:"An enemy has two attacks: Attack 4, then Fire Attack 3. Its possessed token gives +1 Attack. What changes?",o:["Both attacks +1","Only Attack 4 (the topmost)","Only the Fire Attack","You choose"],a:1,e:"The modifier applies to the topmost attack when the enemy has multiple attacks.",p:7}
]},
{
id:"psychic", title:"Psychic Attack and Block", group:"Core rules", pages:"8, 47, 48",
lesson:[
{h:"What a Psychic Attack is", p:8, pts:["It never benefits from any of the enemy's offensive abilities.","It's not a physical attack and never has an elemental type."]},
{h:"Blocking it", p:8, pts:[
"Only Psychic Block is efficient. All other Block is inefficient (halved).",
"Influence points can be spent as Psychic Block. Unlike Block, Influence from the same source can be split across different Psychic Attacks.",
"Psychic Block can only block Psychic Attacks, never physical, Ice, Fire or Cold Fire attacks."]},
{h:"Assigning damage", p:8, pts:["To a Unit: use the Unit's level as its Armor.","To your Hero: use your Hero's Armor as normal."]},
{h:"FAQ", p:47, pts:["Battle Hardened (Krang) and Elemental Resistance (Shades of Tezla) each let you ignore 1 point of Psychic damage.","A Unit can resist Psychic damage, e.g. through Veil of Mist (Lost Legion). Handle the resistance normally, still using the Unit's level as its Armor."]}
],
quiz:[
{q:"You block Psychic Attack 4 with Ice Block 6. Is it blocked?",o:["Yes, Ice is efficient","No: non-Psychic Block is halved, giving 3","Yes, any 4 Block works","No, Psychic Attacks can't be blocked"],a:1,e:"Only Psychic Block is efficient; all other Block is halved.",p:8},
{q:"Can you use Psychic Block against a Fire Attack?",o:["Yes, efficiently","Yes, but halved","No, never","Only with Influence"],a:2,e:"Psychic Block may only block Psychic Attacks.",p:8},
{q:"You have 5 Influence from one card and face two Psychic Attacks of 2 and 3. Can you block both?",o:["No, one source blocks one attack","Yes: Influence from one source can be split across Psychic Attacks","Only if you have a Psychic Block card too","Only half counts"],a:1,e:"Unlike Block, Influence from the same source may block different Psychic Attacks.",p:8},
{q:"A level III Unit with Armor 5 takes Psychic damage. What Armor does it use?",o:["5","3 (its level)","Half of 5","0"],a:1,e:"When Psychic damage goes to a Unit, use its level as its Armor.",p:8},
{q:"Psychic damage is assigned to your Hero. What Armor do you use?",o:["Your Hero's normal Armor","Your level","Half your Armor","2"],a:0,e:"Use your Hero's Armor value as normal.",p:8},
{q:"Does a Psychic Attack ever have an element?",o:["Yes, Cold Fire","Only if the enemy's other attack has one","Never","Only from possessed tokens"],a:2,e:"A Psychic Attack is not physical and may never have an elemental type.",p:8},
{q:"Which Skills let you ignore 1 point of Psychic damage?",o:["Battle Hardened (Krang) and Elemental Resistance (Shades of Tezla)","Only Battle Hardened","Any resistance","None"],a:0,e:"Both skills allow ignoring 1 point of Psychic damage.",p:47},
{q:"A Unit with Veil of Mist resistance takes Psychic damage. What do you do?",o:["Ignore the resistance","Handle the resistance normally, using its level as its Armor","Double its Armor","Damage goes to the Hero instead"],a:1,e:"Handle resistance in the normal way, with the Unit's level as its Armor.",p:47}
]},
{
id:"oasis", title:"Oasis, Ziggurat and Pyramid", group:"Core rules", pages:"8–9",
lesson:[
{h:"Oasis", p:8, pts:["When interacting there you may recruit village Units, buy healing, and buy and sell mana crystals.","If you start your turn on an oasis, you get Move 2.","It counts as an inhabited site (p. 13)."]},
{h:"Entering a ziggurat or pyramid", p:8, pts:[
"These are adventure sites. You may ignore them, even when standing on them.",
"Entering is your action. For the whole action part of the turn you can't use Units at all: no activating, no assigning damage.",
"Healing may be used before the combat starts.",
"Only Wounds added to your hand during combat count towards knock out.",
"You start on floor 1."]},
{h:"Floors and traps", p:8, pts:[
"On each floor you meet a trap, then either fight an Apocalypse possessed enemy and leave, or go up (1→2, 2→3).",
"Trap dice: roll 3 mana dice on floor 1, 2 on floor 2 and 1 on floor 3. Pick one rolled colour (no choice on floor 3). The Site Description card shows that colour's trap.",
"Block the trap's attack or take its damage, as in combat. Traps can't be prevented from attacking, but effects that reduce attack values work."]},
{h:"Enemy colour by floor", p:8, pts:["Ziggurat: floor 1 green, floor 2 purple, floor 3 brown.","Pyramid: floor 1 gray, floor 2 white, floor 3 red.","Reveal a random possessed token plus a random enemy of that colour."]},
{h:"Win or lose", p:8, pts:[
"Lose: discard the tokens. Your action ends with no reward.",
"Win: take the floor's reward from the Site Description card and an Apocalypse Faction token. Put your Shield on that floor's number.",
"Example: a ziggurat floor 1 reward is two random mana crystals (p. 9).",
"You may not enter the same site again this game.",
"Others may enter, but they can't leave on a marked floor, and can't go up to a floor if it and every floor above it are marked. With all three floors marked, nobody may enter."]},
{h:"Final scoring", p:8, pts:["Each ziggurat and pyramid gives 2 Fame towards Greatest Adventurer to everyone with a Shield on it."]}
],
quiz:[
{q:"You start your turn on an oasis. What do you get?",o:["Heal 1","Move 2","1 random crystal","Nothing unless you interact"],a:1,e:"An oasis revitalises you: start your turn there and get Move 2.",p:8},
{q:"Which Units can you recruit at an oasis?",o:["Any Unit","Units recruitable at villages","Units recruitable at monasteries","None"],a:1,e:"You may recruit Units that can be recruited at villages.",p:8},
{q:"Inside a ziggurat, can a Unit absorb a trap's damage?",o:["Yes","No, no Units for the whole action","Only unwounded Units","Only on floor 1"],a:1,e:"For the entire action part of your turn, you can't use Units: no abilities, no damage.",p:8},
{q:"How many mana dice do you roll for the trap on floor 2?",o:["1","2","3","None"],a:1,e:"3 dice on floor 1, 2 on floor 2, 1 on floor 3.",p:8},
{q:"Can a trap be prevented from attacking?",o:["Yes, like any enemy","No, but effects that reduce attack values work","No, and nothing affects it","Only with Arcane effects"],a:1,e:"Traps can't be prevented from attacking; attack-reducing effects do work.",p:8},
{q:"What colour enemy do you fight on pyramid floor 2?",o:["Purple","White","Gray","Red"],a:1,e:"Pyramid: 1 gray, 2 white, 3 red.",p:8},
{q:"What colour enemy do you fight on ziggurat floor 3?",o:["Brown","Red","Purple","Green"],a:0,e:"Ziggurat: 1 green, 2 purple, 3 brown.",p:8},
{q:"Floor 2 of a ziggurat is marked by another player. You enter. What can you do?",o:["Anything","Leave on floor 1 or floor 3, but not floor 2","Only fight on floor 2","You can't enter"],a:1,e:"You can't leave on a marked floor. You can still go up through floor 2 because floor 3 is unmarked.",p:8},
{q:"Floors 2 and 3 are both marked. You're on floor 1. Can you go up?",o:["Yes","No: that floor and all after it are marked","Only to floor 2","Only with a Faction token"],a:1,e:"You may not ascend if that floor and every floor after it are marked.",p:8},
{q:"You won on floor 1 of a pyramid last Round. Can you enter it again?",o:["Yes, to try floor 2","No, never again this game","Only next Day","Only if all floors are free"],a:1,e:"You may not enter the same site again during the game.",p:8},
{q:"You lose the fight on floor 3. What happens?",o:["You keep the floor 2 reward","Discard the tokens, your action ends, no reward","You fall back to floor 2","You gain a Wound per floor"],a:1,e:"If you don't defeat the enemy, discard the tokens and the action is over without a reward.",p:8},
{q:"In a ziggurat, which Wounds count towards knock out?",o:["All Wounds this turn","Only Wounds added to your hand during combat","Trap Wounds only","None"],a:1,e:"Only Wounds added to your hand during combat count towards knock out.",p:8},
{q:"What do a ziggurat or pyramid with your Shield give in final scoring?",o:["1 Fame","2 Fame towards Greatest Adventurer","Floor number in Fame","3 Fame"],a:1,e:"Each gives 2 Fame (Greatest Adventurer) to anyone with a Shield on it.",p:8}
]},
{
id:"dragon", title:"The Apocalypse Dragon", group:"Core rules", pages:"10–11",
lesson:[
{h:"The figure and the heads", p:10, pts:[
"The figure covers 3 map spaces, as the scenario describes. Those spaces are not safe spaces.",
"Five large tokens, one per head: Death, Famine, Pestilence, War and Control. Each head is a separate enemy, including for cards like Flame Wave.",
"The scenario sets each head's level. Mark it (if above 0) with a neutral Shield, the level marker. The level sets the head's current Armor and Attack.",
"Control's level always equals the highest level among the other heads.",
"All heads have Arcane Immunity."]},
{h:"Attacking a head", p:10, pts:[
"Move into one of the Dragon's 3 spaces to attack it.",
"Attack ≥ the head's Armor reduces it one level. Mark the current level with your Shield. Don't move the level marker yet.",
"Attack ≥ a multiple of its Armor reduces it that many levels. Mark each level, starting with the current one.",
"All attacks targeting one head must be played in the same attack that combat phase.",
"You can target other heads or enemies in the same attack. Fortified and resistances work normally.",
"Control can never be attacked and never has player Shields."]},
{h:"Blocking the heads", p:10, pts:[
"The level marker's position shows which attack(s) a head uses.",
"Control at levels 4, 8 and 12: no attack. Instead it adds a bonus to each attack of the other heads.",
"Control at levels 3, 7 and 11: it summons one or more Apocalypse possessed enemies. As usual for summons, they're discarded after being blocked or dealing damage, with no Fame or Faction token.",
"A head with a player Shield on its level 1 doesn't attack. If level 1 of all four other heads is marked, Control doesn't attack either."]},
{h:"After combat", p:11, pts:[
"Only now move each level marker down to the next level without a player Shield.",
"If level 1 is marked, the head is defeated: remove its level marker.",
"Each player gains the Fame shown (1) for each level they reduced.",
"Adjust Control. Nobody ever gains Fame for Control.",
"When the other four heads are defeated, Control is defeated too (p. 10)."]},
{h:"Cooperative attacks", p:11, pts:[
"Same as a cooperative city attack: everyone agrees, heads (and other enemies) are dealt randomly, and everyone except the active player forfeits their next turn.",
"Joining players must be adjacent to one of the Dragon's spaces.",
"Only undefeated heads are dealt. Control is never dealt: it attacks every participating Hero, or gives its bonus at levels 4, 8 and 12.",
"Players fight one by one, active player first then in Round order. Each first moves into a Dragon space (no other movement).",
"Attacking your allocated heads is optional, but you suffer their attacks and Control's.",
"Level markers move only after everyone has finished.",
"If the Dragon is defeated, remove the figure. The initiator moves into the space they attacked from; the others stay where they were."]}
],
quiz:[
{q:"Can you end your move on a Dragon space without fighting?",o:["Yes, it's a safe space","No: you move in to attack, and the spaces aren't safe","Only at Night","Only if all heads are defeated"],a:1,e:"You must move into a Dragon space to attack it; those spaces are not safe.",p:10},
{q:"Death is level 3 and you play exactly twice its Armor at it. What do you mark?",o:["Level 3 only","Levels 3 and 2","Levels 2 and 1","You choose any two levels"],a:1,e:"Mark each level it's reduced by, starting with its current level.",p:10},
{q:"When does a head's level marker move after you reduce it?",o:["Immediately","At end of combat","At end of Round","At your next turn"],a:1,e:"The marker only moves once combat is over, down to the next level without a player Shield.",p:11},
{q:"Can you attack a head with a Ranged Attack in one phase and finish it with melee in the next?",o:["Yes","No: all attacks on a head must be in the same attack in one phase","Only with Siege","Only Control"],a:1,e:"All Attack abilities targeting a head must be played in the same attack during one combat phase.",p:10},
{q:"Famine is 5, War is 3, Death and Pestilence are 2. What level is Control?",o:["2","3","5","12"],a:2,e:"Control always equals the highest level among the other heads.",p:10},
{q:"Control is at level 8. What does it do in the Block phase?",o:["Attacks normally","Summons possessed enemies","Adds an Attack bonus to each other head's attacks","Nothing"],a:2,e:"At levels 4, 8 and 12 Control gives a bonus to the other heads' attacks.",p:10},
{q:"Control is at level 7. What does it do?",o:["Summons one or more Apocalypse possessed enemies","Bonus to other heads","Attacks with Psychic","Nothing"],a:0,e:"At levels 3, 7 and 11 Control summons Apocalypse possessed enemies.",p:10},
{q:"Control summons an Apocalypse possessed enemy. You block it and it's discarded. What do you gain?",o:["Its Fame","A Faction token","Fame and a Faction token","Nothing"],a:3,e:"Like any summoned enemy, it's discarded after it's blocked or deals its damage, and gives no Fame or Faction token.",p:10},
{q:"Can a Flame Wave-type card count the heads as several enemies?",o:["No, the Dragon is one enemy","Yes, each head is a separate enemy token","Only Control","Only defeated heads"],a:1,e:"Each head counts as a separate enemy token for cards such as Flame Wave.",p:10},
{q:"Can a non-Attack effect reduce a head's Armor?",o:["Yes","No: Arcane Immunity","Only at Night","Only for Control"],a:1,e:"All heads have Arcane Immunity, so non-Attack/Block effects don't affect them.",p:10},
{q:"How much Fame does reducing Control give?",o:["1 per level","Equal to its level","Never any","5 when it's defeated"],a:2,e:"Players never receive Fame for Control.",p:11},
{q:"A head's level 1 is already marked with your Shield, but combat isn't over. Does it attack?",o:["Yes","No","Only if it's Control","Only at half value"],a:1,e:"A head whose level 1 is marked with a player's Shield does not attack.",p:10},
{q:"In a cooperative attack on the Dragon, how is Control handled?",o:["Dealt randomly like the others","Never dealt: it attacks every participating Hero, or gives its bonus","It attacks only the initiator","It's ignored"],a:1,e:"Control is never randomly distributed. It attacks all participants, or gives its attack bonus at 4, 8 and 12.",p:11},
{q:"In a cooperative attack, when do level markers move?",o:["After each player's combat","After everyone has finished","At end of Round","Immediately"],a:1,e:"Markers move only once all participating players have finished their combat.",p:11},
{q:"The Dragon falls in a cooperative attack. Who moves into its space?",o:["Everyone","The initiator, into the space they attacked from","The player who dealt the final blow","Nobody"],a:1,e:"The initiator moves into the space they attacked from; others stay on their adjacent space.",p:11},
{q:"How much Fame does each level you reduce on a head give?",o:["1 (shown on the token)","2","Its Armor","Its level"],a:0,e:"A player receives the Fame shown (1) for each level they reduced it by.",p:11}
]},
{
id:"horsemen", title:"Destroyed sites and the Four Horsemen", group:"Core rules", pages:"4, 11",
lesson:[
{h:"Destroyed sites", p:11, pts:[
"Place a Destroyed Site token on it. The site no longer exists.",
"Shield tokens on it still score at game end, as if it weren't destroyed.",
"The terrain is unchanged and movement isn't affected."]},
{h:"The Horsemen", p:11, pts:[
"War, Death, Famine and Pestilence. Each is an enemy token with '?' for Attack, Armor and Fame. The values come from its Horseman card at its current level.",
"The scenario gives the level. Mark it on the card with a neutral Shield."]},
{h:"Fighting a Horseman", p:11, pts:[
"Being in its space doesn't force a fight: you may choose to fight it as your action.",
"If an unconquered fortified site is in that space, you must assault it as usual, and may also fight the Horseman in that combat. The Horseman is not fortified.",
"If your move provoked rampaging enemies, fight them as usual, and you may add the Horseman.",
"You may also challenge adjacent rampaging enemies into the same combat."]},
{h:"Defeating one", p:11, pts:["Gain Fame for its level plus an Apocalypse Faction token.","Remove its enemy token from the map.","Replace the neutral Shield on its card with your Shield."]}
],
quiz:[
{q:"A site is destroyed. Does your Shield on it still score?",o:["No","Yes, as if it weren't destroyed","Half value","Only for Greatest Conqueror"],a:1,e:"Players still score any Shield tokens on it for the achievements.",p:11},
{q:"Does a Destroyed Site token change the terrain or move cost?",o:["It becomes wasteland","No","+1 move cost","It becomes impassable"],a:1,e:"It doesn't change the terrain or affect movement in any way.",p:11},
{q:"You end your move in a Horseman's space. Must you fight it?",o:["Yes, like a rampaging enemy","No, fighting it is optional as your action","Only at Night","Only if it's face up"],a:1,e:"You may choose to fight it as your action (one scenario overrides this for the central glade).",p:11},
{q:"A Horseman stands on an unconquered keep you move into. What happens?",o:["Fight only the Horseman","Assault the keep; you may add the Horseman, who is not fortified","The Horseman is fortified","You can't enter"],a:1,e:"You must assault the site, may also fight the Horseman, and it isn't fortified.",p:11},
{q:"What do you gain for defeating a Horseman?",o:["Fame by its level and an Apocalypse Faction token","Fame by its level only","A Council token","A Spell"],a:0,e:"Gain Fame indicated by its level and an Apocalypse Faction token.",p:11},
{q:"Where do a Horseman's Attack and Armor come from?",o:["Printed on its token","Its Horseman card, at its marked level","Its Dragon head","A random enemy"],a:1,e:"Its token shows '?'. The values depend on the level marked on its card.",p:11}
]},
{
id:"quests", title:"Quests", group:"Core rules", pages:"12–15, 47",
lesson:[
{h:"Setup", p:12, pts:[
"Decide beforehand whether you're scoring Greatest Quester. Making sure a village is visible at the start is recommended.",
"Shuffle the 9 starting Quest cards (marked * at the top right). Set aside players + 2 of them (4 in solo).",
"Shuffle the rest of the starting cards with the other Quest cards into a face-down deck. Put the set-aside cards on top.",
"Reveal 2 cards as the start of the offer, to the right of the deck. Follow any pre-step instructions on them.",
"Place Quest markers and neutral Shields in two piles. If quests score, put each Hero's Score marker on 0 of the Fame track. Add the Quest Scoring card."]},
{h:"Steps", p:12, pts:[
"Site icons: you must be at one of those sites. A monastery shown must not be destroyed. A keep, mage tower or city shown must be conquered or friendly, so interaction is possible.",
"Inhabited sites: village, monastery, keep, mage tower, city, oasis, refugee camp (p. 13).",
"Terrain icons: you must be on that terrain. Other icons: adjacent to a lake, or in a straight line with a marked space (p. 13).",
"Complete steps in ascending order. A lettered option (2a/2b) is any one of them.",
"Green tick: gain a quest point and complete the step. Move your Score marker one space on the Fame track.",
"You can complete several steps in a turn. One combat or interaction can complete steps on several quests.",
"Defeated enemies still give normal Fame and Faction tokens unless noted."]},
{h:"Quest types", p:13, pts:[
"Simple: one step, no marking.",
"Personal: marked with your Shield. Once someone completes step 1, only they may work on it. You may have your Shield on only one Personal quest.",
"Independent: each player marks their own progress with their own Shield.",
"Collective: one neutral Shield. Anyone may attempt the next step."]},
{h:"Quest markers", p:14, pts:[
"A marker icon means place that quest's numbered marker on a space. Once placed it stays unless the card says otherwise. From then on, the card's '+marker' icons mean 'the marked space'.",
"Never more than one Quest marker in a map space.",
"Some markers have symbols on the back, used as the card describes."]},
{h:"Turn flow", p:14, pts:[
"At the start of each turn: if the offer has fewer than players + 2 cards (4 in solo), reveal one into the leftmost slot.",
"Step done, quest not finished: gain a point, mark progress, and move the card to the leftmost slot.",
"Quest finished: gain a point, remove the Shields and any map marker. Keep the card only if its markers still have rules; discard it once those markers are all discarded."]},
{h:"Abandon, continue, fail", p:15, pts:[
"Abandon your Personal quest any time on your turn: −1 Reputation, swap your Shield for a neutral one, and move the card to the leftmost slot.",
"If you have no Personal quest, you may continue one marked with a neutral Shield (yours or someone else's). Swap in your Shield.",
"Failing: doesn't complete the step. −1 Reputation. Remove all tokens and remove cards underneath from the game. Remove the map marker. Discard the card unless it's needed as a reminder."]},
{h:"Round upkeep and other rules", p:15, pts:[
"Prepare the Round, from Round 2: right after refreshing the Spell offer, discard the two rightmost Quest cards. A player whose Shield is on a discarded Personal quest gets −1 Reputation. Remove its tokens, discard cards underneath, and remove its map markers.",
"Combat from a Quest card: you may not also challenge rampaging enemies.",
"Deck empty: shuffle the discards, after first discarding any reminder cards you no longer need.",
"Any quest that doesn't suit the scenario may be removed and replaced by the top card of the deck."]},
{h:"Quest FAQ", p:47, pts:[
"'Player' on quests means a real player, not a Dummy.",
"#5 Prove Yourself: no Magic Familiars. Keep revealing Regular Units until a different level II Unit appears. Steps 2 and 3 can be done in one turn if you fight several enemies and one is worth 4+ Fame.",
"#7 Random Objects: 'straight line' covers every space in a straight line with any 7.X marker.",
"#10 Free Wine: the Wound from step 1a doesn't count towards knock out.",
"#12 A Very Personal Quest: no Magic Familiars.",
"#13 The Burned Monastery: a monastery with a Destroyed Site token can be restored with it.",
"#15 Under Siege: Volkare may still attack the player."]}
],
quiz:[
{q:"Setting up a 3-player game: how many starting Quest cards go on top of the deck?",o:["3","5","4","9"],a:1,e:"Set aside players + 2 starting cards (4 in solo) and put them on top.",p:12},
{q:"How many Quest cards does the offer start with?",o:["2","Players + 2","4","1"],a:0,e:"Reveal the top 2 cards to start the offer. It grows each turn up to players + 2 (4 solo).",p:12},
{q:"Solo: what is the maximum size of the Quest offer?",o:["3","4","5","2"],a:1,e:"Players + 2, or 4 in a solo game.",p:14},
{q:"Arythea completed step 1 of a Personal quest. Can Tovak attempt step 2?",o:["Yes","No: once someone completes step 1, only they may","Only if she abandons it","Only on a different turn"],a:1,e:"Once a player completes step 1 of a Personal quest, no one else may attempt any step.",p:13},
{q:"Can you have Shields on two Personal quests?",o:["Yes","No, only one at a time","Only in solo","Up to players + 2"],a:1,e:"You may have a Shield on only one Personal quest at a time.",p:13},
{q:"How is progress on a Collective quest marked?",o:["Each player's Shield","One neutral Shield; anyone can do the next step","Quest markers","Not marked"],a:1,e:"Collective progress uses a neutral Shield; any player may attempt the next step.",p:13},
{q:"What does abandoning your Personal quest cost?",o:["Nothing","−1 Reputation","1 Fame","Your quest points"],a:1,e:"−1 Reputation; replace your Shield with a neutral one.",p:15},
{q:"Can one combat complete steps on two different quests?",o:["No","Yes","Only Collective ones","Only if both are Simple"],a:1,e:"The same combat or interaction may be used to complete a step of multiple quests.",p:13},
{q:"A quest step shows a keep. Where must you be?",o:["Any keep","A conquered or friendly keep (interaction possible)","An unconquered keep","Adjacent to a keep"],a:1,e:"A keep, mage tower or city shown must be conquered or friendly.",p:12},
{q:"Prepare the Round, Round 2: what happens to Quests?",o:["Nothing","Right after refreshing Spells, discard the two rightmost Quest cards","Discard the whole offer","Reveal 2 new cards"],a:1,e:"From Round 2, discard the two rightmost Quest cards after refreshing the Spell offer.",p:15},
{q:"Your Personal quest is discarded in Prepare the Round. What happens?",o:["Nothing","You get −1 Reputation","You lose your quest points","You keep it"],a:1,e:"A player with their Shield on a discarded Personal quest gets −1 Reputation.",p:15},
{q:"You fight enemies for a Quest step. Can you also challenge an adjacent rampaging enemy?",o:["Yes","No","Only orcs","Only if the quest says so"],a:1,e:"In combat on a Quest card, you may not also challenge rampaging enemies.",p:15},
{q:"You complete a step but not the whole quest. Where does the card go?",o:["Stays in place","To the leftmost slot of the offer","To the rightmost slot","Under the deck"],a:1,e:"Move the Quest card to the leftmost space of the offer.",p:14},
{q:"How many Quest markers may share one map space?",o:["Any number","One","Two","One per quest"],a:1,e:"No more than one Quest marker may be placed in the same map space.",p:14},
{q:"A quest says you've failed it. Do you get the step's quest point?",o:["Yes","No, and you get −1 Reputation","No, but no penalty","You lose 1 quest point"],a:1,e:"Failing doesn't complete the step, and you get −1 Reputation.",p:15},
{q:"For quests, does a Dummy player count as a 'player'?",o:["Yes","No, only real players","Only for Collective quests","Only the Proxy player"],a:1,e:"For all quests, 'player' means a real player, not a Dummy.",p:47}
]},
{
id:"crystals", title:"Random mana crystals", group:"Core rules", pages:"15, 45",
lesson:[
{h:"Gaining a random crystal", p:15, pts:["Roll a mana die.","Basic colour: gain that crystal.","Gold: you choose the colour.","Black: gain Fame +1 instead."]},
{h:"Variant: alternatives", p:45, pts:[
"Optional uses: when you roll a basic colour you already have 3 of; when you roll gold and already have 3 of every colour; or instead of the +1 Fame on black.",
"Pick which alternatives to allow: reroll until allowed; gain a random Faction token (agree beforehand which factions); or, with quests, reveal a Quest card into your play area.",
"That Quest card is yours to work on. At any time you may open it to the other players (this can't be undone). Keep it until it's completed."]}
],
quiz:[
{q:"You roll black for a random crystal. What happens?",o:["Black crystal","Fame +1 instead","Reroll","Nothing"],a:1,e:"If you roll black, get Fame +1 instead.",p:15},
{q:"You roll gold for a random crystal. What happens?",o:["Gold crystal","You choose the colour","Fame +1","Reroll"],a:1,e:"If you roll gold, you choose the colour you gain.",p:15},
{q:"In the alternatives variant, you reveal a Quest card instead of a crystal. Who can work on it?",o:["Everyone","You, until you announce others may too (irreversible)","Only you, forever","Nobody until next Round"],a:1,e:"You may perform its steps. At any time you may let others join, and you can't reverse that.",p:45}
]},
{
id:"proxy", title:"Proxy player", group:"Core rules", pages:"16–19",
lesson:[
{h:"Setup and dice", p:16, pts:["Set it up like a Dummy player, plus its Hero figure and the Proxy Player card.","Tactics are picked the same way as for a Dummy.","Unlike a Dummy, a Proxy counts as a player for the number of mana dice in the Source and Units in the offer."]},
{h:"Its turn", p:16, pts:[
"Figure not on the map: place it on the portal.",
"Deed deck empty: it announces End of the Round. Others get one more turn.",
"Has an objective card: put a Shield on it, then flip 3 Deed cards to the discard pile.",
"No objective (first turn each Round, or after completing one): flip 1 card as the new objective, then flip 2 to the discard pile.",
"Check the colour of the last flipped card. For each Proxy crystal of that colour, flip one more card.",
"Ends its turn on the portal: remove the figure."]},
{h:"Objective by colour", p:16, pts:[
"Green: closest unconquered adventure site. A partly conquered site, like a ziggurat without its Shield, counts.",
"Red: closest unconquered fortified site or non-destroyed monastery (conquer or burn).",
"White: closest site where it can currently recruit a Unit, or learn an Advanced Action from the Unit offer or a Spell it has a matching crystal for. Unconquered fortified sites and other players' keeps don't count.",
"Blue: closest site meeting any green, red or white condition that is further from the portal than the Proxy is.",
"No valid site or path: go to the closest space it can explore from. If exploring is impossible, go to the closest green, red or white site regardless of distance from the portal (p. 17).",
"Dual-colour action cards: use the closer target from either colour (p. 17)."]},
{h:"Movement", p:17, pts:[
"Spaces = +2 if the objective is an Advanced Action or one of the Hero's unique Basic Actions (+1 otherwise), +1 per Shield on the objective, and +1 if the Source has a matching die (or gold by Day). Basic colour is used before gold. Reroll that die.",
"Terrain cost is irrelevant. It can't enter a space with another Hero, a lake or a mountain. Only pick destinations with a path avoiding them.",
"It moves as directly as possible.",
"If it provokes or would pass through a rampaging enemy, it stops and fights that enemy as its action. Avoid this if an equally direct path exists. Ending next to one is fine.",
"Passing through an unconquered fortified site or another player's keep: it stops and attacks it, unless an equally direct path avoids it.",
"If you choose between paths, you can't steer it into a forced fight. If a fight is unavoidable, move it as far as possible first.",
"Every choice is made by the player with the lowest Fame. Ties go to the later player in Round order (p. 18)."]},
{h:"Resolving actions", p:18, pts:[
"City: discard the lowest-Fame defender and place a Proxy Shield. If it was the last, the city is conquered. Otherwise move back to the last safe space.",
"Other fortified sites: discard all enemies and mark it conquered. Another player's keep loses that player's Shield.",
"Ruins with enemies: discard the lowest-Fame one. When none are left, it's conquered: discard the ruins token and add a Shield.",
"Other adventure sites: discard all enemies and add a Shield. An altar discards its ruins token. A multi-section site (ziggurat) takes a Shield on its lowest open section.",
"Burn a monastery: mark it with a Shield (destroyed).",
"Explore: reveal one tile. Pick its position before looking at it.",
"Rampaging enemy: discard it.",
"After each of these, clear the objective's Shields and discard the objective card."]},
{h:"Interacting", p:19, pts:[
"It buys the cheapest available: a Unit, an Advanced Action (6) or a Spell (7).",
"Ties: a 6-cost Unit beats an Advanced Action, and a 7-cost Unit beats a Spell.",
"Spells only if it has a crystal matching a Spell in the offer. It keeps the crystal.",
"Recruiting discards the cheapest Unit matching the site type. Learning discards an Advanced Action from the Unit offer, or a matching Spell from the Spell offer.",
"Then clear the objective as usual.",
"New Round: clear and discard its objective, then prepare like a Dummy.",
"Works best in cooperative or Solo Conquest. In other scenarios adjust it; e.g. in Against the Apocalypse, destroyed sites aren't objectives, and you may exclude ziggurats and pyramids."]}
],
quiz:[
{q:"Does a Proxy player add a die to the Source?",o:["No, like a Dummy","Yes, it counts as a player for dice and the Unit offer","Only in solo","Only by Day"],a:1,e:"Unlike a Dummy, the Proxy counts for the number of mana dice and Units in the offer.",p:16},
{q:"The Proxy has an objective card. What does it flip on its turn?",o:["1 objective + 2","Put a Shield on the objective, then flip 3","Flip 2","Nothing"],a:1,e:"With an objective: Shield on it, then flip three cards to the discard pile.",p:16},
{q:"The last flipped card is red and the Proxy has 2 red crystals. What happens?",o:["Nothing","Flip 2 more cards","Move +2","It gains a Spell"],a:1,e:"Flip as many additional cards as it has crystals of that colour.",p:16},
{q:"Objective is its Hero's unique Basic Action, with 1 Shield on it and a matching die in the Source. How far does it move?",o:["3","4","5","2"],a:1,e:"+2 (unique card) +1 (Shield) +1 (die) = 4.",p:19},
{q:"A white objective: does an unconquered keep where it could recruit count?",o:["Yes","No","Only by Day","Only with Reputation"],a:1,e:"An unconquered fortified site or another player's keep doesn't count.",p:16},
{q:"Can the Proxy move through a mountain or a lake?",o:["Yes, cost is irrelevant","No, never into another Hero, a lake or a mountain","Only lakes","Only by Day"],a:1,e:"It may not move into a space with another Hero, a lake or a mountain.",p:17},
{q:"Who decides the Proxy's choices?",o:["The first player","Lowest Fame; ties go to the later player in Round order","Highest Fame","Random"],a:1,e:"The player with the lowest Fame; if tied, the tied player later in the Round order.",p:18},
{q:"The Proxy attacks a city with 3 defenders. What happens?",o:["Conquers it","Discards the lowest-Fame defender, places a Shield, returns to the last safe space","Discards all","Nothing"],a:1,e:"Discard the lowest-Fame token, add a Shield. If enemies remain, move back to the last safe space.",p:18},
{q:"A tie at the site: a 6-Influence Unit or an Advanced Action. What does the Proxy take?",o:["The Advanced Action","The Unit","Neither","You choose"],a:1,e:"Between a Unit costing 6 and an Advanced Action, it recruits the Unit.",p:19},
{q:"The Proxy conquers a ziggurat. Where does its Shield go?",o:["Floor 3","On the lowest-numbered unconquered section","Its choice","Next to the site"],a:1,e:"For a site that can be conquered several times, put the Shield on the lowest unconquered section.",p:18}
]},
{
id:"older", title:"Rules from earlier expansions and campaigns", group:"Core rules", pages:"6, 20–21",
lesson:[
{h:"Lost Legion recap", p:20, pts:[
"Multiple attacks are separate. Block and assign them one by one, as if from different enemies. You can't block them as one group.",
"Preventing an enemy from attacking stops all its attacks. Affecting an attack affects only one (your choice).",
"An enemy is blocked only when all its attacks are blocked. City bonuses apply to each attack separately.",
"Arcane Immunity: no non-Attack/Block effects apply to the enemy. Effects on its attacks still work."]},
{h:"Starting at a higher level", p:20, pts:[
"Your Fame starts at the leftmost space of your level (+1 under Blitz rules).",
"For each even level, draw 2 Skills: keep 1, put 1 in the common pool. Take the command tokens for your level and 2 crystals in your Hero's colours.",
"Draw cards: Advanced Actions = level + 2, Units = level + 1, Spells = level, Artifacts = level − 1, Faction tokens = level − 2 (p. 21).",
"Free: one Advanced Action per even level.",
"You get 6 Influence per level. Costs: Advanced Action 6, Unit its cost, Spell 9 (or 7 + matching crystal), Artifact 12, Faction token 3, crystal 3 (p. 21).",
"Any Influence left over (any amount) gives 1 Fame.",
"Adjust the Influence per level to change the difficulty."]},
{h:"Campaign carry-over", p:21, pts:[
"Choose from the cards you kept instead of drawing new ones. Skills work as normal.",
"The campaign sets your starting level and which Faction tokens you can choose. Crystals can always be bought.",
"Wounds are removed. Thrown-away or stolen basic Actions return to your deck; other thrown-away cards return to their decks.",
"Banners start in your deck, not attached to a Unit.",
"Reputation: start where you ended, then move 3 spaces towards 0 (stopping at 0). Then apply the scenario's bonus, e.g. Blitz +2.",
"Short of Advanced Actions for your level: shuffle the AA offer, AAs in the Unit offer and thrown-away AAs into the deck, then draw one random AA for each missing one. You must keep it."]},
{h:"Campaign mode", p:6, pts:["Campaigns follow one storyline for competitive, cooperative or solo play, scored slightly differently.","Use the competitive sheet for competitive campaigns and the cooperative/solo sheet otherwise.","The separate Campaign book directs you from section to section. It isn't covered here."]}
],
quiz:[
{q:"An enemy has two attacks. You play an effect that prevents it from attacking. What happens?",o:["One attack stopped","Both attacks stopped","Neither, it has Arcane Immunity","You choose"],a:1,e:"Effects that prevent an enemy from attacking stop all its attacks.",p:20},
{q:"Arcane Immunity: can you reduce the attack value of such an enemy?",o:["No","Yes: its attacks aren't protected","Only with Spells","Only by half"],a:1,e:"The enemy is protected, its attacks are not.",p:20},
{q:"Starting at level 3: how much Influence do you get?",o:["12","18","15","9"],a:1,e:"6 Influence per level: 3 × 6 = 18.",p:20},
{q:"What does a Spell cost when starting at a higher level?",o:["7","9, or 7 plus a matching crystal","12","6"],a:1,e:"Spells cost 9 points, or 7 and a crystal of the right colour.",p:21},
{q:"You have 2 Influence left after buying. What do you get?",o:["Nothing","1 Fame","2 Fame","A crystal"],a:1,e:"If any Influence remains, gain 1 Fame no matter how much.",p:20},
{q:"Campaign: you ended the last scenario at Reputation +5. Where do you start (no bonus)?",o:["+5","+2","0","+3"],a:1,e:"Move 3 spaces towards the middle: +5 → +2.",p:21},
{q:"Campaign: you ended at +2 Reputation. Where do you start?",o:["−1","0","+2","+1"],a:1,e:"Move 3 towards the middle, stopping at 0.",p:21},
{q:"Campaign: you finished with a Banner on a Unit. Where does it start next scenario?",o:["On that Unit","In your deck","Discarded","Your choice"],a:1,e:"Banner Artifacts must start in your deck.",p:21},
{q:"How many Artifacts do you draw starting at level 4?",o:["4","3","2","5"],a:1,e:"Artifacts = character level − 1.",p:21}
]},
{
id:"intro", title:"First Reconnaissance and Solo Blitz", group:"Scenarios", pages:"22–24",
lesson:[
{h:"First Reconnaissance, Cooperative (2–4)", p:22, pts:[
"3 Rounds (2 days, 1 night). Wedge map, no limits. Countryside 8/9/11 sorted by number, 1 core city, 2 core non-city. Cities can't be entered.",
"1 Fame per tile revealed. No gold Units. Don't reveal Spells or AAs until needed.",
"Dummy takes a random Tactic first. After the first Day, the team removes one used player Tactic.",
"Revealing the city gives everyone one last turn. If the Round ends during that, the game ends.",
"Team score: lowest Fame plus best-per-category achievements, no titles. +10 for revealing the city, +30 per Round early, +1 per unflipped Dummy card, +5 if End of Round wasn't announced."]},
{h:"First Reconnaissance, Solo", p:23, pts:["4 Rounds (2 days, 2 nights). Wedge, 8 countryside tiles, 1 core city, 2 core non-city.","You pick a Tactic first, the Dummy takes a random one. Remove both after each Day or Night.","Revealing the city: you get one last turn, the Dummy doesn't. Score as cooperative, but with your Fame as base."]},
{h:"Solo Blitz", p:24, pts:[
"4 Rounds. Wedge, 6 countryside tiles, 1 core city, 1 core non-city. The city is level 6.",
"Blitz rules: start at 1 Fame and 2(+1) Reputation. +1 Fame each level up. One extra die in the Source and one extra Unit in the offer.",
"Conquering all cities gives you one last turn.",
"Score: 10 per city, +15 for all, +30 per Round early, +1 per unflipped Dummy card, +5 if End of Round wasn't announced."]}
],
quiz:[
{q:"Solo Blitz: what level is the city?",o:["5","6","8","4"],a:1,e:"The city is of level 6.",p:24},
{q:"Under Blitz rules, what do you start with?",o:["0 Fame, 0 Reputation","1 Fame and 2(+1) Reputation","3 Fame","1 Fame and 0 Reputation"],a:1,e:"Start with 1 Fame and 2(+1) Reputation, +1 Fame per level up, one extra die and Unit.",p:24},
{q:"First Reconnaissance: how much Fame does revealing any tile give?",o:["0","1","2","Only core tiles give Fame"],a:1,e:"A player scores 1 Fame whenever they reveal a new tile of any type.",p:22},
{q:"Solo First Reconnaissance: you reveal the city. Who gets a last turn?",o:["You and the Dummy","Only you","Nobody","The Dummy"],a:1,e:"You have one last turn; the Dummy does not.",p:23},
{q:"Cooperative First Reconnaissance: how much does revealing the city score?",o:["5","10","15","30"],a:1,e:"Score 10 points if you revealed the city.",p:22}
]},
{
id:"council", title:"For the Council", group:"Scenarios", pages:"24–25",
lesson:[
{h:"Overview", p:24, pts:["3 Rounds (2 days, 1 night). Uses the Quest rules.","Setup: shuffle the countryside tiles with a village and put a random one on top of the stack. That guarantees a village at the start.","Ends at the end of the second Day. The city is friendly: everyone puts a Shield on it, nobody leads it."]},
{h:"Competitive (2–4)", p:24, pts:[
"Wedge / Wedge / Open, 4 columns. Countryside 6/7/9, 1 city, 2/3/4 core non-city.",
"Success: every player at Reputation +1 or higher.",
"Score in quest points: Greatest Quester +3 (+1 tied). Standard titles score as quest points, but the per-item criteria don't.",
"Plus or minus your Reputation modifier. The X space is −10. Greatest Esteem (highest Reputation) +3 (+1 tied). Greatest Renown (highest Fame) +3 (+1 tied)."]},
{h:"Cooperative (2–4)", p:25, pts:["Fully open. Countryside 7/9/11, 1 city, 2/3/4 core non-city. One Dummy.","Win: everyone at +1 or higher.","Each player scores quest points plus their Reputation modifier (X = −10). The team score is the lowest player's score."]},
{h:"Solo", p:25, pts:["Wedge, 6 countryside tiles, 1 city, 2 core non-city.","After the first Day remove both used Tactics.","Win: Reputation +2 or higher. Score: quest points plus your Reputation modifier (X = −10)."]}
],
quiz:[
{q:"For the Council, solo: what Reputation do you need to win?",o:["+1","+2","+3","0"],a:1,e:"Solo needs Reputation +2 or higher; competitive and cooperative need +1 for everyone.",p:25},
{q:"For the Council: what is the base score?",o:["Fame","Quest points","Reputation","Cities"],a:1,e:"Use your quest points as a base.",p:24},
{q:"Competitive: does the Greatest Knowledge title score per Spell?",o:["Yes","No: the title scores (3, or 1 tied) but not the per-item criteria","No titles at all","Only for Spells"],a:1,e:"Score for standard titles, but not for each Spell or Advanced Action.",p:25},
{q:"Your Reputation Shield is on X. What happens?",o:["−5","−10 quest points","You lose","Nothing"],a:1,e:"A player on the X space scores −10 quest points.",p:25},
{q:"How does For the Council guarantee a village?",o:["A village tile is placed in the start tile","A random village countryside tile goes on top of the stack","The city counts","Quests create one"],a:1,e:"Shuffle all village countryside tiles, put one at random on top, then add the rest.",p:24},
{q:"Cooperative: what is the team score?",o:["The average","The lowest score of all players","The sum","The highest"],a:1,e:"You have one score as a team, equal to the lowest score of all players.",p:25}
]},
{
id:"againstapoc", title:"Against the Apocalypse", group:"Scenarios", pages:"26–28",
lesson:[
{h:"Overview", p:26, pts:[
"3 Rounds (2 days, 1 night). Blitz rules apply.",
"Setup: roll a mana die. Put a neutral Shield on the scenario card's mana symbol of that colour.",
"Each tile revealed: check the Shield's row. A site row whose site is on the tile: destroy that site. Rampaging row with a rampaging enemy: it becomes Apocalypse possessed (the leftmost one if several). Then move the Shield down one row, wrapping to the top.",
"If the indicated thing isn't there, move on and keep checking. Each tile must end up with exactly one destroyed site or one possessed rampager.",
"Skip this for tiles placed after the deck runs out.",
"A destroyed monastery adds no Advanced Action to the Unit offer."]},
{h:"Restoring and tokens", p:26, pts:[
"Destroyed sites can be restored. The scenario card shows the cost, and you usually stand on the site.",
"Restoring puts the Destroyed Site token in your Inventory and gives the card's reward. Restoring a Mage Tower doesn't give a Spell.",
"Defeat a possessed green rampager: 1 Destroyed Site token. A possessed red one: 2."]},
{h:"Competitive (2–4)", p:26, pts:[
"Wedge / Wedge / Open, 4 columns. Countryside 5/6/8, including both ziggurat tiles. 1 city. Core non-city 1/2/3, with exactly one pyramid tile.",
"End triggers when Destroyed Site tokens in Inventories ≥ players + 1, conquered floors ≥ players + 1, and at least one floor of both ziggurats and the pyramid is conquered. Then everyone gets one last turn.",
"Score 3 Fame per Destroyed Site token. Greatest Restorer +5 (+2 tied).",
"Ziggurat floors give Fame equal to the floor number; pyramid floors give double. Greatest Ascender +5 (+2 tied). The 2-Fame Greatest Adventurer still applies."]},
{h:"Cooperative (2–4)", p:27, pts:[
"Fully open. Countryside 5/7/9 including both ziggurats. 1 city. Core non-city 2/3/4 with exactly one pyramid.",
"End: tokens ≥ players + 2, floors ≥ players + 2, and a floor of each structure.",
"Team score: lowest Fame plus best-per-category achievements. +3 per token, +5 per floor, +15 for victory, +30 per Round early, +1 per Dummy card, +5 if End of Round wasn't announced."]},
{h:"Solo", p:28, pts:[
"Wedge. 4 countryside tiles, exactly one with a ziggurat. 1 city. 1 core non-city: the pyramid tile.",
"End: at least 2 Destroyed Site tokens, plus one floor of both the ziggurat and the pyramid.",
"+3 per token, +5 per structure with a floor conquered, +15 for victory, plus the time bonuses."]}
],
quiz:[
{q:"The Shield is on the village row, but the new tile has no village. What then?",o:["Nothing happens","Move the Shield down and keep checking until something applies","Destroy any site","Reroll"],a:1,e:"Keep checking rows until a site or rampager is present. Each new tile must get one.",p:26},
{q:"The tile has two rampaging enemies and the Shield is on the rampaging row. Which becomes possessed?",o:["Both","The leftmost","Your choice","The higher-level one"],a:1,e:"If there is more than one rampaging enemy, the leftmost is possessed.",p:26},
{q:"You restore a Mage Tower. Do you also get a Spell?",o:["Yes","No","Only by Day","Only if you pay 7"],a:1,e:"Restoring a Mage Tower does not gain you a Spell.",p:26},
{q:"How many Destroyed Site tokens does a possessed red rampager give?",o:["1","2","3","0"],a:1,e:"Green possessed rampager: 1 token. Red: 2.",p:26},
{q:"Competitive, 3 players: how many Destroyed Site tokens in Inventories are needed to end?",o:["3","4","5","6"],a:1,e:"Players + 1 = 4 (and floors ≥ players + 1, plus a floor on each structure).",p:26},
{q:"Competitive scoring: what does pyramid floor 3 give you?",o:["3 Fame","6 Fame (double the floor)","2 Fame","9 Fame"],a:1,e:"Pyramid floors score double the floor number; ziggurat floors score the floor number.",p:27},
{q:"Cooperative: how many points is each conquered floor worth?",o:["3","5","2","Its floor number"],a:1,e:"Score 5 points per conquered floor.",p:27},
{q:"Does a destroyed monastery add an Advanced Action to the Unit offer in this scenario?",o:["Yes","No","Only if restored","Only at Night"],a:1,e:"Don't add one for a destroyed monastery.",p:26},
{q:"Solo: what triggers the end?",o:["Players + 2 tokens","At least 2 tokens and one floor of both the ziggurat and the pyramid","All floors conquered","The city revealed"],a:1,e:"2+ Destroyed Site tokens and a conquered floor on both structures.",p:28}
]},
{
id:"againsthorse", title:"Against the Horsemen", group:"Scenarios", pages:"28–31",
lesson:[
{h:"Map and setup", p:28, pts:[
"4 Rounds (2 days, 2 nights). Predefined map: 11 countryside tiles, 4 core city tiles, 4 core non-city tiles. Each city is level 1.",
"Countryside tile 1 (magical glade in the centre) goes face up in the middle, with 6 countryside tiles around it. Then a ring of 4 countryside, 4 core non-city and 4 city tiles, all face down.",
"Every edge space counts as coastline for Commandeer Vessel.",
"Shuffle the 4 Horsemen face down, one on each core non-city tile, 6 spaces from the central glade.",
"Blitz rules apply (p. 29)."]},
{h:"The central space", p:29, pts:[
"Everyone starts there. It's also a portal, and several figures may share it.",
"End your turn there: remove your figure and put it back at the start of your next turn.",
"No PvP. The glade's healing and mana effects apply, even on your first turn."]},
{h:"Horsemen movement", p:29, pts:[
"At the end of each Round except the last, each Horseman moves 2 spaces closer to the centre.",
"They may enter any space: unrevealed, mountain, lake, fortified site or a Hero's space.",
"If there's a choice of space, the player with the lowest Tactic chooses.",
"A face-down Horseman on a revealed space flips face up and stays up."]},
{h:"End of Round 3: the ritual", p:29, pts:[
"Surviving Horsemen enter the glade and the portal closes. Anyone in that space is out of the game.",
"The space is no longer safe or a portal. Entering it means fighting all undefeated Horsemen as your action.",
"The Horsemen are fortified there, and Forced Withdrawal applies if any survive.",
"Round 4 multiplayer: with 2+ Horsemen in the centre you may attack cooperatively, like a city. Joiners must be adjacent to the centre. If all are defeated, the initiator moves in."]},
{h:"Horse variant", p:29, pts:["Each Horseman gets a face-down brown enemy as its horse. It moves with the Horseman and flips with it.","Attack the Horseman and you fight the horse too. A defeated horse gives its Fame. If the Horseman dies but the horse doesn't, discard the horse with no Fame."]},
{h:"Levels and scoring", p:30, pts:[
"Horseman level: competitive = number of players; cooperative = players + 2; solo = 2.",
"Defeating all Horsemen gives the remaining players one last turn (not the Dummy).",
"Competitive: 6 Fame per Horseman you defeated. Greatest Horseman Slayer +6 (+3 tied).",
"Cooperative: team lowest Fame + best achievements. +4 per Horseman, +6 if every player defeated one, +15 for all four, plus the time bonuses. At the end of the first Day and Night, the team agrees and removes one used player Tactic.",
"Solo: +4 per Horseman, +15 for all four, plus the time bonuses (p. 31)."]}
],
quiz:[
{q:"Against the Horsemen: what level is each city?",o:["1","2","Players + 2","5"],a:0,e:"Each city is level 1.",p:28},
{q:"How far do Horsemen move at the end of each Round?",o:["1 space","2 spaces closer to the centre","3 spaces","To the closest site"],a:1,e:"Each moves two spaces closer to the central glade (not after the last Round).",p:29},
{q:"Can a Horseman move into a mountain or a lake?",o:["No","Yes, any space, even unrevealed","Only revealed ones","Only lakes"],a:1,e:"A Horseman may move onto any space, even unrevealed, mountain, lake, fortified site or Hero.",p:29},
{q:"You end your turn in the central space early in the game. What happens?",o:["You stay","Remove your figure and put it back at the start of your next turn","You're attacked","You lose 1 Reputation"],a:1,e:"It works as a portal: remove the figure and return it at the start of your next turn.",p:29},
{q:"End of Round 3: you're in the central space. What happens?",o:["You fight the Horsemen","You're out of the game","You're pushed out","Nothing"],a:1,e:"Any player in the space when the ritual starts is out of the game.",p:29},
{q:"Round 4: you enter the centre with 2 Horsemen there. What applies?",o:["Optional fight","You must fight all undefeated Horsemen; they're fortified","They aren't fortified","You can't enter"],a:1,e:"Entering means fighting all undefeated Horsemen; they get site fortification.",p:29},
{q:"Cooperative, 3 players: what level are the Horsemen?",o:["3","5","2","4"],a:1,e:"Cooperative: players + 2 = 5.",p:30},
{q:"Solo: what level are the Horsemen?",o:["1","2","3","4"],a:1,e:"Solo: each Horseman is level 2.",p:30},
{q:"Competitive: what does each Horseman you defeat score?",o:["4","6","3","Its level"],a:1,e:"6 points each, plus Greatest Horseman Slayer +6 (+3 tied).",p:30},
{q:"Is PvP allowed in the central space?",o:["Yes","No","Only in Round 4","Only at Night"],a:1,e:"PvP combat is not allowed there.",p:29}
]},
{
id:"againstdragon", title:"Against the Dragon", group:"Scenarios", pages:"31–34",
lesson:[
{h:"Overview", p:31, pts:[
"4 Rounds (2 days, 2 nights). Blitz rules apply (p. 33).",
"Each Round the Apocalypse Round Order token goes last: the Dragon always acts last. From Round 2 on, discard the black mana tokens beside players' Round Order tokens.",
"It takes no turns after End of the Round is announced, and none ever again after it's first attacked in its lair."]},
{h:"Its turns by player count", p:31, pts:[
"Solo: 1 destroy, 2 nothing, 3 attack, 4 nothing, 5+ destroy.",
"2 players: 1 nothing, 2 attack, 3 destroy, 4 attack, 5+ destroy.",
"3 players: 1 destroy, 2–4 attack, 5+ destroy.",
"4 players: 1–4 attack, 5+ destroy."]},
{h:"Destroy a site", p:31, pts:[
"Targets: an undefeated rampaging enemy (orcs or draconum), an undestroyed inhabited site (village, monastery, keep, mage tower, oasis, refugee camp) or a crystal mine. Never the city. A burned monastery doesn't count.",
"Lair not revealed: the site furthest from the portal. Lair revealed: the site closest to a lair space. Distances are in revealed spaces. On a tie, the lowest Tactic chooses.",
"Remove enemies there. If it wasn't a rampager, add a Destroyed Site token. A Hero standing there is unharmed.",
"Out of Destroyed Site tokens: it only targets rampagers. If none remain, it doesn't destroy anything."]},
{h:"Attack a player", p:32, pts:[
"Only players without a black mana token this Round. Lair not revealed: the one furthest from the portal; revealed: the one closest to the lair. On a tie, the lowest Tactic chooses.",
"If the only remaining player is off the map (they ended on the portal), they aren't attacked: it destroys a site instead, and that player gets a black token. With several such players, the lowest Tactic picks who gets it.",
"The target may take their full turn in advance, as when attacked by a player: flip their Round Order token, then skip their next turn. Or not: then no Source die, no once-per-turn Skills and no end-of-turn sequence. Either way, no moving, exploring or other actions.",
"A player whose token is already flipped has no choice."]},
{h:"The air attack itself", p:32, pts:[
"Every head except Control attacks. Ignore Control completely. The heads can't be attacked or defeated in this combat.",
"Heads count as the level of the Round number (Round 2 = level 2), not their real level.",
"Fortified site (keep, mage tower, city) or crystal mine: two heads of your choice don't attack. Other inhabited site: one head. Magical glade: pay mana to stop heads: blue Death, white Famine, green Pestilence, red War. These ignore Arcane Immunity.",
"A site used this way is destroyed afterwards. Cities are never destroyed.",
"Afterwards the player gains Fame equal to the heads' level this Round and gets a black mana token."]},
{h:"The lair", p:32, pts:[
"Core non-city tile *3* is always used. When it's revealed, the figure covers the central wasteland and the 2 spaces above it.",
"Ignore the ruins in the top-right space. Terrain is unchanged.",
"Fight it with the standard Dragon rules."]},
{h:"Versions and scoring", p:33, pts:[
"Competitive: Wedge / Wedge / Open 4 columns. Countryside 6/7/9, 1 city (friendly), core non-city 1/2/3 including *3*. Heads at players + 1.",
"Competitive scoring, for each head except Control: Fame equal to your Shields on it, and +5 Greatest Slayer of that head. Ties go to whoever has a Shield on the highest level.",
"Cooperative: Fully open. Countryside 6/8/10, core non-city 2/3/4 including *3*. Heads at players + 3. At the end of the first Day and Night, remove one used player Tactic.",
"Cooperative and solo score: +5 per head (not Control), +15 for all heads, plus the time bonuses.",
"Solo (p. 34): Wedge, 5 countryside, 1 city, 2 core non-city including *3*. Heads at level 4.",
"When the Dragon is defeated: one last turn for every player (competitive), for every player except the Dummy (cooperative), or for you only (solo)."]}
],
quiz:[
{q:"3-player game: what does the Dragon do on its 1st turn of a Round?",o:["Attack a player","Destroy a site","Nothing","Move"],a:1,e:"3-player: 1st turn destroy; 2nd–4th attack; 5th+ destroy.",p:31},
{q:"2-player game: what does the Dragon do on its 1st turn of a Round?",o:["Destroy a site","Attack a player","Nothing","Attack both"],a:2,e:"2-player: 1st turn nothing, 2nd attack, 3rd destroy, 4th attack, 5th+ destroy.",p:31},
{q:"Solo: what does the Dragon do on its 3rd turn?",o:["Destroy a site","Attack you","Nothing","Fly to the lair"],a:1,e:"Solo: 1 destroy, 2 nothing, 3 attack, 4 nothing, 5+ destroy.",p:31},
{q:"In Round 3 the Dragon attacks you from the air. What level are its heads?",o:["Their marked level","3 (the Round number)","Players + 1","1"],a:1,e:"Treat each head's level as the Round number for these attacks.",p:32},
{q:"You're on a keep when the Dragon attacks. What happens?",o:["One head doesn't attack","Two heads of your choice don't attack, and the keep is then destroyed","No heads attack","Nothing"],a:1,e:"A fortified site or crystal mine stops two heads. A site used this way is destroyed (not cities).",p:32},
{q:"On a magical glade, what mana stops the War head?",o:["Blue","White","Green","Red"],a:3,e:"Blue Death, white Famine, green Pestilence, red War.",p:32},
{q:"Can the Dragon destroy the city?",o:["Yes","No, never","Only once the lair is revealed","Only at Night"],a:1,e:"The city may not be destroyed, and cities used for protection aren't destroyed either.",p:31},
{q:"The lair isn't revealed yet. Which site does the Dragon destroy?",o:["The one closest to the portal","The one furthest from the portal, in revealed spaces","A random one","The one closest to a player"],a:1,e:"Before the lair is revealed: furthest from the portal. After: closest to a lair space.",p:31},
{q:"After an air attack, how much Fame do you gain?",o:["None","Equal to the heads' level this Round","1 per head that attacked","5"],a:1,e:"Gain Fame equal to the level of the heads this Round.",p:32},
{q:"When does the Dragon stop taking turns for good?",o:["After End of Round","After it's first attacked in its lair","When the lair is revealed","Round 4"],a:1,e:"Once it's attacked in its lair for the first time, it takes no more turns.",p:33},
{q:"Competitive, 3 players: what level are the heads?",o:["3","4","5","6"],a:1,e:"Competitive: players + 1 = 4.",p:33},
{q:"Cooperative, 2 players: what level are the heads?",o:["4","5","3","6"],a:1,e:"Cooperative: players + 3 = 5.",p:33},
{q:"Solo: what level are the heads?",o:["3","4","5","6"],a:1,e:"Each head is level 4 in solo.",p:34},
{q:"Which tile holds the lair?",o:["Core city","Core non-city *3*","Countryside 15","A random core tile"],a:1,e:"Core non-city tile *3* is always used. The Dragon covers its central wasteland and the 2 spaces above.",p:32},
{q:"The Dragon attacks you from the air and your Round Order token is face up. What are your options?",o:["You must take your full turn in advance","Take your full turn in advance (then skip your next), or defend without it","You may move away first","You can explore before combat"],a:1,e:"Like being attacked by another player: take your turn in advance or not. You may never move or explore during it.",p:32},
{q:"The only player not yet attacked ended on the portal and is off the map. What happens?",o:["They're attacked when they return","The Dragon destroys a site instead and that player gets a black token","The Dragon skips its turn","It attacks someone else again"],a:1,e:"They aren't attacked: it destroys a site instead and a black mana token marks them.",p:32}
]},
{
id:"apochere", title:"Apocalypse is Here", group:"Scenarios", pages:"34–38",
lesson:[
{h:"Overview", p:34, pts:["6 Rounds (3 days, 3 nights). Stop the Horsemen, then defeat the Dragon.","Start: shuffle the 4 Horseman cards face down and set the head levels for your version.","Each Round the Apocalypse Round Order token goes last: the Horsemen act last."]},
{h:"Revealing Horsemen", p:35, pts:[
"Reveal a Horseman card once enough tiles are revealed. Its token goes on the central space of the newly revealed tile.",
"Solo and 2 players: after 1, 2, 4 and 6 tiles. 3 players: 1, 3, 5, 7. 4 players: 2, 4, 6, 8.",
"If one isn't out by the start of Round 2, 3, 4 or 5 (for the 1st, 2nd, 3rd and 4th Horseman), then after Tactics: reveal the top tile as far as possible from every Hero (ties: lowest Tactic) and place the next Horseman there.",
"Mark its starting level from your version."]},
{h:"The Horsemen's turn", p:35, pts:[
"Each Horseman on the map acts in the order revealed.",
"It heads for the closest undestroyed site in list A on its card, then list B, then C. If none exist, it doesn't move. Defeated-rampager spaces and burned monasteries never count. Distances are in revealed spaces; ties go to the lowest Tactic.",
"It moves 2 revealed spaces, or 1 or 0 if that reaches the site. It can enter any revealed space (p. 36).",
"Reaching the site: destroy it and raise the matching Dragon head by 1.",
"After its 4th destruction it leaves the game. Otherwise, if above level 1, it drops 1 level.",
"No Horseman turns after End of Round is announced."]},
{h:"The Dragon arrives", p:36, pts:[
"When the second City tile is revealed, the Dragon covers the city space and the 2 above it. Ignore sites there. The city space is Plains with no site.",
"Rampaging enemies on that City tile get possessed tokens: Apocalypse possessed.",
"Attacking it from the city space: it's fortified for that combat (only for that player in a cooperative attack).",
"Horsemen still on the map when the Dragon is first attacked are removed. That doesn't count as defeating them."]},
{h:"Horse variant", p:36, pts:["Here the horse is a face-up brown enemy placed with the Horseman. It moves with it and is removed if the Horseman is removed. Otherwise it works like the Against the Horsemen variant."]},
{h:"Versions", p:36, pts:[
"All versions: 2 core city tiles. The first city is friendly (everyone's Shield, no leader). The second was destroyed by the Dragon: treat it as Plains with no site.",
"Competitive: Wedge / Wedge / Open 4 columns. Countryside 7/8/10, core non-city 1/2/3. Horsemen level 5. Heads at players + 2.",
"Competitive scoring per head (not Control): your Shields, plus the matching Horseman's level if you defeated it. +5 Greatest Slayer. Ties go to the highest Shield (p. 37).",
"Cooperative (p. 37): Fully open, countryside 8/9/11, core non-city 2/3/4. Horsemen level 6. Heads at players + 4. Score: lowest Fame, +3 per Horseman, +5 if each player defeated one, +5 per head, +15 for all heads, plus the time bonuses.",
"Solo (p. 38): Wedge, 7 countryside, 2 core non-city. Horsemen level 4, heads level 5. Each Tactic is used exactly once in the game. +3 per Horseman, +5 per head, +15 for all heads, plus the time bonuses."]}
],
quiz:[
{q:"How long is Apocalypse is Here?",o:["4 Rounds","6 Rounds (3 days, 3 nights)","3 Rounds","5 Rounds"],a:1,e:"Six rounds.",p:34},
{q:"3 players: after how many revealed tiles does the 2nd Horseman appear?",o:["2","3","4","5"],a:1,e:"3-player: 1, 3, 5, 7 tiles.",p:35},
{q:"4 players: when does the 1st Horseman appear at the latest?",o:["Start of Round 1","Start of Round 2, after Tactics","Round 3","Never forced"],a:1,e:"If not yet revealed, at the start of Round 2 (after Tactics) for the 1st Horseman.",p:35},
{q:"A Horseman destroys its preferred site. What happens to the Dragon?",o:["Nothing","The matching head goes up 1 level","All heads go up 1","Control goes up 1"],a:1,e:"Increase the corresponding head by 1.",p:36},
{q:"A level 3 Horseman destroys its 2nd site. What happens to it?",o:["Removed","It drops to level 2","It rises to level 4","Nothing"],a:1,e:"Unless it was its 4th site, it drops 1 level (if above level 1).",p:36},
{q:"What happens after a Horseman's 4th destroyed site?",o:["It levels up","Its token and card leave the game","It joins the Dragon","It returns to start"],a:1,e:"Remove its token and card from the game; its job is done.",p:36},
{q:"What triggers the Dragon's appearance?",o:["Round 4","The second City tile revealed","All Horsemen gone","The first city"],a:1,e:"When the second City tile is revealed, the Dragon is placed on it.",p:36},
{q:"Horsemen are still on the map when you first attack the Dragon. What happens?",o:["They join the fight","They're removed, and that doesn't count as defeating them","You get their Fame","Nothing"],a:1,e:"Remove them. It does not count as defeating them.",p:36},
{q:"You attack the Dragon from its city space. Is it fortified?",o:["No","Yes, for that combat","Only by Day","Only Control"],a:1,e:"Attacking from the city space, it's fortified for that combat.",p:36},
{q:"Competitive: what level do Horsemen start at?",o:["4","5","6","Players"],a:1,e:"Competitive 5, cooperative 6, solo 4.",p:36},
{q:"Cooperative, 2 players: what level are the heads?",o:["4","6","5","7"],a:1,e:"Cooperative: players + 4 = 6.",p:37},
{q:"Solo: what level are the heads?",o:["4","5","6","3"],a:1,e:"Solo: each head starts at level 5.",p:38},
{q:"Two preferred sites from list A are equally close to a Horseman. Who chooses?",o:["Random","The player with the lowest Tactic","The active player","The highest Fame"],a:1,e:"Ties go to the player with the lowest numbered Tactic card.",p:35},
{q:"Does a burned monastery count as a Horseman's preferred site?",o:["Yes","No","Only for Pestilence","Only from list C"],a:1,e:"Defeated-rampager spaces and burned monasteries never count.",p:35}
]},
{
id:"cva", title:"The Council versus the Apocalypse", group:"Scenarios", pages:"38–39",
lesson:[
{h:"Setup (competitive 2–4)", p:38, pts:["6 Rounds. Wedge / Wedge / Fully open. Countryside 7/9/12: tile 9, plus exactly 4/5/6 other tiles with a keep or mage tower, and 2/3/5 without either.","3 cities, blue, white and red, each at level players + 2 (4/5/6). Core non-city 1/2/3."]},
{h:"Choosing sides", p:38, pts:["Just before Tactics in Round 1, each player chooses Council, Apocalypse or independent, openly or secretly.","Secret choice: each player reveals a mana token at the same time. Blue = Council, red = Apocalypse, white = independent.","Allies don't work together. Might is right (p. 39)."]},
{h:"Keeps and mage towers", p:39, pts:[
"Conquered by a faction player: owned by that faction. All its members treat it as their own.",
"Conquered by an independent: owned by that player only.",
"A faction player moving onto a keep or tower not owned by their faction must assault it. They may also assault one held by their own faction.",
"An independent must assault any conquered one that isn't theirs.",
"With no owner present, the defenders are: mage tower a violet token, keep a gray token. The defender is possessed by the faction if a faction owns the site.",
"Success: half Fame (rounded up). Swap the owner's Shield for yours."]},
{h:"Cities", p:39, pts:[
"Blue city: Council. Red city: Apocalypse. While unconquered, faction members may treat their city as friendly but put no Shield on it. They may assault it, but once they defeat a defender they must assault it to enter.",
"Everyone else must assault them. The white city works as a normal city.",
"Once conquered, a city is a normal conquered city."]},
{h:"End and scoring", p:39, pts:[
"When 2 of the 3 cities are conquered, everyone gets one last turn.",
"Before scoring, remove Council players' Shields from the blue city and Apocalypse players' Shields from the red city.",
"Blue city conquered: Apocalypse players split 24 Fame and each independent scores 12.",
"Red city conquered: Council players split 24 and each independent scores 12.",
"Variant: Volkare's Camp (Lost Legion) can replace the white city."]}
],
quiz:[
{q:"Secret allegiance: what does a red mana token mean?",o:["Council","Apocalypse","Independent","Pass"],a:1,e:"Blue Council, red Apocalypse, white independent.",p:39},
{q:"A fellow Council player conquered a keep. You move onto it. Must you assault it?",o:["Yes","No, you may treat it as yours (you may assault if you wish)","You can't enter","Only at Night"],a:1,e:"All Council players treat Council-owned keeps as their own, but may choose to assault.",p:39},
{q:"You assault an Apocalypse-owned mage tower with no owner present. What defends it?",o:["A gray token","A violet token possessed by the Apocalypse","Its old garrison","Nothing"],a:1,e:"Mage tower: violet token, possessed by the owning faction.",p:39},
{q:"You win that assault. How much Fame do you get?",o:["Full","Half, rounded up","None","Double"],a:1,e:"Half Fame (rounded up) for the defenders.",p:39},
{q:"What level are the cities in a 3-player game?",o:["4","5","6","3"],a:1,e:"Players + 2: 4, 5 or 6.",p:38},
{q:"The red city is conquered. Who scores what?",o:["Apocalypse players split 24, independents 12 each","Council players split 24, independents 12 each","Everyone 12","The conqueror 24"],a:1,e:"Red conquered: Council splits 24 Fame; each independent scores 12.",p:39},
{q:"An Apocalypse player defeats one defender of the red city. Can they move onto it freely later?",o:["Yes","No, they must assault it from then on","Only if conquered","Only by Day"],a:1,e:"Once they defeat a defender, they may no longer move onto it without assaulting.",p:39},
{q:"What ends the scenario?",o:["All 3 cities conquered","2 of the 3 cities conquered (then one last turn each)","Round 6 only","The Dragon defeated"],a:1,e:"When 2 of 3 cities are conquered, all players have one last turn.",p:39}
]},
{
id:"fractured", title:"The Fractured Lands", group:"Scenarios", pages:"40–41, 47",
lesson:[
{h:"Special rules", p:40, pts:[
"4 Rounds; ends at the end of the second Day. Uses Quests and Greatest Quester. Blitz rules apply.",
"Teleport during movement: to a safe space with no site and the same terrain as your space, for 1 Move per revealed space. It doesn't provoke rampagers.",
"No-site spaces include the portal, defeated-rampager spaces and burned monasteries.",
"Mix moving, teleporting and revealing tiles freely.",
"Revealing a tile: +1 Fame, and you may orient it any way.",
"FAQ: teleporting isn't moving, so it doesn't trigger effects like Savage Harvesting (p. 47)."]},
{h:"Versions", p:40, pts:[
"Competitive: Wedge / Wedge / Open 4 columns. Countryside 8/9/12, 2 cities (level 1, then 2), core non-city 2/3/4. Score standard achievements plus Greatest Quester. No city scoring.",
"Cooperative: Fully open. Countryside 9/10/13, cities level 2 then 4, core non-city 2/3/4. Team lowest Fame plus best achievements and Greatest Quester, no titles, no city scoring.",
"Solo (p. 41): Wedge, 7 countryside, 1 city at level 2, 2 core non-city. Your Fame plus achievements and Greatest Quester, no titles, no city scoring."]}
],
quiz:[
{q:"Teleporting from a forest space: where can you go?",o:["Any space","A safe forest space with no site, for 1 Move per revealed space","Any forest","Any safe space"],a:1,e:"Same terrain, safe, no site; costs 1 Move per revealed space.",p:40},
{q:"Does teleporting past a rampaging orc provoke it?",o:["Yes","No","Only if adjacent at the end","Only at Night"],a:1,e:"Teleporting does not provoke rampaging enemies.",p:40},
{q:"Does teleporting trigger Savage Harvesting?",o:["Yes","No: teleporting isn't moving","Only once","Only by Day"],a:1,e:"Teleporting is not moving.",p:47},
{q:"Can you teleport to a space with a defeated rampaging enemy?",o:["No","Yes, it counts as having no site (if safe)","Only orcs","Only by Day"],a:1,e:"Portal, defeated-rampager spaces and burned monasteries count as no-site spaces.",p:40},
{q:"Do cities score in The Fractured Lands?",o:["Yes","No","Only the second city","Only in solo"],a:1,e:"Do not apply city scoring.",p:40},
{q:"Competitive: what levels are the two cities?",o:["1 and 2","2 and 4","3 and 5","2 and 2"],a:0,e:"Competitive 1 then 2; cooperative 2 then 4; solo one city at level 2.",p:40}
]},
{
id:"soloconq", title:"Solo Conquest Challenge", group:"Scenarios", pages:"41–42",
lesson:[
{h:"Setup", p:41, pts:[
"6 Rounds. Base-game Solo Conquest rules plus Hero-specific setup and goals.",
"Required countryside tiles: Goldyx 4, 9, 11. Tovak 3, 4, 10, 11. Wolfhawk 7 or 9, 6 or 10, 12, 14. Braevalar 5, 7. Coral 7, 9, 16, 17.",
"Set-aside Skill: Arythea Power of Pain. Goldyx Glittering Fortune. Norowas Bonds of Loyalty. Tovak Shield Mastery. Wolfhawk Know Your Prey. Krang Puppet Master. Braevalar Shapeshift. Coral Treasure Hunter."]},
{h:"Level ups", p:42, pts:["Level 2: take your set-aside Skill instead of flipping two. Still take an Advanced Action as usual.","Levels 4, 6, 8 and 10: you must take one of the two Skills you flip, not one from the common area."]},
{h:"Hero objectives (both cities plus this)", p:42, pts:[
"Arythea: at least 10 Wounds in your deck and on Units.",
"Goldyx: at least 4 Spells and a crystal of each colour.",
"Norowas: at least 10 total Unit levels.",
"Tovak: at least 4 Shields counting for Greatest Conqueror.",
"Wolfhawk: at least 4 Shields counting for Greatest Adventurer.",
"Krang: at least 4 Puppet Master tokens with different Fame values.",
"Braevalar: no Basic Action thrown away, and an Advanced Action of each colour (a dual-colour card counts as one colour).",
"Coral: at least 3 Artifacts and 4 crystals."]},
{h:"Scoring changes", p:42, pts:[
"Arythea: Greatest Leader scores the full level of wounded Units. No −2 per Wound for Greatest Beating.",
"Goldyx: 3 Fame per Spell. 1 Fame per crystal.",
"Norowas: 2 Fame per level of each unwounded Unit.",
"Tovak: Greatest Conqueror 4 per Shield. Wolfhawk: Greatest Adventurer 4 per Shield.",
"Krang: Fame equal to the highest Puppet Master token, plus 2 per different Fame value (including that one).",
"Braevalar: 2 per Advanced Action, plus the Night move cost of your final space (mountains 5, lakes 2).",
"Coral: 4 per Artifact. 1 per crystal.",
"Variant: use these rules in Full Conquest, Full Cooperation or other scenarios if the required tiles fit."]}
],
quiz:[
{q:"Coral's Solo Conquest Challenge objective (besides both cities)?",o:["3 Artifacts and 4 crystals","4 Spells","10 Wounds","4 adventure Shields"],a:0,e:"Coral: at least 3 Artifacts in your deck and 4 crystals in your Inventory.",p:42},
{q:"Which Skill is set aside for Coral?",o:["Treasure Hunter","Shapeshift","Know Your Prey","Shield Mastery"],a:0,e:"Coral: Treasure Hunter.",p:41},
{q:"Which countryside tiles must Coral include?",o:["4, 9, 11","7, 9, 16, 17","5, 7","3, 4, 10, 11"],a:1,e:"The two base-game Dungeon tiles and the two ziggurat tiles from this expansion: 7, 9, 16, 17.",p:41},
{q:"Coral's Greatest Loot scoring?",o:["Unchanged","4 Fame per Artifact, 1 Fame per crystal","3 per Artifact","2 per crystal"],a:1,e:"4 Fame per Artifact instead of 2, and 1 Fame per crystal instead of per 2.",p:42},
{q:"Reaching level 4: can you take a Skill from the common area?",o:["Yes","No, one of the two you flip","Only at level 4","Only with Reputation"],a:1,e:"At levels 4, 6, 8 and 10 you must take one of your two flipped Skills.",p:42},
{q:"Tovak's Greatest Conqueror in this scenario?",o:["2 per Shield","4 per Shield","3 per Shield","Unchanged"],a:1,e:"Tovak: 4 Fame per Shield instead of 2.",p:42}
]},
{
id:"variants", title:"Variant rules", group:"Variants", pages:"43–45",
lesson:[
{h:"Greatest Quester", p:43, pts:["1 Fame per quest point.","Most quest points: +3 Fame (+1 if tied)."]},
{h:"The Dragon instead of a city", p:43, pts:[
"Certain: when the final City tile is revealed, place the Dragon there instead of the city.",
"Possible: each time a City tile is revealed, roll a mana die. Black: place the Dragon. Stop rolling after that.",
"It covers the city space and the 2 spaces above. Ignore sites there; the city space becomes Plains. Heads take the city's level.",
"Attacking from the city space: it's fortified for that combat only (not for others in a cooperative attack)."]},
{h:"Randomised head levels", p:43, pts:[
"Lower each head by 1, then roll 4 mana dice, rerolling black or gold.",
"+1 per die: blue Death, white Famine, green Pestilence, red War. Control still equals the highest.",
"Roll at setup, at the reveal, or at the first attack. Usually a bit harder."]},
{h:"A Mage Knight in a city", p:43, pts:[
"When a city's garrison is revealed for the first time, a random unused Hero rules it.",
"Changing an attack's type doesn't change city bonuses: the blue city's Attack bonus follows the printed attack, and an attack that gains an element still gets Brutal or Poison in the red or green city.",
"Ties among defenders: the player who revealed the garrison chooses.",
"Not enough Heroes: reshuffle. If all are in play, the Dummy rules (p. 44).",
"Arythea: highest-Fame defender gets Ice Resistance, +2 Attack and Fire added. Attacks that were already Fire or Cold Fire get +3 instead.",
"Goldyx: highest defender +1 Armor, plus a bonus for each basic colour in the Source: green +1 Armor, blue Ice added, red +1 Attack, white Swift. Bonuses update as the Source changes.",
"Norowas: add another defender of the type of the 2nd-highest (gray if only one defender). It gets +1 Attack.",
"Tovak: highest defender +2 Armor, Fire Resistance, +1 Attack.",
"Wolfhawk: highest defender +1 Armor, +1 Attack (+2 if it's the only defender). If it dies, the Shield moves to the next highest after combat.",
"Krang: at the start of each Block phase, summon an enemy of the highest defender's type. Its attacks are halved (rounded up). Discard it after Assign Damage.",
"Braevalar: highest defender +2 Armor, with an attack bonus by the terrain you assault from. Plains or hills: +1 and Cold Fire. Forest: +1, Cold Fire by Day. Desert: +1, Cold Fire at Night. Wasteland or swamp: +1. Lake or mountain: nothing.",
"Coral: the lowest-Fame defender gets +3 Armor and +3 Attack."]},
{h:"Tactic choosing order (competitive)", p:45, pts:[
"Replaces step 3a. From lowest Fame to highest, each player chooses a Tactic or passes. Ties: the lower Round Order token counts as lower Fame. In Round 1 that's the reverse of Hero-pick order.",
"When someone chooses, restart from the lowest player.",
"Players who already chose must pass. The highest-Fame player who hasn't chosen can't pass."]},
{h:"Multiple Dummy players", p:45, pts:["Cooperative or solo: several Dummies, normal or Proxy.","If Tactics run out at the start of a Round, all Tactics become available again."]}
],
quiz:[
{q:"Greatest Quester: how much Fame does the top quester get?",o:["+5","+3 (+1 if tied)","+2","+1 per point"],a:1,e:"1 Fame per quest point, and +3 for most (+1 tied).",p:43},
{q:"Dragon as a possible city: when is it placed?",o:["Roll gold","Roll black when a City tile is revealed","Always on the final city","Round 3"],a:1,e:"Roll a mana die per City tile revealed. On black, place the Dragon, then stop rolling.",p:43},
{q:"Dragon replacing a level 7 city: what level are the heads?",o:["Players + 1","7","5","Random"],a:1,e:"Set each head to the level the city would have been.",p:43},
{q:"Randomised heads: you roll 2 blue, 1 red and 1 black. What next?",o:["Reroll the black; Death +2, War +1","Death +2, War +1, nothing for black","Black raises Control","All +1"],a:0,e:"Reroll black or gold until a basic colour. Each colour raises its head by 1.",p:43},
{q:"Mage Knight in a city: Coral rules it. Which defender is boosted?",o:["Highest Fame","Lowest Fame, +3 Armor and +3 Attack","A new gray token","All defenders"],a:1,e:"Coral: the lowest-Fame defender gets +3 Armor and +3 Attack.",p:44},
{q:"Tactic order variant: who may never pass?",o:["The lowest Fame player","The highest-Fame player who hasn't chosen yet","The first player","Nobody"],a:1,e:"The highest-Fame player of those who haven't chosen must choose.",p:45},
{q:"Tactic order variant: a player chooses a Tactic. Who chooses next?",o:["The next player in order","Restart from the lowest-Fame player","The highest Fame","The Dummy"],a:1,e:"If a player chooses, skip the rest and start again with the lowest Fame.",p:45},
{q:"Multiple Dummies: what if there aren't enough Tactics at the start of a Round?",o:["The Dummy skips","All Tactics become available again","Remove a Dummy","Players share"],a:1,e:"All Tactic cards become available to choose again.",p:45},
{q:"Mage Knight in a city: Norowas rules it. What happens?",o:["Highest defender +2 Armor","Add a defender of the 2nd-highest's type, with +1 Attack","Summon each Block phase","Nothing"],a:1,e:"Add another enemy of the 2nd-highest defender's type (gray if only one); it gets +1 Attack.",p:44}
]}
];
const SETUP = [
["First Reconnaissance (co-op)","2–4","3 (2D 1N)","Wedge","8/9/11","1","2","Cities can't be entered"],
["First Reconnaissance (solo)","1","4 (2D 2N)","Wedge","8","1","2","Cities can't be entered"],
["Solo Blitz","1","4","Wedge","6","1","1","City L6, Blitz"],
["For the Council (comp.)","2–4","3","Wedge/Wedge/Open 4","6/7/9","1","2/3/4","Friendly city, Quests"],
["For the Council (co-op)","2–4","3","Fully open","7/9/11","1","2/3/4","Friendly city, Quests"],
["For the Council (solo)","1","3","Wedge","6","1","2","Win at Rep +2"],
["Against the Apocalypse (comp.)","2–4","3","Wedge/Wedge/Open 4","5/6/8 incl. both ziggurats","1","1/2/3 incl. 1 pyramid","Blitz"],
["Against the Apocalypse (co-op)","2–4","3","Fully open","5/7/9 incl. both ziggurats","1","2/3/4 incl. 1 pyramid","Blitz"],
["Against the Apocalypse (solo)","1","3","Wedge","4 incl. 1 ziggurat","1","1 (pyramid)","Blitz"],
["Against the Horsemen","1–4","4","Predefined","11","4 (L1)","4","Horsemen: players / +2 / solo 2"],
["Against the Dragon (comp.)","2–4","4","Wedge/Wedge/Open 4","6/7/9","1","1/2/3 incl. *3*","Heads players+1"],
["Against the Dragon (co-op)","2–4","4","Fully open","6/8/10","1","2/3/4 incl. *3*","Heads players+3"],
["Against the Dragon (solo)","1","4","Wedge","5","1","2 incl. *3*","Heads 4"],
["Apocalypse is Here (comp.)","2–4","6","Wedge/Wedge/Open 4","7/8/10","2","1/2/3","Horsemen 5, heads players+2"],
["Apocalypse is Here (co-op)","2–4","6","Fully open","8/9/11","2","2/3/4","Horsemen 6, heads players+4"],
["Apocalypse is Here (solo)","1","6","Wedge","7","2","2","Horsemen 4, heads 5"],
["Council vs Apocalypse","2–4","6","Wedge/Wedge/Fully open","7/9/12","3","1/2/3","Cities players+2"],
["Fractured Lands (comp.)","2–4","4","Wedge/Wedge/Open 4","8/9/12","2 (L1, L2)","2/3/4","Quests, Blitz"],
["Fractured Lands (co-op)","2–4","4","Fully open","9/10/13","2 (L2, L4)","2/3/4","Quests, Blitz"],
["Fractured Lands (solo)","1","4","Wedge","7","1 (L2)","2","Quests, Blitz"],
["Solo Conquest Challenge","1","6","As Solo Conquest","Hero tiles + random","2","as base","Hero objective"]
];

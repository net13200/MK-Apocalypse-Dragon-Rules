/* ---------- concept cards: what it is and why ---------- */
const CONCEPT={
factions:{icons:["faction"],what:"One-use magic items from two factions: the Apocalypse Cult and the Council of the Void.",why:"A small, flexible reward for beating possessed enemies, Horsemen and dungeon floors. Use the effect, cash it in while interacting, or keep it for Fame."},
coral:{icons:["dummy","card"],what:"A new Hero: a treasure hunter fighting the Apocalypse Cult. Her new trick is Set Aside.",why:"Set Aside keeps a key card out of the shuffle so you can pull it exactly when you need it. Your hand becomes less random."},
possessed:{icons:["psychic","faction"],what:"A modifier token slid under an ordinary enemy. The enemy now serves another power.",why:"Familiar enemies become unpredictable, and every possessed enemy pays out a Faction token, tying fights to the two factions."},
psychic:{icons:["psychic","influence"],what:"A new attack aimed at the mind, not the body.",why:"Your usual Block barely works against it. Psychic Block and even Influence do, so talking cards matter in combat. Units resist it with their level, not their Armor."},
oasis:{icons:["tile","city"],what:"Three new sites on the new tiles: the oasis, a desert rest stop, and the ziggurat and pyramid, three-floor dungeons where the Cult hides.",why:"The oasis gives respite in harsh land. The towers are push-your-luck delves: climb for better rewards, alone, without your Units."},
dragon:{icons:["heads"],what:"A five-headed boss miniature. Four heads are separate enemies with their own level; the fifth, Control, powers the rest.",why:"A boss you wear down over several fights. Shields record who hurt it, so damage and Fame can be shared between players."},
horsemen:{icons:["horse","destroyed"],what:"Destroyed sites mark land that has been ruined. The Four Horsemen are roaming riders who herald the Dragon's rebirth.",why:"They put the map under pressure: sites disappear, and you decide when to hunt the riders."},
quests:{icons:["quest"],what:"Multi-step missions on cards: go to certain sites or terrain, fight, interact.",why:"They give exploration a direction and add a new way to score (quest points and Greatest Quester), with Reputation at risk."},
crystals:{icons:["die","crystal"],what:"How the expansion hands out 'a random crystal'.",why:"A die roll keeps it random, but a result is never wasted."},
proxy:{icons:["dummy","move"],what:"An automated Dummy that actually walks the map, conquers sites and recruits.",why:"The base Dummy only burns cards. The Proxy competes for sites and Units, so solo and co-op feel like a crowded map."},
older:{icons:["card","rep"],what:"Rules this box relies on from Lost Legion, plus starting at a higher level and carrying a Hero through a campaign.",why:"Dragon heads use multiple attacks and Arcane Immunity, and campaigns start you strong instead of at level 1."},
intro:{icons:["tile"],what:"Two short starter scenarios.",why:"First Reconnaissance is a training mission to locate the capital. Solo Blitz is a short solo city conquest where you get extra power for less time."},
council:{icons:["quest","rep"],what:"A short scenario built around Quests.",why:"Quest points, Reputation and titles decide the score, so it's the best way to learn Quests."},
againstapoc:{icons:["destroyed","faction"],what:"Creatures pour out of a pyramid and ruin the land as you explore.",why:"A short scenario to learn possessed enemies, Faction tokens, destroyed sites and the towers: restore what's ruined and clear floors."},
againsthorse:{icons:["horse"],what:"The Four Horsemen ride towards the magical glade at the centre of the map.",why:"Stop them before they reach it and perform their ritual. A race on a fixed map."},
againstdragon:{icons:["heads"],what:"The Dragon attacks from the air while you search for its lair.",why:"Survive the air raids, reach the lair, then defeat the Dragon when it lands to protect its sanctuary."},
apochere:{icons:["horse","heads"],what:"The epic: the Horsemen ruin sites to empower the Dragon, then it arrives.",why:"Stop the Four Horsemen and defeat the Dragon. Every site a Horseman destroys makes a head stronger."},
cva:{icons:["faction","city"],what:"A 6-Round competitive game of shifting loyalties.",why:"Stay with the Council of the Void, break away on your own, or ally with the Apocalypse. Three cities, three sides."},
fractured:{icons:["move"],what:"Lands fractured by the Breaking, full of folding corridors.",why:"Teleport across same-terrain spaces to explore, quest and conquer with less time pressure."},
soloconq:{icons:["dummy","city"],what:"Solo Conquest with an extra goal for each Hero.",why:"Conquer both cities, but in your Hero's own style: each Hero gets required tiles, a head-start Skill, a personal objective and scoring."},
variants:{icons:["die"],what:"Optional tweaks.",why:"Change scoring, where the Dragon appears, its difficulty, who rules the cities, or how Tactics are drafted."}
};
/* one-line idea for a section that introduces a new thing */
const IDEA={
"coral|Set Aside":"A card kept out of the shuffle, drawn when you choose.",
"oasis|Oasis":"A desert rest stop: shop, heal and get moving.",
"oasis|Entering a ziggurat or pyramid":"A three-floor dungeon you tackle alone.",
"dragon|Cooperative attacks":"Gang up on the Dragon, like a city assault.",
"horsemen|Destroyed sites":"Ruined land: the site is gone, the terrain stays.",
"horsemen|The Horsemen":"Four riders whose strength comes from a card.",
"quests|Quest markers":"Markers pin a quest to a space on the map.",
"proxy|Objective by colour":"Each flipped card tells it where to go next.",
"older|Starting at a higher level":"Buy your starting gear with Influence.",
"older|Campaign carry-over":"Your Hero continues from the last scenario.",
"againstdragon|The lair":"Where the Dragon lands, and where you finish it.",
"apochere|The Dragon arrives":"The second city is already lost to the Dragon.",
"cva|Choosing sides":"Pick a faction, or none, before Round 1.",
"fractured|Special rules":"Folding corridors: jump between same-terrain spaces.",
"variants|A Mage Knight in a city":"A rogue Mage Knight rules the city and buffs its defenders."
};
/* shorter text where a diagram or widget already explains it */
const TRIM={
"factions|Using them":["Effects are on the Faction token reference cards.","Once used, discard it."],
"coral|Set Aside":["Another effect can still shuffle it into your deck, for example the Night Tactic Long Night."],
"possessed|How they're built":["The rule that creates one names the enemy colour and the faction.","Out of possessed tokens: reshuffle the discards."],
"possessed|What the possessed token changes":["The Attack modifier hits the topmost attack. If that's a Summon, the summoned enemy's topmost attack.","The Psychic Attack never gains the enemy's offensive abilities."],
"psychic|Blocking it":["Psychic Block can block only Psychic Attacks."],
"psychic|Assigning damage":[],
"oasis|Oasis":["It counts as an inhabited site."],
"oasis|Floors and traps":["Each floor: a trap first, then fight a possessed enemy and leave, or climb.","Block the trap or take its damage. It can't be prevented, but attack reduction works."],
"oasis|Enemy colour by floor":["Reveal a random possessed token plus a random enemy of that colour."],
"oasis|Win or lose":["Lose: no reward, action over.","Win: the floor's reward, an Apocalypse Faction token and your Shield on that floor.","You can never enter the same site again."],
"dragon|The figure and the heads":["Each head is a separate enemy, including for cards like Flame Wave.","The scenario sets head levels, marked with a neutral Shield. The level sets Armor and Attack.","All heads have Arcane Immunity."],
"dragon|Attacking a head":["Stand in one of the Dragon's spaces to attack.","All attacks on one head go in a single attack in one phase. You may hit other heads or enemies in the same attack; Fortified and resistances apply.","Control can never be attacked."],
"dragon|Blocking the heads":["The level marker's position shows which attack(s) a head uses.","A head with level 1 marked doesn't attack. All four marked: Control doesn't either.","Summoned enemies are discarded after the attack and give no Fame or tokens."],
"dragon|After combat":["Each level you reduced: 1 Fame. Never for Control.","When the other four are defeated, Control is too."],
"horsemen|Destroyed sites":[],
"horsemen|Fighting a Horseman":["Provoked rampagers: fight them, and you may add the Horseman. You may also challenge adjacent rampagers."],
"horsemen|Defeating one":["Remove its token from the map."],
"quests|Quest types":[],
"quests|Turn flow":["Quest finished: remove its Shields and markers. Discard the card once its markers are gone."],
"quests|Round upkeep and other rules":["Your Personal quest gets discarded: −1 Reputation.","Combat from a Quest card: no challenging rampagers.","Deck empty: reshuffle the discards.","A quest that doesn't fit the scenario may be swapped for the top card."],
"crystals|Gaining a random crystal":[],
"proxy|Objective by colour":["Dual-colour cards: the closer target of either colour.","No valid site or path: go to the closest space it can explore from; if it can't explore, the closest green, red or white site."],
"proxy|Movement":["Terrain cost doesn't matter, but it never enters a Hero's space, a lake or a mountain.","It moves as directly as possible. Rampagers or an enemy fortified site in the way: it stops and fights, unless an equally direct path avoids them.","Choosing between paths, you can't steer it into a forced fight. If a fight is unavoidable, move it as far as possible first.","The lowest-Fame player makes its choices (ties: later in Round order)."],
"older|Starting at a higher level":["Fame starts at the leftmost space of your level (+1 with Blitz).","Leftover Influence (any amount) gives 1 Fame.","Change the Influence per level to adjust difficulty."],
"againstdragon|Its turns by player count":[],
"againstdragon|The air attack itself":["Heads use the Round number as their level, not their real level.","Control is ignored, and the heads can't be attacked in this combat."],
"againstdragon|Versions and scoring":["Competitive, per head (not Control): Fame equal to your Shields on it, +5 Greatest Slayer. Ties go to the highest Shield.","Co-op and solo: +5 per head, +15 for all heads, plus time bonuses."],
"apochere|Revealing Horsemen":["Not out by the start of Round 2, 3, 4 or 5? Place it after Tactics on a new tile as far as possible from every Hero.","Mark its starting level from your version."],
"apochere|Versions":["Competitive, per head (not Control): your Shields plus the matching Horseman's level if you defeated it; +5 Greatest Slayer.","Co-op: +3 per Horseman, +5 if each player beat one, +5 per head, +15 for all. Solo: each Tactic used exactly once."],
"againsthorse|Map and setup":["Every city is level 1. Edge spaces count as coastline.","Blitz rules apply."],
"againsthorse|Levels and scoring":["Competitive: 6 per Horseman you beat, Greatest Horseman Slayer +6 (+3 tied).","Co-op: +4 each, +6 if everyone beat one, +15 for all four. Solo: +4 each, +15 for all."],
"againstapoc|Competitive (2–4)":["End: Destroyed Site tokens ≥ players + 1, conquered floors ≥ players + 1, and a floor of both ziggurats and the pyramid. Then one last turn each.","3 Fame per token, Greatest Restorer +5. Ziggurat floors score their number, pyramid floors double. Greatest Ascender +5."],
"council|Competitive (2–4)":["Success: everyone at Reputation +1 or higher.","Score in quest points: Greatest Quester +3, titles as quest points, ± Reputation (X = −10), Greatest Esteem +3, Greatest Renown +3."],
"intro|First Reconnaissance, Cooperative (2–4)":["1 Fame per tile revealed. No gold Units. Cities can't be entered.","Revealing the city: everyone gets one last turn. +10 points for it."],
"intro|Solo Blitz":["Blitz rules: 1 Fame, Reputation 2(+1), +1 Fame per level, an extra die and Unit.","10 per city, +15 for all, plus time bonuses."],
"cva|Setup (competitive 2–4)":["Cities are level players + 2."],
"fractured|Versions":["No city scoring in any version. Greatest Quester counts."],
"soloconq|Setup":["Use all the base game's Solo Conquest rules."],
"soloconq|Hero objectives (both cities plus this)":["Pick your Hero above to see the objective."],
"soloconq|Scoring changes":["Pick your Hero above to see the scoring change. You can use these rules in other scenarios if the tiles fit."],
"variants|A Mage Knight in a city":["Changing an attack's type doesn't change city bonuses.","Ties among defenders: the player who revealed the garrison chooses.","Not enough Heroes: reshuffle; if all are in play, the Dummy rules."],
"variants|Randomised head levels":["Roll when you set up, when the Dragon is revealed, or at the first attack. Usually a bit harder."]
};
/* interactive widgets placed in rule cards */
const WMAP={
"coral|Set Aside":"aside","possessed|What the possessed token changes":"poss","psychic|Blocking it":"psy","oasis|Win or lose":"zig",
"dragon|After combat":"dsim","quests|Turn flow":"qoff","crystals|Gaining a random crystal":"die","proxy|Objective by colour":"pobj","proxy|Movement":"pmove",
"older|Starting at a higher level":"lvl","againstdragon|Its turns by player count":"turns","againstdragon|The air attack itself":"air","againstdragon|Versions and scoring":"setup:dragon",
"apochere|Revealing Horsemen":"sched","apochere|Versions":"setup:here","againsthorse|Levels and scoring":"setup:horse","againstapoc|Competitive (2–4)":"setup:apoc",
"council|Competitive (2–4)":"setup:council","intro|First Reconnaissance, Cooperative (2–4)":"setup:recon","intro|Solo Blitz":"setup:blitz","cva|Setup (competitive 2–4)":"setup:cva",
"fractured|Versions":"setup:frac","soloconq|Setup":"hero","variants|A Mage Knight in a city":"mkcity","variants|Randomised head levels":"rand"
};
/* figures that a widget replaces */
const FIGOFF={"againstdragon|Its turns by player count":1,"crystals|Gaining a random crystal":1};
/* ---------- widget helpers ---------- */
const segH=(attr,opts,cur)=>`<div class="seg">${opts.map(o=>{const[v,l]=Array.isArray(o)?o:[o,o];return `<button class="${String(cur)===String(v)?"on":""}" data-${attr}="${v}">${l}</button>`}).join("")}</div>`;
const stepH=(attr,val,label)=>`<span class="ctl"><label>${label}</label><span class="step"><button data-${attr}="-1" aria-label="Less">−</button><span>${val}</span><button data-${attr}="1" aria-label="More">+</button></span></span>`;
function wire(el,draw,on){el.onclick=e=>{const b=e.target.closest("button");if(!b||!el.contains(b))return;e.stopPropagation();on(b.dataset,b);draw()};draw()}
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const WS={};
const W={};
W.psy=el=>{const S=WS.psy||(WS.psy={atk:4,src:"psy",amt:4});wire(el,()=>{
 const eff=S.src==="blk"?Math.floor(S.amt/2):S.amt,ok=eff>=S.atk;
 const pct=v=>Math.min(100,100*v/10);
 el.innerHTML=`${stepH("pa",S.atk,"Psychic Attack")}${segH("src",[["psy","Psychic Block"],["blk","Other Block"],["inf","Influence"]],S.src)}${stepH("am",S.amt,S.src==="inf"?"Influence spent":"Block value")}
 <div class="meterbox"><div class="mrow"><span>Counts as</span><div class="mbar"><i style="width:${pct(eff)}%;background:${ok?"var(--ok)":"var(--bad)"}"></i><b style="left:${pct(S.atk)}%"></b></div><strong>${eff}</strong></div></div>
 <div class="big2 ${ok?"good":"bad"}">${ok?"Blocked":"Not blocked"}</div>
 <p class="cap">${S.src==="blk"?"Any non-Psychic Block (physical, Ice, Fire, Cold Fire) is halved.":S.src==="inf"?"Influence from one card can be split across several Psychic Attacks.":"Psychic Block counts in full."}</p>`},
 d=>{if(d.pa)S.atk=clamp(S.atk+ +d.pa,1,8);if(d.am)S.amt=clamp(S.amt+ +d.am,0,12);if(d.src)S.src=d.src})};
W.poss=el=>{const S=WS.poss||(WS.poss={ar:1,at:1,ps:2,fa:1});const base={n:"Example enemy",ar:4,at:5,fa:3};wire(el,()=>{
 const sg=v=>(v>0?"+":"")+v;
 el.innerHTML=`<div class="pb"><div class="ptok"><div class="pin"><b>${base.ar+S.ar}</b><small>Armor</small></div></div><div class="pstats"><div>${ic("block","ic lg")}<b>Armor ${base.ar} ${sg(S.ar)} = ${base.ar+S.ar}</b></div><div>${ic("attack","ic lg")}<b>Attack ${base.at} ${sg(S.at)} = ${base.at+S.at}</b></div>${S.ps?`<div>${ic("psychic","ic lg")}<b>+ Psychic Attack ${S.ps}</b></div>`:""}<div>${ic("fame","ic lg")}<b>Fame ${base.fa} ${sg(S.fa)} = ${base.fa+S.fa}</b></div><div>${ic("faction","ic lg")}<b>+ Faction token</b></div></div></div>
 <p class="lab2">Possessed token</p>${segH("ar",[[-1,"Armor −1"],[1,"+1"],[2,"+2"]],S.ar)}${segH("at",[[0,"Attack +0"],[1,"+1"],[2,"+2"]],S.at)}${segH("ps",[[0,"No Psychic"],[1,"Psychic 1"],[2,"2"],[3,"3"],[4,"4"]],S.ps)}${segH("fa",[[-1,"Fame −1"],[1,"+1"]],S.fa)}
 <p class="cap">Example numbers for an enemy with Armor 4, Attack 5, Fame 3. Real modifiers are printed on each possessed token.</p>`},
 d=>{for(const k of["ar","at","ps","fa"])if(d[k]!==undefined)S[k]=+d[k]})};
W.aside=el=>{let S;const reset=()=>{S=WS.aside={deck:5,hand:[],aside:true,msg:"Start of a Round: the Set Aside card stays out of the shuffle.",choose:false}};if(!WS.aside)reset();else S=WS.aside;wire(el,()=>{
 const n=S.deck;
 el.innerHTML=`<div class="asw"><div class="pile">${Array.from({length:Math.min(n,5)},(_,k)=>`<i style="top:${-k*3}px;left:${k*3}px"></i>`).join("")}<span>${n}</span><small>Deed deck</small></div><div class="asd ${S.aside?"":"gone"}">${S.aside?"Set<br>aside":""}<small>${S.aside?"waiting":"taken"}</small></div><div class="hand">${S.hand.map(c=>`<i class="${c==="A"?"a":""}">${c==="A"?"★":""}</i>`).join("")||"<em>empty</em>"}<small>Hand</small></div></div>
 <div class="log">${S.msg}</div>
 <div class="ctl" style="margin-top:10px">${S.choose?`<button class="btn sm pri" data-a="deck">Draw from deck</button><button class="btn sm pri" data-a="take">Take Set Aside card</button>`:`<button class="btn sm pri" data-a="draw" ${!n&&!S.aside?"disabled":""}>Draw a card</button>`}<button class="btn sm" data-a="reset">Reset</button></div>`},
 d=>{if(d.a==="reset"){reset();return}
  if(d.a==="draw"){if(S.aside&&n0()){S.choose=true;S.msg="A card is set aside: you may take it instead of drawing.";}else if(S.aside){S.hand.push("A");S.aside=false;S.msg="Deck empty: you must take the Set Aside card.";}else if(S.deck){S.deck--;S.hand.push("c");S.msg="Normal draw."}}
  else if(d.a==="deck"){S.deck--;S.hand.push("c");S.choose=false;S.msg="You drew from the deck. The card stays set aside."}
  else if(d.a==="take"){S.hand.push("A");S.aside=false;S.choose=false;S.msg="You took the Set Aside card instead of drawing."}
  function n0(){return S.deck>0}})};
W.qoff=el=>{let S;const reset=()=>{S=WS.qoff={p:2,deck:12,offer:[1,2],next:3,round:1,turn:0,msg:"Setup: 2 Quest cards revealed."}};if(!WS.qoff)reset();else S=WS.qoff;wire(el,()=>{
 const max=S.p===1?4:S.p+2;
 el.innerHTML=`${segH("pl",[[1,"Solo"],[2,"2 players"],[3,"3"],[4,"4"]],S.p)}<div class="qrow"><div class="qdeck">${S.deck}<small>deck</small></div>${Array.from({length:max},(_,k)=>{const c=S.offer[k];return c?`<button class="qc${k===0?" new":""}" data-q="${k}" title="Complete a step">#${c}</button>`:`<span class="qc empty"></span>`}).join("")}</div>
 <p class="cap">Offer limit: ${max}. Tap a card to complete a step on it.</p><div class="log">${S.msg}</div>
 <div class="ctl" style="margin-top:10px"><button class="btn sm pri" data-a="turn">Start of a turn</button><button class="btn sm" data-a="round">New Round</button><button class="btn sm" data-a="reset">Reset</button></div>`},
 d=>{const max=S.p===1?4:S.p+2;
  if(d.pl){S.p=+d.pl;S.offer=S.offer.slice(0,S.p===1?4:S.p+2);S.msg="Limit is now "+(S.p===1?4:S.p+2)+"."}
  if(d.a==="reset"){reset();return}
  if(d.a==="turn"){if(S.offer.length<max&&S.deck){S.offer.unshift(S.next++);S.deck--;S.msg="Fewer than "+max+" cards: reveal one into the leftmost slot."}else S.msg="The offer is full, nothing revealed."}
  if(d.a==="round"){S.round++;const gone=S.offer.splice(-2,2);S.msg="Round "+S.round+": after refreshing Spells, the two rightmost ("+gone.map(x=>"#"+x).join(", ")+") are discarded."}
  if(d.q!==undefined){const k=+d.q;const c=S.offer.splice(k,1)[0];S.offer.unshift(c);S.msg="Step done on #"+c+": gain a quest point and move it to the leftmost slot."}})};
W.die=el=>{const S=WS.die||(WS.die={face:null});const faces=["red","blue","green","white","gold","black"];wire(el,()=>{
 const f=S.face;const out=!f?"Roll the mana die.":f==="gold"?"Gold: choose any basic colour crystal.":f==="black"?"Black: gain Fame +1 instead.":"Gain a "+f+" crystal.";
 el.innerHTML=`<div class="dierow"><div class="mdie" style="background:${f?MANA[f]:"var(--paper)"};color:${f==="white"||f==="gold"?"#222":"#fff"}">${f?f:"?"}</div><div class="arrow">→</div><div class="dres">${f?ic(f==="black"?"fame":"crystal","ic xl"):""}<b>${out}</b></div></div><div class="ctl" style="margin-top:10px"><button class="btn pri" data-a="roll">Roll</button></div>`},
 d=>{if(d.a==="roll")S.face=faces[Math.floor(Math.random()*6)]})};
W.air=el=>{const S=WS.air||(WS.air={r:2,site:"fort",stop:{},mana:{}});const H=[["Death","blue"],["Famine","white"],["Pestilence","green"],["War","red"]];wire(el,()=>{
 const lim={fort:2,inh:1,glade:4,none:0}[S.site];
 const stopped=H.filter(([h,c])=>S.site==="glade"?S.mana[h]:S.stop[h]).map(x=>x[0]);
 const att=H.filter(([h])=>!stopped.includes(h));
 el.innerHTML=`${stepH("r",S.r,"Round")}${segH("site",[["fort","Keep / tower / city / mine"],["inh","Village / monastery / oasis / camp"],["glade","Magical glade"],["none","No site"]],S.site)}
 <p class="lab2">${S.site==="glade"?"Pay mana to stop heads":S.site==="none"?"Nothing protects you":"Choose up to "+lim+" head"+(lim>1?"s":"")+" to stop"}</p>
 <div class="hgrid">${H.map(([h,c])=>{const off=stopped.includes(h);return `<button class="hd${off?" off":""}" data-h="${h}" ${S.site==="none"?"disabled":""}>${S.site==="glade"?`<i class="mn" style="background:${MANA[c]}"></i>`:""}<b>${h}</b><small>${off?"stopped":"attacks at level "+S.r}</small></button>`}).join("")}<div class="hd ctrl"><b>Control</b><small>ignored</small></div></div>
 <div class="log">${att.length} head${att.length===1?"":"s"} attack at level ${S.r}. Afterwards you gain ${S.r} Fame and a black mana token.${stopped.length&&S.site!=="none"?(S.site==="fort"?" The site is destroyed, unless it's a city.":" The site is destroyed."):""}</div>`},
 d=>{if(d.r)S.r=clamp(S.r+ +d.r,1,4);if(d.site){S.site=d.site;S.stop={};S.mana={}}
  if(d.h){if(S.site==="glade")S.mana[d.h]=!S.mana[d.h];else{const lim=S.site==="fort"?2:1;if(S.stop[d.h])delete S.stop[d.h];else if(Object.keys(S.stop).length<lim)S.stop[d.h]=1}}})};
W.pobj=el=>{const S=WS.pobj||(WS.pobj={c:"green"});const O={green:"Closest unconquered adventure site. A partly conquered one, like a ziggurat with an open floor, counts.",red:"Closest unconquered fortified site, or a monastery that isn't destroyed, to conquer or burn.",white:"Closest site where it can recruit a Unit now, or learn an Advanced Action from the Unit offer or a Spell it has a matching crystal for. Not unconquered fortified sites or other players' keeps.",blue:"Closest site meeting any green, red or white condition that is further from the portal than the Proxy is."};wire(el,()=>{
 el.innerHTML=`<p class="lab2">Its objective card is…</p><div class="seg">${Object.keys(O).map(c=>`<button class="${S.c===c?"on":""}" data-c="${c}"><i class="mn" style="background:${MANA[c]};margin-left:0"></i>${c}</button>`).join("")}</div><div class="objcard" style="border-color:${MANA[S.c]}">${ic(S.c==="green"?"city":S.c==="red"?"shield":S.c==="white"?"dummy":"move","ic xl")}<span>${O[S.c]}</span></div>`},d=>{if(d.c)S.c=d.c})};
W.pmove=el=>{const S=WS.pmove||(WS.pmove={u:0,sh:1,die:1});wire(el,()=>{
 const t=(S.u?2:1)+S.sh+(S.die?1:0);
 el.innerHTML=`${segH("u",[[0,"Other card"],[1,"Advanced Action or its Hero's unique card"]],S.u)}${stepH("sh",S.sh,"Shields on the objective")}${segH("die",[[1,"Matching die in the Source"],[0,"No matching die"]],S.die)}
 <div class="sum">${S.u?2:1} + ${S.sh}${S.die?" + 1":""} = <b>${t}</b> spaces</div><div class="steps">${Array.from({length:t},()=>`<i></i>`).join("")}</div><p class="cap">Basic colour die before gold (gold only by Day). Reroll that die.</p>`},
 d=>{if(d.u!==undefined)S.u=+d.u;if(d.sh)S.sh=clamp(S.sh+ +d.sh,0,5);if(d.die!==undefined)S.die=+d.die})};
W.lvl=el=>{const S=WS.lvl||(WS.lvl={L:3});wire(el,()=>{
 const L=S.L,even=Math.floor(L/2);
 const rows=[["card","Advanced Actions drawn",L+2],["dummy","Units drawn",L+1],["crystal","Spells drawn",L],["card","Artifacts drawn",Math.max(0,L-1)],["faction","Faction tokens drawn",Math.max(0,L-2)],["influence","Influence to spend",6*L],["card","Free Advanced Actions",even],["shield","Skills (draw 2, keep 1, per even level)",even]];
 el.innerHTML=`${stepH("L",L,"Starting level")}<div class="counts">${rows.map(r=>`<div class="cnt">${ic(r[0],"ic xl")}<b>${r[2]}</b><span>${r[1]}</span></div>`).join("")}</div>
 <p class="lab2">Prices</p><div class="prices"><span>Advanced Action <b>6</b></span><span>Unit <b>its cost</b></span><span>Spell <b>9</b> or <b>7</b> + crystal</span><span>Artifact <b>12</b></span><span>Faction token <b>3</b></span><span>Crystal <b>3</b></span></div><p class="cap">Also take the command tokens for your level and 2 crystals in your Hero's colours.</p>`},d=>{if(d.L)S.L=clamp(S.L+ +d.L,1,10)})};
W.sched=el=>{const S=WS.sched||(WS.sched={p:"3"});const SC={"Solo / 2":[1,2,4,6],"3":[1,3,5,7],"4":[2,4,6,8]};wire(el,()=>{
 const th=SC[S.p];
 el.innerHTML=`${segH("p",Object.keys(SC).map(k=>[k,k==="Solo / 2"?"Solo / 2 players":k+" players"]),S.p)}<p class="lab2">Tiles revealed</p><div class="tiles">${Array.from({length:8},(_,k)=>{const n=k+1,h=th.indexOf(n);return `<div class="tv${h>=0?" h":""}">${ic("tile","ic lg")}<b>${n}</b>${h>=0?`<small>${["1st","2nd","3rd","4th"][h]} Horseman</small>`:""}</div>`}).join("")}</div>
 <p class="lab2">Deadline if not out yet (after Tactics)</p><div class="tiles">${[2,3,4,5].map((r,k)=>`<div class="tv dl">${ic(r%2?"sun":"moon","ic lg")}<b>R${r}</b><small>${["1st","2nd","3rd","4th"][k]}</small></div>`).join("")}</div>`},d=>{if(d.p)S.p=d.p})};
W.rand=el=>{const S=WS.rand||(WS.rand={base:5,dice:null});const C={blue:"Death",white:"Famine",green:"Pestilence",red:"War"};const cols=Object.keys(C);wire(el,()=>{
 const lv={Death:S.base-1,Famine:S.base-1,Pestilence:S.base-1,War:S.base-1};(S.dice||[]).forEach(c=>lv[C[c]]++);
 const ctrl=Math.max(...Object.values(lv));
 el.innerHTML=`${stepH("b",S.base,"Scenario level")}<div class="dierow small">${(S.dice||[0,0,0,0]).map(c=>`<div class="mdie" style="background:${c?MANA[c]:"var(--paper)"};color:${c==="white"?"#222":"#fff"}">${c||"?"}</div>`).join("")}</div>
 <div class="hgrid">${Object.entries(lv).map(([h,v])=>`<div class="hd"><b>${h}</b><small>level ${v}</small></div>`).join("")}<div class="hd ctrl"><b>Control</b><small>level ${ctrl}</small></div></div><div class="ctl" style="margin-top:10px"><button class="btn pri" data-a="roll">Roll 4 dice</button></div><p class="cap">Each head drops 1, then each die adds 1 to its head. Black and gold are rerolled.</p>`},
 d=>{if(d.b){S.base=clamp(S.base+ +d.b,1,10);S.dice=null}if(d.a==="roll")S.dice=Array.from({length:4},()=>cols[Math.floor(Math.random()*4)])})};
const HEROES={
Arythea:{tiles:"any",skill:"Power of Pain",obj:"At least 10 Wounds in your deck and on Units.",sc:"Greatest Leader counts the full level of wounded Units. No −2 per Wound for Greatest Beating."},
Goldyx:{tiles:"4, 9, 11",skill:"Glittering Fortune",obj:"At least 4 Spells and a crystal of each colour.",sc:"3 Fame per Spell. 1 Fame per crystal."},
Norowas:{tiles:"any",skill:"Bonds of Loyalty",obj:"Units with at least 10 levels in total.",sc:"2 Fame per level of each unwounded Unit."},
Tovak:{tiles:"3, 4, 10, 11",skill:"Shield Mastery",obj:"At least 4 Shields counting for Greatest Conqueror.",sc:"Greatest Conqueror: 4 Fame per Shield."},
Wolfhawk:{tiles:"7 or 9, 6 or 10, 12, 14",skill:"Know Your Prey",obj:"At least 4 Shields counting for Greatest Adventurer.",sc:"Greatest Adventurer: 4 Fame per Shield."},
Krang:{tiles:"any",skill:"Puppet Master",obj:"At least 4 Puppet Master tokens with different Fame values.",sc:"Fame equal to your highest Puppet Master token, plus 2 per different Fame value."},
Braevalar:{tiles:"5, 7",skill:"Shapeshift",obj:"No Basic Action thrown away, and an Advanced Action of each colour.",sc:"2 Fame per Advanced Action, plus the Night move cost of your final space (mountain 5, lake 2)."},
Coral:{tiles:"7, 9, 16, 17",skill:"Treasure Hunter",obj:"At least 3 Artifacts and 4 crystals.",sc:"4 Fame per Artifact. 1 Fame per crystal."}};
W.hero=el=>{const S=WS.hero||(WS.hero={h:"Coral"});wire(el,()=>{const h=HEROES[S.h];
 el.innerHTML=`${segH("h",Object.keys(HEROES),S.h)}<div class="herobox"><div>${ic("tile","ic lg")}<span><b>Required countryside tiles</b>${h.tiles==="any"?"None extra":h.tiles}</span></div><div>${ic("shield","ic lg")}<span><b>Set-aside Skill (taken at level 2)</b>${h.skill}</span></div><div>${ic("city","ic lg")}<span><b>Win: both cities plus</b>${h.obj}</span></div><div>${ic("fame","ic lg")}<span><b>Scoring change</b>${h.sc}</span></div></div><p class="cap">At levels 4, 6, 8 and 10 you must take one of your two flipped Skills.</p>`},d=>{if(d.h)S.h=d.h})};
const MKC={Arythea:"Highest-Fame defender: Ice Resistance, +2 Attack and Fire added. Already Fire or Cold Fire: +3 instead.",Goldyx:"Highest defender +1 Armor, plus per basic colour in the Source: green +1 Armor, blue Ice, red +1 Attack, white Swift. Updates as the Source changes.",Norowas:"Add a defender of the 2nd-highest's type (gray if only one). It gets +1 Attack.",Tovak:"Highest defender: +2 Armor, Fire Resistance, +1 Attack.",Wolfhawk:"Highest defender: +1 Armor, +1 Attack (+2 if alone). If it dies, the Shield moves to the next highest after combat.",Krang:"Each Block phase: summon an enemy of the highest defender's type, attacks halved (round up). Discard after Assign Damage.",Braevalar:"Highest defender +2 Armor, plus by your terrain: plains/hills +1 and Cold Fire; forest +1, Cold Fire by Day; desert +1, Cold Fire at Night; wasteland/swamp +1; lake/mountain nothing.",Coral:"Lowest-Fame defender: +3 Armor and +3 Attack."};
W.mkcity=el=>{const S=WS.mkc||(WS.mkc={h:"Coral"});wire(el,()=>{el.innerHTML=`<p class="lab2">Revealing the garrison? A random unused Hero rules the city:</p>${segH("h",Object.keys(MKC),S.h)}<div class="objcard">${ic("city","ic xl")}<span><b>${S.h} rules the city.</b> ${MKC[S.h]}</span></div>`},d=>{if(d.h)S.h=d.h})};
W.setup=(el,id)=>{const sc=SCN.find(s=>s.id===id);if(!sc){el.innerHTML="";return}const S=WS["su"+id]||(WS["su"+id]={mode:Object.keys(sc.modes)[0],p:2});wire(el,()=>{
 const md=sc.modes[S.mode],solo=S.mode==="solo",p=solo?1:S.p;
 el.innerHTML=`${Object.keys(sc.modes).length>1?segH("mode",Object.keys(sc.modes).map(k=>[k,{comp:"Competitive",coop:"Cooperative",solo:"Solo"}[k]]),S.mode):""}${solo?"":segH("p",[[2,"2 players"],[3,"3"],[4,"4"]],S.p)}${setupVisual(sc.id,S.mode,p,md.rounds)}<button class="btn sm" data-a="full">Open the full checklist</button>`},
 d=>{if(d.mode)S.mode=d.mode;if(d.p)S.p=+d.p;if(d.a==="full"){window.__openSetup&&window.__openSetup(sc.id,S.mode,S.p)}})};

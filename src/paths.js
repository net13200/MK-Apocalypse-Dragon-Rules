/* Learning paths built on the existing lessons (no new rules here, only order and grouping).
   BIG: the "big picture" overview. PATHS: per scenario (SCN id), the sections to learn in play order.
   A section key is "<moduleId>|<section heading>"; "@comp,coop" limits it to those modes. */
const SCNMOD={recon:"intro",blitz:"intro",council:"council",apoc:"againstapoc",horse:"againsthorse",dragon:"againstdragon",here:"apochere",cva:"cva",frac:"fractured",scc:"soloconq"};

const BIG={
 intro:"Long ago a five-headed Dragon was defeated, but its egg survived. The Apocalypse Cult took the egg, the Dragon is reborn, and the Four Horsemen roam the land, ruining it. This box adds the Dragon and its riders, the Cult's possessed creatures, a new Hero, new places, Quests and a campaign.",
 box:[
  {icons:["heads","horse"],t:"The Dragon and the Four Horsemen",d:"A five-headed boss and four riders that roam the map ruining sites.",m:"dragon",p:"4"},
  {icons:["dummy"],t:"Coral, a new Hero",d:"A treasure hunter whose Set Aside card waits beside your deck.",m:"coral",p:"5"},
  {icons:["tile"],t:"5 new map tiles",d:"Oasis, ziggurat and pyramid sites.",m:"oasis",p:"5"},
  {icons:["psychic"],t:"Possessed enemies",d:"A token slid under a normal enemy that changes it and can add a Psychic Attack.",m:"possessed",p:"5"},
  {icons:["quest"],t:"Quests",d:"Multi-step missions that score quest points.",m:"quests",p:"6"},
  {icons:["faction"],t:"Faction tokens",d:"One-use items from the Apocalypse Cult and the Council of the Void.",m:"factions",p:"6"},
  {icons:["card"],t:"Campaign mode",d:"Several scenarios in a row, keeping some cards between them.",m:"older",p:"6"},
  {icons:["city"],t:"New scenarios",d:"Ten scenarios, most with competitive, cooperative and solo versions.",m:"intro",p:"22"}
 ],
 /* how the systems feed each other: each chain is [icon, text, module] steps */
 chains:[
  {t:"Possessed enemies",p:"7",r:"big:possessed",s:[["psychic","A possessed token goes under a normal enemy","possessed"],["attack","It may change Armor and Attack, and add a Psychic Attack","psychic"],["faction","Defeat it: gain a Faction token","factions"]]},
  {t:"Ziggurats and pyramids",p:"8",r:"big:towers",s:[["tile","Enter as your action, without Units","oasis"],["wound","A trap on every floor","oasis"],["psychic","Fight an Apocalypse possessed enemy, or climb","oasis"],["faction","Win: floor reward plus an Apocalypse token","factions"]]},
  {t:"The Dragon",p:"10",r:"big:dragon",s:[["attack","Hit a head hard enough","dragon"],["shield","Your Shield marks that level","dragon"],["fame","After combat it drops a level: Fame per level","dragon"]]},
  {t:"Apocalypse is Here",p:"35",r:"big:here",s:[["horse","A Horseman reaches a site","apochere"],["destroyed","The site is destroyed","horsemen"],["heads","The matching Dragon head goes up a level","apochere"]]},
  {t:"Quests",p:"12",r:"big:quests",s:[["quest","Take a Quest card","quests"],["move","Complete its steps","quests"],["fame","Score quest points; some scenarios add Greatest Quester","quests"]]}
 ],
 groups:[
  {g:"The big threats",ids:["dragon","horsemen"]},
  {g:"New enemies and rewards",ids:["possessed","psychic","factions"]},
  {g:"New places",ids:["oasis","crystals"]},
  {g:"New ways to play",ids:["quests","coral","proxy","older","variants"]}
 ]
};

const POSS=["possessed|How they're built","possessed|What the possessed token changes","psychic|What a Psychic Attack is","psychic|Blocking it","psychic|Assigning damage","factions|Setup and gaining tokens","factions|Using them"];
const POSSFAQ=["possessed|FAQ","psychic|FAQ","factions|FAQ: Scroll of Seeking"];
const TOWERS=["oasis|Oasis","oasis|Entering a ziggurat or pyramid","oasis|Floors and traps","oasis|Enemy colour by floor","oasis|Win or lose","oasis|Final scoring"];
const QUESTS=["quests|Setup","quests|Steps","quests|Quest types","quests|Quest markers","quests|Turn flow","quests|Abandon, continue, fail","quests|Round upkeep and other rules","crystals|Gaining a random crystal"];
const DRAGONFIGHT=["older|Lost Legion recap","dragon|The figure and the heads","dragon|Attacking a head","dragon|Blocking the heads","dragon|After combat","dragon|Cooperative attacks@comp,coop"];
const HORSEMEN=["horsemen|The Horsemen","horsemen|Fighting a Horseman","horsemen|Defeating one"];

/* Optional extras any path can add. "skip" hides the extra for scenarios where it's already part of the path. */
const EXTRAS={
 tiles:{t:"New map tiles come up",d:"Oasis, ziggurat or pyramid tiles in the piles, and the possessed enemies inside.",k:[...TOWERS,...POSS,...POSSFAQ]},
 coral:{t:"Someone plays Coral",d:"Her Set Aside card and the Coral FAQ.",k:["coral|Coral","coral|Set Aside","coral|FAQ: Tempered Steel","coral|FAQ: Coordinated Attack","coral|FAQ: Combat Healer","coral|FAQ: Commandeer Vessel","coral|FAQ: Improve Fate and Change Fate"]},
 proxy:{t:"Proxy player instead of the Dummy",d:"An automated opponent that walks the map.",modes:["coop","solo"],k:["proxy|Setup and dice","proxy|Its turn","proxy|Objective by colour","proxy|Movement","proxy|Resolving actions","proxy|Interacting"]},
 quests:{t:"Add Quest cards",d:"Quests can be added to any scenario for variety.",k:[...QUESTS,"quests|Quest FAQ"]},
 campaign:{t:"Playing a campaign",d:"Campaign mode, carry-over and starting at a higher level.",k:["older|Campaign mode","older|Campaign carry-over","older|Starting at a higher level"]}
};

const PATHS={
 recon:{phases:[["Setting up",["intro|First Reconnaissance, Cooperative (2–4)@coop","intro|First Reconnaissance, Solo@solo"]]]},
 blitz:{phases:[["Setting up",["intro|Solo Blitz"]]]},
 council:{phases:[
  ["Setting up",["council|Overview","council|Competitive (2–4)@comp","council|Cooperative (2–4)@coop","council|Solo@solo"]],
  ["Quests during play",QUESTS],
  ["Scoring",["variants|Greatest Quester@comp"]],
  ["Tricky cases",["quests|Quest FAQ"]]],skip:["quests"]},
 apoc:{phases:[
  ["Setting up",["againstapoc|Overview","againstapoc|Competitive (2–4)@comp","againstapoc|Cooperative (2–4)@coop","againstapoc|Solo@solo"]],
  ["Ruined sites",["horsemen|Destroyed sites","againstapoc|Restoring and tokens"]],
  ["Ziggurats and pyramids",TOWERS],
  ["Possessed enemies",POSS],
  ["Tricky cases",POSSFAQ]],skip:["tiles"]},
 horse:{phases:[
  ["Setting up",["againsthorse|Map and setup","againsthorse|The central space"]],
  ["The Horsemen",[...HORSEMEN,"againsthorse|Horsemen movement"]],
  ["The end",["againsthorse|End of Round 3: the ritual","againsthorse|Levels and scoring"]],
  ["Optional",["againsthorse|Horse variant"]]]},
 dragon:{phases:[
  ["Setting up",["againstdragon|Overview","againstdragon|Versions and scoring","againstdragon|Its turns by player count"]],
  ["The Dragon's turns",["againstdragon|Destroy a site","horsemen|Destroyed sites","againstdragon|Attack a player","againstdragon|The air attack itself"]],
  ["Fighting the Dragon",["againstdragon|The lair",...DRAGONFIGHT]],
  ["Optional",["variants|Randomised head levels"]]]},
 here:{phases:[
  ["Setting up",["apochere|Overview","apochere|Versions"]],
  ["The Horsemen",["apochere|Revealing Horsemen",...HORSEMEN,"apochere|The Horsemen's turn","horsemen|Destroyed sites"]],
  ["The Dragon arrives",["apochere|The Dragon arrives",...POSS,...DRAGONFIGHT]],
  ["Optional",["apochere|Horse variant","variants|Randomised head levels"]],
  ["Tricky cases",POSSFAQ]]},
 cva:{phases:[
  ["Setting up",["cva|Setup (competitive 2–4)","cva|Choosing sides"]],
  ["Sites and cities",["cva|Keeps and mage towers","cva|Cities"]],
  ["Possessed defenders",POSS],
  ["The end",["cva|End and scoring"]],
  ["Tricky cases",POSSFAQ]]},
 frac:{phases:[
  ["Setting up",["fractured|Special rules","fractured|Versions"]],
  ["Quests during play",QUESTS],
  ["Scoring",["variants|Greatest Quester"]],
  ["Tricky cases",["quests|Quest FAQ"]]],skip:["quests"]},
 scc:{phases:[
  ["Setting up",["soloconq|Setup"]],
  ["During play",["soloconq|Level ups","soloconq|Hero objectives (both cities plus this)"]],
  ["The end",["soloconq|Scoring changes"]]]}
};

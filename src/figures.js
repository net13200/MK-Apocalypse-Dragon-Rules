/* ---------- icons ---------- */
const ICONS={
fame:'<path d="M12 2l2.9 6.3 6.9.7-5.2 4.6 1.5 6.8L12 17l-6.1 3.4 1.5-6.8L2.2 9l6.9-.7z" fill="#d9a520" stroke="#7a5a0e" stroke-width="1"/>',
rep:'<circle cx="12" cy="12" r="9.5" fill="#efe2c4" stroke="#7a5a0e" stroke-width="1.5"/><path d="M7 10h4M9 8v4M13 15h4" stroke="#5b1211" stroke-width="2" stroke-linecap="round"/>',
shield:'<path d="M12 2l8 3v6c0 5-3.4 9-8 11-4.6-2-8-6-8-11V5z" fill="#7d1d1b" stroke="#3a0b0a" stroke-width="1"/><path d="M12 5v14" stroke="#e0aa45" stroke-width="2"/>',
faction:'<path d="M12 2l8.7 5v10L12 22l-8.7-5V7z" fill="#5a4a7a" stroke="#2a2040" stroke-width="1"/><circle cx="12" cy="12" r="3.5" fill="#e0aa45"/>',
wound:'<rect x="3" y="3" width="18" height="18" rx="3" fill="#a3241e"/><path d="M8 7l3 10M12 6l2 11M16 7l-1 9" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/>',
attack:'<path d="M19 3l2 2-10 10-2-2z" fill="#9aa3ad" stroke="#4a4f55"/><path d="M7 13l4 4-2 2-1.5-1.5L5 20l-1-1 2.5-2.5L5 15z" fill="#7a4a1e"/>',
block:'<circle cx="12" cy="12" r="9" fill="#5b7fa6" stroke="#22364d" stroke-width="1.5"/><circle cx="12" cy="12" r="3" fill="#d6dde5"/>',
psychic:'<circle cx="12" cy="12" r="10" fill="#8e4fb8"/><path d="M12 12c0-2 3-2 3 0s-2 4-4 4-5-2-5-5 3-6 6-6 7 3 7 7" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/>',
influence:'<path d="M4 5h16v10H10l-5 4v-4H4z" fill="#3f7d6e" stroke="#1e3e36"/><circle cx="9" cy="10" r="1.3" fill="#fff"/><circle cx="12" cy="10" r="1.3" fill="#fff"/><circle cx="15" cy="10" r="1.3" fill="#fff"/>',
move:'<path d="M5 18l5-6-5-6M12 18l5-6-5-6" fill="none" stroke="#3f6a2a" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>',
crystal:'<path d="M12 2l6 7-6 13-6-13z" fill="#4aa3c9" stroke="#1d4f66"/><path d="M6 9h12" stroke="#1d4f66"/>',
tile:'<path d="M12 2l8.7 5v10L12 22l-8.7-5V7z" fill="#7ea35a" stroke="#3d5a26"/>',
dummy:'<circle cx="12" cy="7" r="4" fill="#8a8f96"/><path d="M4 21c0-5 3.5-8 8-8s8 3 8 8z" fill="#8a8f96"/>',
quest:'<rect x="5" y="3" width="14" height="18" rx="2" fill="#efe2c4" stroke="#7a5a0e"/><path d="M8 8h8M8 12h8M8 16h5" stroke="#7a5a0e" stroke-width="1.5"/>',
sun:'<circle cx="12" cy="12" r="5" fill="#e0aa45"/><g stroke="#e0aa45" stroke-width="2" stroke-linecap="round"><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2"/></g>',
moon:'<path d="M15 3a9 9 0 1 0 6 13A8 8 0 0 1 15 3z" fill="#5a6c9a"/>',
heads:'<path d="M3 20c2-8 6-12 9-16 3 4 7 8 9 16-3-2-6-3-9-3s-6 1-9 3z" fill="#7d1d1b"/><circle cx="9.5" cy="13" r="1.3" fill="#e0aa45"/><circle cx="14.5" cy="13" r="1.3" fill="#e0aa45"/>',
horse:'<circle cx="12" cy="12" r="10" fill="#3a2a2a"/><path d="M8 17l1-6 3-3 2 1 2 3-2 1-1 4z" fill="#d9c6a5"/>',
city:'<path d="M4 21V9l3-2v3l2-1V5l3-3 3 3v4l2 1V7l3 2v12z" fill="#7b7f86" stroke="#3d4044"/>',
destroyed:'<path d="M12 2l8.7 5v10L12 22l-8.7-5V7z" fill="#4a3b33"/><path d="M8 8l8 8M16 8l-8 8" stroke="#f07b70" stroke-width="2.4" stroke-linecap="round"/>',
die:'<rect x="3" y="3" width="18" height="18" rx="4" fill="#fff" stroke="#555"/><circle cx="8" cy="8" r="1.6" fill="#333"/><circle cx="16" cy="16" r="1.6" fill="#333"/><circle cx="12" cy="12" r="1.6" fill="#333"/>',
card:'<rect x="5" y="2" width="14" height="20" rx="2" fill="#c9b48a" stroke="#6b5a3a"/><rect x="8" y="5" width="8" height="8" rx="1" fill="#7d1d1b"/>'
};
const escF=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const ic=(n,cls="ic")=>`<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[n]||""}</svg>`;
const DECO=[["Faction token","faction"],["Fame","fame"],["Reputation","rep"],["Shield","shield"],["Wound","wound"],["Psychic","psychic"],["Influence","influence"],["Move","move"],["crystal","crystal"]];
/* text is already escaped; add an icon before the first match of each keyword */
function deco(html){
 for(const[w,n]of DECO){const re=new RegExp("\\b("+w+"s?)\\b");if(re.test(html)){html=html.replace(re,ic(n,"ic in")+"$1")}}
 return html;
}
/* ---------- shared drawing helpers ---------- */
const MANA={red:"#c8372d",blue:"#2f6fb3",green:"#3f8a3a",white:"#f1ede4",gold:"#d9a520",black:"#222",purple:"#7a4aa0",gray:"#8a8f96",brown:"#8a5a2e"};
const hexPts=(cx,cy,r)=>{let s="";for(let i=0;i<6;i++){const a=Math.PI/180*(60*i-90);s+=(cx+r*Math.cos(a)).toFixed(1)+","+(cy+r*Math.sin(a)).toFixed(1)+" "}return s};
const hex=(cx,cy,r,fill,extra="")=>`<polygon points="${hexPts(cx,cy,r)}" fill="${fill}" stroke="var(--ink)" stroke-opacity=".35" stroke-width="1.2" ${extra}/>`;
const T=(x,y,s,o={})=>`<text x="${x}" y="${y}" font-size="${o.fs||15}" text-anchor="${o.a||"middle"}" font-weight="${o.w||400}" fill="${o.c||"var(--ink)"}"${o.ff?` font-family="Cinzel,serif"`:""}>${s}</text>`;
const svg=(h,body,label)=>`<svg class="fig" viewBox="0 0 360 ${h}" role="img" aria-label="${label}">${body}</svg>`;
const arrow=(x1,y1,x2,y2,c="var(--mar)")=>{const a=Math.atan2(y2-y1,x2-x1),L=8;return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="2.2"/><polygon points="${x2},${y2} ${(x2-L*Math.cos(a-0.45)).toFixed(1)},${(y2-L*Math.sin(a-0.45)).toFixed(1)} ${(x2-L*Math.cos(a+0.45)).toFixed(1)},${(y2-L*Math.sin(a+0.45)).toFixed(1)}" fill="${c}"/>`};
const icAt=(n,x,y,s=24)=>`<svg x="${x}" y="${y}" width="${s}" height="${s}" viewBox="0 0 24 24">${ICONS[n]}</svg>`;
const rowsHTML=rows=>`<div class="frows">${rows.map(r=>`<div class="frow ${r.c||""}"><span class="fic">${r.i.map(x=>ic(x,"ic lg")).join("")}</span><span>${r.t}</span></div>`).join("")}</div>`;
/* level track used by Dragon figures */
function track(x,y,n,cur,marks={},w=26){let s="";for(let l=1;l<=n;l++){const X=x+(l-1)*(w+4);const m=marks[l];s+=`<rect x="${X}" y="${y}" width="${w}" height="${w}" rx="5" fill="${m==="A"?"var(--gold)":m==="P"?"color-mix(in srgb,var(--gold) 55%,var(--paper))":"var(--paper)"}" stroke="${l===cur?"var(--ink)":"var(--line)"}" stroke-width="${l===cur?3:1}"/>`+T(X+w/2,y+w/2+5,l,{fs:13,w:700})}return s}
/* ---------- rule figures ---------- */
const FIG={
faction:()=>rowsHTML([
 {i:["faction"],t:"<b>Use it</b> on your own turn (unless it says otherwise), even when knocked out. Only one token of each name per turn."},
 {i:["faction","influence"],t:"<b>Or discard it while interacting</b> for 1 Fame or 3 Influence."},
 {i:["faction","fame"],t:"<b>Unused at game end:</b> 1 Fame each."}]),
setaside:()=>svg(190,
 `<g>${[0,1,2].map(k=>`<rect x="${22+k*3}" y="${46-k*3}" width="70" height="98" rx="8" fill="#c9b48a" stroke="#6b5a3a"/>`).join("")}${T(62,165,"Deed deck",{w:700})}
 <rect x="142" y="30" width="70" height="98" rx="8" fill="var(--paper)" stroke="var(--mar)" stroke-width="3" stroke-dasharray="6 4" transform="rotate(-8 177 79)"/>${T(176,72,"Set",{w:700,c:"var(--mar)"})}${T(176,90,"aside",{w:700,c:"var(--mar)"})}${T(178,165,"waits here",{c:"var(--soft)"})}
 ${[0,1,2].map(k=>`<rect x="${262+k*16}" y="${52+Math.abs(k-1)*6}" width="56" height="82" rx="7" fill="#e5d6b4" stroke="#6b5a3a" transform="rotate(${(k-1)*10} ${290+k*16} 100)"/>`).join("")}${T(305,165,"Hand",{w:700})}
 ${arrow(98,60,138,60)}${arrow(222,80,258,80)}</g>
 <text x="180" y="186" font-size="13" text-anchor="middle" fill="var(--soft)">Any draw: may take it instead. Deck empty: must take it.</text>`,"Set Aside card waiting beside the deck"),
possessed:()=>svg(170,
 `<rect x="40" y="30" width="110" height="110" rx="22" fill="#2b2140" stroke="#8e4fb8" stroke-width="3"/><circle cx="95" cy="80" r="40" fill="#a9814f" stroke="var(--ink)" stroke-width="2"/>${T(95,76,"enemy",{fs:13,c:"#fff",w:700})}${T(95,93,"token",{fs:13,c:"#fff",w:700})}
 ${arrow(185,55,140,62)}${T(192,50,"Circular enemy on top:",{a:"start",w:700,fs:13})}${T(192,66,"colour named by the rule",{a:"start",fs:13})}
 ${arrow(185,118,152,118)}${T(192,113,"Possessed token under it:",{a:"start",w:700,fs:13})}${T(192,129,"modifiers + Faction token",{a:"start",fs:13})}
 ${T(180,164,"All 12 in use? Then the enemy simply isn't possessed.",{fs:13,c:"var(--soft)"})}`,"A circular enemy token stacked on a possessed token"),
pmods:()=>`<div class="chips4">
 <div>${ic("block","ic lg")}<b>Armor</b><span>−1, +1 or +2</span><small>Elusive: both values</small></div>
 <div>${ic("attack","ic lg")}<b>Attack</b><span>topmost attack</span><small>Summon: the summoned enemy's</small></div>
 <div>${ic("psychic","ic lg")}<b>Psychic Attack</b><span>1 to 4, extra</span><small>no offensive abilities</small></div>
 <div>${ic("fame","ic lg")}<b>Fame</b><span>−1 or +1</span><small>plus a Faction token always</small></div></div>`,
pblock:()=>{
 const U=22,X0=166;
 const bar=(y,lab,sub,val,eff,ok,icn)=>`${icAt(icn,6,y-1,22)}${T(34,y+12,lab,{a:"start",fs:15,w:700})}${T(34,y+29,sub,{a:"start",fs:13,c:"var(--soft)"})}<rect x="${X0}" y="${y}" width="${val*U}" height="22" rx="4" fill="var(--line)"/><rect x="${X0}" y="${y}" width="${eff*U}" height="22" rx="4" fill="${ok?"var(--ok)":"var(--bad)"}"/>${T(X0+eff*U/2,y+16,eff,{fs:14,w:700,c:"#fff"})}`;
 return svg(196,`${T(6,20,"Against Psychic Attack 4",{a:"start",w:700,fs:16})}<line x1="${X0+4*U}" y1="30" x2="${X0+4*U}" y2="166" stroke="#8e4fb8" stroke-dasharray="4 3" stroke-width="2"/>${T(X0+4*U,186,"needed: 4",{fs:14,c:"#8e4fb8",w:700})}
 ${bar(36,"Psychic Block 4","full value",4,4,true,"psychic")}${bar(84,"Ice Block 6","halved to 3",6,3,false,"block")}${bar(132,"Influence 2 + 2","one card can split",4,4,true,"influence")}`,"Psychic Block at full value, other Block halved")},
pdmg:()=>rowsHTML([{i:["psychic","card"],t:"<b>Unit takes it:</b> its <b>level</b> is its Armor. A level III Unit with Armor 5 counts as Armor 3."},{i:["psychic","block"],t:"<b>Hero takes it:</b> your normal Armor."},{i:["psychic","wound"],t:"Battle Hardened and Elemental Resistance each ignore 1 point. Unit resistances work normally."}]),
oasis:()=>rowsHTML([{i:["dummy"],t:"Recruit Units that villages offer"},{i:["wound"],t:"Buy healing"},{i:["crystal"],t:"Buy and sell crystals"},{i:["move"],t:"Start your turn here: Move 2"}]),
traps:()=>{let s="";[[2,180,1],[1,220,2],[0,260,3]].forEach(([f,w,d],k)=>{const y=20+k*52,x=180-w/2;s+=`<rect x="${x}" y="${y}" width="${w}" height="46" rx="6" fill="color-mix(in srgb,var(--gold) ${30-k*8}%,var(--paper))" stroke="var(--ink)" stroke-opacity=".3"/>`+T(x+12,y+28,"Floor "+(3-k),{a:"start",w:700,ff:1,fs:14});for(let i=0;i<d;i++)s+=icAt("die",x+w-34-i*28,y+11,24)});
 return svg(214,s+T(180,190,"Roll the dice and pick a colour",{fs:14,c:"var(--soft)"})+T(180,208,"(no choice on floor 3), then face that trap.",{fs:14,c:"var(--soft)"}),"Trap dice per floor: 3, 2, 1")},
zigenemy:()=>{const tower=(x,name,cols)=>{let s="";cols.forEach((c,k)=>{const w=160-k*30,y=140-k*40;s+=`<rect x="${x+80-w/2}" y="${y}" width="${w}" height="36" rx="5" fill="var(--paper)" stroke="var(--ink)" stroke-opacity=".3"/><circle cx="${x+80-w/2+20}" cy="${y+18}" r="11" fill="${MANA[c]}" stroke="var(--ink)" stroke-opacity=".5"/>`+T(x+80-w/2+38,y+23,(k+1)+": "+c,{a:"start",fs:14,w:700})});return s+T(x+80,198,name,{ff:1,w:700,fs:15})};
 return svg(210,tower(5,"Ziggurat",["green","purple","brown"])+tower(190,"Pyramid",["gray","white","red"]),"Enemy colour by floor")},
dragon:()=>{let s=hex(60,90,30,"#a9814f")+hex(112,90,30,"#a9814f")+hex(86,45,30,"#a9814f");
 s+=`<path d="M40 110c10-40 30-70 46-90 16 20 36 50 46 90-14-10-30-14-46-14s-32 4-46 14z" fill="#7d1d1b" opacity=".85"/>`+T(86,145,"covers 3 spaces",{fs:13,w:700})+T(86,161,"(not safe spaces)",{fs:13,c:"var(--soft)"});
 const hs=[["Death","5"],["Famine","3"],["Pestilence","2"],["War","4"]];
 hs.forEach(([n,l],k)=>{const y=14+k*36;s+=`<circle cx="196" cy="${y+14}" r="14" fill="#5b1211"/>`+T(196,y+19,l,{fs:13,w:700,c:"#fff"})+T(218,y+19,n,{a:"start",fs:14,w:700})});
 s+=`<rect x="182" y="160" width="168" height="34" rx="17" fill="none" stroke="var(--mar)" stroke-width="2" stroke-dasharray="5 3"/><circle cx="196" cy="177" r="14" fill="var(--mar)"/>`+T(196,182,"5",{fs:13,w:700,c:"#fff"})+T(218,182,"Control = highest",{a:"start",fs:14,w:700});
 return svg(205,s,"The Dragon figure on three spaces and its five heads")},
hit:()=>svg(150,`${T(10,20,"Death at level 5, Armor A. You play Attack ≥ 2×A:",{a:"start",fs:14,w:700})}${track(14,36,8,5,{5:"A",4:"A"},34)}${T(14,94,"Shields go on 5 and 4 now.",{a:"start",fs:14})}${T(14,112,"The marker (ringed) stays on 5 until combat ends,",{a:"start",fs:13,c:"var(--soft)"})}${T(14,128,"then drops to 3. You gain 2 Fame.",{a:"start",fs:13,c:"var(--soft)"})}`,"Two levels marked with Shields"),
control:()=>{let s="";for(let l=1;l<=12;l++){const x=8+(l-1)*29.4;const sum=[3,7,11].includes(l),bon=[4,8,12].includes(l);s+=`<rect x="${x}" y="40" width="26" height="30" rx="5" fill="${sum?"#8e4fb8":bon?"var(--gold)":"var(--paper)"}" stroke="var(--line)"/>`+T(x+13,60,l,{fs:13,w:700,c:sum?"#fff":"var(--ink)"})}
 return svg(140,T(8,24,"Control's level track",{a:"start",w:700,fs:15,ff:1})+s+`<rect x="8" y="88" width="16" height="16" rx="3" fill="#8e4fb8"/>`+T(30,101,"3, 7, 11: summons Apocalypse possessed enemies",{a:"start",fs:13})+`<rect x="8" y="112" width="16" height="16" rx="3" fill="var(--gold)"/>`+T(30,125,"4, 8, 12: no attack, bonus to every other head",{a:"start",fs:13}),"Control head effects by level")},
aftercombat:()=>svg(178,`${T(10,20,"End of combat",{a:"start",w:700,fs:15,ff:1})}${T(10,46,"War",{a:"start",fs:14,w:700})}${track(70,30,6,4,{6:"A",5:"A",4:"P",3:"P"},28)}${arrow(180,74,180,94)}${track(70,100,6,2,{6:"A",5:"A",4:"A",3:"A"},28)}${T(10,118,"War",{a:"start",fs:14,w:700})}${T(10,150,"The marker drops to the next unmarked level (2).",{a:"start",fs:14,c:"var(--soft)"})}${T(10,168,"If level 1 is marked, the head is defeated.",{a:"start",fs:14,c:"var(--soft)"})}`,"Marker moves after combat"),
destroyed:()=>svg(150,`${hex(80,70,52,"#7ea35a")}<circle cx="80" cy="70" r="26" fill="#4a3b33"/><path d="M68 58l24 24M92 58l-24 24" stroke="#f07b70" stroke-width="4" stroke-linecap="round"/>${icAt("shield",108,30,26)}
 ${T(160,48,"The site no longer exists.",{a:"start",fs:14,w:700})}${T(160,70,"Shields on it still score.",{a:"start",fs:14})}${T(160,92,"Terrain and move cost",{a:"start",fs:14})}${T(160,110,"don't change.",{a:"start",fs:14})}`,"Destroyed Site token"),
horseman:()=>rowsHTML([{i:["horse"],t:"Standing in its space doesn't force a fight. Fighting it is your choice, as your action."},{i:["city","horse"],t:"Unconquered fortified site there: assault it. You may add the Horseman, which isn't fortified."},{i:["fame","faction"],t:"Defeat it: Fame for its level plus an Apocalypse Faction token. Your Shield replaces the neutral one on its card."}]),
qtypes:()=>`<div class="chips4"><div>${ic("quest","ic lg")}<b>Simple</b><span>one step</span><small>no marking</small></div><div>${ic("shield","ic lg")}<b>Personal</b><span>one owner after step 1</span><small>only one per player</small></div><div>${ic("shield","ic lg")}${ic("shield","ic lg")}<b>Independent</b><span>each player's own Shield</span><small>separate progress</small></div><div>${ic("rep","ic lg")}<b>Collective</b><span>one neutral Shield</span><small>anyone does the next step</small></div></div>`,
qoffer:()=>{let s=`${[0,1,2].map(k=>`<rect x="${10+k*2}" y="${44-k*2}" width="48" height="66" rx="6" fill="#c9b48a" stroke="#6b5a3a"/>`).join("")}${T(36,130,"Deck",{fs:13,w:700})}`;
 for(let k=0;k<5;k++){const x=78+k*56;const drop=k>=3;s+=`<rect x="${x}" y="40" width="48" height="66" rx="6" fill="${drop?"color-mix(in srgb,var(--bad) 18%,var(--paper))":"#efe2c4"}" stroke="${k===0?"var(--mar)":"#7a5a0e"}" stroke-width="${k===0?3:1}"/>`+icAt("quest",x+12,58,24)}
 s+=arrow(60,30,96,30)+T(100,24,"new or advanced cards go leftmost",{a:"start",fs:13})+T(106,130,"newest",{fs:13,w:700,c:"var(--mar)"})+T(274,130,"Round 2+: 2 discarded",{fs:13,w:700,c:"var(--bad)"})+T(180,156,"Offer fills to players + 2 (4 solo), one card per turn.",{fs:13,c:"var(--soft)"});
 return svg(166,s,"Quest offer moving left to right")},
crystals:()=>rowsHTML([{i:["die","crystal"],t:"<b>Basic colour:</b> that crystal"},{i:["die","crystal"],t:"<b>Gold:</b> you choose the colour"},{i:["die","fame"],t:"<b>Black:</b> Fame +1 instead"}]),
airdefence:()=>rowsHTML([{i:["city"],t:"<b>Keep, mage tower, city or crystal mine:</b> 2 heads of your choice don't attack"},{i:["tile"],t:"<b>Other inhabited site</b> (village, monastery, oasis, refugee camp): 1 head"},{i:["crystal"],t:`<b>Magical glade:</b> pay mana per head: <span class="mn" style="background:${MANA.blue}"></span>Death <span class="mn" style="background:${MANA.white}"></span>Famine <span class="mn" style="background:${MANA.green}"></span>Pestilence <span class="mn" style="background:${MANA.red}"></span>War`},{i:["destroyed"],t:"A site used this way is destroyed afterwards, except a city."}]),
dragonturns:()=>{const L={destroy:"Destroy",attack:"Attack",none:"—"};const rows=[["Solo",["destroy","none","attack","none","destroy"]],["2 players",["none","attack","destroy","attack","destroy"]],["3 players",["destroy","attack","attack","attack","destroy"]],["4 players",["attack","attack","attack","attack","destroy"]]];
 return `<div class="scroll"><table class="tt" style="font-size:13px"><thead><tr><th></th><th>1st</th><th>2nd</th><th>3rd</th><th>4th</th><th>5th+</th></tr></thead><tbody>${rows.map(([n,a])=>`<tr><th>${n}</th>${a.map(x=>`<td class="${x}">${L[x]}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`},
horseturn:()=>{let s="";const xs=[30,80,130,180,230];xs.forEach((x,k)=>{s+=hex(x,70,26,k===4?"#d8c08a":"#7ea35a")});s+=`<circle cx="30" cy="70" r="15" fill="#3a2a2a"/>`+T(30,75,"H",{fs:13,w:700,c:"#fff"});
 s+=`<path d="M38 50 Q80 20 122 50" fill="none" stroke="var(--mar)" stroke-width="2.4" stroke-dasharray="5 3"/>`+T(80,22,"2 spaces a turn",{fs:13,w:700,c:"var(--mar)"})+icAt("city",218,58,24)+T(230,120,"preferred site",{fs:13});
 s+=arrow(250,70,276,70)+icAt("destroyed",282,34,26)+T(312,52,"destroy",{a:"start",fs:13,w:700})+icAt("heads",282,80,26)+T(312,98,"head +1",{a:"start",fs:13,w:700});
 return svg(176,s+T(180,150,"Then the Horseman drops a level.",{fs:14,c:"var(--soft)"})+T(180,168,"After its 4th site it leaves the game.",{fs:14,c:"var(--soft)"}),"A Horseman moving to destroy a site")},
horsemap:()=>mapHorse(),
teleport:()=>{const ter=["#7ea35a","#d8c08a","#3e6b3a","#7ea35a","#9aa0a6","#7ea35a"];let s="";ter.forEach((c,k)=>{s+=hex(32+k*58,70,28,c)});
 s+=`<circle cx="32" cy="70" r="12" fill="var(--gold)" stroke="var(--ink)"/>`+`<path d="M32 40 Q119 -10 206 40" fill="none" stroke="var(--mar)" stroke-width="2.4" stroke-dasharray="5 3"/>`+`<path d="M32 40 Q180 -30 322 40" fill="none" stroke="var(--mar)" stroke-width="2.4" stroke-dasharray="5 3"/>`;
 return svg(150,s+T(180,124,"Jump to a safe, no-site space of the same",{fs:14})+T(180,142,"terrain: 1 Move per revealed space.",{fs:14}),"Teleporting between plains spaces")},
setupcamp:()=>rowsHTML([{i:["rep"],t:"Reputation: start where you ended, then move 3 spaces towards 0"},{i:["wound"],t:"Wounds removed; thrown-away cards return"},{i:["card"],t:"Choose from the cards you kept, not new draws"}])
};
const FIGMAP={
"factions|Using them":"faction","coral|Set Aside":"setaside","possessed|How they're built":"possessed","possessed|What the possessed token changes":"pmods",
"psychic|Blocking it":"pblock","psychic|Assigning damage":"pdmg","oasis|Oasis":"oasis","oasis|Floors and traps":"traps","oasis|Enemy colour by floor":"zigenemy",
"dragon|The figure and the heads":"dragon","dragon|Attacking a head":"hit","dragon|Blocking the heads":"control","dragon|After combat":"aftercombat",
"horsemen|Destroyed sites":"destroyed","horsemen|Fighting a Horseman":"horseman","quests|Quest types":"qtypes","quests|Turn flow":"qoffer",
"crystals|Gaining a random crystal":"crystals","againstdragon|The air attack itself":"airdefence","againstdragon|Its turns by player count":"dragonturns",
"apochere|The Horsemen's turn":"horseturn","againsthorse|Map and setup":"horsemap","fractured|Special rules":"teleport","older|Campaign carry-over":"setupcamp"
};
/* ---------- maps ---------- */
function axialXY(q,r,R){return[R*Math.sqrt(3)*(q+r/2),R*1.5*r]}
function mapHorse(){
 const R=24,pos=[[0,0]];const dirs=[[1,0],[1,-1],[0,-1],[-1,0],[-1,1],[0,1]];
 const ring=n=>{let q=-n,r=n;const out=[];for(let d=0;d<6;d++)for(let k=0;k<n;k++){out.push([q,r]);q+=dirs[d][0];r+=dirs[d][1]}return out};
 const r1=ring(1),r2=ring(2);
 const pat=["core","green","city"];
 let s="";const cx=180,cy=150;
 const draw=(q,r,kind)=>{const[x,y]=axialXY(q,r,R*1.75);const col=kind==="start"?"#5f9e4a":kind==="green"?"#7ea35a":kind==="core"?"#a9814f":"#7b7f86";s+=hex(cx+x,cy+y,R*1.6,col);if(kind==="core")s+=`<circle cx="${cx+x}" cy="${cy+y}" r="11" fill="#3a2a2a" stroke="#fff"/>`+T(cx+x,cy+y+5,"H",{fs:12,w:700,c:"#fff"});if(kind==="city")s+=icAt("city",cx+x-11,cy+y-11,22);if(kind==="start")s+=`<circle cx="${cx+x}" cy="${cy+y}" r="10" fill="#c3e3f5" stroke="#2f6fb3" stroke-width="2"/>`};
 draw(0,0,"start");r1.forEach(([q,r])=>draw(q,r,"green"));r2.forEach(([q,r],k)=>draw(q,r,pat[k%3]));
 return svg(300,s,"Against the Horsemen map: glade tile in the middle, a ring of countryside, then core tiles with Horsemen, countryside and cities")+`<div class="legend"><span><i style="background:#5f9e4a"></i>Tile 1 (glade = portal), face up</span><span><i style="background:#7ea35a"></i>Countryside, face down</span><span><i style="background:#a9814f"></i>Core non-city + Horseman</span><span><i style="background:#7b7f86"></i>City (level 1)</span></div><p class="cap">Schematic: follow the rulebook diagram on p. 28 for exact positions. Each Horseman starts 6 spaces from the glade.</p>`;
}
function mapShape(shape,n,nCore,nCity){
 const R=15,total=1+n+nCore+nCity;
 let cand=[];
 for(let r=0;r>=-12;r--)for(let q=-12;q<=12;q++){
  const[x]=axialXY(q,r,1);const d=(Math.abs(q)+Math.abs(r)+Math.abs(-q-r))/2;
  let ok=false;
  if(shape==="wedge")ok=q>=0&&q<=-r;
  else if(shape==="open4")ok=r<0?Math.abs(x)<=1.5:(q===0&&r===0);
  else ok=r<0||(q===0&&r===0);
  if(ok)cand.push({q,r,d,x});
 }
 cand.sort((a,b)=>a.d-b.d||Math.abs(a.x)-Math.abs(b.x)||a.x-b.x);
 cand=cand.slice(0,total);
 const pts=cand.map(c=>axialXY(c.q,c.r,R*1.9));
 const xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]);
 const minx=Math.min(...xs)-R*1.8,maxx=Math.max(...xs)+R*1.8,miny=Math.min(...ys)-R*1.8,maxy=Math.max(...ys)+R*1.8;
 let s="";
 cand.forEach((c,k)=>{const[x,y]=pts[k];let col,kind;
  if(k===0){col="#6c8fb0";kind="portal"}else if(k<=n){col="#7ea35a";kind="c"}else{const ci=k>total-1-nCity;col=ci?"#7b7f86":"#a9814f";kind=ci?"city":"core"}
  s+=hex(x,y,R*1.75,col);
  if(kind==="city")s+=`<svg x="${x-10}" y="${y-10}" width="20" height="20" viewBox="0 0 24 24">${ICONS.city}</svg>`;
  if(kind==="portal")s+=`<circle cx="${x}" cy="${y}" r="6" fill="#c3e3f5" stroke="#2f6fb3" stroke-width="2"/>`;
 });
 const w=maxx-minx,h=maxy-miny;
 return `<svg class="fig map" viewBox="${minx.toFixed(0)} ${miny.toFixed(0)} ${w.toFixed(0)} ${h.toFixed(0)}" style="max-height:${Math.min(320,Math.max(140,h*1.1)).toFixed(0)}px" role="img" aria-label="Map shape">${s}</svg>`;
}
/* ---------- per-scenario visuals: shape, counts, levels, timeline ---------- */
const VIZ={
"recon-coop":{shape:"wedge",cs:"8|9|11",city:1,core:2,note:"Cities can't be entered"},
"recon-solo":{shape:"wedge",cs:8,city:1,core:2,note:"Cities can't be entered"},
"blitz-solo":{shape:"wedge",cs:6,city:1,core:1,cityLvl:6},
"council-comp":{shape:"wedge|wedge|open4",cs:"6|7|9",city:1,core:"2|3|4",quests:1,friendly:1},
"council-coop":{shape:"fully",cs:"7|9|11",city:1,core:"2|3|4",quests:1,friendly:1},
"council-solo":{shape:"wedge",cs:6,city:1,core:2,quests:1,friendly:1},
"apoc-comp":{shape:"wedge|wedge|open4",cs:"5|6|8",city:1,core:"1|2|3",friendly:1,extra:["2 ziggurat tiles in the countryside","1 pyramid tile in the core","Scenario card + neutral Shield"]},
"apoc-coop":{shape:"fully",cs:"5|7|9",city:1,core:"2|3|4",friendly:1,extra:["2 ziggurat tiles in the countryside","1 pyramid tile in the core","Scenario card + neutral Shield"]},
"apoc-solo":{shape:"wedge",cs:4,city:1,core:1,friendly:1,extra:["1 ziggurat tile in the countryside","The core tile is the pyramid tile","Scenario card + neutral Shield"]},
"horse-comp":{shape:"horse",cs:11,city:4,core:4,cityLvl:1,horse:"2|3|4"},
"horse-coop":{shape:"horse",cs:11,city:4,core:4,cityLvl:1,horse:"4|5|6"},
"horse-solo":{shape:"horse",cs:11,city:4,core:4,cityLvl:1,horse:2},
"dragon-comp":{shape:"wedge|wedge|open4",cs:"6|7|9",city:1,core:"1|2|3",heads:"3|4|5",friendly:1,extra:["Core tile *3* (the lair) included"]},
"dragon-coop":{shape:"fully",cs:"6|8|10",city:1,core:"2|3|4",heads:"5|6|7",friendly:1,extra:["Core tile *3* (the lair) included"]},
"dragon-solo":{shape:"wedge",cs:5,city:1,core:2,heads:4,friendly:1,extra:["Core tile *3* (the lair) included"]},
"here-comp":{shape:"wedge|wedge|open4",cs:"7|8|10",city:2,core:"1|2|3",heads:"4|5|6",horse:5,extra:["1st city friendly, 2nd destroyed"]},
"here-coop":{shape:"fully",cs:"8|9|11",city:2,core:"2|3|4",heads:"6|7|8",horse:6,extra:["1st city friendly, 2nd destroyed"]},
"here-solo":{shape:"wedge",cs:7,city:2,core:2,heads:5,horse:4,extra:["1st city friendly, 2nd destroyed"]},
"cva-comp":{shape:"wedge|wedge|fully",cs:"7|9|12",city:3,core:"1|2|3",cityLvl:"4|5|6",extra:["Tile 9 plus a fixed mix of keep/tower tiles"]},
"frac-comp":{shape:"wedge|wedge|open4",cs:"8|9|12",city:2,core:"2|3|4",cityLvl:"1 and 2",quests:1},
"frac-coop":{shape:"fully",cs:"9|10|13",city:2,core:"2|3|4",cityLvl:"2 and 4",quests:1},
"frac-solo":{shape:"wedge",cs:7,city:1,core:2,cityLvl:2,quests:1},
"scc-solo":{shape:"base",note:"As base-game Solo Conquest, plus your Hero's tiles"}
};
const TL={
council:{end:3,ev:{2:"From now: 2 rightmost Quests discarded each Round"}},
frac:{end:3,ev:{2:"From now: 2 rightmost Quests discarded each Round"}},
horse:{ev:{1:"End: Horsemen move 2",2:"End: Horsemen move 2",3:"End: ritual, centre closes",4:"Fight in the centre"}},
dragon:{ev:{1:"Air attacks at level 1",2:"Level 2",3:"Level 3",4:"Level 4"}},
here:{ev:{2:"1st Horseman by now",3:"2nd Horseman",4:"3rd Horseman",5:"4th Horseman"}}
};
const pk=(v,p)=>v===undefined?undefined:(typeof v==="string"&&v.includes("|"))?v.split("|")[p-2]:v;
function setupVisual(id,mode,p,roundsText){
 const v=VIZ[id+"-"+mode];if(!v)return"";
 const P=p<2?2:p;
 const shape=pk(v.shape,P);
 const n=+pk(v.cs,P),core=+pk(v.core,P),city=+v.city;
 const shapeName={wedge:"Wedge",open4:"Open, limited to 4 columns",fully:"Fully open",horse:"Predefined map",base:"As Solo Conquest"}[shape];
 let map="";
 if(shape==="horse")map=mapHorse();
 else if(shape!=="base")map=mapShape(shape,n,core,city)+`<p class="cap">${shapeName}: a typical finished map, explored from the portal (blue). Countryside green, core brown, cities gray.</p>`;
 const ct=[];
 if(v.cs!==undefined)ct.push(["tile",n,"Countryside tiles"]);
 if(v.core!==undefined)ct.push(["tile",core,"Core non-city tiles","core"]);
 if(v.city!==undefined)ct.push(["city",city,"Core city tiles"+(v.cityLvl!==undefined?` (level ${pk(v.cityLvl,P)})`:v.friendly?" (friendly)":"")]);
 if(v.heads!==undefined)ct.push(["heads",pk(v.heads,P),"Dragon head level"]);
 if(v.horse!==undefined)ct.push(["horse",pk(v.horse,P),"Horseman level"]);
 if(mode!=="comp")ct.push(["dummy",1,"Dummy player"]);
 if(v.quests)ct.push(["quest","✓","Quest cards"]);
 const counters=ct.length?`<div class="counts">${ct.map(c=>`<div class="cnt${c[3]?" "+c[3]:""}">${ic(c[0],"ic xl")}<b>${c[1]}</b><span>${escF(c[2])}</span></div>`).join("")}</div>`:"";
 const extra=(v.extra||[]).concat(v.note?[v.note]:[]);
 const R=parseInt(roundsText)||3;
 const tl=TL[id]||{};
 let line=`<div class="tl">`;
 for(let r=1;r<=R;r++){const day=r%2===1;const ended=tl.end&&r>tl.end;line+=`<div class="rd${ended?" off":""}">${ic(day?"sun":"moon","ic lg")}<b>R${r}</b><small>${day?"Day":"Night"}</small>${tl.ev&&tl.ev[r]?`<em>${escF(tl.ev[r])}</em>`:""}${tl.end===r?`<em class="endm">Game ends</em>`:""}</div>`}
 line+=`</div>`;
 return `<div class="viz"><h3 class="vh">What to take out</h3>${counters}${extra.length?`<ul class="xlist">${extra.map(e=>`<li>${escF(e)}</li>`).join("")}</ul>`:""}${map?`<h3 class="vh">Map</h3>${map}`:""}<h3 class="vh">Rounds</h3>${line}</div>`;
}

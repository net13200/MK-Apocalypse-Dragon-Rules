// Match every rule section and quiz question to rulebook paragraphs.
// Usage: node tools/rulebook/match.js   (after blocks.py). Writes src/refs.js and build/match-report.txt
const fs=require('fs'),path=require('path');const ROOT=path.resolve(__dirname,'..','..');
eval(fs.readFileSync(path.join(ROOT,'src/rules.js'),'utf8')+';global.M=MODULES');
const {blocks:B,size:[PW,PH]}=JSON.parse(fs.readFileSync(path.join(ROOT,'build/blocks.json'),'utf8'));
const stop=new Set("that this with from your their they them have when then than each into only also must more none been will which what where while there these those other after before about over under does doesn't isn't can't".split(" "));
const toks=s=>(s.toLowerCase().replace(/[’']/g,"").match(/[a-z]{4,}/g)||[]).filter(w=>!stop.has(w)).map(w=>w.replace(/(ies)$/,"y").replace(/(s)$/,""));
const df={};B.forEach(b=>{new Set(toks(b.head+" "+b.text)).forEach(w=>df[w]=(df[w]||0)+1)});
const idf=w=>Math.log(1+B.length/(1+(df[w]||0)));
let ctx="";B.forEach(b=>{const t=b.head.match(/^(First Reconnaissance|Solo Blitz|For the Council|Against the Apocalypse|Against the Horsemen|Against the Dragon|Apocalypse is Here|The Council versus the Apocalypse|The Fractured Lands|Solo Conquest Challenge)(, (Overview|Competitive|Cooperative|Solo))?/);if(t)ctx=t[0];if(/^VARIANT RULES|^FAQ/.test(b.head))ctx="";b.ctx=ctx});
B.forEach(b=>{b.set=new Set(toks(b.head+" "+b.text));b.hset=new Set(toks(b.head));b.pages=new Set(b.segs.map(s=>s[0]))});
function score(text,b){const t=new Set(toks(text));let s=0;t.forEach(w=>{if(b.set.has(w))s+=idf(w)*(b.hset.has(w)?1.6:1)});return s/Math.pow(Math.max(20,b.set.size),0.25)}
function find(text,pages,multi,scn,ver){
  let cand=B.filter(b=>pages.some(p=>b.pages.has(p))&&b.text.length>0);
  if(scn){const c2=B.filter(b=>b.ctx.startsWith(scn)&&(ver?b.ctx.includes(ver):true));if(ver&&c2.length)return c2.length>7?c2.slice(0,7):c2;const c3=cand.filter(b=>b.ctx.startsWith(scn));if(c3.length)cand=c3}
  if(!cand.length)return[];
  const sc=cand.map(b=>[score(text,b)*(/^Example/.test(b.head)?0.5:1),b]).sort((a,b)=>b[0]-a[0]);
  let pick=[sc[0][1]];
  if(multi)pick=sc.filter(x=>x[0]>=0.6*sc[0][0]).slice(0,4).map(x=>x[1]);
  // attach example that follows a picked block
  pick.slice().forEach(b=>{const n=B[b.i+1];if(n&&/^Example/.test(n.head)&&!pick.includes(n)&&pages.some(p=>n.pages.has(p)||n.pages.has(p+1)))pick.push(n)});
  pick.sort((a,b)=>a.i-b.i);
  return pick;
}
const pad=4;
const segsOf=bs=>{const out=[];bs.forEach(b=>b.segs.forEach(s=>{const[p,col,x0,y0,x1,y1]=s;out.push([p,+((x0-pad)/PW).toFixed(3),+((y0-pad)/PH).toFixed(3),+((x1+pad)/PW).toFixed(3),+((y1+pad)/PH).toFixed(3)])}));
  // merge identical/overlapping same page-col duplicates
  return out.filter((s,i)=>out.findIndex(t=>t.join()===s.join())===i)};
const R4=(p,r)=>[p,+((r[0]-pad)/PW).toFixed(3),+((r[1]-pad)/PH).toFixed(3),+((r[2]+pad)/PW).toFixed(3),+((r[3]+pad)/PH).toFixed(3)];
function focus(text,bs,k){const ps=[];bs.forEach(b=>b.paras.forEach(q=>{if(q.t.length>2)ps.push([score(text,{set:new Set(toks(q.t)),hset:new Set()}),q])}));if(!ps.length)return[];const best=Math.max(...ps.map(x=>x[0]));if(best<=0)return[];return ps.filter(x=>x[0]>=0.55*best).sort((a,b)=>b[0]-a[0]).slice(0,k).map(x=>x[1]).sort((a,b)=>a.p-b.p||a.r[1]-b.r[1]).map(q=>R4(q.p,q.r))}
const REFS={},report=[];
const SCNNAME={intro:"",council:"For the Council",againstapoc:"Against the Apocalypse",againsthorse:"Against the Horsemen",againstdragon:"Against the Dragon",apochere:"Apocalypse is Here",cva:"The Council versus the Apocalypse",fractured:"The Fractured Lands",soloconq:"Solo Conquest"};
for(const m of M){
  const chap=[];
  for(const s of m.lesson){
    const pages=[s.p];
    let scn=SCNNAME[m.id]||"",ver=(s.h.match(/Competitive|Cooperative|Solo(?! Blitz)/i)||[""])[0];
    if(m.id==="intro"){scn=/Blitz/.test(s.h)?"Solo Blitz":"First Reconnaissance";ver=/Blitz/.test(s.h)?"":ver}
    if(ver)ver=ver[0].toUpperCase()+ver.slice(1).toLowerCase();
    if(m.id==="intro"&&/Blitz/.test(s.h)){scn="Solo Blitz";ver="Solo Blitz"}
    const bs=find(s.h+" "+s.pts.join(" "),pages,true,scn,ver);
    REFS[m.id+"|"+s.h]={s:segsOf(bs),f:focus(s.h+" "+s.pts.join(" "),bs,3)};chap.push(...bs);
    report.push(`${m.id}|${s.h} -> ${bs.map(b=>b.head.slice(0,30)+"@"+b.segs[0][0]).join(" ; ")}`);
  }
  m.quiz.forEach((q,i)=>{const bs=find(q.q+" "+q.o[q.a]+" "+q.e,[q.p],false,SCNNAME[m.id]||(m.id==="intro"?(q.p===24?"Solo Blitz":"First Reconnaissance"):""),"");REFS[m.id+"-"+i]={s:segsOf(bs),f:focus(q.q+" "+q.o[q.a]+" "+q.e,bs,2)};report.push(`  Q ${q.q.slice(0,50)} -> ${bs.map(b=>b.head.slice(0,30)+"@"+b.segs[0][0]).join(";")}`)});
  const uniq=[...new Set(chap)].sort((a,b)=>a.i-b.i);REFS["ch:"+m.id]={s:segsOf(uniq),f:[]};
}
// the big picture page: one highlight per chain, merged from the sections it summarises
const BIGREF={"big:possessed":["possessed|How they're built","possessed|What the possessed token changes"],"big:towers":["oasis|Entering a ziggurat or pyramid","oasis|Floors and traps","oasis|Enemy colour by floor","oasis|Win or lose"],"big:dragon":["dragon|Attacking a head","dragon|After combat"],"big:here":["apochere|The Horsemen's turn"],"big:quests":["quests|Setup","quests|Steps"]};
const uniq=a=>a.filter((x,i)=>a.findIndex(y=>y.join()===x.join())===i);
for(const[k,ks]of Object.entries(BIGREF)){if(ks.some(x=>!REFS[x]))throw new Error("unknown section for "+k);REFS[k]={s:uniq(ks.flatMap(x=>REFS[x].s)),f:uniq(ks.flatMap(x=>REFS[x].f))}}
REFS["big:intro"]={s:segsOf(B.filter(b=>/^EXPANSION OVERVIEW/.test(b.head))),f:[]};
fs.writeFileSync(path.join(ROOT,'src/refs.js'),'/* Generated by tools/rulebook/match.js: highlight boxes per rule and question (page, x0, y0, x1, y1 as page fractions). */\nconst REFS='+JSON.stringify(REFS)+';\n');
fs.writeFileSync(path.join(ROOT,'build/match-report.txt'),report.join("\n"));
console.log(Object.keys(REFS).length+' references written to src/refs.js');

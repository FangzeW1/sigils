// Categories belong to the ritual system, not to individual abilities.
// New catalog entries can declare family directly; unassigned entries are Conceptual.
export const FAMILIES = Object.freeze({
  Elemental: {color:"#8ed3d8", ids:"fire water earth air electric ice ocean magma storm rain snow fog smoke cloud steam light shadow sound color echo silence"},
  Material: {color:"#d9b48c", ids:"metal crystal glass stone wood gold sand slime poison oil acid chemical salt ink paper rust plastic science alchemy technology radiation magnetism"},
  Living: {color:"#a9d39b", ids:"nature life death blood growth decay hunger sleep famine pestilence extinction strength"},
  Emotional: {color:"#e2a6ba", ids:"joy anger sorrow love hope fear hate despair pride greed lust envy gluttony wrath sloth humility charity chastity kindness temperance patience diligence schadenfreude nostalgia trust doubt courage curiosity loneliness regret comfort wonder"},
  Conceptual: {color:"#e6ce94", ids:"duality order chaos good evil truth logic freedom harmony sacrifice war conquest corruption oppression civilization language justice beauty judgement meaning paradox possibility existence identity wisdom pollution"},
  Cosmic: {color:"#a9b6f0", ids:"time space gravity creation destruction infinity matter entropy stardust energy day night twilight eclipse aurora rainbow nothing everything"},
  Ethereal: {color:"#c6a2e1", ids:"magic dream memory fate illusion nightmare soul fiction reality faith pareidolia liminality consciousness luck paranormal imagination melody rhythm unclassified"}
});
const byId=new Map(Object.entries(FAMILIES).flatMap(([family,{ids}])=>ids.split(" ").map(id=>[id,family])));
export const familyOf=e=>Object.hasOwn(FAMILIES,e.family)?e.family:byId.get(e.id)||"Conceptual";
// Each family resonates with two others in a closed affinity cycle.
export const AFFINITIES=["Elemental","Material","Living","Emotional","Conceptual","Ethereal","Cosmic"];
export const allies=family=>{const i=AFFINITIES.indexOf(family);return [AFFINITIES[(i+6)%7],AFFINITIES[(i+1)%7]];};
export const POWER=Object.freeze({Common:1,Uncommon:2,Rare:2,Epic:3,Mythic:3,Transcendent:4,Unclassified:4});
export const REWARDS=[{min:42,essence:60,label:"Exceptional"},{min:34,essence:36,label:"Excellent"},{min:26,essence:24,label:"Good"},{min:18,essence:12,label:"Decent"},{min:0,essence:0,label:"Unresolved"}];
export const EDGES=Array.from({length:6},(_,i)=>[i+1,(i+1)%6+1]).concat(Array.from({length:6},(_,i)=>[0,i+1]));
export function linkValue(a,b,focus=false){
  if(!a||!b)return 0;
  const x=familyOf(a),y=familyOf(b);
  return x===y?(focus?2:3):allies(x).includes(y)?(focus?1:2):0;
}
export function makeRitual(catalog,owned,random=Math.random){
  const pool=catalog.filter(e=>owned.has(e.id));
  if(pool.length<10)return null;
  for(let i=pool.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[pool[i],pool[j]]=[pool[j],pool[i]];}
  const offer=pool.slice(0,10);
  const diversity=new Set(offer.map(familyOf)).size;
  const maxFocus=Math.max(...offer.map(a=>offer.filter(b=>b!==a&&linkValue(a,b,true)>0).length));
  // A changing objective; only offer objectives that can be achieved by this hand.
  const goals=[{kind:"variety",target:Math.min(5,diversity)}];
  if(maxFocus>=2)goals.push({kind:"focus",target:Math.min(4,maxFocus)});
  // A matching of disjoint resonant pairs guarantees these ring links can coexist.
  let best=0;
  function matching(rest,count){
    best=Math.max(best,count);
    if(count+Math.floor(rest.length/2)<=best||best>=3||rest.length<2)return;
    const [a,...tail]=rest;
    matching(tail,count);
    for(let i=0;i<tail.length;i++)if(linkValue(a,tail[i]))matching(tail.filter((_,j)=>j!==i),count+1);
  }
  matching(offer,0);
  if(best>=2)goals.push({kind:"ring",target:best});
  return {offer:offer.map(e=>e.id),board:Array(7).fill(null),goal:goals[Math.floor(random()*goals.length)]};
}
export function validBoard(offer,board){
  return Array.isArray(board)&&board.length===7&&board.every(id=>id===null||offer.includes(id))&&new Set(board.filter(Boolean)).size===board.filter(Boolean).length;
}
export function scoreRitual(catalog,run){
  const lookup=new Map(catalog.map(e=>[e.id,e]));
  const board=run.board.map(id=>lookup.get(id));
  const power=board.reduce((sum,e)=>sum+(e?POWER[e.rarity]||1:0),0);
  const links=EDGES.map(([a,b])=>linkValue(board[a],board[b],a===0));
  const ring=links.slice(0,6).reduce((a,b)=>a+b,0);
  const focus=links.slice(6).reduce((a,b)=>a+b,0);
  const count=run.goal.kind==="variety"?new Set(board.filter(Boolean).map(familyOf)).size:links.slice(run.goal.kind==="ring"?0:6,run.goal.kind==="ring"?6:12).filter(Boolean).length;
  const complete=board.every(Boolean);
  const goalMet=count>=run.goal.target;
  const bonus=goalMet?6:0;
  const total=power+ring+focus+bonus;
  const tier=REWARDS.find(t=>total>=t.min);
  return {power,links,ring,focus,count,complete,goalMet,bonus,total,...tier};
}

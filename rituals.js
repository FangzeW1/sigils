import { emblems } from "./catalog.js?v=polish-1";
import { paint } from "./emblem-art.js?v=polish-1";
import { createCollection } from "./collection-store.js?v=ritual-1";
import { installUnlockShortcut } from "./testing-shortcut.js?v=polish-1";
import { FAMILIES, familyOf, allies, POWER, REWARDS, EDGES, scoreRitual } from "./ritual-engine.js";

const $=id=>document.getElementById(id);
const collection=createCollection(emblems);
const catalog=new Map(emblems.map(e=>[e.id,e]));
const name=e=>e.name||"Unclassified";
let run=null,selected=null;
const points=[[200,200],...Array.from({length:6},(_,i)=>[200+132*Math.sin(i*Math.PI/3),200-132*Math.cos(i*Math.PI/3)])];
const sockets=points.map(([x,y],i)=>{
  const b=document.createElement("button");b.type="button";b.className="ritual-socket"+(!i?" is-focus":"");
  b.style.left=x/4+"%";b.style.top=y/4+"%";b.addEventListener("click",()=>place(i));$("sockets").append(b);return b;
});
const lines=EDGES.map(([a,b])=>{
  const l=document.createElementNS("http://www.w3.org/2000/svg","line");
  l.setAttribute("x1",points[a][0]);l.setAttribute("y1",points[a][1]);l.setAttribute("x2",points[b][0]);l.setAttribute("y2",points[b][1]);$("links").append(l);return l;
});
function art(e){const c=document.createElement("canvas");c.width=c.height=260;c.setAttribute("aria-hidden","true");paint(c,e);return c;}
const cards=new Map();
function buildOffer(){
  cards.clear();$("offer").replaceChildren();
  for(const id of run.offer){
    const e=catalog.get(id),family=familyOf(e);
    const b=document.createElement("button");b.type="button";b.className="ritual-card";b.style.setProperty("--family",FAMILIES[family].color);
    b.setAttribute("aria-label",name(e)+", "+family+", "+e.rarity+", "+POWER[e.rarity]+" power");
    const title=document.createElement("span");title.className="card-name";title.textContent=name(e);
    const category=document.createElement("span");category.className="card-family";category.textContent=family;
    const power=document.createElement("span");power.className="card-power";power.textContent="+"+POWER[e.rarity]+" power";
    b.append(art(e),title,category,power);b.addEventListener("click",()=>{selected=selected===id?null:id;render();});
    cards.set(id,b);$("offer").append(b);
  }
}
function place(i){
  if(!run||run.finished)return;
  const board=[...run.board];
  if(selected){
    const source=board.indexOf(selected);
    if(source===i) board[i]=null;
    else {
      if(source>=0)board[source]=board[i];
      board[i]=selected;
    }
    selected=null;
  } else if(board[i]){selected=board[i];render();return;}
  else return;
  run=collection.arrangeRitual(run.id,board)||collection.ritual;
  render();
}
function sync(){
  const fresh=collection.ritual;
  if(!fresh||fresh.id!==run?.id){selected=null;run=fresh;if(run)buildOffer();}
  else run=fresh;
  render();
}
function render(){
  $("balance").textContent=collection.balance;
  $("storage-warning").hidden=collection.persistent;
  $("intro").hidden=!!run;$("play").hidden=!run;
  if(!run){
    const count=collection.ids().size;
    $("intro-title").textContent=count>=7?"The circle awaits":"Discover more emblems";
    $("intro-text").textContent=count>=7?"Arrange seven emblems from a random selection of your collection. Connect related families and fulfill the ritual objective to earn essence. Your emblems are never consumed.":"Rituals unlock when you discover seven emblems. You have "+count+" of 7.";
    $("start").hidden=count<7;$("draw-link").hidden=count>=7;return;
  }
  const score=scoreRitual(emblems,run);
  if(run.finished||!run.offer.includes(selected))selected=null;
  const filled=run.board.filter(Boolean).length;
  sockets.forEach((b,i)=>{
    const id=run.board[i],e=catalog.get(id);
    if(b.dataset.emblem!==(id||"")){b.replaceChildren(...(e?[art(e)]:[]));b.dataset.emblem=id||"";}
    b.classList.toggle("filled",!!e);b.classList.toggle("available",!run.finished&&!!selected);b.classList.toggle("selected",!!id&&id===selected);
    b.disabled=run.finished;b.setAttribute("aria-label",(i===0?"Focus":"Socket "+i)+(e?", "+name(e)+", "+familyOf(e):", empty"));
    b.title=e?name(e)+" · "+familyOf(e):(i===0?"Focus":"Socket "+i);
  });
  lines.forEach((l,i)=>{const value=score.links[i];l.setAttribute("class",value===0?"":value===(i<6?3:2)?"same":"related");});
  for(const [id,b] of cards){
    const used=run.board.includes(id);
    b.classList.toggle("used",used);b.classList.toggle("selected",selected===id);b.disabled=used||run.finished;b.setAttribute("aria-pressed",String(selected===id));
  }
  const {kind,target}=run.goal;
  $("goal-text").textContent=kind==="variety"?"Place emblems from "+target+" different families.":kind==="focus"?"Connect the focus emblem to "+target+" surrounding emblems.":"Create "+target+" resonant connections on the outer ring.";
  $("goal-progress").textContent=Math.min(score.count,target)+" / "+target+(score.goalMet?" · Fulfilled (+6)":" · +6 points");
  $("goal-progress").classList.toggle("met",score.goalMet);
  for(const id of ["total","power","ring","focus","bonus"])$(id).textContent=score[id];
  $("tier").textContent=score.label;
  $("reward").textContent="✧ "+score.essence;
  $("complete").disabled=!score.complete||run.finished;$("complete").hidden=run.finished;
  $("clear").hidden=run.finished;$("clear").disabled=!filled&&!selected;
  $("again").hidden=!run.finished;
  $("rack-status").textContent=filled+" / 7 placed";
  $("board-status").textContent=run.finished?"Ritual complete · +"+score.essence+" essence earned":selected?"Selected: "+name(catalog.get(selected))+(run.board.includes(selected)?" — move, swap, or tap again to return":" — choose a socket"):filled===7?"All sockets filled. Rearrange or complete your ritual.":"Choose an available emblem to place.";
}
$("families").replaceChildren(...Object.entries(FAMILIES).map(([family,data])=>{
  const p=document.createElement("p"),s=document.createElement("strong");s.style.color=data.color;s.textContent=family;p.append(s," · "+allies(family).join(", "));return p;
}));
$("thresholds").replaceChildren(...REWARDS.map(t=>{const p=document.createElement("p");p.textContent=t.min+" points · "+t.essence+" essence";return p;}));
function start(){run=collection.startRitual();selected=null;if(run)buildOffer();render();}
$("start").addEventListener("click",start);$("again").addEventListener("click",start);
$("clear").addEventListener("click",()=>{if(!run)return;selected=null;run=collection.arrangeRitual(run.id,Array(7).fill(null))||collection.ritual;render();});
$("complete").addEventListener("click",()=>{if(!run)return;collection.completeRitual(run.id);sync();});
window.addEventListener("keydown",event=>{if(event.key==="Escape"&&selected){selected=null;render();}});
window.addEventListener("storage",sync);window.addEventListener("pageshow",sync);
installUnlockShortcut(collection,emblems,sync);
sync();

import { emblems } from "./catalog.js?v=170-8";
import { paint } from "./emblem-art.js?v=opacity-1";
import { createCollection } from "./collection-store.js?v=economy-4";
import { installUnlockShortcut } from "./testing-shortcut.js?v=polish-1";
import { FAMILIES, AFFINITIES, familyOf, allies, POWER, REWARDS, EDGES, scoreRitual } from "./ritual-engine.js?v=11";

const playSound=id=>{try{window.parent.sigilsSound?.play(id);}catch{}};
const $=id=>document.getElementById(id);
const collection=createCollection(emblems);
function refreshHeaderCount(){const el=$("collection-count");if(el)el.textContent=collection.ids().size+"/"+emblems.length;}
refreshHeaderCount();window.addEventListener("storage",refreshHeaderCount);window.addEventListener("pageshow",refreshHeaderCount);document.addEventListener("click",()=>queueMicrotask(refreshHeaderCount));
const catalog=new Map(emblems.map(e=>[e.id,e]));
const name=e=>e.name||"Unclassified";
let run=null,selected=null;
let completing=false;
let drag=null,suppressClickUntil=0;
const points=[[200,200],...Array.from({length:6},(_,i)=>[200+132*Math.sin(i*Math.PI/3),200-132*Math.cos(i*Math.PI/3)])];
const sockets=points.map(([x,y],i)=>{
  const b=document.createElement("button");b.type="button";b.className="ritual-socket"+(!i?" is-focus":"");
  b.style.left=x/4+"%";b.style.top=y/4+"%";b.addEventListener("click",()=>{if(performance.now()>=suppressClickUntil)place(i);});
  $("sockets").append(b);return b;
});
const previews=points.map(([x,y])=>{
  const badge=document.createElement("span");badge.className="placement-preview";badge.hidden=true;badge.style.left=x/4+"%";badge.style.top=y/4+"%";badge.setAttribute("aria-hidden","true");$("sockets").append(badge);return badge;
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
    b.append(art(e),title,category,power);b.addEventListener("click",()=>{if(performance.now()<suppressClickUntil)return;selected=selected===id?null:id;if(selected)playSound("pickup");render();});
    b.addEventListener("pointerdown",e=>beginDrag(e,id,b));
    cards.set(id,b);$("offer").append(b);
  }
}
function beginDrag(e,id,source){
  if(!id||!run||run.finished||run.board.includes(id)||e.button!==0||drag)return;
  drag={id,source,pointer:e.pointerId,x:e.clientX,y:e.clientY,previous:selected,runId:run.id,ghost:null,target:-1};
}
function dragMove(e){
  if(!drag||e.pointerId!==drag.pointer)return;
  if(!drag.ghost){
    if(Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<7)return;
    selected=drag.id;playSound("pickup");render();
    const ghost=art(catalog.get(drag.id));ghost.className="ritual-drag-ghost";document.body.append(ghost);drag.ghost=ghost;
    drag.source.classList.add("drag-source");document.body.classList.add("ritual-dragging");
  }
  e.preventDefault();
  drag.ghost.style.left=e.clientX+"px";drag.ghost.style.top=e.clientY+"px";
  const hit=document.elementFromPoint(e.clientX,e.clientY)?.closest(".ritual-socket");
  drag.target=sockets.indexOf(hit);
  if(run.board[drag.target])drag.target=-1;
  sockets.forEach((b,i)=>b.classList.toggle("drag-target",i===drag.target));
}
function endDrag(e,cancel=false){
  if(!drag||e.pointerId!==drag.pointer)return;
  const d=drag;drag=null;
  if(!d.ghost)return;
  suppressClickUntil=performance.now()+350;
  d.ghost.remove();d.source.classList.remove("drag-source");document.body.classList.remove("ritual-dragging");
  sockets.forEach(b=>b.classList.remove("drag-target"));
  if(!run||run.finished||run.id!==d.runId)return;
  const target=sockets.indexOf(document.elementFromPoint(e.clientX,e.clientY)?.closest(".ritual-socket"));
  if(!cancel&&target>=0&&!run.board[target]){selected=d.id;place(target);}
  else{selected=d.previous;render();}
}
window.addEventListener("pointermove",dragMove,{passive:false});
window.addEventListener("pointerup",e=>endDrag(e));
window.addEventListener("pointercancel",e=>endDrag(e,true));
window.addEventListener("blur",()=>{if(drag)endDrag({pointerId:drag.pointer,clientX:0,clientY:0},true);});
function proposedBoard(i){
  const board=[...run.board];
  if(selected&&!board[i]&&!board.includes(selected))board[i]=selected;
  return board;
}
function place(i){
  if(!run||run.finished||run.board[i]||!selected||run.board.includes(selected))return;
  const board=proposedBoard(i);
  selected=null;
  const arranged=collection.arrangeRitual(run.id,board);
  run=arranged||collection.ritual;
  if(arranged)playSound("place");
  render();
}
function sync(){
  const fresh=collection.ritual;
  if(!fresh||fresh.id!==run?.id){selected=null;run=fresh;if(run)buildOffer();}
  else run=fresh;
  if(!run&&collection.ids().size>=10){start();return;}
  render();
}
function render(){
  $("balance").textContent=collection.balance;
  $("storage-warning").hidden=collection.persistent;
  $("intro").hidden=!!run;$("play").hidden=!run;
  if(!run){
    const count=collection.ids().size;
    $("intro-text").textContent="Discover 10 emblems to unlock rituals ("+count+"/10).";return;
  }
  const score=scoreRitual(emblems,run);
  if(run.finished||!run.offer.includes(selected)||run.board.includes(selected))selected=null;
  const filled=run.board.filter(Boolean).length;
  sockets.forEach((b,i)=>{
    const id=run.finished&&!completing?null:run.board[i],e=catalog.get(id);
    if(b.dataset.emblem!==(id||"")){b.replaceChildren(...(e?[art(e)]:[]));b.dataset.emblem=id||"";}
    b.classList.toggle("filled",!!e);b.classList.toggle("available",!run.finished&&!!selected&&!id);b.classList.toggle("selected",!!id&&id===selected);
    b.disabled=run.finished||!!id||!selected;b.setAttribute("aria-label",(i===0?"Focus":"Socket "+i)+(e?", "+name(e)+", "+familyOf(e):", empty"));
    if(e)b.title=name(e)+" · "+familyOf(e);else b.removeAttribute("title");
    const preview=previews[i],show=!!selected&&!run.finished&&!id;
    preview.hidden=!show;
    if(show){
      const delta=scoreRitual(emblems,{...run,board:proposedBoard(i)}).total-score.total;
      const change=(delta>0?"+":"")+delta;
      preview.textContent=change;
      preview.dataset.delta=delta>0?"positive":delta<0?"negative":"neutral";
      b.setAttribute("aria-label",b.getAttribute("aria-label")+", "+change+" resonance if placed here");
    }
  });
  lines.forEach((l,i)=>{const value=run.finished&&!completing?0:score.links[i];l.setAttribute("class",value===0?"":value===(i<6?3:2)?"same":"related");});
  for(const [id,b] of cards){
    const used=run.board.includes(id);
    b.classList.toggle("used",used);b.classList.toggle("selected",selected===id);b.disabled=used||run.finished;b.setAttribute("aria-pressed",String(selected===id));
  }
  const {kind,target}=run.goal;
  $("goal-text").textContent=kind==="variety"?"Place emblems from "+target+" different families.":kind==="focus"?"Connect the focus emblem to "+target+" surrounding emblems.":"Create "+target+" resonant connections on the outer ring.";
  $("goal-progress").textContent=Math.min(score.count,target)+" / "+target+(score.goalMet?" · Fulfilled":" · In progress");
  $("goal-progress").classList.toggle("met",score.goalMet);
  $("goal-track").replaceChildren(...Array.from({length:target},(_,i)=>{
    const segment=document.createElement("span");segment.classList.toggle("filled",i<score.count);return segment;
  }));
  for(const id of ["total","power","ring","focus","bonus"])$(id).textContent=score[id];
  $("tier").textContent=score.label;
  $("reward-label").textContent=run.finished?"Essence earned":"Projected essence";
  $("reward-fill").style.width=Math.min(100,score.total/REWARDS[0].min*100)+"%";
  for(const marker of $("thresholds").children)marker.classList.toggle("reached",score.total>=Number(marker.dataset.min));
  const next=[...REWARDS].reverse().find(t=>t.min>score.total);
  $("next-reward").textContent=run.finished?"Ritual complete":next?(next.min-score.total)+" pts to "+next.label:"Maximum reward reached";
  $("reward").textContent="✧ "+score.essence;
  $("complete").disabled=!score.complete||run.finished;$("complete").hidden=run.finished;
  
  $("again").hidden=!run.finished;$("again").disabled=completing;

  $("board-resonance").textContent=score.total+" resonance";
  $("rack-status").textContent=selected?name(catalog.get(selected))+" · "+familyOf(catalog.get(selected)):run.finished?"Ritual complete":"Choose an emblem";
  $("board-status").textContent=run.finished?"Ritual complete. +"+score.essence+" essence earned":selected?name(catalog.get(selected))+" selected":filled===7?"Ready to complete":"Place seven emblems";
  $("board-help").textContent=run.finished?"Your emblems remain in your collection.":selected?"Choose an empty socket. Numbers show the predicted score change.":filled===7?"Complete the ritual.":"Drag an emblem into a socket, or select it and click a socket.";
  const active=$("active-family");
  active.hidden=false;
  if(selected){
    const family=familyOf(catalog.get(selected));
    const label=document.createElement("div");label.className="selected-family-label";label.textContent="Selected family";
    const selectedChip=familyChip(family);selectedChip.classList.add("chosen");
    const related=document.createElement("div");related.className="related-families";
    for(const ally of allies(family))related.append(familyChip(ally));
    const caption=document.createElement("div");caption.className="selected-family-label";caption.textContent="Resonates with";
    active.replaceChildren(label,selectedChip,caption,related);
  } else {
    const label=document.createElement("div");label.className="selected-family-label";label.textContent="Selected family";
    const hint=document.createElement("div");hint.className="family-empty";hint.textContent="Select an emblem to see its family and affinities.";
    active.replaceChildren(label,hint);
  }
  scheduleRitualFit();
}
// Measure the header and actual hand, then allocate the remaining height to
// the board and both panels. A minimum protects controls and small text.
let fitFrame=0;
function scheduleRitualFit(){
  cancelAnimationFrame(fitFrame);
  fitFrame=requestAnimationFrame(()=>{
    if(!run||!matchMedia("(min-width: 861px)").matches)return;
    const layout=document.querySelector(".ritual-layout");
    const rack=document.querySelector(".ritual-rack");
    const main=document.querySelector(".ritual-main");
    const gap=parseFloat(getComputedStyle(layout).rowGap)||0;
    const bottom=parseFloat(getComputedStyle(main).paddingBottom)||0;
    const available=document.documentElement.clientHeight-(layout.getBoundingClientRect().top+window.scrollY)-rack.getBoundingClientRect().height-gap-bottom-3;
    const height=Math.max(matchMedia("(max-height: 650px)").matches?275:286,Math.min(460,Math.floor(available)));
    layout.style.setProperty("--ritual-row",height+"px");
    layout.toggleAttribute("data-tight-guide",height<390);
  });
}
window.addEventListener("resize",scheduleRitualFit);
if("ResizeObserver" in window){
  const observer=new ResizeObserver(scheduleRitualFit);
  for(const element of document.querySelectorAll(".topbar,.ritual-heading,.ritual-rack"))observer.observe(element);
}
document.fonts?.ready.then(scheduleRitualFit);
function familyChip(family){
  const chip=document.createElement("span");chip.className="family-chip";chip.style.setProperty("--family",FAMILIES[family].color);chip.textContent=family;return chip;
}
const wheel=$("families"),wheelNodes=new Map(),wheelLines=[];
const familyPoints=AFFINITIES.map((_,i)=>[50+35*Math.sin(i*Math.PI*2/7),50-35*Math.cos(i*Math.PI*2/7)]);
for(let i=0;i<AFFINITIES.length;i++){
  const [x,y]=familyPoints[i],[xx,yy]=familyPoints[(i+1)%7];
  const line=document.createElement("span");line.className="family-edge";line.style.left=x+"%";line.style.top=y+"%";line.style.width=Math.hypot(xx-x,yy-y)+"%";line.style.transform="rotate("+Math.atan2(yy-y,xx-x)+"rad)";
  wheel.append(line);wheelLines.push(line);
}
for(const [i,family] of AFFINITIES.entries()){
  const button=document.createElement("button");button.type="button";button.className="family-chip wheel-family";button.setAttribute("aria-pressed","false");button.style.setProperty("--family",FAMILIES[family].color);button.style.left=familyPoints[i][0]+"%";button.style.top=familyPoints[i][1]+"%";button.textContent=family;
  button.addEventListener("click",()=>highlightFamily(family));wheel.append(button);wheelNodes.set(family,button);
}
function highlightFamily(family){
  const related=family?allies(family):[];
  for(const [f,button] of wheelNodes){button.classList.toggle("chosen",f===family);button.classList.toggle("affinity-muted",!!family&&f!==family&&!related.includes(f));button.setAttribute("aria-pressed",String(f===family));}
  wheelLines.forEach((line,i)=>line.classList.toggle("highlighted",AFFINITIES[i]===family||AFFINITIES[(i+1)%7]===family));
  const caption=$("family-caption");
  if(!family){caption.textContent="Select a family to highlight its affinities.";return;}
  caption.replaceChildren(familyChip(related[0])," ↔ ",familyChip(family)," ↔ ",familyChip(related[1]));
}
$("affinity-open").addEventListener("click",()=>{highlightFamily(selected?familyOf(catalog.get(selected)):null);$("affinity-dialog").showModal();});
$("affinity-close").addEventListener("click",()=>$("affinity-dialog").close());
$("affinity-dialog").addEventListener("click",event=>{if(event.target===$("affinity-dialog")){const rect=$("affinity-dialog").getBoundingClientRect();if(event.clientX<rect.left||event.clientX>rect.right||event.clientY<rect.top||event.clientY>rect.bottom)$("affinity-dialog").close();}});
$("thresholds").replaceChildren(...[...REWARDS].reverse().filter(t=>t.min>0).map(t=>{
  const marker=document.createElement("span");marker.className="reward-marker";marker.dataset.min=t.min;marker.style.left=t.min/REWARDS[0].min*100+"%";marker.title=t.label+": "+t.min+" points / "+t.essence+" essence";marker.setAttribute("aria-label",marker.title);
  const dot=document.createElement("i"),label=document.createElement("span");label.textContent="✧\u202f"+t.essence;marker.append(dot,label);return marker;
}));
function start(){$("board").classList.remove("ritual-restoring");run=collection.startRitual();selected=null;if(run)buildOffer();render();}
$("again").addEventListener("click",start);
$("complete").addEventListener("click",()=>{
  if(!run||run.finished||completing)return;
  completing=true;
  const completed=collection.completeRitual(run.id);sync();
  if(!run?.finished){completing=false;render();return;}
  if(completed)playSound("complete");
  if(matchMedia("(prefers-reduced-motion: reduce)").matches){completing=false;render();return;}
  const board=$("board");
  board.classList.add("ritual-dissolving");
  setTimeout(()=>{board.classList.remove("ritual-dissolving");board.classList.add("ritual-restoring");completing=false;sync();setTimeout(()=>board.classList.remove("ritual-restoring"),1000);},2300);
});
window.addEventListener("keydown",event=>{if(event.key==="Escape"&&selected&&!$("affinity-dialog").open){selected=null;render();}});
window.addEventListener("storage",sync);window.addEventListener("pageshow",sync);
installUnlockShortcut(collection,emblems,sync);
sync();

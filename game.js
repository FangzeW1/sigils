import { emblems } from "./catalog.js?v=masks-1";
import { paint } from "./emblem-art.js?v=ritual-1";
import { installUnlockShortcut } from "./testing-shortcut.js?v=ritual-1";
import { createCollection, DISCOVERY_COST } from "./collection-store.js?v=economy-2";
import { drawEmblems, validateCatalog } from "./draw.js";

const playSound=id=>{try{window.parent.sigilsSound?.play(id);}catch{}};
validateCatalog(emblems);
const tray = document.querySelector("#draw");
const summon = document.querySelector("#summon");
const discoverySummon = document.querySelector("#discovery-summon");
const essenceCount = document.querySelector("#essence-count");
const discoveryCost = document.querySelector("#discovery-cost");
const discoveryHint = document.querySelector("#discovery-hint");
const resetButton = document.querySelector("#reset-progress");
const resetDialog = document.querySelector("#reset-dialog");
const resetCancel = document.querySelector("#reset-cancel");
const resetConfirm = document.querySelector("#reset-confirm");
const byId = new Map(emblems.map(e=>[e.id,e]));
const announcement = document.querySelector("#announcement");
const collectionCount = document.querySelector("#collection-count");
const collectionWarning = document.querySelector("#collection-warning");
const collection = createCollection(emblems);
let observedGeneration=collection.generation;
const hint = document.querySelector("#mode-hint");
const modeInputs = [...document.querySelectorAll('input[name="draw-mode"]')];
let mode = "flip";
try { if (localStorage.getItem("sigils-draw-mode") === "instant") mode = "instant"; } catch {}
let hand = [];
let results = [];
let discoveryId = null;
let isDiscovery = false;
discoveryCost.textContent=DISCOVERY_COST+" essence";

function paidHandIncomplete(){return isDiscovery && results.some(result=>result===null);}
function restorePending() {
  const pending=collection.pendingDiscovery;
  if(!pending) return false;
  hand=pending.ids.map(id=>byId.get(id));
  results=pending.results;
  discoveryId=pending.id;
  isDiscovery=true;
  return true;
}

function refreshCollectionCount() {
  const discovered=collection.ids().size;
  const balance=collection.balance;
  const pending=collection.pendingDiscovery;
  const locked=paidHandIncomplete() || Boolean(pending);
  collectionCount.textContent=discovered+"/"+emblems.length;
  essenceCount.textContent=String(balance);
  summon.disabled=locked;
  discoverySummon.disabled=locked || balance<DISCOVERY_COST || discovered===emblems.length;
  discoveryHint.textContent=locked
    ? "Reveal all four cards to finish your Discovery draw."
    : discovered===emblems.length
      ? "Collection complete! Keep earning essence for future emblems."
      : "Earn essence through rituals or duplicate emblems. Discovery draws guarantee a new emblem.";
  collectionWarning.hidden=collection.persistent;
}

function clearHand(){
  hand=[];results=[];discoveryId=null;isDiscovery=false;
  tray.replaceChildren(...Array.from({length:4},()=>{
    const slot=document.createElement("div");slot.className="slot placeholder";
    const medallion=document.createElement("div");medallion.className="empty-medallion";medallion.setAttribute("aria-hidden","true");
    const star=document.createElement("span");star.textContent="✧";
    medallion.append(star);slot.append(medallion);
    return slot;
  }));
  updateModeUI();
  refreshCollectionCount();
  announcement.textContent="Progress reset.";
}
function syncReset(){
  const generation=collection.generation;
  if(generation===observedGeneration) return false;
  observedGeneration=generation;
  clearHand();
  return true;
}

function claimPosition(i) {
  if(results[i]) return results[i];
  const outcome=isDiscovery?collection.revealDiscovery(discoveryId,i):collection.reveal(hand[i].id);
  // Another tab may already have completed this paid hand. Its rewards
  // have been persisted there; do not grant them again here.
  results[i]=outcome??{isNew:false,earned:0};
  refreshCollectionCount();
  return results[i];
}
function rewardText(result){
  if(!result) return "";
  return result.isNew?"New discovery":result.earned>0?"+"+result.earned+" essence":"Duplicate · no essence";
}

function makeCard(emblem, i, animate = true, restore = false) {
  const card = document.createElement("button");
  card.type="button"; card.className="slot emblem" + (animate ? " revealed" : "");
  card.style.setProperty("--emblem",emblem.colors[0]);
  card.style.setProperty("--delay",(i*65)+"ms");
  card.setAttribute("aria-expanded","false");

  const rotor = document.createElement("span"); rotor.className="card-rotor";
  const back = document.createElement("span"); back.className="card-face card-back"; back.setAttribute("aria-hidden","true");
  const frame = document.createElement("span"); frame.className="back-frame";
  const ring = document.createElement("span"); ring.className="back-ring";
  const star = document.createElement("span"); star.className="back-star"; star.textContent="✦";
  ring.append(star);
  for(let j=0;j<4;j++){ const axis=document.createElement("span"); axis.className="back-axis"; ring.append(axis); }
  back.append(frame,ring);

  const front = document.createElement("span"); front.className="card-face card-front";
  const medallion = document.createElement("span"); medallion.className="medallion";
  const canvas = document.createElement("canvas"); canvas.width=440;canvas.height=440;canvas.setAttribute("aria-hidden","true");
  medallion.append(canvas);
  const name = document.createElement("span");name.className="emblem-name";name.textContent=emblem.name;
  if(emblem.animated) name.classList.add("nameless");
  const rarity=document.createElement("span");rarity.className="rarity";rarity.dataset.tier=emblem.rarity;rarity.textContent=emblem.rarity;
  const meaning = document.createElement("span");meaning.className="meaning";meaning.id="meaning-"+i;meaning.textContent=emblem.description;
  const reward=document.createElement("span");reward.className="draw-reward";reward.hidden=true;
  front.append(reward,medallion,name,rarity,meaning);
  rotor.append(back,front);
  card.append(rotor);

  function showFace(result) {
    card.classList.add("is-flipped");
    reward.textContent=rewardText(result);
    reward.dataset.kind=result?.isNew?"new":"duplicate";
    reward.hidden=!result;
    front.removeAttribute("aria-hidden");
    card.setAttribute("aria-label",(emblem.name || "Unnamed emblem")+", "+emblem.rarity+(result?", "+rewardText(result):""));
    card.setAttribute("aria-describedby",meaning.id);
    if(mode==="flip"){
      card.setAttribute("aria-expanded","true");
      card.setAttribute("aria-disabled","true");
    }
  }
  if(mode==="flip" && !(restore&&results[i])){
    front.setAttribute("aria-hidden","true");
    card.setAttribute("aria-label","Reveal card "+(i+1));
  } else {
    showFace(results[i]);
  }
  card.addEventListener("click",()=>{
    if(syncReset()) return;
    if(mode==="flip"){
      if(card.classList.contains("is-flipped")) return;
      const result=claimPosition(i);
      playSound("flip");
      showFace(result);
      const count=tray.querySelectorAll(".is-flipped").length;
      announcement.textContent="Revealed "+count+" of "+hand.length+": "+(emblem.name || "Unnamed emblem")+" ("+emblem.rarity+"). "+rewardText(result)+".";
      if(count===hand.length) hint.textContent="All four revealed. Draw again whenever you're ready.";
      return;
    }
    const open=card.classList.contains("is-open");
    tray.querySelectorAll(".is-open").forEach(c=>{c.classList.remove("is-open");c.setAttribute("aria-expanded","false");});
    if(!open){card.classList.add("is-open");card.setAttribute("aria-expanded","true");}
  });
  card.addEventListener("keydown",e=>{
    if(e.key==="Escape"){
      if(mode==="instant"){card.classList.remove("is-open");card.setAttribute("aria-expanded","false");}
      summon.focus();
    }
  });
  paint(canvas,emblem);
  return card;
}

function updateModeUI() {
  tray.dataset.mode=mode;
  modeInputs.forEach(input=>{input.checked=input.value===mode;});
  hint.textContent=mode==="flip"
    ? (hand.length ? "Click each card to reveal its emblem." : "Draw four cards, then click each to reveal its emblem.")
    : "Hover, focus, or tap an emblem to reveal its meaning.";
}
function renderHand(animate,restore=false) {
  updateModeUI();
  if(mode==="instant") hand.forEach((_,i)=>claimPosition(i));
  tray.replaceChildren(...hand.map((emblem,i)=>makeCard(emblem,i,animate,restore)));
  refreshCollectionCount();
  if(mode==="flip"){
    const count=restore?results.filter(Boolean).length:0;
    announcement.textContent=count?"Resumed draw: "+count+" of four revealed.":"Four face-down emblems ready to reveal.";
  } else {
    announcement.textContent="Drawn: "+hand.map((e,i)=>(e.name || "Unnamed emblem")+" ("+e.rarity+", "+rewardText(results[i])+")").join(", ")+".";
  }
}
function summonFour() {
  syncReset();
  if(restoreRequired()) return;
  isDiscovery=false;discoveryId=null;
  hand=drawEmblems(emblems,4);
  results=hand.map(()=>null);
  playSound("draw");
  renderHand(true);
}
function restoreRequired(){
  if(paidHandIncomplete()) return true;
  if(restorePending()){
    renderHand(false,true);
    return true;
  }
  return false;
}
function summonDiscovery() {
  syncReset();
  if(restoreRequired()) return;
  const pending=collection.startDiscovery();
  if(!pending){refreshCollectionCount();return;}
  isDiscovery=true;discoveryId=pending.id;
  hand=pending.ids.map(id=>byId.get(id));results=pending.results;
  playSound("draw");
  renderHand(true);
}
modeInputs.forEach(input=>input.addEventListener("change",()=>{
  if(!input.checked || input.value===mode) return;
  mode=input.value;
  try { localStorage.setItem("sigils-draw-mode",mode); } catch {}
  syncReset();
  if(hand.length) renderHand(false); else updateModeUI();
}));
// Preserve the visible hand only while moving between the two chambers.
// Paid unfinished draws remain authoritative in the collection store.
const chamberHandKey="sigils-chamber-hand";
function rememberChamberHand(){
  try{
    sessionStorage.removeItem(chamberHandKey);
    if(hand.length!==4||paidHandIncomplete())return;
    sessionStorage.setItem(chamberHandKey,JSON.stringify({generation:collection.generation,ids:hand.map(e=>e.id),results}));
  }catch{}
}
function takeChamberHand(){
  try{
    const raw=sessionStorage.getItem(chamberHandKey);
    sessionStorage.removeItem(chamberHandKey);
    const saved=JSON.parse(raw||"null");
    if(!saved||saved.generation!==collection.generation||!Array.isArray(saved.ids)||saved.ids.length!==4||
      new Set(saved.ids).size!==4||!saved.ids.every(id=>byId.has(id))||
      !Array.isArray(saved.results)||saved.results.length!==4||
      !saved.results.every(r=>r===null||(typeof r==="object"&&typeof r.isNew==="boolean"&&Number.isSafeInteger(r.earned)&&r.earned>=0)))return false;
    hand=saved.ids.map(id=>byId.get(id));results=saved.results;discoveryId=null;isDiscovery=false;return true;
  }catch{return false;}
}
const restoredChamberHand=takeChamberHand();
if(restorePending()||restoredChamberHand) renderHand(false,true); else {updateModeUI();refreshCollectionCount();}
window.addEventListener("sigils:leaving-chamber",rememberChamberHand);
window.addEventListener("pageshow",event=>{
  if(!event.persisted)return;
  try{sessionStorage.removeItem(chamberHandKey);}catch{}
  if(syncReset())return;
  if(restorePending())renderHand(false,true);
  else refreshCollectionCount();
});
summon.addEventListener("click",summonFour);
discoverySummon.addEventListener("click",summonDiscovery);
resetButton.addEventListener("click",()=>resetDialog.showModal());
resetCancel.addEventListener("click",()=>resetDialog.close());
resetConfirm.addEventListener("click",()=>{
  collection.reset();
  observedGeneration=collection.generation;
  clearHand();
  resetDialog.close();
});
resetDialog.addEventListener("close",()=>resetButton.focus());
// Refresh the balance and restore a paid hand started in another open tab.
if(typeof window!=="undefined") window.addEventListener("storage",()=>{
  if(syncReset()) return;
  if(!paidHandIncomplete() && restorePending()) renderHand(false,true);
  else refreshCollectionCount();
});

installUnlockShortcut(collection,emblems,()=>{refreshCollectionCount();announcement.textContent="Testing: all emblems unlocked.";});


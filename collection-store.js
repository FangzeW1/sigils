import { makeRitual, scoreRitual, validBoard } from "./ritual-engine.js?v=10";
import { drawDiscoveryEmblems } from "./draw.js";

export const COLLECTION_KEY = "sigils-collection-v1"; // legacy ID array
export const PROGRESS_KEY = "sigils-progress-v1";
export const DISCOVERY_COST = 12;
export const ESSENCE_REWARDS = Object.freeze({ Common:1, Uncommon:2, Rare:3, Epic:5, Mythic:8, Transcendent:12, Unclassified:12 });

function browserStorage() {
  try { return globalThis.localStorage || null; } catch { return null; }
}
const decode=(raw,fallback)=>{try{return JSON.parse(raw??"null")??fallback;}catch{return fallback;}};
const safeBalance=value=>Number.isSafeInteger(value)&&value>=0?value:0;

// A single durable snapshot keeps discoveries, essence, and unfinished paid
// draws in sync. The former collection array is read to retain all old IDs.
export function createCollection(catalog, storage = browserStorage()) {
  const known = new Map(catalog.map(e=>[e.id,e]));
  const remembered = new Set();
  let persistent = Boolean(storage);
  let essence=0, sequence=0, generation=0, pending=null, ritual=null;

  function mergeIds(ids) {
    if (Array.isArray(ids)) for (const id of ids) if(typeof id==="string") remembered.add(id);
  }
  function validPending(value) {
    return value && Number.isSafeInteger(value.id) && value.id>0 &&
      Array.isArray(value.ids) && value.ids.length===4 && new Set(value.ids).size===4 &&
      value.ids.every(id=>known.has(id)) && Array.isArray(value.results) && value.results.length===4 &&
      value.results.every(result=>result===null||(result && typeof result.isNew==="boolean" && Number.isSafeInteger(result.earned) && result.earned>=0)) &&
      value.results.some(result=>result===null);
  }
  function validRitual(value) {
    return value && Number.isSafeInteger(value.id) && value.id>0 &&
      Array.isArray(value.offer) && value.offer.length>=7 && value.offer.length<=10 &&
      new Set(value.offer).size===value.offer.length && value.offer.every(id=>known.has(id)&&remembered.has(id)) &&
      validBoard(value.offer,value.board) && ["ring","focus","variety"].includes(value.goal?.kind) &&
      Number.isInteger(value.goal.target) && value.goal.target>=1 && value.goal.target<=5 &&
      typeof value.finished==="boolean" && (!value.finished||value.board.every(Boolean));
  }
  function refresh() {
    if (!persistent) return;
    try {
      const saved=decode(storage.getItem(PROGRESS_KEY),null);
      if(saved&&typeof saved==="object"){
        const savedGeneration=safeBalance(saved.generation);
        if(savedGeneration!==generation){
          // A reset in another tab must discard, not merge, our old IDs.
          remembered.clear();
          generation=savedGeneration;
        }
        if(generation===0) mergeIds(decode(storage.getItem(COLLECTION_KEY),[]));
        mergeIds(saved.ids);
        essence=safeBalance(saved.essence);
        sequence=safeBalance(saved.sequence);
        pending=validPending(saved.pending)?saved.pending:null;
        ritual=validRitual(saved.ritual)?saved.ritual:null;
      } else if(generation===0) mergeIds(decode(storage.getItem(COLLECTION_KEY),[]));
    } catch { persistent=false; }
  }
  function save() {
    if(!persistent) return;
    try {
      storage.setItem(PROGRESS_KEY,JSON.stringify({ids:[...remembered],essence,sequence,generation,pending,ritual}));
    } catch { persistent=false; }
  }
  function snapshotPending() {
    return pending?{id:pending.id,ids:[...pending.ids],results:pending.results.map(r=>r?{...r}:null)}:null;
  }
  function ids() {
    refresh();
    return new Set([...remembered].filter(id=>known.has(id)));
  }

  // Used for non-game imports and compatibility. No duplicate rewards here.
  function discover(newIds) {
    refresh();
    let changed=false;
    for(const id of newIds) if(known.has(id)&&!remembered.has(id)){remembered.add(id);changed=true;}
    if(changed) save();
  }
  function applyReveal(id) {
    const emblem=known.get(id);
    if(!emblem) return null;
    if(!remembered.has(id)){
      remembered.add(id);
      return {isNew:true,earned:0};
    }
    const earned=ESSENCE_REWARDS[emblem.rarity]??1;
    essence=Math.min(Number.MAX_SAFE_INTEGER,essence+earned);
    return {isNew:false,earned};
  }
  // Call once for an ordinary hand's newly shown position. The UI owns
  // that hand's reveal-once ledger, since it isn't persisted across visits.
  function reveal(id) {
    refresh();
    const outcome=applyReveal(id);
    if(outcome) save();
    return outcome;
  }
  function startDiscovery(random=Math.random) {
    refresh();
    if(pending||essence<DISCOVERY_COST) return null;
    const hand=drawDiscoveryEmblems(catalog,remembered,4,random);
    if(!hand) return null;
    essence-=DISCOVERY_COST;
    pending={id:++sequence,ids:hand.map(e=>e.id),results:[null,null,null,null]};
    save();
    return snapshotPending();
  }
  function revealDiscovery(drawId,index) {
    refresh();
    if(!pending||pending.id!==drawId||!Number.isInteger(index)||index<0||index>=4) return null;
    if(pending.results[index]) return {...pending.results[index]};
    const outcome=applyReveal(pending.ids[index]);
    pending.results[index]=outcome;
    if(pending.results.every(Boolean)) pending=null;
    save();
    return outcome;
  }
  function snapshotRitual() {
    return ritual?{...ritual,offer:[...ritual.offer],board:[...ritual.board],goal:{...ritual.goal}}:null;
  }
  function startRitual(random=Math.random) {
    refresh();
    if(ritual&&!ritual.finished)return snapshotRitual();
    const run=makeRitual(catalog,remembered,random);
    if(!run)return null;
    ritual={...run,id:++sequence,finished:false};
    save();
    return snapshotRitual();
  }
  function arrangeRitual(id,board) {
    refresh();
    if(!ritual||ritual.id!==id||ritual.finished||!validBoard(ritual.offer,board))return null;
    ritual.board=[...board];save();return snapshotRitual();
  }
  function completeRitual(id) {
    refresh();
    if(!ritual||ritual.id!==id||ritual.finished)return null;
    const score=scoreRitual(catalog,ritual);
    if(!score.complete)return null;
    ritual.finished=true;
    essence=Math.min(Number.MAX_SAFE_INTEGER,essence+score.essence);
    save();
    return score;
  }
  function reset(){
    refresh();
    remembered.clear();
    essence=0;
    pending=null;
    ritual=null;
    generation++;
    // Keep sequence monotonic so stale paid-hand IDs can never be reused.
    save();
    if(persistent){try{storage.setItem(COLLECTION_KEY,"[]");}catch{persistent=false;}}
  }
  refresh();
  return {
    ids,discover,reveal,startDiscovery,revealDiscovery,startRitual,arrangeRitual,completeRitual,reset,
    get ritual(){refresh();return snapshotRitual();},
    get generation(){refresh();return generation;},
    get balance(){refresh();return essence;},
    get pendingDiscovery(){refresh();return snapshotPending();},
    get persistent(){return persistent;}
  };
}


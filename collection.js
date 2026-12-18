import { emblems } from "./catalog.js?v=masks-1";
import { paint } from "./emblem-art.js?v=ritual-1";
import { installUnlockShortcut } from "./testing-shortcut.js?v=ritual-1";
import { createCollection } from "./collection-store.js?v=economy-2";

const collection=createCollection(emblems);
const grid=document.querySelector("#collection-grid");
const summary=document.querySelector("#collection-summary");
const progress=document.querySelector("#collection-progress");
const toolbar=document.querySelector("#collection-toolbar");
const empty=document.querySelector("#collection-empty");
const notice=document.querySelector("#collection-storage-notice");
const search=document.querySelector("#collection-search");
const rarity=document.querySelector("#collection-rarity");
const noResults=document.querySelector("#collection-no-results");
const pagination=document.querySelector("#collection-pagination");
const previous=document.querySelector("#collection-prev");
const next=document.querySelector("#collection-next");
const pageNumber=document.querySelector("#collection-page-number");
const pageSize=100;
let page=0;

function closeOpen(except=null) {
  grid.querySelectorAll(".is-open").forEach(card=>{
    if(card!==except){
      card.classList.remove("is-open");
      card.setAttribute("aria-expanded","false");
    }
  });
}

function makeCollectionCard(emblem) {
  const card=document.createElement("button");
  card.type="button";
  card.className="collection-emblem";
  card.style.setProperty("--emblem",emblem.colors[0]);
  card.setAttribute("aria-label",(emblem.name || "Unnamed emblem")+", "+emblem.rarity);
  card.setAttribute("aria-expanded","false");
  card.setAttribute("aria-describedby","collection-meaning-"+emblem.id);
  const medallion=document.createElement("span");medallion.className="medallion";
  const canvas=document.createElement("canvas");canvas.width=360;canvas.height=360;canvas.setAttribute("aria-hidden","true");
  medallion.append(canvas);
  const info=document.createElement("span");info.className="collection-info";
  const name=document.createElement("span");name.className="emblem-name";name.textContent=emblem.name;
  if(emblem.animated) name.classList.add("nameless");
  const tier=document.createElement("span");tier.className="rarity";tier.dataset.tier=emblem.rarity;tier.textContent=emblem.rarity;
  const meaning=document.createElement("span");meaning.className="meaning";meaning.id="collection-meaning-"+emblem.id;meaning.textContent=emblem.description;
  info.append(name,tier,meaning);
  card.append(medallion,info);

  // Default to above the emblem; near the top of the viewport, open below.
  function positionInfo() {
    card.dataset.infoSide=card.getBoundingClientRect().top<180?"below":"above";
  }
  card.addEventListener("pointerenter",event=>{
    if(event.pointerType==="mouse"){
      closeOpen(card);
      card.classList.remove("is-dismissed");
      positionInfo();
    }
  });
  card.addEventListener("focus",()=>{
    closeOpen(card);
    card.classList.remove("is-dismissed");
    positionInfo();
  });
  card.addEventListener("click",()=>{
    const open=card.classList.contains("is-open");
    closeOpen();
    if(!open){
      card.classList.remove("is-dismissed");
      positionInfo();
      card.classList.add("is-open");
      card.setAttribute("aria-expanded","true");
    } else {
      card.classList.add("is-dismissed");
    }
  });
  card.addEventListener("keydown",event=>{
    if(event.key==="Escape"){
      closeOpen();
      card.classList.add("is-dismissed");
    }
  });
  paint(canvas,emblem);
  return card;
}
function makeEmptySlot(reserved=false){
  const slot=document.createElement("div");
  slot.className="collection-emblem collection-slot"+(reserved?" reserved":"");
  slot.setAttribute("aria-label",reserved?"Reserved slot":"Undiscovered emblem");
  const medallion=document.createElement("span");medallion.className="medallion";
  const ring=document.createElement("span");ring.className="collection-slot-ring";medallion.append(ring);slot.append(medallion);
  return slot;
}
function render() {
  const seen=collection.ids();
  const discovered=emblems.filter(e=>seen.has(e.id));
  const query=search.value.trim().toLocaleLowerCase();
  // Rarity browsing includes unseen entries, while name searches only reveal
  // emblems the player has actually discovered.
  const filtered=emblems.filter(e=>(!rarity.value||e.rarity===rarity.value)&&
    (!query||(seen.has(e.id)&&(e.name||"unnamed unclassified").toLocaleLowerCase().includes(query))));
  const filtering=!!query||!!rarity.value;
  const pages=Math.max(1,Math.ceil(filtered.length/pageSize));
  page=Math.min(Math.max(0,page),pages-1);
  summary.textContent=discovered.length+" of "+emblems.length+" emblems discovered";
  progress.max=emblems.length;progress.value=discovered.length;
  notice.hidden=collection.persistent;
  toolbar.hidden=false;
  empty.hidden=true;
  noResults.hidden=!filtering||filtered.length!==0;
  const entries=filtered.slice(page*pageSize,(page+1)*pageSize);
  const cards=entries.map(e=>seen.has(e.id)?makeCollectionCard(e):makeEmptySlot());
  if(!filtering)while(cards.length<pageSize)cards.push(makeEmptySlot(true));
  grid.replaceChildren(...cards);
  pagination.hidden=pages<=1;
  previous.disabled=page===0;next.disabled=page>=pages-1;
  pageNumber.textContent="Page "+(page+1)+" of "+pages;
}
search.addEventListener("input",()=>{page=0;render();});
rarity.addEventListener("change",()=>{page=0;render();});
previous.addEventListener("click",()=>{page--;render();});
next.addEventListener("click",()=>{page++;render();});
document.addEventListener("click",event=>{if(!event.target.closest?.(".collection-emblem")) closeOpen();});
window.addEventListener("storage",render);
window.addEventListener("pageshow",render);
render();

installUnlockShortcut(collection,emblems,()=>{page=0;render();});


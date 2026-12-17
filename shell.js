import { createMusicEngine } from "./music-engine.js";
const music=createMusicEngine();
window.sigilsMusic=music;
const frame=document.getElementById("sigils-screen");
const supported=new Set(["index.html","collection.html","rituals.html"]);
const requested=new URL(location.href).searchParams.get("page");
let current=supported.has(requested)?requested:"index.html";
frame.src=current;
const pageFromUrl=()=>location.pathname.split("/").pop()||"index.html";
function sync(){
  try{
    const page=frame.contentWindow.location.pathname.split("/").pop()||"index.html";
    if(supported.has(page)){current=page;document.title=page==="index.html"?"Sigils":page==="collection.html"?"Collection · Sigils":"Rituals · Sigils";}
  }catch{}
}
frame.addEventListener("load",sync);
window.addEventListener("message",event=>{
  if(event.origin!==location.origin||event.source!==frame.contentWindow)return;
  const page=event.data?.page;
  if(event.data?.type!=="sigils:navigate"||!supported.has(page)||page===current)return;
  current=page;
  const url=new URL(location.href);url.searchParams.set("page",page);
  history.pushState({page},"",url);
});
window.addEventListener("popstate",()=>{
  const page=new URL(location.href).searchParams.get("page")||"index.html";
  if(supported.has(page)&&page!==current){current=page;frame.contentWindow.location.assign(page);}
});
const startIndicator=document.getElementById("music-start");
music.subscribe(s=>{startIndicator.hidden=s.started||s.paused;});
frame.addEventListener("load",()=>{try{if(frame.contentDocument.querySelector(".sig-settings-button"))startIndicator.style.display="none";}catch{}});
startIndicator.addEventListener("click",()=>music.play());

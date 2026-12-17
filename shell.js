import { createMusicEngine } from "./music-engine.js";
const music=createMusicEngine();
window.sigilsMusic=music;
const frame=document.getElementById("sigils-screen");
const route=()=>new URL(frame.contentWindow.location.href).pathname.split("/").pop()||"index.html";
const supported=new Set(["index.html","collection.html","rituals.html"]);
let current=route();
function pathFor(page){return new URL(page,location.href).pathname;}
function syncUrl(){
  try{
    const page=route();
    if(!supported.has(page))return;
    current=page;
    const desired=pathFor(page);
    if(location.pathname!==desired)history.replaceState({sigilsShell:true,page},"",desired);
    document.title=(page==="index.html"?"Sigils":page==="collection.html"?"Collection · Sigils":"Rituals · Sigils");
  }catch{}
}
frame.addEventListener("load",syncUrl);
window.addEventListener("popstate",()=>{
  const page=location.pathname.split("/").pop()||"index.html";
  if(supported.has(page)&&page!==current)frame.contentWindow.location.replace(page);
});
window.addEventListener("message",event=>{
  if(event.origin!==location.origin||event.source!==frame.contentWindow)return;
  if(event.data?.type==="sigils:navigate"&&supported.has(event.data.page)){
    const page=event.data.page;
    if(page!==current){history.pushState({sigilsShell:true,page},"",pathFor(page));current=page;}
  }
});
const startIndicator=document.getElementById("music-start");
music.subscribe(s=>{startIndicator.hidden=s.started||s.paused;});
startIndicator.addEventListener("click",()=>music.play());

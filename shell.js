import { createMusicEngine } from "./music-engine.js?v=8";
import { createSoundEngine } from "./sound-engine.js?v=2";
const music=createMusicEngine();
window.sigilsMusic=music;
const sound=createSoundEngine();
window.sigilsSound=sound;
music.subscribe(s=>sound.setVolume(s.soundVolume*s.masterVolume));
const frame=document.getElementById("sigils-screen");
const supported=new Set(["index.html","collection.html","rituals.html"]);
const requested=new URL(location.href).searchParams.get("page");
let current=supported.has(requested)?requested:"index.html";
// Version the iframe documents as well as scripts: a hard refresh of the outer
// shell alone may otherwise reuse cached chamber HTML.
const build=new URL(import.meta.url).searchParams.get("v")||"15";
function chamberUrl(page){
  const url=new URL(page,location.href);
  url.searchParams.set("build",build);
  return url.href;
}
frame.src=chamberUrl(current);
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
  if(supported.has(page)&&page!==current){current=page;frame.contentWindow.location.assign(chamberUrl(page));}
});
music.unlock();

/* Route the existing in-game links through the persistent shell when available. */
(()=>{
  const valid=new Set(["index.html","rituals.html","collection.html"]);
  const pageFrom=href=>{
    const url=new URL(href,location.href);
    if(url.origin!==location.origin)return null;
    const page=url.pathname.split("/").pop()||"index.html";
    return valid.has(page)?page:null;
  };
  const inShell=()=>{try{return window.parent!==window&&window.parent.location.origin===location.origin&&!!window.parent.sigilsMusic;}catch{return false;}};
  function inform(page){
    if(inShell())window.parent.postMessage({type:"sigils:navigate",page},location.origin);
  }
  // Capturing before chamber-nav handles a click allows the outer shell to maintain
  // its own history while the chamber's existing view transition remains untouched.
  document.addEventListener("click",event=>{
    const a=event.target.closest?.("a[href]");
    if(!a||event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.altKey||event.shiftKey||a.target||a.hasAttribute("download"))return;
    const page=pageFrom(a.href);
    if(page){
      // Carry the shell's chamber build through ordinary and animated navigation.
      const build=new URL(location.href).searchParams.get("build");
      if(inShell()&&build){
        const url=new URL(a.href,location.href);
        url.searchParams.set("build",build);
        a.href=url.href;
      }
      inform(page);
    }
  },true);
  function gesture(){
    if(inShell()){window.parent.sigilsMusic.unlock();window.parent.sigilsSound?.unlock();}
  }
  document.addEventListener("pointerdown",gesture,{passive:true});
  document.addEventListener("keydown",gesture,true);
  document.addEventListener("click",gesture,true);
  document.addEventListener("pointerup",gesture,true);
  document.addEventListener("touchend",gesture,true);
  document.addEventListener("visibilitychange",()=>{if(inShell())window.parent.sigilsMusic.syncVisibility();});
  // A direct visit to any of the three public URLs enters the shell immediately,
  // retaining the requested chamber via a query parameter. Do not change game data.
  if(window===window.top){
    const page=location.pathname.split("/").pop()||"index.html";
    if(valid.has(page)){
      const shell=new URL("shell.html",location.href);
      shell.searchParams.set("page",page);
      shell.searchParams.set("build","13");
      location.replace(shell.href);
    }
  }
})();

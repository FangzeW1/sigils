/* The shell owns audio. Chambers only notify it about in-game navigation. */
(()=>{
  const inShell=()=>{try{return window.parent!==window&&window.parent.location.origin===location.origin&&!!window.parent.sigilsMusic;}catch{return false;}};
  const valid=new Set(["index.html","rituals.html","collection.html"]);
  document.addEventListener("click",event=>{
    const a=event.target.closest?.("a[href]");
    if(!a||event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.altKey||event.shiftKey||a.target||a.hasAttribute("download")||!inShell())return;
    const url=new URL(a.href,location.href);
    const page=url.pathname.split("/").pop()||"index.html";
    if(url.origin!==location.origin||!valid.has(page))return;
    window.parent.postMessage({type:"sigils:navigate",page},"*");
  },true);
  if(!inShell()&&window.top===window){
    // Directly-addressable pages remain available for bookmarks and no-JS fallback.
    // Enter the shell on the first in-game navigation, retaining the original URL.
    document.addEventListener("click",event=>{
      const a=event.target.closest?.("a[href]");
      if(!a||event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.altKey||event.shiftKey||a.target||a.hasAttribute("download"))return;
      const url=new URL(a.href,location.href);
      const page=url.pathname.split("/").pop()||"index.html";
      if(url.origin!==location.origin||!valid.has(page))return;
      event.preventDefault();location.assign(new URL("shell.html",location.href).href);
    });
  }
})();

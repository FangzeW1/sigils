/* Native same-origin view transitions keep both pages independently addressable.
   A CSS slide is used on browsers without cross-document transition events. */
(()=>{
  const root=document.documentElement, chamber=root.dataset.chamber;
  const key="sigils-chamber-transition";
  const reduced=()=>matchMedia("(prefers-reduced-motion: reduce)").matches;
  const native="PageSwapEvent" in window && "PageRevealEvent" in window;
  let leaving=false,arriving=false,arrivalTimer;
  function readIntent(){
    try{
      const x=JSON.parse(sessionStorage.getItem(key)||"null");
      return x&&x.target===chamber&&Date.now()-x.at<15000?x:null;
    }catch{return null;}
  }
  function consume(){try{sessionStorage.removeItem(key);}catch{}}
  function clearStage(){
    clearTimeout(arrivalTimer);arrivalTimer=undefined;
    delete root.dataset.panStage;delete root.dataset.fallbackPan;
    leaving=false;arriving=false;
  }
  function stampArrival(intent){
    if(chamber==="rituals"&&intent?.from==="draw"){
      try{history.replaceState({...history.state,sigilsFromDraw:true},"");}catch{}
    }
  }
  function setupArrival(intent){
    stampArrival(intent);arriving=true;root.dataset.panStage="arrive";
  }
  function fallbackArrival(){
    root.dataset.fallbackPan="in";
    arrivalTimer=setTimeout(clearStage,330);
  }
  const initial=readIntent();
  if(initial){stampArrival(initial);if(!reduced())setupArrival(initial);}
  window.addEventListener("pageswap",event=>{
    if(event.viewTransition&&(!leaving||reduced()))event.viewTransition.skipTransition();
  });
  window.addEventListener("pagereveal",event=>{
    const intent=readIntent();
    if(!intent||reduced()){
      stampArrival(intent);
      if(event.viewTransition)event.viewTransition.skipTransition();
      consume();clearStage();return;
    }
    setupArrival(intent);
    consume();
    if(event.viewTransition){
      clearTimeout(arrivalTimer);arrivalTimer=setTimeout(clearStage,1300);
      event.viewTransition.finished.then(clearStage,clearStage);
    }else fallbackArrival();
  });
  window.addEventListener("pageshow",event=>{
    // A bfcache restore may still contain the previous outgoing CSS state.
    if(event.persisted&&!arriving){
      const intent=readIntent();
      if(intent&&!reduced()){setupArrival(intent);if(!native){consume();fallbackArrival();}}
      else if(!intent)clearStage();
    }
    if(!native&&arriving&&!root.dataset.fallbackPan){consume();fallbackArrival();}
    if(native&&arriving&&!arrivalTimer)arrivalTimer=setTimeout(()=>{consume();clearStage();},1500);
    if(reduced()){consume();clearStage();}
  });
  document.addEventListener("click",event=>{
    const link=event.target.closest?.("[data-chamber-link]");
    if(!link||event.defaultPrevented||event.button!==0||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
    event.preventDefault();
    if(leaving||arriving)return;
    leaving=true;
    const target=link.dataset.chamberLink;
    // Save the ordinary unfinished hand before leaving the draw chamber.
    window.dispatchEvent(new Event("sigils:leaving-chamber"));
    try{sessionStorage.setItem(key,JSON.stringify({from:chamber,target,at:Date.now()}));}catch{}
    const go=()=>{
      if(chamber==="rituals"&&target==="draw"&&history.state?.sigilsFromDraw===true&&history.length>1)history.back();
      else location.assign(link.href);
    };
    if(reduced()){go();return;}
    root.dataset.panStage="depart";
    setTimeout(()=>{
      if(native)go();
      else{root.dataset.fallbackPan="out";setTimeout(go,280);}
    },190);
  });
})();

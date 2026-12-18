/* Settings lives in the chamber; playback lives in the persistent shell. */
(()=>{
function init(){
 let music;try{music=window.parent.sigilsMusic;}catch{}if(!music)return;
 const bar=document.querySelector(".topbar");if(!bar)return;
 const button=bar.querySelector(".sig-settings-button");if(!button)return;
 if(location.pathname.endsWith("collection.html")){
   const back=bar.querySelector("#collection-return");
   let from="index.html";try{const saved=sessionStorage.getItem("sigils-collection-from");if(saved==="rituals.html")from=saved;}catch{}
   if(back)back.href=from;
 }else{
   const link=bar.querySelector('a[href="collection.html"]');
   link?.addEventListener("click",()=>{try{sessionStorage.setItem("sigils-collection-from",location.pathname.endsWith("rituals.html")?"rituals.html":"index.html");}catch{}});
 }
 const style=document.createElement("style");style.textContent=`

.sig-settings-dialog{box-sizing:border-box;width:min(520px,calc(100% - 28px));height:min(610px,90dvh);max-height:90dvh;overflow:hidden;background:#141a22;color:#e9dfcc;border:1px solid #92794d;border-radius:12px;padding:24px;box-shadow:0 12px 60px #0009;font:inherit}
.sig-settings-dialog .ss-tabs{display:flex;gap:8px;margin:18px 0}
.sig-settings-dialog .ss-tabs button{flex:1}
.sig-settings-dialog .ss-tabs button[aria-pressed=true]{background:#453a29;color:#f1d49c}
.sig-settings-dialog [hidden]{display:none!important}
.sig-settings-dialog .game-controls{position:static!important;display:flex;flex-direction:column;align-items:stretch;gap:32px;padding:0;margin:0}
.sig-settings-dialog .mode-switch{margin:0}
.sig-settings-dialog #reset-progress{color:#e9a59a}
.sig-settings-dialog[open]{display:flex;flex-direction:column}
.sig-settings-dialog .ss-head,.sig-settings-dialog .ss-tabs{flex-shrink:0}
.sig-settings-dialog .ss-content{flex:1;min-height:0;overflow-y:auto;overflow-x:hidden;margin-right:-16px;padding-right:8px;scrollbar-gutter:stable;scrollbar-width:thin;scrollbar-color:#806c48 #202630}
.sig-settings-dialog .ss-content::-webkit-scrollbar{width:8px}
.sig-settings-dialog .ss-content::-webkit-scrollbar-thumb{background:#806c48;border-radius:4px}
.sig-settings-dialog .ss-content::-webkit-scrollbar-track{background:transparent}
.sig-settings-dialog .ss-content>section{min-width:0}
.sig-settings-dialog .ss-content label[for=ss-track],.sig-settings-dialog .ss-content label[for=ss-mode]{display:block;margin-bottom:6px}
.sig-settings-dialog .ss-content h3{margin-top:8px}
.sigils-game .sig-settings-dialog .game-controls,.sig-settings-dialog .game-controls{display:flex!important;position:static!important;flex-direction:column;align-items:stretch;gap:20px}
.sigils-game .sig-settings-dialog .game-controls .mode-switch,.sig-settings-dialog .mode-switch{position:static!important;inset:auto!important;width:auto!important;margin:0!important;padding:0;border:0}
.sig-settings-dialog .mode-switch legend{font-size:1rem;color:#e9dfcc;margin-bottom:8px}
.sig-settings-dialog .mode-options label{flex:1;text-align:center}
.sig-settings-dialog .mode-options span{font-size:.95rem;padding:10px}
.sigils-game .sig-settings-dialog #reset-progress,.sig-settings-dialog #reset-progress{position:static!important;inset:auto!important;margin:0!important;width:100%;background:#39272a;border-color:#825054;color:#f0b6ad}
.sig-settings-dialog [data-game-controls]>#reset-progress{margin-top:32px!important}
.sig-settings-dialog .game-controls>#reset-progress{margin-top:12px!important}
.sig-settings-dialog::backdrop{background:#080b10b8}
.sig-settings-dialog h2{margin:0;color:#e5c68b;font-size:1.5rem}
.sig-settings-dialog h3{color:#e5c68b;margin:20px 0 8px}
.sig-settings-dialog .ss-row{display:flex;align-items:center;gap:10px;margin:12px 0}
.sig-settings-dialog .ss-head{justify-content:space-between;margin-top:0}
.sig-settings-dialog button,.sig-settings-dialog select{background:#202630;color:#e9dfcc;border:1px solid #806c48;border-radius:5px;padding:8px;font:inherit;cursor:pointer}
.sig-settings-dialog select{width:100%}
.sig-settings-dialog input[type=range]{flex:1 1 0;min-width:0;margin:0;accent-color:#c6a56a}
.sig-settings-dialog .ss-volume-row label{flex:0 0 4.5rem}
.sig-settings-dialog [data-volume]{flex:0 0 4ch;text-align:right;font-variant-numeric:tabular-nums}
.sig-settings-dialog .ss-controls button{flex:1}
.sig-settings-dialog small{color:#b5aa97}
.sig-settings-dialog a{color:#e5c68b}
.sig-settings-dialog details{margin-top:18px;font-size:.85rem}
.sig-settings-dialog summary{cursor:pointer;border:1px solid #806c48;border-radius:5px;padding:10px;color:#e5c68b}
.sig-settings-dialog summary:hover{background:#252b34}
.sig-settings-dialog button:focus-visible,.sig-settings-button:focus-visible{outline:2px solid #e5c68b;outline-offset:3px}
`;document.head.append(style);
 const dialog=document.createElement("dialog");dialog.className="sig-settings-dialog";dialog.setAttribute("aria-labelledby","ss-title");
 dialog.innerHTML=`<div class="ss-row ss-head"><h2 id="ss-title">Settings</h2><button type="button" data-close aria-label="Close settings">✕</button></div>
 <div class="ss-tabs" aria-label="Settings categories"><button type="button" data-category="gameplay" aria-pressed="false">Gameplay</button><button type="button" data-category="audio" aria-pressed="true">Audio</button></div>
 <div class="ss-content"><section data-panel="gameplay" hidden><div data-game-controls></div></section>
 <section data-panel="audio"><div data-track></div><small data-artist></small>
 <div class="ss-row ss-controls"><button type="button" data-prev aria-label="Previous track">◀</button><button type="button" data-play>Play</button><button type="button" data-next aria-label="Next track">▶</button></div>
 <div class="ss-row ss-volume-row"><label for="ss-volume">Music</label><input id="ss-volume" type="range" min="0" max="100" step="1"><output for="ss-volume" data-volume="music"></output></div>
 <div class="ss-row ss-volume-row"><label for="ss-sound">Sound</label><input id="ss-sound" type="range" min="0" max="100" step="1"><output for="ss-sound" data-volume="sound"></output></div>
 <div class="ss-row ss-volume-row"><label for="ss-master">Master</label><input id="ss-master" type="range" min="0" max="100" step="1"><output for="ss-master" data-volume="master"></output></div>
 <label for="ss-track">Track</label><select id="ss-track"></select>
 <p><label for="ss-mode">Playback mode</label><select id="ss-mode"><option value="shuffle">Shuffle</option><option value="sequential">Sequential</option><option value="repeat">Repeat track</option></select></p>
 <details><summary>Music credits</summary><p>Magic Forest — Kevin MacLeod (CC BY 4.0)<br>First Light Particles — Yoiyami (CC0)<br>Mysterious Calm — bart (CC BY 3.0)<br>Heavenly Loop — isaiah658 (CC0)<br>Mystical Piano — Indieteur (CC0)</p><a href="https://github.com/FangzeW1/sigils/blob/main/audio/CREDITS.md" target="_blank" rel="noopener">Full credits and licenses</a></details><details><summary>Sound credits</summary><p>Magic Whoosh — DustyWind (CC0)<br><a href="https://freesound.org/people/f4ngy/sounds/240776/" target="_blank" rel="noopener">Card Flip — F4ngy</a> (<a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>)<br>Glass Tap — zembacraftworks (CC0; placement pitched down)<br>Magic Enchantment — GammaGool (CC0)</p><a href="https://github.com/FangzeW1/sigils/blob/main/audio/CREDITS.md" target="_blank" rel="noopener">Full credits and licenses</a></details></section></div>
`;
 document.body.append(dialog);const q=s=>dialog.querySelector(s);
 const controls=document.querySelector("footer.game-controls");
 if(controls){q("[data-game-controls]").append(controls);controls.hidden=false;}
 else{
   q("[data-game-controls]").innerHTML='<fieldset class="mode-switch"><legend>Draw mode</legend><div class="mode-options"><label><input type="radio" name="settings-draw-mode" value="flip"><span>Flip</span></label><label><input type="radio" name="settings-draw-mode" value="instant"><span>Instant</span></label></div></fieldset><button type="button" id="reset-progress">Reset progress</button>';
   let mode="flip";try{mode=localStorage.getItem("sigils-draw-mode")||"flip";}catch{}
   q("[data-game-controls]").querySelectorAll("input").forEach(input=>{input.checked=input.value===mode;input.onchange=()=>{try{localStorage.setItem("sigils-draw-mode",input.value);}catch{}};});
   const resetButton=q("#reset-progress");
   const resetTemplate=document.createElement("template");
   resetTemplate.innerHTML=`<dialog id="reset-dialog" aria-labelledby="reset-title" aria-describedby="reset-description">
    <h2 id="reset-title">Are you sure?</h2>
    <p id="reset-description">This permanently erases all your discovered emblems, essence, unfinished rituals, and unfinished draws on this browser. Your draw-mode preference will stay the same. This cannot be undone.</p>
    <div class="reset-dialog-actions">
      <button id="reset-cancel" type="button" autofocus>Cancel</button>
      <button id="reset-confirm" type="button">Reset progress</button>
    </div>
  </dialog>`;
   const resetDialog=resetTemplate.content.firstElementChild;
   document.body.append(resetDialog);
   const resetCancel=resetDialog.querySelector("#reset-cancel"),resetConfirm=resetDialog.querySelector("#reset-confirm");
   const resetDescription=resetDialog.querySelector("#reset-description"),originalDescription=resetDescription.textContent;
   resetButton.onclick=()=>{resetDescription.textContent=originalDescription;resetDialog.showModal();};
   resetCancel.onclick=()=>resetDialog.close();
   resetDialog.addEventListener("close",()=>resetButton.focus());
   resetDialog.addEventListener("cancel",e=>{if(resetConfirm.disabled)e.preventDefault();});
   resetConfirm.onclick=async()=>{
     resetConfirm.disabled=resetCancel.disabled=true;
     try{
       const [{emblems},{createCollection}]=await Promise.all([import("./catalog.js?v=wrath-1"),import("./collection-store.js?v=economy-4")]);
       createCollection(emblems).reset();location.reload();
     }catch{
       resetDescription.textContent=originalDescription+" Reset failed. Please try again.";
       resetConfirm.disabled=resetCancel.disabled=false;
     }
   };
 }
 for(const tab of dialog.querySelectorAll("[data-category]"))tab.onclick=()=>{for(const t of dialog.querySelectorAll("[data-category]"))t.setAttribute("aria-pressed",String(t===tab));for(const p of dialog.querySelectorAll("[data-panel]"))p.hidden=p.dataset.panel!==tab.dataset.category;q(".ss-content").scrollTop=0;};
 for(const t of music.getState().tracks){const o=document.createElement("option");o.value=t.id;o.textContent=t.title;q("#ss-track").append(o);}
 button.onclick=()=>dialog.showModal();button.disabled=false;q("[data-close]").onclick=()=>dialog.close();
 dialog.addEventListener("click",e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
 q("[data-play]").onclick=()=>{const s=music.getState();if(s.started&&!s.paused)music.pause();else music.play();};
 q("[data-prev]").onclick=()=>music.previous();q("[data-next]").onclick=()=>music.next();
 q("#ss-volume").oninput=e=>{const value=Number(e.target.value)/100;music.setVolume(value);if(music.getState().muted)music.setMuted(false);};
 q("#ss-sound").oninput=e=>music.setSoundVolume(Number(e.target.value)/100);
 q("#ss-master").oninput=e=>music.setMasterVolume(Number(e.target.value)/100);
 const updateVolume=(id,key,value)=>{const percent=Math.round(value*100);q(id).value=percent;q('[data-volume="'+key+'"]').textContent=percent+"%";};
 q("#ss-track").onchange=e=>music.select(e.target.value);q("#ss-mode").onchange=e=>music.setMode(e.target.value);
 const unsubscribe=music.subscribe(s=>{q("[data-track]").textContent=s.track.title;q("[data-artist]").textContent=s.track.artist;q("[data-play]").textContent=s.started&&!s.paused?"Pause":"Play";updateVolume("#ss-volume","music",s.muted?0:s.volume);updateVolume("#ss-sound","sound",s.soundVolume);updateVolume("#ss-master","master",s.masterVolume);q("#ss-track").value=s.selected;q("#ss-mode").value=s.mode;});
 window.addEventListener("pagehide",e=>{if(!e.persisted)unsubscribe();});
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init,{once:true});else init();
})();

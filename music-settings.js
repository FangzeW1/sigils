/* Settings lives in the chamber; playback lives in the persistent shell. */
(()=>{
function init(){
 let music;try{music=window.parent.sigilsMusic;}catch{}if(!music)return;
 const bar=document.querySelector(".topbar");if(!bar)return;
 const button=document.createElement("button");button.type="button";button.className="sig-settings-button";button.textContent="⚙ Settings";
 const portfolio=bar.querySelector('a[href*="portfolio-research"]');
 if(portfolio)portfolio.remove();
 const nav=bar.querySelector(".topbar-links");
 if(nav)nav.append(button);else bar.append(button);
 if(location.pathname.endsWith("collection.html")){
   bar.querySelectorAll("a").forEach(a=>a.remove());
   const back=document.createElement("a");back.className="collection-link";back.textContent="Return";
   let from="index.html";try{const saved=sessionStorage.getItem("sigils-collection-from");if(saved==="rituals.html")from=saved;}catch{}
   back.href=from;bar.insertBefore(back,button);bar.style.justifyContent="flex-end";bar.style.gap="8px";
 }else{
   bar.style.justifyContent="flex-end";
   const link=bar.querySelector('a[href="collection.html"]');
   link?.addEventListener("click",()=>{try{sessionStorage.setItem("sigils-collection-from",location.pathname.endsWith("rituals.html")?"rituals.html":"index.html");}catch{}});
 }
 const style=document.createElement("style");style.textContent=`
.sig-settings-button{background:transparent;color:#d9bc80;border:1px solid #8b744b;border-radius:5px;padding:8px 13px;font:inherit;cursor:pointer}
.sig-settings-dialog{box-sizing:border-box;width:min(420px,calc(100% - 28px));max-height:90dvh;overflow:auto;background:#141a22;color:#e9dfcc;border:1px solid #92794d;border-radius:12px;padding:24px;box-shadow:0 12px 60px #0009;font:inherit}
.sig-settings-dialog::backdrop{background:#080b10b8}
.sig-settings-dialog h2{margin:0;color:#e5c68b;font-size:1.5rem}
.sig-settings-dialog h3{color:#e5c68b;margin:20px 0 8px}
.sig-settings-dialog .ss-row{display:flex;align-items:center;gap:10px;margin:12px 0}
.sig-settings-dialog .ss-head{justify-content:space-between;margin-top:0}
.sig-settings-dialog button,.sig-settings-dialog select{background:#202630;color:#e9dfcc;border:1px solid #806c48;border-radius:5px;padding:8px;font:inherit;cursor:pointer}
.sig-settings-dialog select{width:100%}
.sig-settings-dialog input[type=range]{flex:1;min-width:0;accent-color:#c6a56a}
.sig-settings-dialog .ss-controls button{flex:1}
.sig-settings-dialog small{color:#b5aa97}
.sig-settings-dialog a{color:#e5c68b}
.sig-settings-dialog details{margin-top:18px;font-size:.85rem}
.sig-settings-dialog summary{cursor:pointer;border:1px solid #806c48;border-radius:5px;padding:10px;color:#e5c68b}
.sig-settings-dialog summary:hover{background:#252b34}
@media(max-width:480px){.sig-settings-button{padding:7px 8px;font-size:.76rem}}
.sig-settings-dialog button:focus-visible,.sig-settings-button:focus-visible{outline:2px solid #e5c68b;outline-offset:3px}
`;document.head.append(style);
 const dialog=document.createElement("dialog");dialog.className="sig-settings-dialog";dialog.setAttribute("aria-labelledby","ss-title");
 dialog.innerHTML=`<div class="ss-row ss-head"><h2 id="ss-title">Settings</h2><button type="button" data-close aria-label="Close settings">✕</button></div>
 <h3>Music</h3><div data-track></div><small data-artist></small>
 <div class="ss-row ss-controls"><button type="button" data-prev aria-label="Previous track">◀</button><button type="button" data-play>Play</button><button type="button" data-next aria-label="Next track">▶</button></div>
 <div class="ss-row"><label for="ss-volume">Volume</label><input id="ss-volume" type="range" min="0" max="100" step="1"><output data-volume></output><button type="button" data-mute>Mute</button></div>
 <label for="ss-track">Track</label><select id="ss-track"></select>
 <p><label for="ss-mode">Playback mode</label><select id="ss-mode"><option value="shuffle">Shuffle</option><option value="sequential">Sequential</option><option value="repeat">Repeat track</option></select></p>
 <details><summary>Music credits</summary><p>Magic Forest — Kevin MacLeod (CC BY 4.0)<br>First Light Particles — Yoiyami (CC0)<br>Mysterious Calm — bart (CC BY 3.0)<br>Heavenly Loop — isaiah658 (CC0)<br>Mystical Piano — Indieteur (CC0)</p><a href="https://github.com/FangzeW1/sigils/blob/main/audio/CREDITS.md" target="_blank" rel="noopener">Full credits and licenses</a></details>
`;
 document.body.append(dialog);const q=s=>dialog.querySelector(s);
 for(const t of music.getState().tracks){const o=document.createElement("option");o.value=t.id;o.textContent=t.title;q("#ss-track").append(o);}
 button.onclick=()=>dialog.showModal();q("[data-close]").onclick=()=>dialog.close();
 dialog.addEventListener("click",e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
 q("[data-play]").onclick=()=>{const s=music.getState();if(s.started&&!s.paused)music.pause();else music.play();};
 q("[data-prev]").onclick=()=>music.previous();q("[data-next]").onclick=()=>music.next();
 q("[data-mute]").onclick=()=>music.setMuted(!music.getState().muted);
 q("#ss-volume").oninput=e=>music.setVolume(Number(e.target.value)/100);
 q("#ss-track").onchange=e=>music.select(e.target.value);q("#ss-mode").onchange=e=>music.setMode(e.target.value);
 const unsubscribe=music.subscribe(s=>{q("[data-track]").textContent=s.track.title;q("[data-artist]").textContent=s.track.artist;q("[data-play]").textContent=s.started&&!s.paused?"Pause":"Play";q("[data-mute]").textContent=s.muted?"Unmute":"Mute";q("[data-mute]").setAttribute("aria-pressed",String(s.muted));q("#ss-volume").value=Math.round(s.volume*100);q("[data-volume]").textContent=Math.round(s.volume*100)+"%";q("#ss-track").value=s.selected;q("#ss-mode").value=s.mode;});
 window.addEventListener("pagehide",e=>{if(!e.persisted)unsubscribe();});
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init,{once:true});else init();
})();

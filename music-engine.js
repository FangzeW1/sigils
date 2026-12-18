/* Persistent soundtrack controller: lives in the parent shell, not the chambers. */
export const TRACKS=Object.freeze([
  {id:"magic-forest",title:"Magic Forest",artist:"Kevin MacLeod"},
  {id:"first-light-particles",title:"First Light Particles",artist:"Yoiyami"},
  {id:"mysterious-calm",title:"Mysterious Calm",artist:"bart"},
  {id:"heavenly-loop",title:"Heavenly Loop",artist:"isaiah658"},
  {id:"mystical-piano",title:"Mystical Piano",artist:"Indieteur"}
]);
const KEY="sigils-music-preferences-v1";
const FADE_OUT=5, FADE_IN=4, GAP=3000;
const DEFAULTS={volume:0.50,soundVolume:0.60,masterVolume:1,muted:false,mode:"shuffle",paused:false,selected:"magic-forest"};
const clamp=value=>Math.min(1,Math.max(0,Number(value)||0));
function shuffle(items){const a=[...items];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
export function createMusicEngine(){
  let stored={};try{stored=JSON.parse(localStorage.getItem(KEY)||"{}")||{};}catch{}
  const state={...DEFAULTS,...stored};
  state.volume=stored.volumeScale===2?clamp(state.volume):0.50;
  state.soundVolume=clamp(state.soundVolume);state.masterVolume=clamp(state.masterVolume);
  state.mode=["shuffle","sequential","repeat"].includes(state.mode)?state.mode:"shuffle";
  state.selected=TRACKS.some(t=>t.id===state.selected)?state.selected:DEFAULTS.selected;
  state.muted=!!state.muted;state.paused=!!state.paused;
  let switching=false,gapTimer=null;
  const cancelGap=()=>{clearTimeout(gapTimer);gapTimer=null;};
  let queue=[],history=[],index=-1,active=null,incoming=null,fade=null,started=false,unlocking=false,iteration=0,heavenlyPlays=0;
  const listeners=new Set();
  const emit=()=>{const snapshot=getState();listeners.forEach(fn=>fn(snapshot));};
  const persist=()=>{try{localStorage.setItem(KEY,JSON.stringify({volumeScale:2,volume:state.volume,soundVolume:state.soundVolume,masterVolume:state.masterVolume,muted:state.muted,mode:state.mode,paused:state.paused,selected:state.selected}));}catch{}};
  const gain=()=>state.muted||document.hidden?0:state.volume*state.masterVolume*0.20;
  const src=id=>new URL("audio/"+id+".mp3",import.meta.url).href;
  function makePlayer(id){
    const audio=new Audio(src(id));audio.preload="auto";audio.volume=0;audio.muted=document.hidden;audio.addEventListener("playing",()=>{if(document.hidden||state.paused){audio.muted=true;audio.pause();}});
    audio.addEventListener("timeupdate",()=>{if(audio===active&&!switching)applyGain(audio);});
    audio.addEventListener("ended",()=>{if(audio===active&&!switching)scheduleNext();});
    audio.addEventListener("error",()=>{if(audio===active&&!fade&&!switching){setTimeout(()=>{if(audio===active)advance();},500);}});
    return audio;
  }
  function applyGain(audio){
    if(!audio)return;
    const t=audio.currentTime||0;
    const remaining=Number.isFinite(audio.duration)?Math.max(0,audio.duration-t):Infinity;
    audio.volume=clamp(gain()*Math.min(1,t/FADE_IN,remaining/FADE_OUT));
  }
  function scheduleNext(){
    cancelGap();
    if(document.hidden||state.paused)return;
    gapTimer=setTimeout(()=>{gapTimer=null;advance();},GAP);
  }
  function stopFade(){
    if(fade){
      clearTimeout(fade.frame);
      // During an interrupted crossfade, keep the incoming player as the
      // active one, rather than rewinding to a nearly finished old track.
      if(incoming){active?.pause();active=incoming;incoming=null;}
      fade=null;
    }
    if(incoming){incoming.pause();incoming=null;}
    if(active)applyGain(active);
  }
  function nextId(){
    if(state.mode==="repeat")return state.selected;
    if(state.mode==="sequential")return TRACKS[(TRACKS.findIndex(t=>t.id===state.selected)+1)%TRACKS.length].id;
    if(!queue.length)queue=shuffle(TRACKS.map(t=>t.id).filter(id=>id!==state.selected));
    return queue.shift();
  }
  async function switchTo(id,{crossfade=true,record=true}={}){
    if(!TRACKS.some(t=>t.id===id))return;
    cancelGap();
    const token=++iteration;
    switching=true;
    stopFade();
    const old=active;
    const audio=makePlayer(id);
    const transitioning=false;
    if(!transitioning){if(old)old.pause();active=audio;applyGain(audio);}
    else {incoming=audio;}
    state.selected=id;
    if(record){history=history.slice(0,index+1);history.push(id);index=history.length-1;}
    persist();emit();
    if(!started||state.paused||document.hidden){switching=false;return;}
    try{await audio.play();}catch{if(token===iteration){switching=false;stopFade();state.paused=true;active?.pause();persist();emit();}return;}
    if(token!==iteration){audio.pause();return;}
    switching=false;
    if(!transitioning){applyGain(audio);return;}
    const start=performance.now();
    const step=now=>{
      if(!fade||fade.token!==token)return;
      const p=Math.min(1,(now-start)/(FADE_IN*1000));
      audio.volume=clamp(gain()*p);old.volume=clamp(gain()*(1-p));
      if(p<1)fade.frame=setTimeout(()=>step(performance.now()),40);
      else {old.pause();old.removeAttribute("src");old.load();active=audio;incoming=null;fade=null;applyGain(audio);emit();}
    };
    fade={token,frame:setTimeout(()=>step(performance.now()),40)};
  }
  function advance(){
    if(document.hidden||state.paused)return;
    // Heavenly Loop is a short recording; give it three plays per selection.
    if(state.selected==="heavenly-loop"&&state.mode!=="repeat"&&heavenlyPlays<2){
      heavenlyPlays++;
      switchTo("heavenly-loop",{record:false});
      return;
    }
    heavenlyPlays=0;
    if(state.mode==="repeat")switchTo(state.selected);
    else switchTo(nextId());
  }
  async function start(){
    if(started||unlocking||state.paused||document.hidden)return;
    unlocking=true;
    try{
      if(!active){active=makePlayer(state.selected);history=[state.selected];index=0;}
      applyGain(active);
      await active.play();
      started=true;if(document.hidden||state.paused)active?.pause();emit();
    }catch{/* Browser requires another deliberate gesture. */}
    finally{unlocking=false;}
  }
  function unlock(){if(document.hidden||state.paused)return;if(started){if(active?.ended){if(gapTimer===null)scheduleNext();return;}if(active?.paused&&!switching){active.muted=false;active.play().catch(()=>{});}}else start();}
  function pause(){cancelGap();++iteration;switching=false;state.paused=true;stopFade();active?.pause();persist();emit();}
  function play(){state.paused=false;if(active&&!document.hidden)active.muted=false;persist();if(!document.hidden){if(started){if(active?.ended)scheduleNext();else active?.play().catch(()=>{});}else start();}emit();}
  function setVolume(value){state.volume=clamp(value);if(active)applyGain(active);if(incoming)applyGain(incoming);persist();emit();}
  function setSoundVolume(value){state.soundVolume=clamp(value);persist();emit();}
  function setMasterVolume(value){state.masterVolume=clamp(value);if(active)applyGain(active);if(incoming)applyGain(incoming);persist();emit();}
  function setMuted(value){state.muted=!!value;setVolume(state.volume);}
  function setMode(mode){if(!["shuffle","sequential","repeat"].includes(mode))return;state.mode=mode;queue=[];persist();emit();}
  function select(id){queue=[];heavenlyPlays=0;switchTo(id);}
  function next(){heavenlyPlays=0;if(state.mode==="repeat")switchTo(state.selected);else switchTo(nextId());}
  function previous(){if(index>0){const id=history[index-1];index--;switchTo(id,{record:false});}}
  function getState(){return {...state,started,track:TRACKS.find(t=>t.id===state.selected),tracks:TRACKS};}
  function syncVisibility(){
    if(document.hidden){
      cancelGap();
      for(const player of [active,incoming])if(player){player.muted=true;player.pause();}
      ++iteration;switching=false;
      // Keep the selected incoming track if a transition was underway.
      if(incoming&&!fade){active?.pause();active=incoming;incoming=null;}
      stopFade();active?.pause();
    }else if(!state.paused){
      if(active){active.muted=false;applyGain(active);}
      if(started){if(active?.ended)scheduleNext();else active?.play().catch(()=>{});}else start();
    }
  }
  document.addEventListener("visibilitychange",syncVisibility,true);
  window.addEventListener("pagehide",()=>{for(const player of [active,incoming])if(player){player.muted=true;player.pause();}});
  window.addEventListener("pageshow",syncVisibility);
  document.addEventListener("pointerdown",unlock,{passive:true});
  document.addEventListener("keydown",unlock);
  // Gestures in the same-origin chamber iframe also unlock the shell audio.
  window.addEventListener("message",event=>{
    if(event.origin===location.origin&&event.data?.type==="sigils:gesture")unlock();
  });
  return {unlock,syncVisibility,getState,subscribe(fn){listeners.add(fn);fn(getState());return()=>listeners.delete(fn);},play,pause,next,previous,select,setVolume,setSoundVolume,setMasterVolume,setMuted,setMode};
}

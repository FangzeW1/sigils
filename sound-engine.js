/* Short, recorded effects share a persistent Web Audio bus in the shell. */
const EFFECTS=Object.freeze({
  draw:{file:"magic-whoosh",gain:.40,rate:1},
  flip:{file:"card-flip",gain:.70,rate:1},
  pickup:{file:"glass-tap",gain:.50,rate:1},
  place:{file:"glass-tap",gain:.55,rate:.75},
  complete:{file:"magic-enchantment",gain:1,rate:1}
});
const bounded=value=>Math.max(0,Math.min(1,Number(value)||0));

export function createSoundEngine(){
  const AudioContextClass=window.AudioContext||window.webkitAudioContext;
  const files=[...new Set(Object.values(EFFECTS).map(effect=>effect.file))];
  const raw=new Map(),buffers=new Map(),active=new Set();
  let context=null,bus=null,volume=.60,epoch=0;
  // Fetch tiny assets up front, then decode once the first user gesture unlocks audio.
  if(AudioContextClass)for(const file of files){
    raw.set(file,fetch(new URL("audio/sfx/"+file+".mp3"+(file==="card-flip"?"?v=2":""),import.meta.url))
      .then(response=>response.ok?response.arrayBuffer():null).catch(()=>null));
  }

  function buffer(file){
    if(!context)return Promise.resolve(null);
    if(!buffers.has(file))buffers.set(file,raw.get(file).then(data=>data?context.decodeAudioData(data):null).catch(()=>null));
    return buffers.get(file);
  }
  function unlock(){
    if(!AudioContextClass||document.hidden)return Promise.resolve(false);
    try{
      if(!context){
        context=new AudioContextClass();bus=context.createGain();bus.gain.value=volume;bus.connect(context.destination);
        for(const file of files)buffer(file);
      }
      return context.state==="running"?Promise.resolve(true):context.resume().then(()=>context.state==="running").catch(()=>false);
    }catch{return Promise.resolve(false);}
  }
  function setVolume(value){
    volume=bounded(value);
    if(bus)bus.gain.value=volume;
  }
  function stopAll(){
    epoch++;
    for(const source of active){try{source.stop();}catch{}}
    active.clear();
  }
  function play(id){
    const effect=EFFECTS[id];
    if(!effect||!AudioContextClass||!volume||document.hidden)return;
    const generation=epoch,requested=performance.now();
    const ready=unlock();
    if(!context)return;
    Promise.all([ready,buffer(effect.file)]).then(([running,clip])=>{
      if(!running||!clip||document.hidden||!volume||generation!==epoch||performance.now()-requested>1000)return;
      const source=context.createBufferSource(),gain=context.createGain();
      source.buffer=clip;source.playbackRate.value=effect.rate;gain.gain.value=effect.gain;
      source.connect(gain);gain.connect(bus);
      active.add(source);
      source.onended=()=>{active.delete(source);source.disconnect();gain.disconnect();};
      try{source.start();}catch{active.delete(source);source.disconnect();gain.disconnect();}
    }).catch(()=>{});
  }
  document.addEventListener("visibilitychange",()=>{if(document.hidden)stopAll();});
  window.addEventListener("pagehide",stopAll);
  return {unlock,play,setVolume};
}

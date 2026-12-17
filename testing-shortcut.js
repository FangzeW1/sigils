
// Local testing shortcut: ten distinct consecutive presses, never while typing.
export function installUnlockShortcut(collection, catalog, onUnlock) {
  let count=0;
  window.addEventListener("blur",()=>{count=0;});
  window.addEventListener("keydown",event=>{
    if(event.target?.closest?.("input,textarea,select,[contenteditable]") || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey){count=0;return;}
    if(event.repeat) return;
    if(event.key!=="1"){count=0;return;}
    if(++count!==10) return;
    count=0;
    collection.discover(catalog.map(e=>e.id));
    onUnlock();
  });
}

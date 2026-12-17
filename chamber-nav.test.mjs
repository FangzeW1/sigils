import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";
const code=readFileSync(new URL("./chamber-nav.js",import.meta.url),"utf8");
const key="sigils-chamber-transition";
function setup({chamber="draw",reduced=false,native=true,storage=new Map(),historyState=null}={}){
  let timers=[],navigations=[],events=[],win={},doc={},root={dataset:{chamber}};
  const history={state:historyState,length:2,replaceState(s){this.state=s;},back(){navigations.push("back");}};
  const window={addEventListener:(name,fn)=>win[name]=fn,dispatchEvent:e=>events.push(e.type)};
  if(native){window.PageSwapEvent=class{};window.PageRevealEvent=class{};}
  runInNewContext(code,{window,document:{documentElement:root,addEventListener:(name,fn)=>doc[name]=fn},
    history,location:{assign:url=>navigations.push(url)},sessionStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v),removeItem:k=>storage.delete(k)},
    matchMedia:()=>({matches:reduced}),Date,Event:class{constructor(type){this.type=type;}},
    setTimeout:fn=>{const t={fn};timers.push(t);return t;},clearTimeout:t=>{timers=timers.filter(x=>x!==t);}});
  function click(target,extra={}){
    let prevented=false;
    doc.click({target:{closest:()=>({dataset:{chamberLink:target},href:target==="draw"?"index.html":"rituals.html"})},button:0,preventDefault(){prevented=true;},...extra});
    return prevented;
  }
  return {root,win,history,events,navigations,storage,click,tick:()=>timers.shift()?.fn()};
}
test("native arrow fades controls before navigating and saves hand",()=>{
  const h=setup();
  assert.equal(h.click("rituals"),true);assert.equal(h.root.dataset.panStage,"depart");
  assert.deepEqual(h.events,["sigils:leaving-chamber"]);assert.equal(h.navigations.length,0);
  assert.equal(JSON.parse(h.storage.get(key)).target,"rituals");h.tick();assert.deepEqual(h.navigations,["rituals.html"]);
});
test("ritual arrival marks history and returns to original draw entry",async()=>{
  const storage=new Map([[key,JSON.stringify({from:"draw",target:"rituals",at:Date.now()})]]);
  const h=setup({chamber:"rituals",storage});let resolve;
  h.win.pagereveal({viewTransition:{finished:new Promise(r=>resolve=r)}});
  assert.equal(h.root.dataset.panStage,"arrive");assert.equal(h.history.state.sigilsFromDraw,true);
  resolve();await Promise.resolve();assert.equal(h.root.dataset.panStage,undefined);
  h.click("draw");h.tick();assert.deepEqual(h.navigations,["back"]);
});
test("reduced motion navigates immediately and modified clicks remain links",()=>{
  const h=setup({reduced:true});
  assert.equal(h.click("rituals",{ctrlKey:true}),false);assert.equal(h.navigations.length,0);
  h.click("rituals");assert.deepEqual(h.navigations,["rituals.html"]);assert.equal(h.root.dataset.panStage,undefined);
});
test("fallback departure pans after the fade",()=>{
  const h=setup({native:false});
  h.click("rituals");h.tick();assert.equal(h.root.dataset.fallbackPan,"out");assert.equal(h.navigations.length,0);
  h.tick();assert.deepEqual(h.navigations,["rituals.html"]);
});
test("fallback arrival restores controls",()=>{
  const h=setup({native:false,chamber:"rituals",storage:new Map([[key,JSON.stringify({from:"draw",target:"rituals",at:Date.now()})]])});
  h.win.pageshow({persisted:false});assert.equal(h.root.dataset.fallbackPan,"in");h.tick();assert.equal(h.root.dataset.panStage,undefined);
});

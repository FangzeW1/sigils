import test from "node:test";
import assert from "node:assert/strict";
import { emblems } from "./catalog.js";
import { createCollection, ESSENCE_REWARDS, DISCOVERY_COST } from "./collection-store.js";
import { makeRitual, scoreRitual, linkValue, validBoard } from "./ritual-engine.js";
const ids=emblems.map(e=>e.id);
const fakeStorage=()=>{const m=new Map();return {getItem:k=>m.get(k),setItem:(k,v)=>m.set(k,v)};};
test("rituals use seven distinct collected emblems and only unlock at seven",()=>{
  assert.equal(makeRitual(emblems,new Set(ids.slice(0,6))),null);
  const pool=new Set(ids.slice(0,9)),run=makeRitual(emblems,pool,()=>0.5);
  assert.equal(run.offer.length,9);assert.ok(run.offer.every(id=>pool.has(id)));
  assert.equal(validBoard(run.offer,Array(7).fill(run.offer[0])),false);
});
test("same-family connections beat unrelated links",()=>{
  const e=id=>emblems.find(e=>e.id===id);
  assert.equal(linkValue(e("fire"),e("water")),3);
  assert.equal(linkValue(e("fire"),e("metal")),2);
  assert.equal(linkValue(e("fire"),e("joy")),0);
  assert.equal(linkValue(e("fire"),e("water"),true),2);
});
test("complete, reload, no duplicate claim, then reset",()=>{
  const storage=fakeStorage(),c=createCollection(emblems,storage);
  c.discover(ids);let r=c.startRitual(()=>0.5);
  assert.equal(c.completeRitual(r.id),null);
  assert.equal(c.arrangeRitual(r.id,Array(7).fill(r.offer[0])),null);
  r=c.arrangeRitual(r.id,r.offer.slice(0,7));
  const reload=createCollection(emblems,storage);
  assert.deepEqual(reload.ritual,r);
  const expected=scoreRitual(emblems,r);
  assert.equal(reload.completeRitual(r.id).essence,expected.essence);
  assert.equal(c.completeRitual(r.id),null);
  assert.equal(c.balance,expected.essence);
  assert.equal(c.ids().size,ids.length);
  assert.ok(c.startRitual().id>r.id);
  reload.reset();assert.equal(c.ritual,null);assert.equal(c.balance,0);assert.equal(c.ids().size,0);
});
test("balance migration and duplicate reward do not affect discovery cost",()=>{
  const storage=fakeStorage();
  storage.setItem("sigils-progress-v1",JSON.stringify({ids:["fire","entropy"],essence:50,sequence:0,generation:0,pending:null}));
  const c=createCollection(emblems,storage);
  assert.equal(c.balance,50);
  assert.equal(c.reveal("fire").earned,0);
  assert.equal(c.reveal("entropy").earned,5);
  assert.equal(c.balance,55);
  assert.equal(DISCOVERY_COST,12);
  assert.equal(ESSENCE_REWARDS.Transcendent,10);
});

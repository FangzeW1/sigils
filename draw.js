export function validateCatalog(catalog) {
  const ids = new Set();
  for (const e of catalog) {
    if (!e.id || ids.has(e.id)) throw new Error("Missing or duplicate emblem ID: " + e.id);
    ids.add(e.id);
    const exception = e.id === "unclassified" && e.name === "" && e.rarity === "Unclassified" && e.animated === true;
    if ((!e.name && !exception) || !e.rarity || !e.description || !Number.isFinite(e.weight) || e.weight <= 0 ||
      !Array.isArray(e.colors) || e.colors.length < 1 || e.colors.length > 3 ||
      !e.colors.every(c => /^#[0-9a-f]{6}$/i.test(c)) || !Array.isArray(e.motif) || (!e.motif.length && !exception) ||
      !e.motif.every(m => typeof m.p === "string" && [m.f,m.s].some(i=>Number.isInteger(i)) &&
        [m.f,m.s].every(i=> i == null || (Number.isInteger(i) && i>=0 && i<e.colors.length)))) {
      throw new Error("Invalid emblem: " + e.id);
    }
  }
}

// Weighted sampling without replacement: four independent selections from the
// remaining pool, so the same emblem never appears twice in one draw.
// O(4n) time and O(n) memory: thousands of entries are inexpensive.
export function drawEmblems(catalog, count = 4, random = Math.random) {
  if (!Number.isInteger(count) || count < 0 || count > catalog.length) {
    throw new RangeError("Not enough emblems for this draw.");
  }
  const remaining = [...catalog];
  const result = [];
  let total = remaining.reduce((sum, e) => sum + e.weight, 0);
  if (!Number.isFinite(total) || total <= 0) throw new RangeError("Invalid total weight.");
  while (result.length < count) {
    let ticket = random() * total;
    let chosen = remaining.length - 1;
    for (let i = 0; i < remaining.length; i++) {
      ticket -= remaining[i].weight;
      if (ticket < 0) { chosen = i; break; }
    }
    const [emblem] = remaining.splice(chosen, 1);
    total -= emblem.weight;
    result.push(emblem);
  }
  return result;
}

// One weighted unseen pick plus ordinary weighted picks from the remaining
// catalog, shuffled so its position gives nothing away.
export function drawDiscoveryEmblems(catalog, seen, count=4, random=Math.random) {
  if (!Number.isInteger(count) || count<1 || count>catalog.length) throw new RangeError("Invalid discovery draw size.");
  const unseen=catalog.filter(e=>!seen.has(e.id));
  if (!unseen.length) return null;
  const guaranteed=drawEmblems(unseen,1,random)[0];
  const others=count===1?[]:drawEmblems(catalog.filter(e=>e.id!==guaranteed.id),count-1,random);
  const hand=[guaranteed,...others];
  for(let i=hand.length-1;i>0;i--){
    const j=Math.floor(random()*(i+1));
    [hand[i],hand[j]]=[hand[j],hand[i]];
  }
  return hand;
}

import { test } from "node:test";
import assert from "node:assert/strict";
import { enrichedDistros } from "../../src/data/rawDistros.ts";
import { enrichData } from "../../src/domain/enrichment.ts";
import { getFilteredAndSortedData } from "../../src/domain/filter.ts";
import { rankDistros } from "../../src/domain/recommend.ts";
const catalogue = enrichData(enrichedDistros);
const state = (overrides = {}) => ({ search: "", family: "all", level: "all", mode: "all", sort: "name", tags: new Set(), favOnly: false, favorites: new Set(), matchAllTags: false, ...overrides });
test("real catalogue: search, family and favorites are intersected", () => {
  const ubuntu = catalogue.find(d => d.distro === "Ubuntu");
  assert.ok(ubuntu);
  const result = getFilteredAndSortedData(catalogue, state({search:"ubuntu",family:"Debian",favOnly:true,favorites:new Set([ubuntu.distro])}));
  assert.deepEqual(result.map(d=>d.distro), ["Ubuntu"]);
  assert.deepEqual(getFilteredAndSortedData(catalogue,state({search:"zzzz-not-a-distribution-zzzz"})), []);
});
test("real catalogue: AND/OR filters and stable alphabetical sorting", () => {
  const tags = new Set(["Gaming","Serveur"]);
  const or = getFilteredAndSortedData(catalogue,state({tags}));
  const and = getFilteredAndSortedData(catalogue,state({tags,matchAllTags:true}));
  assert.ok(or.length > 0);
  assert.ok(and.length < or.length);
  const contains = (d, t) => d.tags.some(tag=>tag.toLowerCase()===t.toLowerCase()) || d.usage.toLowerCase().includes(t.toLowerCase());
  assert.deepEqual(new Set(and.map(d=>d.distro)),new Set(catalogue.filter(d=>[...tags].every(t=>contains(d,t))).map(d=>d.distro)));
  assert.deepEqual(or.map(d=>d.distro),or.map(d=>d.distro).sort((a,b)=>a.localeCompare(b)));
});
test("real catalogue: recommendations are deterministic and use existing records", () => {
  const prefs = {experience:"Débutant",usage:"Bureau",priority:"stable"};
  const results = rankDistros(catalogue,prefs);
  assert.equal(results.length,catalogue.length);
  assert.ok(results[0].score > 0 && results[0].reasons.length > 0);
  assert.ok(results.every(r=>catalogue.includes(r.distro)));
  assert.deepEqual(results,rankDistros(catalogue,prefs));
});

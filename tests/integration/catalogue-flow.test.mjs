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
  assert.ok(results.length > 0 && results.length < catalogue.length);
  assert.ok(results.every(r=>r.reasons.some(reason=>reason.startsWith('Usage')) && r.distro.level !== 'Expert'));
  assert.ok(results[0].score > 0 && results[0].reasons.length > 0);
  assert.ok(results.every(r=>catalogue.includes(r.distro) && !r.distro.maintenanceStatus));
  assert.deepEqual(results,rankDistros(catalogue,prefs));
});

test("root distributions and descendants belong to the correct filter family", () => {
  for (const [name,family] of [["Debian","Debian"],["Arch Linux","Arch"],["Fedora","RPM"],["openSUSE","RPM"],["openSUSE MicroOS","RPM"],["PCLinuxOS","RPM"],["BigLinux","Arch"]]) {
    assert.equal(catalogue.find(d=>d.distro===name)?.family,family,name);
    assert.ok(getFilteredAndSortedData(catalogue,state({family})).some(d=>d.distro===name));
  }
});
test("known discontinued and inactive systems are discoverable but never recommended", () => {
  const historical = ["ArcoLinux","HoloISO","Clear Linux","LXLE"];
  for (const name of historical) assert.ok(catalogue.find(d=>d.distro===name)?.maintenanceStatus,name);
  for (const experience of ["Débutant","Intermédiaire","Expert"]) for (const usage of ["Bureau","Gaming","Serveur","Sécurité","Léger","Création","Éducation"]) for (const priority of ["any","stable","current"]) {
    assert.ok(rankDistros(catalogue,{experience,usage,priority}).every(r=>!historical.includes(r.distro.distro)));
  }
});

test("search prioritizes exact names and supports multiple terms", () => {
  assert.equal(getFilteredAndSortedData(catalogue,state({search:"ubuntu",sort:"relevance"}))[0].distro,"Ubuntu");
  assert.ok(getFilteredAndSortedData(catalogue,state({search:"linux mint"})).some(d=>d.distro==="Linux Mint"));
  assert.equal(catalogue.find(d=>d.distro==="OpenIndiana").family,"Indep");
});
test("historical entries and tools do not claim a live trial", () => {
  for (const name of ["ArcoLinux","HoloISO","Clear Linux","LXLE","ThinLinc","Buildroot"]) assert.equal(catalogue.find(d=>d.distro===name).distroSeaUrl,"");
  assert.equal(catalogue.find(d=>d.distro==="Ubuntu").distroSeaUrl,"https://distrosea.com/select/ubuntu/");
});

test("curated difficulty is preferred to audience; advanced systems are not recommended to beginners", () => {
  for (const name of ["Haiku","ReactOS","AlmaLinux","Ubuntu Server"]) assert.equal(catalogue.find(d=>d.distro===name).level,"Expert",name);
  assert.equal(catalogue.find(d=>d.distro==="BunsenLabs").level,"Débutant");
  assert.ok(rankDistros(catalogue,{experience:"Débutant",usage:"Serveur",priority:"stable"}).every(r=>r.distro.level!=="Expert"));
});
test("OpenWrt and LMDE reflect verified package management and download destinations", () => {
  assert.match(catalogue.find(d=>d.distro==="OpenWrt").technical.packageManager,/apk.*25\.12/);
  assert.equal(catalogue.find(d=>d.distro==="Linux Mint Debian Edition").downloadLink,"https://www.linuxmint.com/download_lmde.php");
});

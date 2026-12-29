const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const window = {};
for (const file of ["regions.js","aircraft.js","airports.js","competitors.js"]) {
  vm.runInNewContext(fs.readFileSync(path.join(__dirname,"../data",file),"utf8"),{window});
}
test("all five regions have real-world airports",()=>{
  const ids=window.AirlineRegions.map(r=>r.id);
  assert.equal(ids.length,5);
  for(const id of ids) assert.ok(window.AirportCatalog.filter(a=>a.region===id).length>=5,id+" should have airport coverage");
});
test("airport codes are unique and coordinates are valid",()=>{
  const codes=window.AirportCatalog.map(a=>a.id);
  assert.equal(new Set(codes).size,codes.length);
  for(const a of window.AirportCatalog){
    assert.match(a.id,/^[A-Z]{3}$/);
    assert.ok(a.lat>=-90&&a.lat<=90);
    assert.ok(a.lng>=-180&&a.lng<=180);
    assert.ok(a.demand>=0&&a.demand<=100);
  }
});
test("fictional aircraft catalogue contains valid performance and pricing",()=>{
  assert.ok(window.AircraftCatalog.length>=6);
  for(const a of window.AircraftCatalog){
    assert.ok(a.seats>0&&a.range>0&&a.cost>0&&a.leaseMonthly>0);
    assert.ok(!["Airbus","Boeing","Embraer"].some(name=>a.manufacturer.includes(name)));
  }
});
test("each regional competitor hub exists in the airport catalogue",()=>{
  const codes=new Set(window.AirportCatalog.map(a=>a.id));
  for(const c of window.CompetitorCatalog) assert.ok(codes.has(c.hub),c.name+" hub must exist");
});


test("fictional aircraft have historical introduction years",()=>{
  for(const a of window.AircraftCatalog)assert.ok(Number.isInteger(a.releaseYear)&&a.releaseYear>=1940&&a.releaseYear<=2026);
  assert.ok(window.AircraftCatalog.every((a,i,all)=>i===0||a.releaseYear>=all[i-1].releaseYear));
});

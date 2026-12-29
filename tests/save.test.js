const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const source = fs.readFileSync(require("node:path").join(__dirname, "../core/save.js"), "utf8");
const window = {};
vm.runInNewContext(source, { window, Date, JSON, Number, Math, TypeError });
const save = window.AirlineSave;

test("round-trips a valid game state", () => {
  const state = {company:"Northstar Air",day:12,cash:123456,revenue:900,expenses:400,lifetimeRevenue:9000,lifetimeExpenses:4000,reputation:72,passengers:35,aircraft:[],routes:[]};
  const restored = save.decode(save.encode(state));
  assert.equal(restored.company, state.company);
  assert.equal(restored.day, state.day);
  assert.equal(restored.cash, state.cash);
  assert.equal(restored.reputation, state.reputation);
  assert.equal(restored.passengers, state.passengers);
});

test("loads the original unversioned prototype save", () => {
  const old = {company:"Legacy Air",day:4,cash:2500000,reputation:55,aircraft:[],routes:[]};
  const result = save.decode(JSON.stringify(old));
  assert.equal(result.company, "Legacy Air");
  assert.equal(result.day, 4);
  assert.equal(result.lifetimeRevenue, 0);
});

test("rejects malformed and unsupported saves", () => {
  assert.equal(save.decode("{bad json"), null);
  assert.equal(save.decode(JSON.stringify({version:99,state:{}})), null);
  assert.equal(save.decode("null"), null);
});

test("clamps unsafe values and removes malformed records", () => {
  const result = save.decode(JSON.stringify({company:"<script>",day:-8,reputation:500,aircraft:[null,{name:"Test",seats:-4}],routes:[{from:"A",to:"A"},{from:"B",to:"C"}]}));
  assert.equal(result.day, 1);
  assert.equal(result.reputation, 100);
  assert.equal(result.aircraft.length, 1);
  assert.equal(result.aircraft[0].seats, 1);
  assert.equal(result.routes.length, 1);
});

test("preserves new-game region, settings and custom starting resources", () => {
  const state = {
    company:"Regional Wings",cash:12500000,aircraft:[],routes:[],
    region:"asia-pacific",
    gameSettings:{difficulty:"hard",startingYear:1980,economy:"volatile",competitors:"many",progression:"challenging",simulationSpeed:"fast",randomEvents:true},
    startingResources:{aircraft:2,routes:4,facilities:1}
  };
  const restored = save.decode(save.encode(state));
  assert.equal(restored.region,"asia-pacific");
  assert.equal(restored.gameSettings.startingYear,1980);
  assert.equal(restored.gameSettings.randomEvents,true);
  assert.deepEqual(JSON.parse(JSON.stringify(restored.startingResources)),{aircraft:2,routes:4,facilities:1});
});

test("preserves leased aircraft and cabin configuration", () => {
  const state = {
    company:"Fleet Test",aircraft:[{
      id:42,manufacturer:"AeroVanta",name:"AV-70",type:"Regional turboprop",
      seats:70,range:1600,cost:24500000,run:1700,status:"Available",
      acquisitionType:"leased",leaseMonthly:125000,
      cabin:{economy:60,premiumEconomy:6,business:4,first:0}
    }],routes:[]
  };
  const restored = save.decode(save.encode(state));
  assert.equal(restored.aircraft[0].manufacturer,"AeroVanta");
  assert.equal(restored.aircraft[0].acquisitionType,"leased");
  assert.equal(restored.aircraft[0].leaseMonthly,125000);
  assert.equal(restored.aircraft[0].cabin.premiumEconomy,6);
});

test("preserves cabin layout and validates interior colours", () => {
  const restored = save.decode(save.encode({
    aircraft:[{name:"AV-70",seats:70,cabin:{economy:50,premiumEconomy:10,business:10,first:0,layout:"premium",cabinColour:"#ddeeff",seatColour:"#123456"}}],
    routes:[]
  }));
  assert.equal(restored.aircraft[0].cabin.layout,"premium");
  assert.equal(restored.aircraft[0].cabin.cabinColour,"#ddeeff");
  assert.equal(restored.aircraft[0].cabin.seatColour,"#123456");
});

test("migrates version 1 saves into the current schema", () => {
  const old = {version:1,state:{company:"Version One",day:9,cash:750000,aircraft:[{name:"AV-70",seats:70}],routes:[]}};
  const result = save.decode(JSON.stringify(old));
  assert.equal(result.company,"Version One");
  assert.equal(result.aircraft[0].livery.primary,"#1f5fae");
  assert.equal(result.brand.primary,"#2468b2");
});

test("round-trips brand identity, aircraft livery and route assignment", () => {
  const result = save.decode(save.encode({
    company:"Blue Skies",brand:{name:"Blue Skies",tagline:"Fly further",primary:"#123456",secondary:"#abcdef",accent:"#fedcba",logo:"wing"},
    aircraft:[{id:7,name:"MA-100",seats:100,range:2700,livery:{primary:"#123456",secondary:"#abcdef",accent:"#fedcba",pattern:"wave",registration:"G-BLUE"}}],
    routes:[{from:"London Heathrow",to:"Paris Charles de Gaulle",fromCode:"LHR",toCode:"CDG",fare:125,frequency:7,aircraftId:7,distance:350,demand:90}]
  }));
  assert.equal(result.brand.tagline,"Fly further");
  assert.equal(result.brand.logo,"wing");
  assert.equal(result.aircraft[0].livery.pattern,"wave");
  assert.equal(result.aircraft[0].livery.registration,"G-BLUE");
  assert.equal(result.routes[0].aircraftId,7);
  assert.equal(result.routes[0].distance,350);
});


test("preserves route pricing strategy and onboard service level", () => {
  const restored = save.decode(save.encode({
    routes:[{from:"A",to:"B",fromCode:"AAA",toCode:"BBB",fare:150,frequency:7,pricingStrategy:"premium",serviceLevel:"basic",classes:{economy:true}}]
  }));
  assert.equal(restored.routes[0].pricingStrategy,"premium");
  assert.equal(restored.routes[0].serviceLevel,"basic");
});


test("round-trips equal-start AI competitor resources and route networks", () => {
  const state = {
    company:"Fair Start Air", cash:5000000, aircraft:[], routes:[],
    aiAirlines:[{
      id:"ai-0",name:"EuroConnect",hub:"AMS",colour:"#e0b44d",cash:5000000,
      reputation:50,aircraftCount:1,aircraftModelId:"av-70",
      fleet:[{id:"EuroConnect-1",modelId:"av-70",leased:false}],
      routes:[{fromCode:"LHR",toCode:"CDG",distance:350,frequency:7,fare:80}]
    }]
  };
  const restored = save.decode(save.encode(state));
  assert.equal(restored.aiAirlines.length,1);
  assert.equal(restored.aiAirlines[0].cash,5000000);
  assert.equal(restored.aiAirlines[0].aircraftCount,1);
  assert.equal(restored.aiAirlines[0].routes[0].toCode,"CDG");
});

test("older saves migrate with an empty AI competitor roster", () => {
  const restored = save.decode(JSON.stringify({version:2,state:{company:"Older Airline",aircraft:[],routes:[]}}));
  assert.equal(restored.company,"Older Airline");
  assert.deepEqual(JSON.parse(JSON.stringify(restored.aiAirlines)),[]);
});


test("aircraft condition is preserved and defaults to fully serviceable for old saves", () => {
  const state = { company:"Maintenance Air", aircraft:[{id:7,name:"AV-70",manufacturer:"AeroVanta",type:"Regional",seats:70,range:1600,cost:24500000,run:1700,status:"Available",condition:63,acquisitionType:"owned",cabin:{economy:70},livery:{}}], routes:[] };
  const restored = save.decode(save.encode(state));
  assert.equal(restored.aircraft[0].condition,63);
  const older = save.decode(JSON.stringify({version:2,state:{company:"Legacy Air",aircraft:[{id:2,name:"MA-100",seats:100}],routes:[]}}));
  assert.equal(older.aircraft[0].condition,100);
});


test("business loans retain balances and repayment terms in saves", () => {
  const restored = save.decode(save.encode({company:"Capital Air",loans:[{id:9,principal:1000000,balance:1020000,rate:.08,daysRemaining:90,dailyPayment:11334}]}));
  assert.equal(restored.loans.length,1);
  assert.equal(restored.loans[0].balance,1020000);
  assert.equal(restored.loans[0].daysRemaining,90);
});


test("flight log and completed milestones persist across saves", () => {
  const restored = save.decode(save.encode({company:"Progress Air",flightLog:[{day:12,fromCode:"LHR",toCode:"CDG",passengers:900,loadFactor:82,revenue:90000,profit:18000}],milestones:["first-route","million-revenue"]}));
  assert.equal(restored.flightLog[0].toCode,"CDG");
  assert.deepEqual(JSON.parse(JSON.stringify(restored.milestones)),["first-route","million-revenue"]);
});


test("bankruptcy and private investment settings persist safely", () => {
  const restored = save.decode(save.encode({company:"Recovery Air",gameSettings:{bankruptcyEnabled:false},insolvencyDays:8,privateInvestmentUsed:true,investorEquity:15,bankrupt:false}));
  assert.equal(restored.gameSettings.bankruptcyEnabled,false);
  assert.equal(restored.insolvencyDays,8);
  assert.equal(restored.privateInvestmentUsed,true);
  assert.equal(restored.investorEquity,15);
  assert.equal(restored.bankrupt,false);
});


test("airline facilities are preserved in game saves", () => {
  const restored = save.decode(save.encode({company:"Facility Air",facilities:[{id:"facility-1",type:"maintenance",airportCode:"LHR",builtDay:4,initial:true}]}));
  assert.equal(restored.facilities[0].type,"maintenance");
  assert.equal(restored.facilities[0].airportCode,"LHR");
  assert.equal(restored.facilities[0].initial,true);
});


test("AI competitor facilities remain saved with the competitor", () => {
  const restored = save.decode(save.encode({company:"Competitive Air",aiAirlines:[{id:"ai-0",name:"EuroConnect",hub:"AMS",cash:5000000,facilities:[{id:"facility-ai",type:"lounge",airportCode:"AMS",builtDay:1,initial:true}],fleet:[],routes:[]}]}));
  assert.equal(restored.aiAirlines[0].facilities[0].type,"lounge");
  assert.equal(restored.aiAirlines[0].facilities[0].airportCode,"AMS");
});


test("aircraft release years are retained in saved fleets",()=>{
  const restored=save.decode(save.encode({company:"History Air",aircraft:[{id:3,name:"MA-100",manufacturer:"Meridian Aircraft",type:"Regional jet",releaseYear:1965,seats:100,range:2700,cost:46500000,run:2900,condition:100,cabin:{economy:100},livery:{}}]}));
  assert.equal(restored.aircraft[0].releaseYear,1965);
});


test("flight logs preserve actual scheduled flight counts",()=>{
  const restored=save.decode(save.encode({company:"Schedule Air",flightLog:[{day:4,fromCode:"LHR",toCode:"AMS",flights:2,passengers:180,loadFactor:90,revenue:15000,profit:3500}]}));
  assert.equal(restored.flightLog[0].flights,2);
});


test("developer aircraft unlock setting survives save and restore",()=>{
  const restored=save.decode(save.encode({company:"Dev Test Air",developerUnlockAll:true}));
  assert.equal(restored.developerUnlockAll,true);
});

(function(global){
"use strict";
const VERSION=2;
const regions=["europe","north-america","south-america","asia-pacific","middle-east-africa"];
const pick=(v,a,d)=>a.includes(v)?v:d;
const num=(v,d=0,min=0,max=Number.MAX_SAFE_INTEGER)=>Number.isFinite(Number(v))?Math.min(max,Math.max(min,Number(v))):d;
const str=(v,d="",max=100)=>typeof v==="string"?v.trim().slice(0,max):d;
const colour=(v,d)=>/^#[0-9a-f]{6}$/i.test(v||"")?v:d;
function validate(s){
 if(!s||typeof s!=="object"||Array.isArray(s))return null;
 const settings=s.gameSettings&&typeof s.gameSettings==="object"?s.gameSettings:{};
 const resources=s.startingResources&&typeof s.startingResources==="object"?s.startingResources:{};
 const brand=s.brand&&typeof s.brand==="object"?s.brand:{};
 const aircraft=Array.isArray(s.aircraft)?s.aircraft.slice(0,500).filter(Boolean).map((a,i)=>{
  const c=a.cabin&&typeof a.cabin==="object"?a.cabin:{};
  const l=a.livery&&typeof a.livery==="object"?a.livery:{};
  return {id:num(a.id,i+1),manufacturer:str(a.manufacturer,"Independent manufacturer",80),name:str(a.name,"Unknown aircraft",80),type:str(a.type,"Aircraft",80),seats:num(a.seats,1,1,1000),range:num(a.range),cost:num(a.cost),run:num(a.run),status:str(a.status,"Available",30),acquisitionType:pick(a.acquisitionType,["owned","leased"],"owned"),leaseMonthly:num(a.leaseMonthly),cabin:{economy:num(c.economy,a.seats||1,0,1000),premiumEconomy:num(c.premiumEconomy,0,0,1000),business:num(c.business,0,0,1000),first:num(c.first,0,0,1000),layout:pick(c.layout,["standard","high-density","premium"],"standard"),cabinColour:colour(c.cabinColour,"#e8edf2"),seatColour:colour(c.seatColour,"#315b83")},livery:{primary:colour(l.primary,"#1f5fae"),secondary:colour(l.secondary,"#ffffff"),accent:colour(l.accent,"#e4a63a"),pattern:pick(l.pattern,["solid","stripe","wave","tail"],"stripe"),registration:str(l.registration,"",12)}};
 }).filter(a=>a.cabin.economy+a.cabin.premiumEconomy+a.cabin.business+a.cabin.first<=a.seats):[];
 const financialHistory=Array.isArray(s.financialHistory)?s.financialHistory.slice(-90).filter(x=>x&&typeof x==="object").map(x=>({day:num(x.day,1,1),revenue:num(x.revenue),expenses:num(x.expenses),cash:num(x.cash,0,-1e12,1e15),passengers:num(x.passengers)})):[];
 const routes=Array.isArray(s.routes)?s.routes.slice(0,1000).filter(Boolean).map(r=>({from:str(r.from,"Unknown airport"),to:str(r.to,"Unknown airport"),fromCode:str(r.fromCode,"",4),toCode:str(r.toCode,"",4),fare:num(r.fare,0,0,100000),frequency:num(r.frequency,0,0,100),status:str(r.status,"Scheduled",30),aircraftId:r.aircraftId==null?null:num(r.aircraftId),demand:num(r.demand,0,0,100000),distance:num(r.distance),classes:r.classes&&typeof r.classes==="object"?{economy:r.classes.economy!==false,premiumEconomy:r.classes.premiumEconomy===true,business:r.classes.business===true,first:r.classes.first===true}:{economy:true,premiumEconomy:false,business:false,first:false},pricingStrategy:pick(r.pricingStrategy,["value","balanced","premium"],"balanced"),serviceLevel:pick(r.serviceLevel,["basic","standard","premium"],"standard")})).filter(r=>r.from!==r.to):[];
 return {gameStarted:s.gameStarted!==false,theme:pick(s.theme,["dark","light"],"dark"),company:str(s.company,"Airline Company",32)||"Airline Company",day:num(s.day,1,1),cash:num(s.cash,5000000,-1e12,1e15),revenue:num(s.revenue),expenses:num(s.expenses),lifetimeRevenue:num(s.lifetimeRevenue),lifetimeExpenses:num(s.lifetimeExpenses),reputation:num(s.reputation,50,0,100),passengers:num(s.passengers),financialHistory,aircraft,routes,region:pick(s.region,regions,"europe"),gameSettings:{difficulty:pick(settings.difficulty,["easy","normal","hard","realistic"],"normal"),startingYear:num(settings.startingYear,2026,1950,2035),economy:pick(settings.economy,["stable","standard","volatile"],"standard"),competitors:pick(settings.competitors,["none","few","normal","many"],"normal"),progression:pick(settings.progression,["relaxed","standard","challenging"],"standard"),simulationSpeed:pick(settings.simulationSpeed,["slow","normal","fast"],"normal"),randomEvents:settings.randomEvents===true},startingResources:{aircraft:num(resources.aircraft),routes:num(resources.routes),facilities:num(resources.facilities)},brand:{name:str(brand.name,s.company||"Airline Company",32),tagline:str(brand.tagline,"",60),primary:colour(brand.primary,"#2468b2"),secondary:colour(brand.secondary,"#ffffff"),accent:colour(brand.accent,"#e4a63a"),logo:pick(brand.logo,["monogram","wing","globe","star"],"monogram")}};
}
function encode(state){const clean=validate(state);if(!clean)throw new TypeError("Invalid game state");return JSON.stringify({version:VERSION,savedAt:new Date().toISOString(),state:clean})}
function decode(raw){if(!raw)return null;let p;try{p=JSON.parse(raw)}catch(_){return null}if(p&&p.version===undefined)return validate(p);if(!p||![1,VERSION].includes(p.version))return null;return validate(p.state)}
global.AirlineSave={version:VERSION,encode,decode};
})(window);

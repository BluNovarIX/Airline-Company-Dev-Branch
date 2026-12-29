(function(global){
  "use strict";
  // Fictional manufacturers and aircraft. Performance and prices are game-balancing estimates.
  global.AircraftCatalog=[
    {id:"av-70",releaseYear:1948,manufacturer:"AeroVanta",name:"AV-70",type:"Regional turboprop",seats:70,range:1600,cost:24500000,run:1700,leaseMonthly:125000},
    {id:"ma-100",releaseYear:1965,manufacturer:"Meridian Aircraft",name:"MA-100",type:"Regional jet",seats:100,range:2700,cost:46500000,run:2900,leaseMonthly:235000},
    {id:"na-180",releaseYear:1980,manufacturer:"Northstar Aviation",name:"NA-180",type:"Narrow-body",seats:180,range:6100,cost:89500000,run:5100,leaseMonthly:445000},
    {id:"av-220",releaseYear:1995,manufacturer:"AeroVanta",name:"AV-220",type:"High-capacity narrow-body",seats:220,range:5400,cost:104000000,run:5900,leaseMonthly:520000},
    {id:"ma-290",releaseYear:2005,manufacturer:"Meridian Aircraft",name:"MA-290",type:"Long-haul wide-body",seats:290,range:12000,cost:255000000,run:12500,leaseMonthly:1275000},
    {id:"na-350",releaseYear:2015,manufacturer:"Northstar Aviation",name:"NA-350",type:"Large wide-body",seats:350,range:15000,cost:315000000,run:15800,leaseMonthly:1575000}
,
    {"id":"av-90","releaseYear":1955,"manufacturer":"AeroVanta","name":"AV-90","type":"Regional turboprop","seats":90,"range":2100,"cost":31500000,"run":2050,"leaseMonthly":160000},
    {"id":"ma-130","releaseYear":1972,"manufacturer":"Meridian Aircraft","name":"MA-130","type":"Short-haul jet","seats":130,"range":3400,"cost":58500000,"run":3450,"leaseMonthly":295000},
    {"id":"ns-150","releaseYear":1988,"manufacturer":"Northstar Aviation","name":"NS-150","type":"Efficient narrow-body","seats":150,"range":4800,"cost":76500000,"run":4350,"leaseMonthly":385000},
    {"id":"av-260","releaseYear":2000,"manufacturer":"AeroVanta","name":"AV-260","type":"Long-range narrow-body","seats":260,"range":7200,"cost":142000000,"run":7600,"leaseMonthly":710000},
    {"id":"ma-330","releaseYear":2010,"manufacturer":"Meridian Aircraft","name":"MA-330","type":"Medium wide-body","seats":330,"range":10500,"cost":225000000,"run":11300,"leaseMonthly":1125000},
    {"id":"ns-410","releaseYear":2022,"manufacturer":"Northstar Aviation","name":"NS-410","type":"Ultra-long-range wide-body","seats":410,"range":16500,"cost":385000000,"run":18500,"leaseMonthly":1925000}
  ].sort((a,b)=>a.releaseYear-b.releaseYear);
})(window);

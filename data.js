const raw=[
[0,"911 GT3","992",2022,"Blue","#387ac1","Factory Fresh · 199/250","HCT22","Mainline"],
[1,"911 GT3","992",2022,"Flat black","#272727","Factory Fresh · 199/250","HCX85","Mainline"],
[2,"911 GT3","992",2023,"Red","#d32631","HW Exotics · 177/250","HKH97","Mainline"],
[3,"911 GT3","992",2023,"White","#f7f7f7","HW Exotics · Kroger exclusive","HKL49","Exclusive"],
[4,"911 GT3","992",2023,"Blue / #60","#1576b8","Car Culture: Speed Machines","HKC44","Premium"],
[5,"911 GT3","992",2023,"Black / #60","#242424","Car Culture: Speed Machines · 0/5","HKC45","Chase"],
[6,"911 GT3","992",2025,"Black / #5","#272727","HW Race Day · 74/250","HYX17","Mainline"],
[7,"911 GT3","992",2025,"Green","#479a40","Collector Edition · Mail-in","JCB40","Collector Edition"],
[8,"911 GT3","992",2026,"Yellow","#f7c81e","Silver Series: Euro Style 6-pack","BL034","Multipack"],
[9,"911 GT3 R — Rexy","992",2024,"Green / #80","#65c83c","Car Culture: Race Day · 1/5","HRV72","Premium"],
[10,"911 GT3 R — Roxy","992",2024,"Pink / #80","#ed78a4","Car Culture: Race Day · Chase","HRV96","Chase"],
[11,"911 GT3 R","992",2025,"Light blue","#7bc7ef","Car Culture: Circuit Legends","JBK65","Premium"],
[12,"911 GT3 R — Rexy","992",2026,"Green / #80","#65c83c","Team Transport · Fleet Flyer","JHX98","Premium"],
[13,"911 GT3 R","992",2026,"Metallic gold","#d6ac43","Car Culture: Deutschland Design","JKF45","Chase"],
[14,"911 GT3 R — Derpy","992",2026,"Blue / purple","#4666c8","San Diego Comic-Con · KPop Demon Hunters","JTG62","Exclusive"],
[15,"911 GT3 Cup","996",1999,"Purple","#6d4699","First Editions · Casting reference","—","Mainline"],
[16,"911 GT3 RS","997",2011,"Blue-grey","#7c9eab","Mainline · 36/244","—","Mainline"],
[17,"911 GT3 RS","991",2019,"Spectraflame purple","#763bb6","Factory Fresh · 2019 Super Treasure Hunt","FYG05","Super Treasure Hunt"],
[18,"911 GT3 RS","992",2026,"White","#f1f1f1","Pop Culture: Gran Turismo","JHW82","Premium"]
];
const cars=raw.map(([id,name,gen,year,colour,hex,series,code,type])=>({id,name,gen,year,colour,hex,series,code,type,family:name.includes("GT3 R —")||name==="911 GT3 R"?"GT3 R":name.includes("GT3 RS")?"GT3 RS":name.includes("Cup")?"GT3 Cup":"GT3"}));
const imageSources={"0":"https://allegro.pl/oferta/hot-wheels-2022-porsche-911-gt3-hct22-12307635776","1":"https://www.rihappy.com.br/hot-wheels---porsche-911-gt3---hcx85-1002734029/p","2":"https://rozetka.com.ua/ua/430028438/p430028438/","3":"https://www.ebay.com/itm/157506922812","4":"https://agrmodels.uk/products/hot-wheels-speed-machines-2023-porsche-911-gt3-blue","5":"https://www.ricardo.ch/de/a/hot-wheels-porsche-911-gt3-chase-2023-1331526970/","6":"https://hobbycars.co.uk/products/hot-wheels-porsche-911-gt3-black-short-card-damaged-hw-race-day-74-250-copy-1","7":"https://www.ebay.com/itm/146693247186","8":"https://www.storegan.it/en/vehicles-and-radio-controlled/844794-hot-wheels-silver-series-die-cast-vehicle-6-pack-1-64-euro-style-mattel-0194735359875.html","9":"https://www.ubuy.co.in/product/MENSSCOJ6-hot-wheels-hrv72-car-culture-race-day-lexi-porsche-911-gt3-r-992-vehicle-toy-minicar-3-years-old-green?srsltid=AfmBOop6MgNOcvEPEp6epHhR9ZLCku8uJoLVz9ypUEQx8U_THbl_K7Ni","10":"https://rozetka.com.ua/ua/466738044/p466738044/","11":"https://www.loshotwheels.com/products/hot-wheels-1-64-porsche-911-gt3-r-992-car-culture-circuit-legends-jbk65","12":"https://thepeppystore.in/products/hot-wheels-premium-imported-car-culture-team-transport-porsche-911-gt3-r-992-with-fleet-flyer-1-64-diecast-model-car-set","13":"https://www.ebay.com/itm/237086212864","14":"https://www.autoevolution.com/news/hot-wheels-san-diego-comic-con-releases-are-about-kpop-demon-hunters-stranger-things-and-top-gun-271899.html","15":"https://wheelcollectors.com/products/porsche-911-gt3-cup-912-hot-wheels-1999","16":"https://99diecast.com/products/hot-wheels-porsche-911-gt3-rs-mainline-2011-36-244","17":"https://www.ebay.com/itm/157672219438","18":"https://www.einszu64.de/products/hot-wheels-2026-pre-order-pop-culture-2022-porsche-911-gt3-rs-gran-turismo-jhw82"};

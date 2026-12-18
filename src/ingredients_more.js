/* Ingrediente noi (prețurile reale vin din prices.json) */
I('brocoli','Broccoli congelat','g',14.64,'',LF,'e',34,2.8,7);
I('conopida','Conopidă','g',11.99,'',LF,'e',25,1.9,5);
I('telina','Țelină (rădăcină)','g',4.99,'',LF,'e',42,1.5,9);
I('vinete','Vinete','g',11.99,'',LF,'e',25,1,6);
I('sfecla','Sfeclă roșie','g',2.49,'',LF,'e',43,1.6,10);
I('mazare','Mazăre congelată','g',8.87,'',LF,'e',77,5,14);
I('fasolev','Fasole verde congelată','g',8.87,'',LF,'e',31,1.8,7);
I('somon','Somon (file congelat)','g',87.96,'fish',CP,'e',200,20,0);
I('macrou','Macrou în sos de roșii (conservă)','g',41.1,'fish',CP,'e',160,15,3);
I('cartofid','Cartofi dulci','g',8.99,'',LF,'e',86,1.6,20);
I('ricotta','Ricotta','g',35.96,'dairy',LO,'e',174,11,3);
I('iaurtn','Iaurt natur slab (0,1%)','g',4.93,'dairy',LO,'e',40,4,5.5);
I('tocpui','Carne tocată de pui','g',23.98,'meat',CP,'e',150,18,0);
I('chia','Semințe de chia','g',51.96,'',CM,'e',486,17,42);
I('dovleacs','Semințe de dovleac','g',59.9,'',CM,'e',559,30,11);
I('migdale','Migdale','g',79.95,'nuts',CM,'e',579,21,22);
I('lamaie','Lămâie','g',7.99,'',LF,'e',29,1.1,9);
I('praz','Praz','g',15.98,'',LF,'e',61,1.5,14);
I('rucola','Rucola','g',39.92,'',LF,'e',25,2.6,3.7);
I('pere','Pere','g',5.99,'',LF,'e',57,0.4,15);
I('capsuni','Căpșuni congelate','g',18.65,'',LF,'e',32,0.7,8);
var PK_MORE={brocoli:[450,120],conopida:[800,7],telina:[500,21],vinete:[350,7],sfecla:[500,21],mazare:[450,120],fasolev:[450,120],somon:[250,120],macrou:[170,4],cartofid:[500,21],ricotta:[250,5],iaurtn:[140,5],tocpui:[500,2,1],chia:[250,365],dovleacs:[100,180],migdale:[200,180],lamaie:[300,14],praz:[500,14],rucola:[125,4],pere:[300,10],capsuni:[750,180]};
/* Nutrienți suplimentari la 100 g (la bucată pentru avocado, ouă, iceberg): [sodiu mg, grăsimi saturate g, fibre g, zaharuri g] */
var NUT={ovaz:[2,1.2,10,1],lapte:[44,2.3,0,4.8],laptev:[40,0.3,0.5,0.5],banana:[1,0.1,2.6,12],mar:[1,0,2.4,10],kiwi:[3,0,3,9],portocale:[0,0,2.4,9],
avocado:[10,3.2,9,1],oua:[70,1.6,0,0.3],paine:[450,0.3,3,3],paineint:[430,0.4,7,3],telemea:[1300,12,0,1],branzavaci:[300,2,0,3],iaurtg:[45,1.5,0,4],smantana:[35,7,0,3.5],
rosii:[5,0,1.2,2.6],castraveti:[2,0,0.5,1.7],ardei:[4,0.1,2,4.2],iceberg:[80,0.1,6,6],ceapa:[4,0,1.7,4.2],usturoi:[17,0.1,2.1,1],cartofi:[6,0,2.2,0.8],morcovi:[69,0,2.8,4.7],
varza:[18,0,2.5,3.2],dovlecei:[8,0.1,1,2.5],spanac:[70,0.1,2.4,0.4],ciuperci:[5,0.1,1,2],orez:[5,0.6,3.5,0.5],paste:[6,0.3,3,3],pastefg:[8,0.4,2,2],malai:[3,0.3,2.5,0.6],
fasole:[250,0.1,5.5,1],linte:[6,0.4,11,2],nut:[250,0.2,5,3],pui:[70,0.5,0,0],pulpe:[90,1.6,0,0],tocata:[70,6,0,0],peste:[50,1,0,0],ton:[300,0.3,0,0],ulei:[0,7,0,0],
passata:[60,0.1,3,6],tofu:[10,1,1,0.5],nuci:[2,6,6.7,2.6],varzam:[800,0,2.5,1.5],spata:[70,6,0,0],clementine:[1,0,1.7,9],kaki:[1,0,3.6,13],
brocoli:[30,0.1,2.6,1.7],conopida:[30,0,2,1.9],telina:[100,0.1,1.8,1.6],vinete:[2,0,3,3.5],sfecla:[78,0,2.8,6.8],mazare:[5,0.1,5,5.7],fasolev:[6,0,3.4,3.3],
somon:[60,2.5,0,0],macrou:[400,3,0,2],cartofid:[55,0,3,4.2],ricotta:[84,5,0,0.3],iaurtn:[50,0.1,0,5.5],tocpui:[70,2.5,0,0],chia:[16,3.3,34,0],dovleacs:[9,8.7,6,1.4],
migdale:[1,3.8,12.5,4.4],lamaie:[2,0,2.8,2.5],praz:[20,0,1.8,3.9],rucola:[27,0.1,1.6,2.1],pere:[1,0,3.1,9.8],capsuni:[1,0,2,4.9]};

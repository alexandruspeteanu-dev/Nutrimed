/* Ingrediente pentru bucătării (prețurile reale vin din prices.json) */
I('soia','Sos de soia','ml',29.93,'gluten',CM,'e',60,8,5);
I('ghimbir','Ghimbir proaspăt','g',16.99,'',LF,'e',80,1.8,18);
I('cocos','Lapte de cocos light','ml',11.74,'',CM,'e',70,0.6,2);
I('taitei','Tăiței chow mein (uscați)','g',21.96,'gluten',CM,'e',360,11,70);
I('tortilla','Tortilla integrală','buc',0.7,'gluten',CM,'e',175,5,29);
I('mozzarella','Mozzarella light','g',35.92,'dairy',LO,'e',165,20,1);
I('masline','Măsline','g',22.33,'',CM,'e',145,1,4);
I('creveti','Creveți','g',49.95,'fish',CP,'e',85,18,0);
I('humus','Humus','g',27.96,'',LO,'e',230,7,14);
I('ananas','Ananas','g',9.99,'',LF,'e',50,0.5,13);
I('porumb','Porumb fiert','g',19.98,'',LF,'e',96,3.4,21);
I('burger','Carne tocată pentru burgeri (vită)','g',32.58,'meat',CP,'e',230,17,0);
I('chilid','Sos chili dulce','ml',17.13,'',CM,'e',220,0.5,55);
var PK_CUIS={soia:[150,365],ghimbir:[100,14],cocos:[425,3],taitei:[250,365],tortilla:[6,10],mozzarella:[125,5],masline:[210,30],creveti:[200,2],humus:[250,6],ananas:[800,5],porumb:[400,5],burger:[500,3],chilid:[700,90]};
Object.keys(PK_CUIS).forEach(function(k){PK_MORE[k]=PK_CUIS[k];});
var NUT_CUIS={soia:[5500,0,0,0.5],ghimbir:[13,0.2,2,1.7],cocos:[15,6,0,1.5],taitei:[10,0.5,3,2],tortilla:[330,1,4,2],mozzarella:[400,6,0,1],masline:[1500,2,3,0.5],creveti:[200,0.2,0,0],humus:[380,2,5,0.5],ananas:[1,0,1.4,10],porumb:[15,0.3,2.4,4.5],burger:[90,7,0,0],chilid:[1000,0,0.5,45]};
Object.keys(NUT_CUIS).forEach(function(k){NUT[k]=NUT_CUIS[k];});
I('curmale','Curmale deshidratate','g',32.45,'',CM,'e',280,2.5,75);
PK_MORE.curmale=[200,180];NUT.curmale=[2,0,7,63];
/* Ingrediente noi: carne și altele (prețuri Lidl) */
I('curcan','Piept de curcan','g',63.31,'meat',CP,'c',110,24,0);
I('curcant','Carne tocată de curcan','g',31.98,'meat',CP,'c',160,19,0);
I('cotlet','Cotlet de porc fără os','g',19.9,'meat pork',CP,'c',160,21,0);
I('ceafa','Ceafă de porc fără os','g',23.9,'meat pork',CP,'c',230,18,0);
I('musch','Mușchiuleț de porc','g',39.9,'meat pork',CP,'c',120,22,0);
I('ficat','Ficat de pui','g',16.38,'meat',CP,'c',120,19,1);
I('pulpede','Pulpe de pui dezosate','g',23.9,'meat',CP,'c',150,18,0);
I('aripi','Aripioare de pui','g',32.52,'meat',CP,'c',215,18,0);
I('basmati','Orez basmati','g',11.99,'',CM,'c',350,8,77);
I('fenicul','Fenicul','g',9.99,'',LF,'c',31,1.2,7);
I('cascaval','Cașcaval','g',38.3,'dairy',LO,'c',330,25,1);
var PK_C2={curcan:[450,3],curcant:[500,2],cotlet:[500,3],ceafa:[500,3],musch:[500,3],ficat:[500,2],pulpede:[500,3],aripi:[750,60],basmati:[1000,365],fenicul:[300,7],cascaval:[300,20]};
Object.keys(PK_C2).forEach(function(k){PK_MORE[k]=PK_C2[k];});
var NUT_C2={curcan:[60,0.5,0,0],curcant:[75,4,0,0],cotlet:[60,2,0,0],ceafa:[65,7,0,0],musch:[55,1,0,0],ficat:[80,1.5,0,0],pulpede:[85,3,0,0],aripi:[80,5,0,0],basmati:[5,0.1,1,0],fenicul:[52,0,3,4],cascaval:[700,17,0,0.5]};
Object.keys(NUT_C2).forEach(function(k){NUT[k]=NUT_C2[k];});

/* Adăugate pentru rețeta omavocaprese (27.12.2026). Prețuri estimate până la următoarea citire din magazine. */
I('rosiicherry','Roșii cherry','g',20,'',LF,'e',34,1.3,5.6);
I('mozzmini','Mini mozzarella','g',48,'dairy',LO,'e',227,16.5,0.8);
I('balsamic','Oțet balsamic','ml',25,'',CM,'e',125,0.7,25.8);
var PK_C3={rosiicherry:[250,5],mozzmini:[125,5],balsamic:[500,365]};
Object.keys(PK_C3).forEach(function(k){PK_MORE[k]=PK_C3[k];});
var NUT_C3={rosiicherry:[2.5,0,1.2,4.8],mozzmini:[240,11.7,0,0.7],balsamic:[27,0,0.5,19.1]};
Object.keys(NUT_C3).forEach(function(k){NUT[k]=NUT_C3[k];});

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

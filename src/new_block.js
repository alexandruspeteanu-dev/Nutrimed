/* Ingrediente: preț în lei pe kg, litru sau bucată; valori nutriționale la 100 g/ml (la bucată pentru "buc"). */
var ING={};
function I(id,n,u,p,f,c,src,k,pr,cb){ING[id]={n:n,u:u,p:p,f:f?f.split(' '):[],c:c,src:src.charAt(0),plus:src.indexOf('p')>0,thu:src.indexOf('t')>0,k:k,pr:pr,cb:cb};}
I('ovaz','Fulgi de ovăz','g',11.98,'gluten',CM,'o',370,13,60);
I('lapte','Lapte','ml',5.55,'dairy',LO,'o',46,3.4,4.8);
I('laptev','Lapte vegetal','ml',12,'',LO,'e',40,2,4);
I('banana','Banane','g',8,'',LF,'e',89,1.1,23);
I('mar','Mere','g',6,'',LF,'e',52,0.3,14);
I('kiwi','Kiwi','g',9.99,'',LF,'c',61,1.1,15);
I('portocale','Portocale','g',4.29,'',LF,'c',47,0.9,12);
I('avocado','Avocado','buc',3.99,'',LF,'ct',240,3,12);
I('oua','Ouă','buc',1.4,'egg',LO,'e',80,6.5,0.5);
I('paine','Pâine','g',14.98,'gluten',CM,'o',250,8,48);
I('paineint','Pâine integrală','g',12,'gluten',CM,'e',250,9,42);
I('telemea','Telemea','g',38,'dairy',LO,'e',270,17,1);
I('branzavaci','Brânză de vaci','g',19,'dairy',LO,'e',100,12,3);
I('iaurtg','Iaurt grecesc','g',11.29,'dairy',LO,'o',130,6,4);
I('smantana','Smântână','g',20,'dairy',LO,'e',205,2.5,3.5);
I('rosii','Roșii','g',12,'',LF,'e',18,0.9,3.9);
I('castraveti','Castraveți','g',7.63,'',LF,'o',15,0.7,3.6);
I('ardei','Ardei gras','g',14,'',LF,'e',31,1,6);
I('iceberg','Salată iceberg','buc',5.49,'',LF,'c',75,5,15);
I('ceapa','Ceapă','g',1.79,'',LF,'c',40,1.1,9);
I('usturoi','Usturoi','g',12.99,'',LF,'cpt',149,6.4,33);
I('cartofi','Cartofi','g',1.99,'',LF,'c',77,2,17);
I('morcovi','Morcovi','g',2.29,'',LF,'c',41,0.9,10);
I('varza','Varză','g',3.5,'',LF,'e',25,1.3,6);
I('dovlecei','Dovlecei','g',9,'',LF,'e',17,1.2,3.1);
I('spanac','Spanac congelat','g',14,'',LF,'e',25,3,3);
I('ciuperci','Ciuperci','g',16.49,'',LF,'o',22,3.1,3.3);
I('orez','Orez brun','g',11,'',CM,'e',350,7.5,72);
I('paste','Paste făinoase','g',7.58,'gluten',CM,'a',350,12,70);
I('pastefg','Paste fără gluten','g',24,'',CM,'e',350,7,75);
I('malai','Mălai','g',5,'',CM,'e',360,8,76);
I('fasole','Fasole boabe la conservă','g',10,'',CM,'e',95,6.5,16);
I('linte','Linte','g',12,'',CM,'e',350,25,60);
I('nut','Năut la conservă','g',11,'',CM,'e',130,7.5,20);
I('pui','Piept de pui','g',26.9,'meat',CP,'c',120,23,0);
I('pulpe','Pulpe de pui','g',13.9,'meat',CP,'ct',125,16,0);
I('tocata','Carne tocată (porc/vită)','g',19.9,'meat pork',CP,'c',250,17,0);
I('peste','Păstrăv eviscerat','g',32.9,'fish',CP,'ct',100,15,0);
I('ton','Ton la conservă','g',26.81,'fish',CP,'a',100,22,0);
I('ulei','Ulei','ml',7.99,'',CM,'o',820,0,0);
I('passata','Pastă de roșii','g',9,'',CM,'e',30,1.5,6);
I('tofu','Tofu','g',35,'',CM,'e',125,13,2);
I('nuci','Nuci','g',60,'nuts',CM,'e',650,15,14);
I('varzam','Varză murată','g',7,'',CM,'e',20,1,4);
I('spata','Spată de porc fără os','g',12.9,'meat pork',CP,'cp',250,17,0);
I('clementine','Clementine','g',6.51,'',LF,'c',47,0.9,12);
I('kaki','Kaki','g',9.99,'',LF,'ct',70,0.6,19);

/* Rețete: o porție = o persoană. */
var RECIPES=[],RBY={};
function r(id,name,meals,min,ing,steps){
  RECIPES.push({id:id,name:name,meals:meals,min:min,steps:steps.split('|'),
    ing:ing.split(',').map(function(x){var a=x.split(':');return {id:a[0],q:parseFloat(a[1])};})});
}
r('ovazbv','Ovăz cu brânză de vaci și mere','b',8,'ovaz:40,lapte:150,branzavaci:100,mar:80','Încălzește laptele și fierbe ovăzul 4-5 minute.|Lasă să se răcorească puțin și amestecă brânza de vaci.|Adaugă mărul tăiat cubulețe.');
r('omspan','Omletă cu spanac și telemea','b',12,'oua:2,spanac:100,telemea:30,ulei:5,paineint:40','Călește spanacul dezghețat în ulei 3 minute.|Bate ouăle, toarnă-le peste spanac și adaugă telemeaua mărunțită.|Gătește 3-4 minute și servește cu pâine integrală.');
r('ochiuri','Ochiuri cu salată de roșii și castraveți','b',10,'oua:2,rosii:100,castraveti:80,ulei:5','Prăjește ouăle în ulei.|Taie roșiile și castraveții și condimentează cu sare.|Servește ochiurile lângă salată.');
r('iaurtgn','Iaurt grecesc cu ovăz, kiwi și nuci','b',5,'iaurtg:150,ovaz:30,kiwi:80,nuci:10','Pune iaurtul într-un bol.|Adaugă ovăzul și lasă 5 minute să se înmoaie.|Pune deasupra kiwi feliat și nucile sparte.');
r('bvfructe','Brânză de vaci cu portocală și nuci','b',5,'branzavaci:150,portocale:120,nuci:10','Pune brânza de vaci în bol.|Curăță portocala și taie-o bucăți.|Adaugă fructele și nucile sparte.');
r('tofuscr','Tofu scramble cu spanac și ardei','b',15,'tofu:150,spanac:80,ardei:50,ceapa:30,ulei:5','Sfărâmă tofu cu furculița.|Călește ceapa și ardeiul în ulei 3 minute.|Adaugă tofu și spanacul dezghețat și gătește 5 minute, cu sare și piper.');
r('ovazv','Terci de ovăz cu mere, nuci și lapte vegetal','b',10,'ovaz:50,laptev:200,mar:100,nuci:10','Taie mărul cubulețe.|Fierbe ovăzul în laptele vegetal 5 minute.|Adaugă mărul și nucile sparte.');
r('avoou','Ouă cu avocado și salată de roșii','b',10,'oua:2,avocado:0.5,castraveti:80,rosii:60','Fierbe ouăle 8 minute și curăță-le.|Taie avocado, roșiile și castraveții.|Servește totul împreună, cu sare și piper.');
r('tmalaiv','Terci de mălai cu lapte vegetal și banană','b',12,'malai:40,laptev:200,banana:80','Încălzește laptele vegetal.|Adaugă mălaiul în ploaie și amestecă 5-6 minute.|Servește cu banană feliată.');
r('fructe','Salată de fructe cu nuci','b',8,'portocale:150,kiwi:80,mar:100,nuci:20','Curăță și taie fructele.|Amestecă-le într-un bol.|Presară nucile sparte.');

r('puilegume','Piept de pui cu legume la tigaie și orez brun','l',35,'pui:150,orez:50,ardei:80,dovlecei:100,ceapa:30,ulei:10','Fierbe orezul brun 25 de minute.|Taie puiul fâșii și rumenește-l în ulei 6-8 minute.|Adaugă legumele tăiate și gătește 8 minute; servește cu orezul.');
r('puisalata','Salată cu piept de pui și năut','ld',25,'pui:120,nut:100,iceberg:0.25,rosii:100,castraveti:80,ulei:10','Fierbe sau prăjește puiul 8-10 minute și taie-l fâșii.|Taie salata, roșiile și castraveții.|Amestecă totul cu năutul scurs, ulei și sare.');
r('pulpe','Pulpe de pui la cuptor cu legume','ld',55,'pulpe:250,cartofi:120,ceapa:40,morcovi:60,usturoi:5,ulei:10','Taie legumele bucăți mari.|Așază pulpele peste legume în tavă, cu ulei, sare și usturoi.|Coace la 200 de grade 40-45 de minute.');
r('chiftele','Chiftele la cuptor cu salată de roșii și castraveți','l',40,'tocata:120,ceapa:30,oua:0.5,paine:20,rosii:100,castraveti:100,ulei:5','Amestecă carnea cu ceapa rasă, oul și pâinea înmuiată; formează chiftele.|Coace-le pe hârtie de copt 20 de minute la 200 de grade.|Servește cu salată de roșii și castraveți.');
r('linteou','Linte cu legume și ou fiert','ld',35,'linte:50,morcovi:40,ceapa:50,usturoi:5,ulei:10,oua:1','Fierbe lintea cu morcovul tăiat 25 de minute.|Călește ceapa în ulei și adaug-o peste linte, cu usturoiul.|Servește cu un ou fiert tăiat felii.');
r('lintev','Linte cu spanac și legume','ld',35,'linte:50,morcovi:40,ceapa:50,spanac:80,usturoi:5,ulei:10','Fierbe lintea cu morcovul 20 de minute.|Călește ceapa în ulei, adaugă spanacul și usturoiul.|Amestecă totul și mai fierbe 5 minute.');
r('nutspanac','Năut cu spanac și roșii','ld',25,'nut:150,spanac:150,ceapa:40,usturoi:5,passata:50,ulei:10','Călește ceapa și usturoiul în ulei.|Adaugă spanacul dezghețat și pasta de roșii.|Pune năutul scurs și fierbe 10 minute.');
r('tofu','Tofu la tigaie cu legume și orez brun','ld',40,'tofu:150,ardei:80,dovlecei:100,ciuperci:80,orez:40,ulei:10','Fierbe orezul brun 25 de minute.|Rumenește tofu tăiat cuburi în ulei.|Adaugă legumele tăiate și gătește 8 minute; servește cu orez.');
r('salatton','Salată de ton cu fasole și legume','ld',10,'ton:100,fasole:100,rosii:100,castraveti:80,ceapa:20,ulei:10','Scurge tonul și fasolea.|Taie roșiile, castraveții și ceapa.|Amestecă totul cu ulei și sare.');
r('peste','Păstrăv la cuptor cu dovlecei și cartofi','ld',45,'peste:200,cartofi:120,dovlecei:100,ulei:15,usturoi:3','Taie cartofii felii și coace-i 15 minute la 200 de grade, cu ulei.|Spală păstrăvul, condimentează-l cu sare și usturoi pisat; așază-l în tavă cu dovleceii tăiați.|Mai coace 25 de minute, până se rumenește.');
r('varzapui','Varză călită cu pui','ld',40,'varza:200,pui:120,ceapa:40,passata:30,ulei:10','Taie varza fideluță și puiul cuburi.|Rumenește puiul cu ceapa în ulei.|Adaugă varza și pasta de roșii și fierbe 25 de minute, amestecând.');
r('omlegume','Omletă cu legume și ciuperci','d',15,'oua:3,ardei:60,ciuperci:80,ceapa:30,spanac:50,ulei:10','Călește ceapa, ardeiul și ciupercile în ulei 5 minute.|Adaugă spanacul dezghețat.|Toarnă ouăle bătute și gătește 4 minute, la foc mic.');
r('bvlegume','Salată cu brânză de vaci și legume','d',10,'branzavaci:150,rosii:100,castraveti:100,ardei:60,ulei:5,paineint:40','Taie legumele cubulețe.|Amestecă-le cu brânza de vaci, ulei și sare.|Servește cu pâine integrală.');
r('supapui','Supă de pui cu legume','ld',45,'pulpe:200,morcovi:60,ceapa:30,dovlecei:60','Fierbe pulpele cu ceapa și morcovul 30 de minute.|Adaugă dovleceii tăiați cubulețe.|Fierbe încă 10 minute și scoate carnea de pe os.');
r('ciorba','Ciorbă de legume cu linte','ld',35,'morcovi:60,cartofi:60,ceapa:40,ardei:50,linte:40,passata:15,ulei:5','Taie legumele cubulețe și înăbușă ceapa în ulei.|Adaugă legumele, lintea și apă; fierbe 25 de minute.|Pune pasta de roșii și mai fierbe 5 minute.');
r('fasole','Fasole bătută cu ceapă și varză murată','ld',15,'fasole:150,ceapa:50,usturoi:5,ulei:15,varzam:80','Scurge fasolea și pasat-o cu furculița.|Călește ceapa în ulei și adaug-o peste fasole, cu usturoiul pisat.|Servește cu varză murată.');
r('tocdov','Dovlecei cu carne tocată și orez brun','l',40,'tocata:100,dovlecei:200,orez:40,ceapa:40,passata:60,ulei:10','Fierbe orezul brun 25 de minute.|Rumenește carnea cu ceapa în ulei.|Adaugă dovleceii cubulețe și pasta de roșii; fierbe 20 de minute și servește cu orez.');
r('tocpui','Tocăniță de pui cu ciuperci și ardei','ld',40,'pulpe:200,ciuperci:100,ardei:60,ceapa:40,passata:40,smantana:20,ulei:5','Rumenește pulpele în ulei 8 minute.|Adaugă ceapa, ardeiul și ciupercile și gătește 5 minute.|Pune pasta de roșii și puțină apă; fierbe 25 de minute și adaugă smântâna la final.');
r('ghiveci','Ghiveci de legume la cuptor cu telemea și ou','ld',50,'cartofi:100,dovlecei:100,ardei:80,morcovi:50,rosii:100,ceapa:40,ulei:10,telemea:30,oua:1','Taie legumele cubulețe și amestecă-le în tavă cu ulei, sare și puțină apă.|Coace 35 de minute la 190 de grade.|Sparge oul deasupra, adaugă telemeaua și mai coace 7 minute.');
r('pastepui','Paste cu pui și spanac','ld',25,'paste:60,pui:100,spanac:100,usturoi:3,ulei:10','Fierbe pastele în apă cu sare.|Rumenește puiul tăiat cuburi în ulei 8 minute, adaugă usturoiul și spanacul dezghețat.|Amestecă cu pastele.');
r('pastepuifg','Paste fără gluten cu pui și spanac','ld',25,'pastefg:60,pui:100,spanac:100,usturoi:3,ulei:10','Fierbe pastele fără gluten conform instrucțiunilor de pe pachet.|Rumenește puiul tăiat cuburi în ulei 8 minute, adaugă usturoiul și spanacul dezghețat.|Amestecă cu pastele.');
r('salatanut','Salată de năut și tofu cu legume','d',10,'nut:100,tofu:100,castraveti:100,rosii:100,ulei:10','Scurge năutul și taie tofu cuburi.|Taie roșiile și castraveții.|Amestecă totul cu ulei, sare și piper.');
r('chili','Chili de fasole cu carne tocată','ld',35,'tocata:80,fasole:150,passata:80,ceapa:40,ardei:50,ulei:5','Rumenește carnea cu ceapa în ulei.|Adaugă ardeiul tăiat, pasta de roșii și fasolea scursă.|Fierbe 20 de minute, cu sare, piper și boia.');

r('clatite','Clătite proteice cu ovăz și brânză de vaci','b',15,'ovaz:40,oua:1,branzavaci:100,banana:60,ulei:3','Mixează ovăzul, oul, brânza de vaci și jumătate din banană până obții un aluat omogen.|Încinge o tigaie unsă cu puțin ulei și toarnă mici porții de aluat.|Rumenește 2-3 minute pe fiecare parte și servește cu restul bananei feliate.');
r('shakshuka','Shakshuka cu ouă, ardei și spanac','b',20,'oua:2,passata:80,ardei:60,ceapa:30,spanac:50,ulei:5,paineint:30','Călește ceapa și ardeiul tăiat în ulei 5 minute.|Adaugă pasta de roșii, spanacul dezghețat și puțină apă; fierbe 8 minute.|Fă două adâncituri, sparge ouăle în ele și gătește sub capac 5 minute; servește cu pâine integrală.');
r('briosaou','Brioșe cu ouă, spanac și telemea','bd',25,'oua:3,spanac:60,telemea:30,ardei:30','Amestecă ouăle bătute cu spanacul dezghețat și stors, ardeiul tăiat mărunt și telemeaua mărunțită.|Toarnă compoziția în forme de brioșe.|Coace 18 minute la 190 de grade.');
r('overnight','Ovăz peste noapte cu iaurt grecesc și clementine','b',5,'ovaz:40,iaurtg:120,lapte:80,clementine:100,nuci:8','Amestecă ovăzul cu iaurtul și laptele într-un borcan.|Lasă la frigider peste noapte.|Dimineața adaugă clementinele curățate și nucile sparte.');
r('bowlpui','Bowl cu pui, orez brun și avocado','l',35,'pui:130,orez:50,avocado:0.5,castraveti:80,rosii:60,ulei:5','Fierbe orezul brun 25 de minute.|Rumenește puiul tăiat fâșii în ulei 7-8 minute.|Pune în bol orezul, puiul, avocado, roșiile și castraveții tăiați.');
r('tonyaurt','Salată de ton cu iaurt grecesc și castraveți','ld',10,'ton:80,iaurtg:60,castraveti:100,ceapa:15,paineint:40','Scurge tonul și amestecă-l cu iaurtul grecesc.|Adaugă castraveții tăiați cubulețe și ceapa mărunțită.|Condimentează cu sare și piper și servește cu pâine integrală.');
r('chiftepui','Chifteluțe de pui cu legume la cuptor','ld',40,'pui:140,oua:0.5,ovaz:15,ceapa:30,morcovi:60,dovlecei:100,cartofi:100,ulei:5','Taie puiul în bucăți mici și mixează-l cu oul, ovăzul și ceapa rasă; formează chifteluțe.|Taie legumele bucăți mari și amestecă-le cu ulei și sare.|Coace totul într-o tavă 25 de minute la 200 de grade.');
r('supacrema','Supă cremă de dovlecei cu iaurt și ou fiert','ld',30,'dovlecei:200,cartofi:60,ceapa:30,iaurtg:40,oua:1,ulei:5','Călește ceapa în ulei, adaugă dovleceii și cartoful cubulețe și apă cât să acopere.|Fierbe 15 minute și mixează cu un blender.|Servește cu iaurt grecesc și un ou fiert tăiat.');
r('puiumplut','Piept de pui umplut cu spanac și telemea','ld',40,'pui:170,spanac:80,telemea:30,usturoi:3,ulei:5,rosii:100,castraveti:80','Fă o buzunar în piept de pui cu un cuțit.|Umple-l cu spanac dezghețat și stors, telemea și usturoi, apoi închide-l cu scobitori.|Rumenește în ulei 4 minute pe fiecare parte și coace 15 minute la 190 de grade; servește cu salată de roșii și castraveți.');
r('frittata','Frittata cu legume și ciuperci','d',20,'oua:3,ciuperci:80,ardei:50,ceapa:30,telemea:20,ulei:5','Călește ceapa, ardeiul și ciupercile în ulei 6 minute.|Toarnă ouăle bătute cu telemeaua mărunțită.|Gătește sub capac, la foc mic, 8 minute, până se prinde.');
r('ciupumpl','Ciuperci umplute cu brânză de vaci','ld',30,'ciuperci:180,branzavaci:100,usturoi:3,oua:0.5,rosii:100','Scoate picioarele ciupercilor și toacă-le mărunt.|Amestecă-le cu brânza de vaci, oul și usturoiul pisat și umple pălăriile.|Coace 20 de minute la 190 de grade; servește cu roșii.');
r('spatacapu','Spată de porc la cuptor cu varză călită','l',60,'spata:140,varza:200,ceapa:30,morcovi:40,ulei:5','Condimentează carnea cu sare, piper și usturoi (dacă ai) și coace-o 40 de minute la 190 de grade.|Cât se coace, înăbușă varza tăiată fideluță cu ceapa și morcovul rași în ulei, 20 de minute.|Servește carnea feliată cu varza.');
r('bowlnut','Bowl cu năut, tofu și legume','ld',25,'nut:120,tofu:80,ardei:60,castraveti:80,ulei:8','Scurge năutul și rumenește-l în ulei 8 minute, apoi adaugă tofu cuburi încă 5 minute.|Taie ardeiul și castraveții.|Pune totul într-un bol și condimentează cu sare și piper.');
r('puiiaurt','Pui marinat în iaurt cu salată','ld',35,'pulpe:200,iaurtg:40,usturoi:3,rosii:100,castraveti:80,ulei:5','Amestecă pulpele cu iaurtul, usturoiul pisat și sare; lasă 15 minute.|Rumenește la tigaie, sub capac, 25 de minute, întorcând o dată.|Servește cu salată de roșii și castraveți.');
r('dovleceiump','Dovlecei umpluți cu carne și orez','l',50,'dovlecei:200,tocata:90,orez:30,ceapa:30,passata:40,ulei:5','Taie dovleceii în două pe lungime și scobește miezul.|Amestecă carnea cu orezul crud, ceapa și miezul tocat; umple dovleceii.|Coace 35 de minute la 190 de grade cu pasta de roșii și puțină apă în tavă.');
RECIPES.forEach(function(x){RBY[x.id]=x;});


# Generează src/recipes_prem.js și src/i18n_prem.js (rețete premium)
import json,os
D=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','src')+'/'
# ingrediente: id, ro, pt, en, preț lei/kg, flags, cat, kcal, prot, carb, pachet g, zile, congelabil, NUT[na,sf,fi,su]
ING=[
('antricot','Antricot de vită (file)','Contrafilé de vaca (bife)','Beef ribeye steak',115,'meat','CP',190,21,0,250,90,1,[60,4,0,0]),
('muschivita','Mușchi de vită','Filé mignon bovino','Beef tenderloin',175,'meat','CP',150,21,0,200,90,1,[55,2,0,0]),
('tonsteak','Steak de ton (congelat)','Posta de atum (congelada)','Tuna steak (frozen)',105,'fish','CP',130,25,0,250,120,1,[45,0.5,0,0]),
('rata','Piept de rață','Peito de pato','Duck breast',79,'meat','CP',210,19,0,350,90,1,[70,3,0,0]),
('somonaf','Somon afumat','Salmão defumado','Smoked salmon',145,'fish','CP',180,22,0,100,21,1,[1100,1.5,0,0]),
('prosciutto','Șuncă crudă (prosciutto)','Presunto cru (prosciutto)','Cured ham (prosciutto)',130,'meat pork','CP',230,26,0,80,21,1,[2200,4,0,0]),
('afine','Fructe de pădure congelate','Frutas vermelhas congeladas','Frozen mixed berries',38,'','LF',45,0.9,9,300,180,1,[2,0,3,5]),
('biban','File de biban de mare (congelat)','Filé de robalo (congelado)','Sea bass fillet (frozen)',85,'fish','CP',100,19,0,300,120,1,[75,0.6,0,0]),
]
# rețete: id, ro, pt, en, minute, cuisină, ingrediente, [(ro,pt,en)...] pași
R=[
('pantricotcartofi',('Antricot de vită la tigaie cu cartofi la cuptor și broccoli','Bife de contrafilé na frigideira com batatas assadas e brócolis','Pan-seared ribeye with oven potatoes and broccoli'),40,'ro',
 'antricot:200,cartofi:200,brocoli:150,ulei:10,usturoi:5',[
 ('Încinge cuptorul la 200 de grade.','Preaqueça o forno a 200 graus.','Heat the oven to 200 degrees C.'),
 ('Taie cartofii felii groase, amestecă-i cu jumătate din ulei, sare și piper și coace-i 25 de minute.','Corte as batatas em fatias grossas, misture com metade do óleo, sal e pimenta e asse por 25 minutos.','Cut the potatoes into thick slices, toss with half of the oil, salt and pepper and roast for 25 minutes.'),
 ('Scoate carnea din frigider cu 20 de minute înainte și usucă-o cu un prosop de hârtie.','Tire a carne da geladeira 20 minutos antes e seque com papel toalha.','Take the meat out of the fridge 20 minutes ahead and pat it dry with a paper towel.'),
 ('Încinge bine tigaia cu restul de ulei și rumenește antricotul 3 minute pe fiecare parte pentru o friptură medie.','Aqueça bem a frigideira com o restante do óleo e doure o contrafilé por 3 minutos de cada lado para um ponto médio.','Heat the pan well with the rest of the oil and sear the steak 3 minutes per side for medium.'),
 ('Adaugă usturoiul zdrobit în ultimul minut și lasă carnea să se odihnească 5 minute înainte de tăiat.','Acrescente o alho amassado no último minuto e deixe a carne descansar 5 minutos antes de cortar.','Add the crushed garlic in the last minute and let the meat rest 5 minutes before slicing.'),
 ('Fierbe broccoliul 4 minute în apă cu sare și servește totul împreună.','Cozinhe o brócolis por 4 minutos em água com sal e sirva tudo junto.','Boil the broccoli 4 minutes in salted water and serve everything together.')]),
('pantricotciuperci',('Antricot cu ciuperci și piure de cartofi dulci','Contrafilé com cogumelos e purê de batata-doce','Ribeye with mushrooms and sweet potato mash'),40,'med',
 'antricot:200,ciuperci:150,cartofid:200,ulei:10,usturoi:5',[
 ('Curăță cartofii dulci, taie-i cuburi și fierbe-i 15 minute în apă cu sare.','Descasque as batatas-doces, corte em cubos e cozinhe por 15 minutos em água com sal.','Peel the sweet potatoes, cut into cubes and boil 15 minutes in salted water.'),
 ('Scurge-i și pisează-i cu o lingură de apă de la fiert, sare și piper.','Escorra e amasse com uma colher da água do cozimento, sal e pimenta.','Drain and mash with a spoon of the cooking water, salt and pepper.'),
 ('Sărează carnea și rumenește-o în jumătate din ulei, 3 minute pe fiecare parte, apoi lasă-o să se odihnească 5 minute.','Tempere a carne com sal e doure em metade do óleo, 3 minutos de cada lado, depois deixe descansar 5 minutos.','Salt the meat and sear it in half of the oil, 3 minutes per side, then let it rest 5 minutes.'),
 ('În aceeași tigaie călește ciupercile feliate cu restul de ulei și usturoiul 6 minute, până se rumenesc.','Na mesma frigideira refogue os cogumelos fatiados com o restante do óleo e o alho por 6 minutos, até dourar.','In the same pan fry the sliced mushrooms with the rest of the oil and the garlic for 6 minutes until browned.'),
 ('Taie antricotul felii și servește-l cu ciupercile și piureul.','Corte o contrafilé em fatias e sirva com os cogumelos e o purê.','Slice the steak and serve it with the mushrooms and the mash.')]),
('pfriptura',('Friptură de vită la cuptor cu legume rădăcinoase','Assado de vaca no forno com legumes de raiz','Oven-roasted beef with root vegetables'),55,'ro',
 'antricot:200,morcovi:100,telina:100,cartofi:150,ceapa:40,ulei:10',[
 ('Încinge cuptorul la 200 de grade.','Preaqueça o forno a 200 graus.','Heat the oven to 200 degrees C.'),
 ('Taie morcovii, țelina, cartofii și ceapa bucăți mari și amestecă-le cu jumătate din ulei, sare și piper.','Corte as cenouras, o aipo-rábano, as batatas e a cebola em pedaços grandes e misture com metade do óleo, sal e pimenta.','Cut the carrots, celeriac, potatoes and onion into large pieces and toss with half of the oil, salt and pepper.'),
 ('Pune legumele în tavă și coace-le 20 de minute.','Coloque os legumes na assadeira e asse por 20 minutos.','Put the vegetables in a tray and roast them for 20 minutes.'),
 ('Rumenește carnea 2 minute pe fiecare parte într-o tigaie cu restul de ulei, apoi pune-o pe legume.','Doure a carne por 2 minutos de cada lado em uma frigideira com o restante do óleo e coloque sobre os legumes.','Sear the meat 2 minutes per side in a pan with the rest of the oil, then put it on top of the vegetables.'),
 ('Coace încă 15 minute, apoi lasă friptura 5 minute înainte să o tai felii.','Asse por mais 15 minutos e deixe o assado descansar 5 minutos antes de fatiar.','Roast for another 15 minutes, then let the beef rest 5 minutes before slicing.')]),
('pmuschipiure',('Mușchi de vită cu piure de conopidă și fasole verde','Filé mignon com purê de couve-flor e vagem','Beef tenderloin with cauliflower mash and green beans'),40,'med',
 'muschivita:160,conopida:250,fasolev:150,ulei:10,usturoi:5',[
 ('Împarte conopida în buchete și fierbe-o 12 minute în apă cu sare.','Divida a couve-flor em floretes e cozinhe por 12 minutos em água com sal.','Divide the cauliflower into florets and boil it 12 minutes in salted water.'),
 ('Scurge conopida și mixeaz-o cu o lingură de ulei, usturoiul, sare și piper până devine piure.','Escorra a couve-flor e bata com uma colher de óleo, o alho, sal e pimenta até virar purê.','Drain the cauliflower and blend it with a spoon of oil, the garlic, salt and pepper into a mash.'),
 ('Fierbe fasolea verde 6 minute în apă cu sare.','Cozinhe a vagem por 6 minutos em água com sal.','Boil the green beans 6 minutes in salted water.'),
 ('Sărează mușchiul și rumenește-l în restul de ulei 3 minute pe fiecare parte.','Tempere o filé com sal e doure no restante do óleo por 3 minutos de cada lado.','Salt the tenderloin and sear it in the remaining oil 3 minutes per side.'),
 ('Lasă carnea 5 minute, taie-o medalioane și servește-o cu piureul și fasolea.','Deixe a carne descansar 5 minutos, corte em medalhões e sirva com o purê e a vagem.','Rest the meat 5 minutes, cut into medallions and serve with the mash and beans.')]),
('ptonrucola',('Steak de ton la tigaie cu salată de rucola și avocado','Posta de atum na frigideira com salada de rúcula e abacate','Seared tuna steak with rocket and avocado salad'),20,'med',
 'tonsteak:180,rucola:60,avocado:0.5,rosii:100,lamaie:15,ulei:8,paineint:40',[
 ('Dezgheață tonul în frigider și usucă-l bine cu un prosop de hârtie.','Descongele o atum na geladeira e seque bem com papel toalha.','Thaw the tuna in the fridge and pat it dry with a paper towel.'),
 ('Taie roșiile și avocado, amestecă-le cu rucola, jumătate din zeama de lămâie, o lingură de ulei, sare și piper.','Corte os tomates e o abacate, misture com a rúcula, metade do suco de limão, uma colher de óleo, sal e pimenta.','Cut the tomatoes and avocado, toss them with the rocket, half of the lemon juice, a spoon of oil, salt and pepper.'),
 ('Încinge foarte bine restul de ulei într-o tigaie și sotează tonul 1,5 minute pe fiecare parte, să rămână roz în mijloc.','Aqueça muito bem o restante do óleo em uma frigideira e sele o atum por 1,5 minuto de cada lado, para ficar rosado no meio.','Heat the rest of the oil in a pan until very hot and sear the tuna 1.5 minutes per side so it stays pink in the middle.'),
 ('Taie tonul felii, stropește-l cu restul de lămâie și servește-l peste salată, cu pâinea integrală.','Corte o atum em fatias, regue com o restante do limão e sirva sobre a salada, com o pão integral.','Slice the tuna, drizzle it with the remaining lemon and serve over the salad with the wholegrain bread.')]),
('ptonorez',('Steak de ton cu orez basmati și legume în stil asiatic','Posta de atum com arroz basmati e legumes ao estilo asiático','Tuna steak with basmati rice and Asian-style vegetables'),25,'as',
 'tonsteak:180,basmati:60,brocoli:150,soia:15,ghimbir:5,ulei:8,usturoi:5',[
 ('Fierbe orezul basmati 12 minute în apă cu sare, apoi scurge-l.','Cozinhe o arroz basmati por 12 minutos em água com sal e escorra.','Boil the basmati rice 12 minutes in salted water, then drain.'),
 ('Marinează tonul 10 minute cu jumătate din sosul de soia și ghimbirul ras.','Marine o atum por 10 minutos com metade do molho de soja e o gengibre ralado.','Marinate the tuna 10 minutes with half of the soy sauce and the grated ginger.'),
 ('Sotează broccoliul și usturoiul 5 minute în jumătate din ulei, apoi adaugă restul de sos de soia.','Salteie o brócolis e o alho por 5 minutos em metade do óleo e acrescente o restante do molho de soja.','Stir-fry the broccoli and garlic 5 minutes in half of the oil, then add the rest of the soy sauce.'),
 ('Rumenește tonul în restul de ulei 1,5 minute pe fiecare parte.','Doure o atum no restante do óleo por 1,5 minuto de cada lado.','Sear the tuna in the remaining oil 1.5 minutes per side.'),
 ('Taie tonul felii și servește-l cu orezul și legumele.','Corte o atum em fatias e sirva com o arroz e os legumes.','Slice the tuna and serve with the rice and vegetables.')]),
('pratasuc',('Piept de rață cu sos de portocale și piure de țelină','Peito de pato com molho de laranja e purê de aipo-rábano','Duck breast with orange sauce and celeriac mash'),40,'med',
 'rata:175,portocale:150,telina:250,cartofi:80,ulei:5',[
 ('Curăță țelina și cartofii, taie-i cuburi și fierbe-i 20 de minute în apă cu sare.','Descasque o aipo-rábano e as batatas, corte em cubos e cozinhe por 20 minutos em água com sal.','Peel the celeriac and potatoes, cut into cubes and boil 20 minutes in salted water.'),
 ('Scurge-le și pisează-le cu puțină apă de la fiert, sare și piper.','Escorra e amasse com um pouco da água do cozimento, sal e pimenta.','Drain and mash with a little of the cooking water, salt and pepper.'),
 ('Crestează pielea pieptului de rață în pătrățele și pune-l cu pielea în jos într-o tigaie rece.','Faça cortes em quadradinhos na pele do peito de pato e coloque-o com a pele para baixo em uma frigideira fria.','Score the duck skin in a crosshatch and place it skin-side down in a cold pan.'),
 ('Pornește focul mic și gătește 8 minute, până pielea devine crocantă, apoi întoarce-l și mai gătește 4 minute.','Ligue o fogo baixo e cozinhe por 8 minutos, até a pele ficar crocante, depois vire e cozinhe mais 4 minutos.','Turn on low heat and cook 8 minutes until the skin is crisp, then flip and cook 4 more minutes.'),
 ('Scoate carnea și lasă-o 5 minute. Toarnă grăsimea din tigaie, adaugă sucul de la o portocală și fierbe 3 minute.','Retire a carne e deixe descansar 5 minutos. Despeje a gordura da frigideira, acrescente o suco de uma laranja e cozinhe por 3 minutos.','Remove the meat and rest it 5 minutes. Pour off the fat, add the juice of one orange and simmer 3 minutes.'),
 ('Taie rața felii, toarnă sosul peste ea și servește cu piureul și felii de portocală.','Corte o pato em fatias, regue com o molho e sirva com o purê e fatias de laranja.','Slice the duck, pour the sauce over it and serve with the mash and orange slices.')]),
('pbibancuptor',('Biban de mare la cuptor cu cartofi și fenicul','Robalo no forno com batatas e funcho','Oven-baked sea bass with potatoes and fennel'),40,'med',
 'biban:200,cartofi:200,fenicul:150,lamaie:20,ulei:10,masline:15',[
 ('Încinge cuptorul la 200 de grade.','Preaqueça o forno a 200 graus.','Heat the oven to 200 degrees C.'),
 ('Taie cartofii felii subțiri și feniculul felii, amestecă-le cu jumătate din ulei, sare și piper și coace 20 de minute.','Corte as batatas em fatias finas e o funcho em fatias, misture com metade do óleo, sal e pimenta e asse por 20 minutos.','Slice the potatoes thinly and the fennel into wedges, toss with half of the oil, salt and pepper and roast 20 minutes.'),
 ('Dezgheață fileul, usucă-l și condimentează-l cu sare, piper și zeamă de lămâie.','Descongele o filé, seque e tempere com sal, pimenta e suco de limão.','Thaw the fillet, pat it dry and season with salt, pepper and lemon juice.'),
 ('Pune peștele peste legume, adaugă măslinele și restul de ulei și coace 12 minute.','Coloque o peixe sobre os legumes, acrescente as azeitonas e o restante do óleo e asse por 12 minutos.','Put the fish on the vegetables, add the olives and the rest of the oil and bake 12 minutes.'),
 ('Servește cu felii de lămâie.','Sirva com fatias de limão.','Serve with lemon slices.')]),
('pvitamedalioane',('Medalioane de vită cu piure de cartofi și salată de varză','Medalhões de vaca com purê de batatas e salada de repolho','Beef medallions with mashed potatoes and cabbage salad'),35,'ro',
 'muschivita:160,cartofi:250,varza:150,morcovi:50,lamaie:15,ulei:10',[
 ('Curăță cartofii, taie-i cuburi și fierbe-i 15 minute în apă cu sare.','Descasque as batatas, corte em cubos e cozinhe por 15 minutos em água com sal.','Peel the potatoes, cut into cubes and boil 15 minutes in salted water.'),
 ('Scurge-i și pisează-i cu puțin lapte sau apă de la fiert, sare și piper.','Escorra e amasse com um pouco de leite ou da água do cozimento, sal e pimenta.','Drain and mash with a little milk or cooking water, salt and pepper.'),
 ('Rade varza și morcovul subțire și amestecă-le cu zeama de lămâie, o lingură de ulei și sare.','Rale o repolho e a cenoura finos e misture com o suco de limão, uma colher de óleo e sal.','Finely shred the cabbage and carrot and toss with the lemon juice, a spoon of oil and salt.'),
 ('Taie mușchiul medalioane groase de 3 cm și rumenește-le în restul de ulei 3 minute pe fiecare parte.','Corte o filé em medalhões grossos de 3 cm e doure no restante do óleo por 3 minutos de cada lado.','Cut the tenderloin into 3 cm thick medallions and sear them in the remaining oil 3 minutes per side.'),
 ('Lasă medalioanele 5 minute și servește-le cu piureul și salata.','Deixe os medalhões descansarem 5 minutos e sirva com o purê e a salada.','Rest the medallions 5 minutes and serve with the mash and the salad.')]),
]

RB=[
('pbsomonavocado',('Pâine integrală cu somon afumat, avocado și ou poșat','Pão integral com salmão defumado, abacate e ovo poché','Wholegrain toast with smoked salmon, avocado and poached egg'),15,'med',
 'paineint:60,somonaf:70,avocado:0.5,oua:1,lamaie:10',[
 ('Pisează avocado cu o furculiță, adaugă zeamă de lămâie, sare și piper.','Amasse o abacate com um garfo, acrescente suco de limão, sal e pimenta.','Mash the avocado with a fork and add lemon juice, salt and pepper.'),
 ('Prăjește feliile de pâine integrală.','Torre as fatias de pão integral.','Toast the slices of wholegrain bread.'),
 ('Fierbe apă cu puțină sare, amestec-o în cerc și toarnă oul în mijloc. Gătește-l 3 minute și scoate-l cu o lingură cu găuri.','Ferva água com um pouco de sal, mexa em círculo e coloque o ovo no meio. Cozinhe por 3 minutos e retire com uma escumadeira.','Boil water with a little salt, stir it in a circle and slide the egg into the middle. Cook it 3 minutes and lift it out with a slotted spoon.'),
 ('Întinde avocado pe pâine, adaugă somonul afumat și oul poșat deasupra.','Espalhe o abacate no pão, acrescente o salmão defumado e o ovo poché por cima.','Spread the avocado on the bread and top with the smoked salmon and the poached egg.')]),
('pbomletasomon',('Omletă cu somon afumat, spanac și ricotta','Omelete com salmão defumado, espinafre e ricota','Omelette with smoked salmon, spinach and ricotta'),12,'med',
 'oua:3,somonaf:60,spanac:80,ricotta:40,ulei:5,paineint:40',[
 ('Încălzește uleiul într-o tigaie și călește spanacul dezghețat 3 minute, apoi scoate-l.','Aqueça o óleo em uma frigideira e refogue o espinafre descongelado por 3 minutos, depois retire.','Heat the oil in a pan and cook the thawed spinach 3 minutes, then take it out.'),
 ('Bate ouăle cu sare și piper și toarnă-le în tigaie. Gătește la foc mic 3 minute.','Bata os ovos com sal e pimenta e coloque na frigideira. Cozinhe em fogo baixo por 3 minutos.','Beat the eggs with salt and pepper and pour them into the pan. Cook on low heat 3 minutes.'),
 ('Adaugă pe jumătate din omletă spanacul, ricotta și somonul afumat, apoi îndoaie-o.','Acrescente em metade da omelete o espinafre, a ricota e o salmão defumado e dobre.','Put the spinach, ricotta and smoked salmon on half of the omelette, then fold it.'),
 ('Servește cu pâinea integrală.','Sirva com o pão integral.','Serve with the wholegrain bread.')]),
('pbprosciutto',('Toast cu avocado, prosciutto și ou ochi','Torrada com abacate, presunto cru e ovo frito','Avocado toast with prosciutto and fried egg'),12,'med',
 'paineint:60,avocado:0.5,prosciutto:40,oua:2,ulei:5,rosii:60',[
 ('Prăjește pâinea și pisează avocado cu sare și piper.','Torre o pão e amasse o abacate com sal e pimenta.','Toast the bread and mash the avocado with salt and pepper.'),
 ('Prăjește ouăle în ulei, 2-3 minute, să rămână gălbenușul moale.','Frite os ovos no óleo por 2 a 3 minutos, deixando a gema mole.','Fry the eggs in the oil 2-3 minutes so the yolk stays soft.'),
 ('Întinde avocado pe pâine, adaugă prosciutto, roșiile felii și ouăle.','Espalhe o abacate no pão e acrescente o presunto cru, os tomates fatiados e os ovos.','Spread the avocado on the bread and add the prosciutto, the sliced tomatoes and the eggs.')]),
('pbiaurtpadure',('Bol de iaurt grecesc cu fructe de pădure, migdale și nuci','Tigela de iogurte grego com frutas vermelhas, amêndoas e nozes','Greek yogurt bowl with berries, almonds and walnuts'),5,'med',
 'iaurtg:200,afine:100,migdale:20,nuci:15,ovaz:30',[
 ('Dezgheață fructele de pădure 10 minute la temperatura camerei.','Descongele as frutas vermelhas por 10 minutos em temperatura ambiente.','Thaw the berries 10 minutes at room temperature.'),
 ('Pune iaurtul într-un bol și adaugă ovăzul.','Coloque o iogurte em uma tigela e acrescente a aveia.','Put the yogurt in a bowl and add the oats.'),
 ('Adaugă fructele de pădure, migdalele și nucile sparte.','Acrescente as frutas vermelhas, as amêndoas e as nozes quebradas.','Add the berries, the almonds and the chopped walnuts.')]),
('pbomletacreveti',('Omletă cu creveți, avocado și ceapă verde','Omelete com camarão, abacate e cebolinha','Omelette with shrimp, avocado and spring onion'),15,'med',
 'oua:3,creveti:80,avocado:0.4,ceapa:20,ulei:6,paineint:40',[
 ('Dezgheață creveții și usucă-i cu un prosop de hârtie.','Descongele os camarões e seque com papel toalha.','Thaw the shrimp and pat them dry with a paper towel.'),
 ('Căliște ceapa tocată și creveții în ulei 3 minute, cu sare și piper.','Refogue a cebola picada e os camarões no óleo por 3 minutos, com sal e pimenta.','Fry the chopped onion and the shrimp in the oil 3 minutes, with salt and pepper.'),
 ('Toarnă ouăle bătute peste creveți și gătește la foc mic 3 minute.','Coloque os ovos batidos sobre os camarões e cozinhe em fogo baixo por 3 minutos.','Pour the beaten eggs over the shrimp and cook on low heat 3 minutes.'),
 ('Servește omleta cu avocado feliat și pâinea integrală.','Sirva a omelete com abacate fatiado e o pão integral.','Serve the omelette with sliced avocado and the wholegrain bread.')]),
]
ROMAP={}
js=['/* Rețete premium (prețuri estimate) — generat de gen/prem.py */']
for (i,ro,pt,en,pr,fl,cat,k,p,c,pk,zl,fr,nut) in ING:
    js.append("I('%s','%s','g',%s,'%s',%s,'e',%s,%s,%s);"%(i,ro,pr,fl,cat,k,p,c))
    js.append("PK_MORE.%s=[%s,%s%s];NUT.%s=[%s];"%(i,pk,zl,',1' if fr else '',i,','.join(str(x) for x in nut)))
for (rid,names,mn,cu,ing,steps) in R+RB:
    js.append("r('%s','%s','%s',%s,'%s','%s');"%(rid,names[0],'b' if rid in [x[0] for x in RB] else 'ld',mn,ing,'|'.join(s[0] for s in steps)))
    js.append("CU.%s='%s';"%(rid,cu))
open(D+'recipes_prem.js','w',encoding='utf-8').write('\n'.join(js)+'\n')
PT={};EN={}
for (i,ro,pt,en,*_) in ING: PT[ro]=pt;EN[ro]=en
for (rid,names,mn,cu,ing,steps) in R+RB:
    PT[names[0]]=names[1];EN[names[0]]=names[2]
    for s in steps: PT[s[0]]=s[1];EN[s[0]]=s[2]
out='(function(){\nvar P=%s;\nvar E=%s;\nObject.keys(P).forEach(function(k){if(typeof PT_DATA!==\'undefined\')PT_DATA[k]=P[k];if(typeof EN_DATA!==\'undefined\')EN_DATA[k]=E[k];});\n})();\n'%(json.dumps(PT,ensure_ascii=False,indent=0),json.dumps(EN,ensure_ascii=False,indent=0))
open(D+'i18n_prem.js','w',encoding='utf-8').write(out)
print(len(R),'rețete',len(ING),'ingrediente')

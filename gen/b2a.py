import sys;sys.path.insert(0,__import__('os').path.dirname(__import__('os').path.abspath(__file__)))
from lib import *
R=[
('gb2ouaridichi',('Ouă fierte cu ridichi și pâine de secară cu unt','Ovos cozidos com rabanetes e pão de centeio com manteiga','Boiled eggs with radishes and buttered rye bread'),12,'ro','oua:2,ridichi:80,painesecara:70,unt:8,verdeata:3',[
 ('Fierbe ouăle 9 minute în apă clocotită, apoi răcește-le sub apă rece și curăță-le.','Cozinhe os ovos por 9 minutos em água fervente, depois esfrie em água fria e descasque.','Boil the eggs for 9 minutes in simmering water, then cool them under cold water and peel.'),
 ('Unge pâinea cu unt și taie ridichile felii subțiri.','Espalhe manteiga no pão e corte os rabanetes em fatias finas.','Butter the bread and slice the radishes thinly.'),
 ('Servește ouăle tăiate cu ridichile, verdeața și sare.','Sirva os ovos cortados com os rabanetes, as ervas e sal.','Serve the halved eggs with the radishes, herbs and salt.')]),
('gb2omletaardei',('Omletă cu ardei copt și brânză de vaci','Omelete com pimentão assado e queijo fresco','Omelette with roasted pepper and fresh cheese'),12,'med','oua:3,ardeicopt:60,branzavaci:60,ulei:4,paineint:40',[
 ('Scurge ardeiul copt și taie-l fâșii.','Escorra o pimentão assado e corte em tiras.','Drain the roasted pepper and cut it into strips.'),
 ('Bate ouăle cu sare și piper și toarnă-le în ulei încins.','Bata os ovos com sal e pimenta e despeje no óleo quente.','Beat the eggs with salt and pepper and pour them into the hot oil.'),
 ('Adaugă ardeiul și brânza de vaci, îndoaie omleta și servește cu pâinea.','Acrescente o pimentão e o queijo fresco, dobre a omelete e sirva com o pão.','Add the pepper and fresh cheese, fold the omelette and serve with the bread.')]),
('gb2ouarosiiuscate',('Ouă la tigaie cu roșii uscate și mozzarella','Ovos na frigideira com tomates secos e mussarela','Pan eggs with sun-dried tomatoes and mozzarella'),12,'it','oua:2,rosiiuscate:25,mozzarella:50,paineint:40,verdeata:3',[
 ('Taie roșiile uscate fâșii și mozzarella cubulețe.','Corte os tomates secos em tiras e a mussarela em cubos.','Cut the sun-dried tomatoes into strips and dice the mozzarella.'),
 ('Încălzește roșiile uscate în tigaie 1 minut, cu puțin din uleiul lor.','Aqueça os tomates secos na frigideira por 1 minuto, com um pouco do óleo deles.','Warm the sun-dried tomatoes in the pan for 1 minute with a little of their oil.'),
 ('Sparge ouăle, adaugă mozzarella și gătește acoperit 4 minute.','Quebre os ovos, acrescente a mussarela e cozinhe tampado por 4 minutos.','Crack in the eggs, add the mozzarella and cook covered for 4 minutes.'),
 ('Presară verdeață și servește cu pâinea integrală.','Polvilhe ervas e sirva com o pão integral.','Sprinkle with herbs and serve with the wholegrain bread.')]),
('gb2frittatapraz',('Frittata cu cartofi și praz','Frittata de batata e alho-poró','Potato and leek frittata'),30,'it','oua:3,cartofi:150,praz:100,parmezan:10,ulei:6',[
 ('Fierbe cartofii feliați 6 minute și scurge-i.','Cozinhe as batatas fatiadas por 6 minutos e escorra.','Boil the sliced potatoes for 6 minutes and drain.'),
 ('Căliște prazul tăiat rondele în ulei 4 minute, apoi adaugă cartofii.','Refogue o alho-poró em rodelas no óleo por 4 minutos e acrescente as batatas.','Sauté the sliced leek in the oil for 4 minutes, then add the potatoes.'),
 ('Toarnă ouăle bătute cu parmezan și gătește la foc mic 8 minute, acoperit.','Despeje os ovos batidos com parmesão e cozinhe em fogo baixo por 8 minutos, tampado.','Pour in the eggs beaten with Parmesan and cook on low heat for 8 minutes, covered.')]),
('gb2scrambledciuperci',('Ouă scrambled cu ciuperci și verdeață pe pâine de secară','Ovos mexidos com cogumelos e ervas no pão de centeio','Scrambled eggs with mushrooms and herbs on rye bread'),12,'fr','oua:3,ciuperci:100,painesecara:60,unt:8,verdeata:3',[
 ('Taie ciupercile felii și rumenește-le în jumătate din unt 5 minute.','Corte os cogumelos em fatias e doure em metade da manteiga por 5 minutos.','Slice the mushrooms and brown them in half of the butter for 5 minutes.'),
 ('Adaugă restul de unt și ouăle bătute și amestecă la foc mic până se închag cremos.','Acrescente o restante da manteiga e os ovos batidos e mexa em fogo baixo até ficar cremoso.','Add the rest of the butter and the beaten eggs and stir on low heat until creamy.'),
 ('Servește pe pâine de secară prăjită, cu verdeață.','Sirva sobre o pão de centeio torrado, com ervas.','Serve on toasted rye bread with herbs.')]),
('gb2sandvissunca',('Sandviș cu șuncă de curcan, muștar și castraveți murați','Sanduíche de presunto de peru com mostarda e pepino em conserva','Turkey ham sandwich with mustard and pickles'),6,'ro','paineint:90,sunca:60,mustar:5,castravetimurati:40,rucola:20',[
 ('Unge pâinea cu muștar.','Espalhe mostarda no pão.','Spread the bread with mustard.'),
 ('Așază șunca, castraveții murați tăiați felii și rucola.','Disponha o presunto, os pepinos em conserva fatiados e a rúcula.','Layer the ham, sliced pickles and rocket.'),
 ('Închide sandvișul și taie-l în două.','Feche o sanduíche e corte ao meio.','Close the sandwich and cut it in half.')]),
('gb2tartinericotta',('Tartine cu ricotta, roșii uscate și rucola','Torradas com ricota, tomates secos e rúcula','Toasts with ricotta, sun-dried tomatoes and rocket'),8,'it','paineint:70,ricotta:100,rosiiuscate:20,rucola:20',[
 ('Prăjește feliile de pâine.','Torre as fatias de pão.','Toast the bread slices.'),
 ('Întinde ricotta pe fiecare felie.','Espalhe a ricota em cada fatia.','Spread ricotta on each slice.'),
 ('Adaugă roșiile uscate tăiate fâșii, rucola și piper.','Acrescente os tomates secos em tiras, a rúcula e pimenta.','Top with the sliced sun-dried tomatoes, rocket and pepper.')]),
('gb2cartofiou',('Salată caldă de cartofi cu ou și castraveți murați','Salada morna de batata com ovo e pepino em conserva','Warm potato salad with egg and pickles'),25,'ro','cartofi:200,oua:2,castravetimurati:40,iaurtn:50,mustar:5,verdeata:3',[
 ('Fierbe cartofii cu coajă 15 minute și ouăle 8 minute.','Cozinhe as batatas com casca por 15 minutos e os ovos por 8 minutos.','Boil the potatoes in their skins for 15 minutes and the eggs for 8 minutes.'),
 ('Curăță cartofii și ouăle și taie-le cubuleţe.','Descasque as batatas e os ovos e corte em cubos.','Peel the potatoes and eggs and dice them.'),
 ('Amestecă iaurtul cu muștarul, sare și piper și adaugă castraveții murați tăiați.','Misture o iogurte com a mostarda, sal e pimenta e acrescente os pepinos em conserva cortados.','Mix the yogurt with the mustard, salt and pepper and add the chopped pickles.'),
 ('Unește totul și servește cald, cu verdeață.','Junte tudo e sirva morno, com ervas.','Combine everything and serve warm with herbs.')]),
('gb2mamaligaciuperci',('Mămăligă cu ciuperci și ou ochi','Polenta com cogumelos e ovo frito','Polenta with mushrooms and fried egg'),25,'ro','malai:60,ciuperci:120,oua:1,ceapa:30,ulei:6,branzavaci:40',[
 ('Fierbe mălaiul în 250 ml de apă cu sare 10 minute, amestecând.','Cozinhe o fubá em 250 ml de água com sal por 10 minutos, mexendo.','Cook the cornmeal in 250 ml of salted water for 10 minutes, stirring.'),
 ('Călește ceapa și ciupercile tăiate în jumătate din ulei, 7 minute.','Refogue a cebola e os cogumelos cortados em metade do óleo por 7 minutos.','Fry the sliced onion and mushrooms in half of the oil for 7 minutes.'),
 ('Prăjește oul în restul de ulei.','Frite o ovo no restante do óleo.','Fry the egg in the remaining oil.'),
 ('Servește mămăliga cu ciupercile, oul și brânza de vaci.','Sirva a polenta com os cogumelos, o ovo e o queijo fresco.','Serve the polenta with the mushrooms, egg and fresh cheese.')]),
('gb2omletapraz',('Omletă cu praz și parmezan','Omelete com alho-poró e parmesão','Omelette with leek and Parmesan'),12,'fr','oua:3,praz:100,parmezan:15,ulei:4,paineint:40',[
 ('Taie prazul rondele subțiri și căliște-l în ulei 5 minute, până se înmoaie.','Corte o alho-poró em rodelas finas e refogue no óleo por 5 minutos, até amolecer.','Slice the leek thinly and sauté it in the oil for 5 minutes until soft.'),
 ('Toarnă ouăle bătute și presară jumătate din parmezan.','Despeje os ovos batidos e polvilhe metade do parmesão.','Pour in the beaten eggs and sprinkle with half of the Parmesan.'),
 ('Gătește 3 minute la foc mic, îndoaie omleta și presară restul de parmezan.','Cozinhe por 3 minutos em fogo baixo, dobre a omelete e polvilhe o restante do parmesão.','Cook 3 minutes on low heat, fold the omelette and sprinkle with the remaining Parmesan.')]),
('gb2ouacuptorfeta',('Ouă la cuptor cu ciuperci și feta','Ovos no forno com cogumelos e feta','Baked eggs with mushrooms and feta'),25,'med','oua:2,ciuperci:120,feta:30,ceapa:30,ulei:5',[
 ('Încinge cuptorul la 200 de grade.','Preaqueça o forno a 200 graus.','Heat the oven to 200 degrees C.'),
 ('Călește ciupercile cu ceapa în ulei 6 minute și pune-le într-un vas termorezistent.','Refogue os cogumelos com a cebola no óleo por 6 minutos e coloque em uma forma refratária.','Fry the mushrooms with the onion in the oil for 6 minutes and put them in an ovenproof dish.'),
 ('Sparge ouăle deasupra, adaugă feta mărunțită și coace 10 minute.','Quebre os ovos por cima, acrescente a feta esfarelada e asse por 10 minutos.','Crack the eggs on top, add the crumbled feta and bake for 10 minutes.')]),
('gb2cottageardei',('Pâine prăjită cu cottage, ardei copt și măsline','Torrada com cottage, pimentão assado e azeitonas','Toast with cottage cheese, roasted pepper and olives'),8,'med','paineint:70,cottage:120,ardeicopt:50,masline:15',[
 ('Prăjește pâinea și unge-o cu cottage.','Torre o pão e espalhe o cottage.','Toast the bread and spread it with cottage cheese.'),
 ('Taie ardeiul copt fâșii și măslinele rondele.','Corte o pimentão assado em tiras e as azeitonas em rodelas.','Cut the roasted pepper into strips and slice the olives.'),
 ('Așază ardeiul și măslinele deasupra și presară piper.','Disponha o pimentão e as azeitonas por cima e polvilhe pimenta.','Arrange the pepper and olives on top and sprinkle with pepper.')]),
('gb2hriscaou',('Bol de hrișcă cu ou, ciuperci și verdeață','Tigela de trigo-sarraceno com ovo, cogumelos e ervas','Buckwheat bowl with egg, mushrooms and herbs'),30,'ro','hrisca:60,oua:2,ciuperci:100,ulei:5,verdeata:5',[
 ('Fierbe hrișca în dublul volumului de apă cu sare 15 minute.','Cozinhe o trigo-sarraceno em duas vezes o volume de água com sal por 15 minutos.','Boil the buckwheat in twice its volume of salted water for 15 minutes.'),
 ('Călește ciupercile feliate în ulei 6 minute.','Refogue os cogumelos fatiados no óleo por 6 minutos.','Sauté the sliced mushrooms in the oil for 6 minutes.'),
 ('Prăjește ouăle ochiuri sau fierbe-le moi 6 minute.','Frite os ovos ou cozinhe por 6 minutos para ficarem moles.','Fry the eggs or soft-boil them for 6 minutes.'),
 ('Pune hrișca în bol, adaugă ciupercile și ouăle și presară verdeață.','Coloque o trigo-sarraceno na tigela, acrescente os cogumelos e os ovos e polvilhe ervas.','Put the buckwheat in a bowl, add the mushrooms and eggs and sprinkle with herbs.')]),
('gb2meilegume',('Bol de mei cu dovlecei, ou și brânză','Tigela de painço com abobrinha, ovo e queijo','Millet bowl with zucchini, egg and cheese'),30,'med','mei:60,dovlecei:120,oua:2,cascaval:20,ulei:5',[
 ('Fierbe meiul în dublul volumului de apă cu sare 15 minute.','Cozinhe o painço em duas vezes o volume de água com sal por 15 minutos.','Boil the millet in twice its volume of salted water for 15 minutes.'),
 ('Taie dovleceii cubulețe și căliște-i în ulei 5 minute.','Corte a abobrinha em cubos e refogue no óleo por 5 minutos.','Dice the zucchini and sauté in the oil for 5 minutes.'),
 ('Fierbe ouăle 8 minute și taie-le.','Cozinhe os ovos por 8 minutos e corte.','Boil the eggs for 8 minutes and slice them.'),
 ('Amestecă meiul cu dovleceii, ouăle și cașcavalul ras.','Misture o painço com a abobrinha, os ovos e o queijo ralado.','Mix the millet with the zucchini, eggs and grated cheese.')]),
('gb2fasoleardei',('Pâine cu fasole, ardei copt și verdeață','Pão com feijão, pimentão assado e ervas','Bread with beans, roasted pepper and herbs'),10,'ro','fasole:120,ardeicopt:50,paineint:70,ulei:4,verdeata:5,usturoi:3',[
 ('Pisează jumătate din fasole cu usturoiul și uleiul într-o pastă.','Amasse metade do feijão com o alho e o óleo até virar uma pasta.','Mash half of the beans with the garlic and oil into a paste.'),
 ('Prăjește pâinea și întinde pasta de fasole.','Torre o pão e espalhe a pasta de feijão.','Toast the bread and spread the bean paste.'),
 ('Adaugă fasolea rămasă, ardeiul copt și verdeața tocată.','Acrescente o feijão restante, o pimentão assado e as ervas picadas.','Top with the remaining beans, roasted pepper and chopped herbs.')]),
('gb2burritomic',('Burrito de mic dejun cu ou, fasole și avocado','Burrito de café da manhã com ovo, feijão e abacate','Breakfast burrito with egg, beans and avocado'),15,'mx','tortilla:1.5,oua:2,fasole:60,avocado:0.4,rosii:60,ulei:3',[
 ('Încălzește fasolea scursă cu un praf de piper, 3 minute.','Aqueça o feijão escorrido com uma pitada de pimenta por 3 minutos.','Heat the drained beans with a pinch of pepper for 3 minutes.'),
 ('Prepară ouăle scrambled în ulei, 2-3 minute.','Prepare os ovos mexidos no óleo por 2 a 3 minutos.','Make scrambled eggs in the oil, 2-3 minutes.'),
 ('Pune pe tortilla fasolea, ouăle, avocado și roșiile tăiate.','Coloque na tortilha o feijão, os ovos, o abacate e os tomates cortados.','Put the beans, eggs, avocado and chopped tomatoes on the tortillas.'),
 ('Rulează și încălzește 1 minut în tigaie.','Enrole e aqueça 1 minuto na frigideira.','Roll up and warm for 1 minute in the pan.')]),
('gb2clatitesarate',('Clătite sărate cu cașcaval și spanac','Panquecas salgadas com queijo e espinafre','Savoury pancakes with cheese and spinach'),25,'fr','fainaint:50,oua:1,lapte:130,spanac:60,cascaval:30,ulei:3',[
 ('Amestecă făina cu oul, laptele, sare și piper într-un aluat subțire.','Misture a farinha com o ovo, o leite, sal e pimenta em uma massa fina.','Whisk the flour with the egg, milk, salt and pepper into a thin batter.'),
 ('Adaugă spanacul dezghețat și stors.','Acrescente o espinafre descongelado e espremido.','Stir in the thawed and squeezed spinach.'),
 ('Coace clătite în ulei, 2 minute pe fiecare parte, presărând cașcavalul pe una dintre ele.','Cozinhe as panquecas no óleo, 2 minutos de cada lado, polvilhando o queijo em uma delas.','Cook the pancakes in the oil, 2 minutes per side, sprinkling the cheese on one of them.'),
 ('Îndoaie clătitele și servește cald.','Dobre as panquecas e sirva quente.','Fold the pancakes and serve warm.')]),
('gb2salataton',('Salată de ton cu ou și roșii pe pâine','Salada de atum com ovo e tomate no pão','Tuna salad with egg and tomato on bread'),10,'med','ton:70,oua:1,rosii:80,iaurtn:30,paineint:70,mustar:3',[
 ('Fierbe oul 8 minute, curăță-l și taie-l mărunt.','Cozinhe o ovo por 8 minutos, descasque e pique.','Boil the egg for 8 minutes, peel and chop it.'),
 ('Amestecă tonul scurs cu oul, iaurtul și muștarul.','Misture o atum escorrido com o ovo, o iogurte e a mostarda.','Mix the drained tuna with the egg, yogurt and mustard.'),
 ('Întinde salata pe pâine și acoperă cu roșii felii.','Espalhe a salada no pão e cubra com tomates fatiados.','Spread the salad on the bread and top with sliced tomatoes.')]),
('gb2meimar',('Terci de mei cu lapte, mere și scorțișoară','Mingau de painço com leite, maçã e canela','Millet porridge with milk, apple and cinnamon'),25,'ro','mei:60,lapte:250,mar:100,scortisoara:1,nuci:10',[
 ('Spală meiul și fierbe-l în lapte la foc mic 20 de minute, amestecând.','Lave o painço e cozinhe no leite em fogo baixo por 20 minutos, mexendo.','Rinse the millet and simmer it in the milk on low heat for 20 minutes, stirring.'),
 ('Rade mărul și adaugă-l în terci cu scorțișoara.','Rale a maçã e acrescente ao mingau com a canela.','Grate the apple and stir it into the porridge with the cinnamon.'),
 ('Servește cu nucile sparte deasupra.','Sirva com as nozes picadas por cima.','Serve with the chopped walnuts on top.')]),
('gb2ovazzmeura',('Terci de ovăz cu zmeură și fulgi de cocos','Mingau de aveia com framboesas e coco ralado','Oat porridge with raspberries and coconut flakes'),10,'med','ovaz:50,lapte:200,zmeura:80,cocosfulgi:10,miere:5',[
 ('Fierbe ovăzul în lapte 5 minute, amestecând.','Cozinhe a aveia no leite por 5 minutos, mexendo.','Cook the oats in the milk for 5 minutes, stirring.'),
 ('Dezgheață zmeura la temperatura camerei sau 30 de secunde la microunde.','Descongele as framboesas em temperatura ambiente ou 30 segundos no micro-ondas.','Thaw the raspberries at room temperature or 30 seconds in the microwave.'),
 ('Pune zmeura peste terci, adaugă fulgii de cocos și mierea.','Coloque as framboesas sobre o mingau e acrescente o coco ralado e o mel.','Top the porridge with the raspberries, coconut flakes and honey.')]),
('gb2chiacacaozmeura',('Budincă de chia cu cacao și zmeură','Pudim de chia com cacau e framboesas','Chocolate chia pudding with raspberries'),10,'med','chia:35,lapte:200,cacao:8,zmeura:80,miere:6,iaurtg:60',[
 ('Amestecă chia cu laptele, cacao și mierea.','Misture a chia com o leite, o cacau e o mel.','Whisk the chia with the milk, cocoa and honey.'),
 ('Lasă la frigider cel puțin 4 ore sau peste noapte.','Deixe na geladeira por pelo menos 4 horas ou durante a noite.','Refrigerate for at least 4 hours or overnight.'),
 ('Servește cu iaurtul grecesc și zmeura deasupra.','Sirva com o iogurte grego e as framboesas por cima.','Serve topped with the Greek yogurt and raspberries.')]),
('gb2iaurtmerisoare',('Iaurt grecesc cu merișoare uscate, nuci și miere','Iogurte grego com cranberries secas, nozes e mel','Greek yogurt with dried cranberries, walnuts and honey'),5,'med','iaurtg:200,merisoare:20,nuci:15,miere:6',[
 ('Pune iaurtul grecesc într-un bol.','Coloque o iogurte grego em uma tigela.','Put the Greek yogurt in a bowl.'),
 ('Adaugă merișoarele și nucile sparte.','Acrescente as cranberries e as nozes picadas.','Add the cranberries and chopped walnuts.'),
 ('Toarnă mierea deasupra și servește.','Regue com o mel e sirva.','Drizzle with the honey and serve.')]),
('gb2smoothiebowlzmeura',('Smoothie bowl cu zmeură, banană și granola','Smoothie bowl de framboesa, banana e granola','Raspberry banana smoothie bowl with granola'),8,'med','zmeura:100,banana:100,iaurtn:120,granola:30',[
 ('Mixează zmeura congelată, banana și iaurtul până obții o cremă groasă.','Bata as framboesas congeladas, a banana e o iogurte até obter um creme espesso.','Blend the frozen raspberries, banana and yogurt into a thick cream.'),
 ('Toarnă crema într-un bol.','Despeje o creme em uma tigela.','Pour the cream into a bowl.'),
 ('Adaugă granola deasupra și servește imediat.','Acrescente a granola por cima e sirva imediatamente.','Top with the granola and serve right away.')]),
('gb2laptebatut',('Lapte bătut cu musli și mere','Leitelho com muesli e maçã','Buttermilk with muesli and apple'),5,'ro','laptebatut:250,musli:50,mar:100',[
 ('Pune muslii într-un bol și toarnă laptele bătut.','Coloque o muesli em uma tigela e despeje o leitelho.','Put the muesli in a bowl and pour in the buttermilk.'),
 ('Rade mărul sau taie-l cubulețe.','Rale a maçã ou corte em cubos.','Grate or dice the apple.'),
 ('Amestecă și lasă 5 minute să se înmoaie.','Misture e deixe amolecer por 5 minutos.','Mix and leave 5 minutes to soften.')]),
('gb2clatitemascarpone',('Clătite cu mascarpone și zmeură','Panquecas com mascarpone e framboesas','Pancakes with mascarpone and raspberries'),25,'it','fainaint:45,oua:1,lapte:130,mascarpone:40,zmeura:80,miere:5',[
 ('Amestecă făina cu oul și laptele într-un aluat subțire.','Misture a farinha com o ovo e o leite em uma massa fina.','Whisk the flour with the egg and milk into a thin batter.'),
 ('Coace 3 clătite subțiri, 1-2 minute pe fiecare parte.','Cozinhe 3 panquecas finas, 1 a 2 minutos de cada lado.','Cook 3 thin pancakes, 1-2 minutes per side.'),
 ('Umple clătitele cu mascarpone, zmeura dezghețată și miere.','Recheie as panquecas com mascarpone, as framboesas descongeladas e mel.','Fill the pancakes with mascarpone, thawed raspberries and honey.')]),
('gb2tahinibanana',('Pâine cu tahini, banană și susan','Pão com tahine, banana e gergelim','Toast with tahini, banana and sesame'),5,'med','paineint:70,tahini:20,banana:100,susan:5',[
 ('Prăjește pâinea și întinde tahini pe ea.','Torre o pão e espalhe a tahine.','Toast the bread and spread it with tahini.'),
 ('Taie banana rondele și așază-le deasupra.','Corte a banana em rodelas e disponha por cima.','Slice the banana and arrange it on top.'),
 ('Presară semințele de susan.','Polvilhe as sementes de gergelim.','Sprinkle with the sesame seeds.')]),
]
emit_recipes('b2a',R)

import sys;sys.path.insert(0,__import__('os').path.dirname(__import__('os').path.abspath(__file__)))
from lib import *
R=[
('gb1quinoalapte',('Terci de quinoa cu lapte, mere și nuci','Mingau de quinoa com leite, maçã e nozes','Quinoa porridge with milk, apple and walnuts'),25,'med','quinoa:60,lapte:200,mar:100,nuci:10,miere:8',[
 ('Spală quinoa sub jet de apă rece și scurge-o.','Lave a quinoa em água corrente fria e escorra.','Rinse the quinoa under cold running water and drain.'),
 ('Fierbe quinoa în lapte la foc mic 15 minute, amestecând din când în când.','Cozinhe a quinoa no leite em fogo baixo por 15 minutos, mexendo de vez em quando.','Simmer the quinoa in the milk on low heat for 15 minutes, stirring now and then.'),
 ('Taie mărul cubulețe și pune-l în terci împreună cu mierea.','Corte a maçã em cubos e coloque no mingau junto com o mel.','Dice the apple and stir it into the porridge together with the honey.'),
 ('Servește cu nucile sparte deasupra.','Sirva com as nozes picadas por cima.','Serve with the chopped walnuts on top.')]),
('gb1hriscabanana',('Terci de hrișcă cu banană și semințe de floarea-soarelui','Mingau de trigo-sarraceno com banana e sementes de girassol','Buckwheat porridge with banana and sunflower seeds'),25,'ro','hrisca:60,lapte:200,banana:100,floarea:10',[
 ('Spală hrișca și fierbe-o în lapte la foc mic 15 minute, până se înmoaie.','Lave o trigo-sarraceno e cozinhe no leite em fogo baixo por 15 minutos, até amolecer.','Rinse the buckwheat and simmer it in the milk on low heat for 15 minutes until soft.'),
 ('Taie banana rondele și adaug-o la final.','Corte a banana em rodelas e acrescente no final.','Slice the banana and add it at the end.'),
 ('Presară semințele de floarea-soarelui și servește cald.','Polvilhe as sementes de girassol e sirva quente.','Sprinkle with the sunflower seeds and serve warm.')]),
('gb1grisfructe',('Griș cu lapte, pere și stafide','Sêmola com leite, pera e uvas-passas','Semolina with milk, pear and raisins'),15,'ro','gris:40,lapte:250,pere:100,stafide:15,unt:5',[
 ('Încălzește laptele și toarnă grișul în ploaie, amestecând continuu.','Aqueça o leite e despeje a sêmola em chuva, mexendo sempre.','Heat the milk and pour in the semolina in a thin stream, stirring constantly.'),
 ('Fierbe 4 minute la foc mic, apoi adaugă untul.','Cozinhe por 4 minutos em fogo baixo e acrescente a manteiga.','Cook 4 minutes on low heat, then add the butter.'),
 ('Taie para cubulețe și servește grișul cu pere și stafide.','Corte a pera em cubos e sirva a sêmola com a pera e as uvas-passas.','Dice the pear and serve the semolina with the pear and raisins.')]),
('gb1musliiaurt',('Musli cu iaurt natur, clementine și semințe de in','Muesli com iogurte natural, tangerina e linhaça','Muesli with plain yogurt, clementines and flaxseed'),5,'med','musli:50,iaurtn:150,clementine:100,seminteinul:8',[
 ('Pune iaurtul într-un bol și adaugă muslii.','Coloque o iogurte em uma tigela e acrescente o muesli.','Put the yogurt in a bowl and add the muesli.'),
 ('Curăță clementinele și împarte-le în felii.','Descasque as tangerinas e separe em gomos.','Peel the clementines and separate them into segments.'),
 ('Pune fructele deasupra și presară semințele de in.','Coloque as frutas por cima e polvilhe a linhaça.','Top with the fruit and sprinkle with the flaxseed.')]),
('gb1granolagrec',('Iaurt grecesc cu granola și struguri','Iogurte grego com granola e uvas','Greek yogurt with granola and grapes'),5,'med','iaurtg:150,granola:40,struguri:80',[
 ('Pune iaurtul grecesc într-un pahar sau bol.','Coloque o iogurte grego em um copo ou tigela.','Put the Greek yogurt in a glass or bowl.'),
 ('Taie strugurii în jumătăți.','Corte as uvas ao meio.','Cut the grapes in half.'),
 ('Adaugă granola și strugurii chiar înainte de servit, ca să rămână crocantă.','Acrescente a granola e as uvas pouco antes de servir para manter crocante.','Add the granola and grapes just before serving so it stays crunchy.')]),
('gb1chefirovaz',('Chefir cu ovăz, banană și semințe de in','Kefir com aveia, banana e linhaça','Kefir with oats, banana and flaxseed'),5,'ro','chefir:250,ovaz:40,banana:100,seminteinul:10',[
 ('Amestecă ovăzul cu chefirul într-un bol și lasă 10 minute să se înmoaie.','Misture a aveia com o kefir em uma tigela e deixe amolecer por 10 minutos.','Stir the oats into the kefir in a bowl and leave 10 minutes to soften.'),
 ('Taie banana rondele.','Corte a banana em rodelas.','Slice the banana.'),
 ('Adaugă banana și semințele de in și servește rece.','Acrescente a banana e a linhaça e sirva frio.','Add the banana and flaxseed and serve cold.')]),
('gb1smoothiechefir',('Smoothie de chefir cu kiwi, banană și ovăz','Smoothie de kefir com kiwi, banana e aveia','Kefir smoothie with kiwi, banana and oats'),5,'med','chefir:250,kiwi:100,banana:80,ovaz:25',[
 ('Curăță kiwi și banana și taie-le bucăți.','Descasque o kiwi e a banana e corte em pedaços.','Peel the kiwi and banana and cut them into pieces.'),
 ('Pune totul în blender împreună cu chefirul și ovăzul.','Coloque tudo no liquidificador junto com o kefir e a aveia.','Put everything in a blender together with the kefir and oats.'),
 ('Mixează 1 minut până devine cremos și servește imediat.','Bata por 1 minuto até ficar cremoso e sirva imediatamente.','Blend for 1 minute until creamy and serve right away.')]),
('gb1cottagerodie',('Brânză cottage cu rodie, nuci și miere','Queijo cottage com romã, nozes e mel','Cottage cheese with pomegranate, walnuts and honey'),5,'med','cottage:200,rodie:0.5,nuci:15,miere:5',[
 ('Desprinde sâmburii de rodie într-un bol, lovind jumătatea cu o lingură.','Retire as sementes da romã em uma tigela, batendo a metade com uma colher.','Release the pomegranate seeds into a bowl by tapping the half with a spoon.'),
 ('Pune cottage într-un bol și adaugă sâmburii de rodie.','Coloque o cottage em uma tigela e acrescente as sementes de romã.','Put the cottage cheese in a bowl and add the pomegranate seeds.'),
 ('Presară nucile sparte și toarnă mierea deasupra.','Espalhe as nozes picadas e regue com o mel.','Scatter the chopped walnuts and drizzle with the honey.')]),
('gb1cottagelegume',('Cottage cu castraveți și roșii pe pâine de secară','Cottage com pepino e tomate no pão de centeio','Cottage cheese with cucumber and tomato on rye bread'),8,'ro','cottage:200,castraveti:100,rosii:100,painesecara:60,verdeata:5',[
 ('Taie castraveții și roșiile felii și toacă verdeața.','Corte o pepino e os tomates em fatias e pique as ervas.','Slice the cucumber and tomatoes and chop the herbs.'),
 ('Unge feliile de pâine de secară cu cottage.','Espalhe o cottage nas fatias de pão de centeio.','Spread the cottage cheese on the slices of rye bread.'),
 ('Pune deasupra legumele și verdeața, cu puțin piper.','Coloque por cima os legumes e as ervas, com um pouco de pimenta.','Top with the vegetables and herbs and a little pepper.')]),
('gb1urdasmochine',('Pâine de secară cu urdă, smochine și nuci','Pão de centeio com urdă, figos e nozes','Rye bread with urdă, figs and walnuts'),8,'med','urda:120,smochine:30,nuci:10,miere:6,painesecara:50',[
 ('Prăjește ușor feliile de pâine de secară.','Torre levemente as fatias de pão de centeio.','Lightly toast the slices of rye bread.'),
 ('Taie smochinele felii subțiri.','Corte os figos em fatias finas.','Cut the figs into thin slices.'),
 ('Întinde urda pe pâine, adaugă smochinele, nucile sparte și mierea.','Espalhe a urdă no pão e acrescente os figos, as nozes picadas e o mel.','Spread the urdă on the bread and add the figs, chopped walnuts and honey.')]),
('gb1bagelcremă',('Bagel integral cu brânză cremă, castraveți și roșii','Bagel integral com cream cheese, pepino e tomate','Wholegrain bagel with cream cheese, cucumber and tomato'),8,'fr','bagel:1,branzacrema:40,castraveti:80,rosii:80,verdeata:3',[
 ('Taie bagelul în două și prăjește-l ușor.','Corte o bagel ao meio e torre levemente.','Cut the bagel in half and toast it lightly.'),
 ('Unge ambele jumătăți cu brânză cremă.','Espalhe o cream cheese nas duas metades.','Spread cream cheese on both halves.'),
 ('Adaugă castraveții și roșiile felii, verdeața și piper.','Acrescente o pepino e os tomates fatiados, as ervas e pimenta.','Add the sliced cucumber and tomatoes, the herbs and pepper.')]),
('gb1bagelou',('Bagel integral cu ou, șuncă de curcan și roșii','Bagel integral com ovo, presunto de peru e tomate','Wholegrain bagel with egg, turkey ham and tomato'),12,'fr','bagel:1,oua:1,sunca:40,rosii:60,ulei:3',[
 ('Prăjește ușor jumătățile de bagel.','Torre levemente as metades da bagel.','Lightly toast the bagel halves.'),
 ('Prăjește oul în ulei, 2-3 minute, să rămână gălbenușul moale.','Frite o ovo no óleo por 2 a 3 minutos, deixando a gema mole.','Fry the egg in the oil for 2-3 minutes so the yolk stays soft.'),
 ('Așază pe bagel șunca, roșiile felii și oul și închide sandvișul.','Monte na bagel o presunto, os tomates fatiados e o ovo e feche o sanduíche.','Layer the ham, sliced tomatoes and egg on the bagel and close the sandwich.')]),
('gb1sandvisfeta',('Sandviș cu feta, roșii și rucola pe pâine de secară','Sanduíche com feta, tomate e rúcula no pão de centeio','Sandwich with feta, tomato and rocket on rye bread'),8,'med','painesecara:80,feta:40,rosii:80,rucola:20,ulei:3',[
 ('Taie roșiile felii și sfărâmă feta cu furculița.','Corte os tomates em fatias e esfarele a feta com um garfo.','Slice the tomatoes and crumble the feta with a fork.'),
 ('Stropește pâinea cu ulei și pune deasupra roșiile și feta.','Regue o pão com o óleo e coloque por cima os tomates e a feta.','Drizzle the bread with oil and top with the tomatoes and feta.'),
 ('Adaugă rucola, piper și acoperă cu a doua felie de pâine.','Acrescente a rúcula, pimenta e cubra com a segunda fatia de pão.','Add the rocket and pepper and cover with the second slice of bread.')]),
('gb1toastarahide',('Pâine integrală cu unt de arahide și banană','Pão integral com pasta de amendoim e banana','Wholegrain toast with peanut butter and banana'),5,'med','paineint:70,untarahide:25,banana:100',[
 ('Prăjește feliile de pâine integrală.','Torre as fatias de pão integral.','Toast the slices of wholegrain bread.'),
 ('Întinde untul de arahide pe pâinea caldă.','Espalhe a pasta de amendoim no pão quente.','Spread the peanut butter on the warm bread.'),
 ('Taie banana rondele și așază-le deasupra.','Corte a banana em rodelas e disponha por cima.','Slice the banana and arrange it on top.')]),
('gb1toastricotta',('Pâine de secară cu ricotta, pere și miere','Pão de centeio com ricota, pera e mel','Rye bread with ricotta, pear and honey'),8,'it','painesecara:60,ricotta:80,pere:100,miere:6,nuci:8',[
 ('Prăjește ușor feliile de pâine de secară.','Torre levemente as fatias de pão de centeio.','Lightly toast the slices of rye bread.'),
 ('Întinde ricotta pe pâine.','Espalhe a ricota no pão.','Spread the ricotta on the bread.'),
 ('Adaugă para tăiată felii, mierea și nucile sparte.','Acrescente a pera fatiada, o mel e as nozes picadas.','Add the sliced pear, the honey and the chopped walnuts.')]),
('gb1ouabacon',('Ouă ochiuri cu bacon crocant și roșii','Ovos fritos com bacon crocante e tomate','Fried eggs with crispy bacon and tomatoes'),12,'ro','bacon:30,oua:2,rosii:100,paineint:40,ulei:2',[
 ('Prăjește baconul în tigaie, fără ulei, 4 minute, până devine crocant, și scoate-l pe un prosop de hârtie.','Frite o bacon na frigideira, sem óleo, por 4 minutos, até ficar crocante, e retire para um papel toalha.','Fry the bacon in a dry pan for 4 minutes until crisp, then lift it onto a paper towel.'),
 ('Prăjește ouăle în ulei 2-3 minute.','Frite os ovos no óleo por 2 a 3 minutos.','Fry the eggs in the oil for 2-3 minutes.'),
 ('Servește cu roșiile tăiate felii și pâinea integrală.','Sirva com os tomates fatiados e o pão integral.','Serve with the sliced tomatoes and the wholegrain bread.')]),
('gb1omletasunca',('Omletă cu șuncă de curcan, ardei și cașcaval','Omelete com presunto de peru, pimentão e queijo','Omelette with turkey ham, pepper and cheese'),12,'ro','oua:3,sunca:40,ardei:60,cascaval:25,ulei:4',[
 ('Taie șunca și ardeiul cubulețe mici și rade cașcavalul.','Corte o presunto e o pimentão em cubinhos e rale o queijo.','Dice the ham and pepper finely and grate the cheese.'),
 ('Călește ardeiul în ulei 2 minute, apoi adaugă șunca.','Refogue o pimentão no óleo por 2 minutos e acrescente o presunto.','Fry the pepper in the oil for 2 minutes, then add the ham.'),
 ('Toarnă ouăle bătute cu puțin piper, presară cașcavalul și gătește la foc mic 3 minute.','Despeje os ovos batidos com um pouco de pimenta, espalhe o queijo e cozinhe em fogo baixo por 3 minutos.','Pour in the eggs beaten with a little pepper, scatter the cheese and cook on low heat for 3 minutes.')]),
('gb1tigaiecartofi',('Tigaie cu cartofi, ou și ciuperci','Frigideira de batatas, ovo e cogumelos','Skillet of potatoes, egg and mushrooms'),25,'ro','cartofi:200,oua:2,ciuperci:100,ceapa:30,ulei:8,verdeata:3',[
 ('Taie cartofii cubulețe mici și fierbe-i 8 minute în apă cu sare, apoi scurge-i.','Corte as batatas em cubinhos e cozinhe por 8 minutos em água com sal; escorra.','Dice the potatoes small and boil them 8 minutes in salted water, then drain.'),
 ('Rumenește cartofii în ulei 8 minute, apoi adaugă ceapa și ciupercile tăiate.','Doure as batatas no óleo por 8 minutos e acrescente a cebola e os cogumelos fatiados.','Brown the potatoes in the oil for 8 minutes, then add the sliced onion and mushrooms.'),
 ('Sparge ouăle peste amestec, acoperă și gătește 3 minute.','Quebre os ovos sobre a mistura, tampe e cozinhe por 3 minutos.','Crack the eggs over the mixture, cover and cook for 3 minutes.'),
 ('Presară verdeață tocată și servește din tigaie.','Polvilhe ervas picadas e sirva direto da frigideira.','Sprinkle with chopped herbs and serve from the pan.')]),
('gb1rosticartofi',('Rösti de cartofi cu ou și spanac','Rösti de batata com ovo e espinafre','Potato rösti with egg and spinach'),25,'fr','cartofi:200,oua:2,spanac:80,ulei:8,smantana:30',[
 ('Rade cartofii crudi, stoarce-i bine de apă și condimentează cu sare și piper.','Rale as batatas cruas, esprema bem a água e tempere com sal e pimenta.','Grate the raw potatoes, squeeze out the water and season with salt and pepper.'),
 ('Formează două plăcinte și rumenește-le în ulei 5 minute pe fiecare parte.','Forme dois discos e doure no óleo por 5 minutos de cada lado.','Shape two patties and brown them in the oil for 5 minutes per side.'),
 ('Călește spanacul dezghețat 3 minute și prăjește ouăle.','Refogue o espinafre descongelado por 3 minutos e frite os ovos.','Cook the thawed spinach for 3 minutes and fry the eggs.'),
 ('Servește rösti cu spanac, ou și smântână.','Sirva o rösti com o espinafre, o ovo e o creme de leite azedo.','Serve the rösti with the spinach, egg and sour cream.')]),
('gb1clatitedovleac',('Clătite de dovleac cu iaurt și miere','Panquecas de abóbora com iogurte e mel','Pumpkin pancakes with yogurt and honey'),25,'ro','dovleac:150,fainaint:50,oua:1,lapte:100,iaurtn:100,miere:8',[
 ('Fierbe dovleacul tăiat cuburi 10 minute și pisează-l piure.','Cozinhe a abóbora em cubos por 10 minutos e amasse em purê.','Boil the pumpkin in cubes for 10 minutes and mash it into a purée.'),
 ('Amestecă piureul cu făina, oul și laptele până obții un aluat omogen.','Misture o purê com a farinha, o ovo e o leite até obter uma massa lisa.','Mix the purée with the flour, egg and milk into a smooth batter.'),
 ('Coace clătitele într-o tigaie antiaderentă, 2 minute pe fiecare parte.','Cozinhe as panquecas em uma frigideira antiaderente, 2 minutos de cada lado.','Cook the pancakes in a non-stick pan, 2 minutes per side.'),
 ('Servește cu iaurtul și mierea.','Sirva com o iogurte e o mel.','Serve with the yogurt and honey.')]),
('gb1clatiteafine',('Clătite integrale cu brânză de vaci și fructe de pădure','Panquecas integrais com queijo fresco e frutas vermelhas','Wholemeal pancakes with fresh cheese and berries'),25,'fr','fainaint:50,lapte:150,oua:1,branzavaci:100,afine:60',[
 ('Amestecă făina cu oul și laptele până obții un aluat fără cocoloașe.','Misture a farinha com o ovo e o leite até obter uma massa sem grumos.','Whisk the flour with the egg and milk into a lump-free batter.'),
 ('Coace 3 clătite subțiri într-o tigaie ușor unsă, 1-2 minute pe fiecare parte.','Cozinhe 3 panquecas finas em uma frigideira levemente untada, 1 a 2 minutos de cada lado.','Cook 3 thin pancakes in a lightly oiled pan, 1-2 minutes per side.'),
 ('Umple clătitele cu brânza de vaci și fructele de pădure dezghețate și rulează-le.','Recheie as panquecas com o queijo fresco e as frutas vermelhas descongeladas e enrole.','Fill the pancakes with the fresh cheese and thawed berries and roll them up.')]),
('gb1mugcake',('Mug cake de ovăz cu banană și cacao','Bolo de caneca de aveia com banana e cacau','Oat mug cake with banana and cocoa'),8,'med','ovaz:40,banana:80,oua:1,cacao:8,lapte:60',[
 ('Pisează banana într-o cană mare și adaugă oul și laptele.','Amasse a banana em uma caneca grande e acrescente o ovo e o leite.','Mash the banana in a large mug and add the egg and milk.'),
 ('Adaugă ovăzul și cacao și amestecă bine.','Acrescente a aveia e o cacau e misture bem.','Add the oats and cocoa and mix well.'),
 ('Gătește la microunde 2 minute, apoi lasă 1 minut să se așeze.','Cozinhe no micro-ondas por 2 minutos e deixe descansar 1 minuto.','Microwave for 2 minutes, then let it stand for 1 minute.')]),
('gb1chiacocos',('Budincă de chia cu lapte de cocos, rodie și migdale','Pudim de chia com leite de coco, romã e amêndoas','Chia pudding with coconut milk, pomegranate and almonds'),10,'as','chia:40,cocos:150,rodie:0.5,miere:5,migdale:10',[
 ('Amestecă semințele de chia cu laptele de cocos și mierea.','Misture as sementes de chia com o leite de coco e o mel.','Stir the chia seeds with the coconut milk and honey.'),
 ('Lasă la frigider cel puțin 4 ore sau peste noapte, amestecând o dată după 10 minute.','Deixe na geladeira por pelo menos 4 horas ou durante a noite, mexendo uma vez após 10 minutos.','Refrigerate at least 4 hours or overnight, stirring once after 10 minutes.'),
 ('Servește cu sâmburii de rodie și migdalele tocate deasupra.','Sirva com as sementes de romã e as amêndoas picadas por cima.','Serve topped with the pomegranate seeds and chopped almonds.')]),
('gb1ovazcacao',('Terci de ovăz cu cacao, banană și unt de arahide','Mingau de aveia com cacau, banana e pasta de amendoim','Oat porridge with cocoa, banana and peanut butter'),10,'med','ovaz:50,lapte:200,banana:80,cacao:8,untarahide:15',[
 ('Fierbe ovăzul în lapte cu cacao 5 minute, amestecând.','Cozinhe a aveia no leite com o cacau por 5 minutos, mexendo.','Cook the oats in the milk with the cocoa for 5 minutes, stirring.'),
 ('Pune terciul într-un bol și adaugă banana tăiată rondele.','Coloque o mingau em uma tigela e acrescente a banana em rodelas.','Spoon the porridge into a bowl and add the sliced banana.'),
 ('Pune deasupra untul de arahide.','Coloque por cima a pasta de amendoim.','Top with the peanut butter.')]),
('gb1quinoaou',('Bol cald de quinoa cu ou, avocado și roșii','Tigela quente de quinoa com ovo, abacate e tomate','Warm quinoa bowl with egg, avocado and tomato'),25,'med','quinoa:60,oua:2,avocado:0.5,rosii:80,ulei:3,lamaie:5',[
 ('Fierbe quinoa spălată în dublul volumului de apă cu sare, 12 minute.','Cozinhe a quinoa lavada em duas vezes o volume de água com sal por 12 minutos.','Boil the rinsed quinoa in twice its volume of salted water for 12 minutes.'),
 ('Fierbe ouăle 7 minute, răcește-le și curăță-le.','Cozinhe os ovos por 7 minutos, esfrie e descasque.','Boil the eggs for 7 minutes, cool and peel them.'),
 ('Pune quinoa în bol și adaugă avocado felii, roșiile cubulețe și ouăle tăiate.','Coloque a quinoa na tigela e acrescente o abacate fatiado, os tomates em cubos e os ovos cortados.','Put the quinoa in a bowl and add the sliced avocado, diced tomatoes and halved eggs.'),
 ('Stropește cu ulei și zeamă de lămâie și condimentează cu sare și piper.','Regue com óleo e suco de limão e tempere com sal e pimenta.','Drizzle with oil and lemon juice and season with salt and pepper.')]),
]
emit_recipes('b1a',R)

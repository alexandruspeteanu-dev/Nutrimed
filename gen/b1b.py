import sys;sys.path.insert(0,__import__('os').path.dirname(__import__('os').path.abspath(__file__)))
from lib import *
R=[
('gb1ouafeta',('Ouă la tigaie cu feta, roșii și ardei','Ovos na frigideira com feta, tomate e pimentão','Skillet eggs with feta, tomato and pepper'),20,'med','oua:2,feta:40,rosii:150,ardei:50,ulei:5,paineint:40',[
 ('Taie roșiile și ardeiul cubulețe și fierbe-le în ulei 8 minute, până se înmoaie.','Corte os tomates e o pimentão em cubos e cozinhe no óleo por 8 minutos, até amolecer.','Dice the tomatoes and pepper and cook them in the oil for 8 minutes until soft.'),
 ('Fă două adâncituri în sos și sparge câte un ou în fiecare.','Faça duas covinhas no molho e quebre um ovo em cada uma.','Make two wells in the sauce and crack an egg into each.'),
 ('Acoperă și gătește 4 minute, apoi sfărâmă feta deasupra.','Tampe e cozinhe por 4 minutos e esfarele a feta por cima.','Cover and cook for 4 minutes, then crumble the feta on top.'),
 ('Servește cu pâinea integrală.','Sirva com o pão integral.','Serve with the wholegrain bread.')]),
('gb1ouaardei',('Ouă coapte în ardei gras cu cașcaval','Ovos assados no pimentão com queijo','Eggs baked in bell pepper with cheese'),25,'med','ardei:150,oua:2,cascaval:20,ulei:3,paineint:40',[
 ('Încinge cuptorul la 200 de grade.','Preaqueça o forno a 200 graus.','Heat the oven to 200 degrees C.'),
 ('Taie ardeiul în două pe lungime, scoate semințele și unge-l cu ulei.','Corte o pimentão ao meio no sentido do comprimento, retire as sementes e unte com óleo.','Halve the pepper lengthwise, remove the seeds and brush with oil.'),
 ('Sparge câte un ou în fiecare jumătate și presară cașcavalul ras.','Quebre um ovo em cada metade e polvilhe o queijo ralado.','Crack an egg into each half and sprinkle with the grated cheese.'),
 ('Coace 15 minute și servește cu pâinea integrală.','Asse por 15 minutos e sirva com o pão integral.','Bake for 15 minutes and serve with the wholegrain bread.')]),
('gb1ouacartofid',('Ouă la cuptor cu cartofi dulci și spanac','Ovos no forno com batata-doce e espinafre','Baked eggs with sweet potato and spinach'),35,'med','cartofid:200,oua:2,spanac:60,ulei:5',[
 ('Încinge cuptorul la 200 de grade și taie cartofii dulci cubulețe.','Preaqueça o forno a 200 graus e corte as batatas-doces em cubos.','Heat the oven to 200 degrees C and dice the sweet potatoes.'),
 ('Amestecă cartofii cu ulei, sare și piper și coace-i 20 de minute.','Misture as batatas com o óleo, sal e pimenta e asse por 20 minutos.','Toss the potatoes with oil, salt and pepper and roast for 20 minutes.'),
 ('Adaugă spanacul dezghețat, fă două adâncituri și sparge ouăle în ele.','Acrescente o espinafre descongelado, faça duas covinhas e quebre os ovos nelas.','Add the thawed spinach, make two wells and crack the eggs into them.'),
 ('Mai coace 8 minute, până se prinde albușul.','Asse por mais 8 minutos, até a clara firmar.','Bake 8 more minutes until the whites are set.')]),
('gb1omletadovlecei',('Omletă cu dovlecei, feta și verdeață','Omelete com abobrinha, feta e ervas','Omelette with zucchini, feta and herbs'),15,'med','oua:3,dovlecei:120,feta:30,verdeata:5,ulei:4',[
 ('Rade dovleceii și stoarce-i ușor de apă.','Rale a abobrinha e esprema levemente a água.','Grate the zucchini and squeeze out a little of the water.'),
 ('Căliște dovleceii în ulei 3 minute.','Refogue a abobrinha no óleo por 3 minutos.','Sauté the zucchini in the oil for 3 minutes.'),
 ('Toarnă ouăle bătute, adaugă feta mărunțită și gătește la foc mic 3-4 minute.','Despeje os ovos batidos, acrescente a feta esfarelada e cozinhe em fogo baixo por 3 a 4 minutos.','Pour in the beaten eggs, add the crumbled feta and cook on low heat for 3-4 minutes.'),
 ('Presară verdeață tocată și servește.','Polvilhe ervas picadas e sirva.','Sprinkle with chopped herbs and serve.')]),
('gb1tofuciuperci',('Tofu cu ciuperci și ceapă pe pâine de secară','Tofu com cogumelos e cebola no pão de centeio','Tofu with mushrooms and onion on rye bread'),15,'as','tofu:150,ciuperci:100,ceapa:30,painesecara:50,ulei:5',[
 ('Taie ceapa și ciupercile felii și sfărâmă tofu cu furculița.','Corte a cebola e os cogumelos em fatias e esfarele o tofu com um garfo.','Slice the onion and mushrooms and crumble the tofu with a fork.'),
 ('Călește ceapa și ciupercile în ulei 6 minute, până se rumenesc.','Refogue a cebola e os cogumelos no óleo por 6 minutos, até dourar.','Fry the onion and mushrooms in the oil for 6 minutes until browned.'),
 ('Adaugă tofu, sare, piper și puțin sos de soia și gătește 4 minute.','Acrescente o tofu, sal, pimenta e um pouco de molho de soja e cozinhe por 4 minutos.','Add the tofu, salt, pepper and a little soy sauce and cook for 4 minutes.'),
 ('Servește pe pâine de secară prăjită.','Sirva sobre o pão de centeio torrado.','Serve on toasted rye bread.')]),
('gb1fasoleou',('Fasole în sos de roșii cu ou și pâine prăjită','Feijão em molho de tomate com ovo e torrada','Beans in tomato sauce with egg and toast'),15,'ro','fasole:150,oua:1,passata:40,paineint:50,ulei:3',[
 ('Încălzește fasolea scursă cu pasta de roșii și puțin piper, 5 minute.','Aqueça o feijão escorrido com a passata e um pouco de pimenta por 5 minutos.','Heat the drained beans with the tomato passata and a little pepper for 5 minutes.'),
 ('Prăjește oul în ulei, 2-3 minute.','Frite o ovo no óleo por 2 a 3 minutos.','Fry the egg in the oil for 2-3 minutes.'),
 ('Prăjește pâinea și servește-o cu fasolea și oul deasupra.','Torre o pão e sirva com o feijão e o ovo por cima.','Toast the bread and serve with the beans and the egg on top.')]),
('gb1humusou',('Pâine de secară cu humus, ou fiert și roșii','Pão de centeio com homus, ovo cozido e tomate','Rye bread with hummus, boiled egg and tomato'),12,'med','humus:50,painesecara:60,oua:2,rosii:80',[
 ('Fierbe ouăle 8 minute, răcește-le și curăță-le.','Cozinhe os ovos por 8 minutos, esfrie e descasque.','Boil the eggs for 8 minutes, cool and peel them.'),
 ('Unge pâinea cu humus.','Espalhe o homus no pão.','Spread the bread with hummus.'),
 ('Adaugă roșiile felii și ouăle tăiate, cu sare și piper.','Acrescente os tomates fatiados e os ovos cortados, com sal e pimenta.','Add the sliced tomatoes and halved eggs with salt and pepper.')]),
('gb1sardinepaine',('Pâine de secară cu sardine, roșii și ceapă verde','Pão de centeio com sardinhas, tomate e cebolinha','Rye bread with sardines, tomato and spring onion'),8,'med','sardine:80,painesecara:70,rosii:80,verdeata:3,lamaie:5',[
 ('Scurge sardinele de ulei și zdrobește-le ușor cu furculița.','Escorra as sardinhas do óleo e amasse levemente com um garfo.','Drain the sardines and mash them lightly with a fork.'),
 ('Prăjește pâinea și așază deasupra roșiile felii.','Torre o pão e coloque por cima os tomates fatiados.','Toast the bread and top with the sliced tomatoes.'),
 ('Adaugă sardinele, verdeața tocată și zeamă de lămâie.','Acrescente as sardinhas, as ervas picadas e suco de limão.','Add the sardines, chopped herbs and lemon juice.')]),
('gb1sandvistonlight',('Sandviș cu ton, iaurt și castraveți','Sanduíche de atum com iogurte e pepino','Tuna sandwich with yogurt and cucumber'),8,'med','ton:60,iaurtn:40,paineint:70,castraveti:80,lamaie:5',[
 ('Scurge tonul și amestecă-l cu iaurtul, zeama de lămâie, sare și piper.','Escorra o atum e misture com o iogurte, o suco de limão, sal e pimenta.','Drain the tuna and mix it with the yogurt, lemon juice, salt and pepper.'),
 ('Taie castraveții felii subțiri.','Corte o pepino em fatias finas.','Cut the cucumber into thin slices.'),
 ('Pune salata de ton și castraveții între două felii de pâine integrală.','Coloque a pasta de atum e o pepino entre duas fatias de pão integral.','Put the tuna mixture and cucumber between two slices of wholegrain bread.')]),
('gb1mamaligabv',('Mămăligă cu brânză de vaci, smântână și ou fiert','Polenta com queijo fresco, creme azedo e ovo cozido','Polenta with fresh cheese, sour cream and boiled egg'),25,'ro','malai:60,branzavaci:100,smantana:30,oua:1',[
 ('Fierbe mălaiul în 250 ml de apă cu sare 10-12 minute, amestecând continuu.','Cozinhe o fubá em 250 ml de água com sal por 10 a 12 minutos, mexendo sempre.','Cook the cornmeal in 250 ml of salted water for 10-12 minutes, stirring constantly.'),
 ('Fierbe oul 8 minute și curăță-l.','Cozinhe o ovo por 8 minutos e descasque.','Boil the egg for 8 minutes and peel it.'),
 ('Servește mămăliga caldă cu brânza de vaci, smântâna și oul tăiat.','Sirva a polenta quente com o queijo fresco, o creme azedo e o ovo cortado.','Serve the warm polenta with the fresh cheese, sour cream and sliced egg.')]),
('gb1orezcaise',('Orez cu lapte și caise uscate','Arroz-doce com leite e damascos secos','Rice pudding with milk and dried apricots'),30,'ro','basmati:50,lapte:250,caise:30,miere:6',[
 ('Spală orezul și fierbe-l în lapte la foc mic 20-25 minute, amestecând des.','Lave o arroz e cozinhe no leite em fogo baixo por 20 a 25 minutos, mexendo com frequência.','Rinse the rice and simmer it in the milk on low heat for 20-25 minutes, stirring often.'),
 ('Taie caisele cubulețe și adaugă-le în ultimele 5 minute.','Corte os damascos em cubos e acrescente nos últimos 5 minutos.','Dice the apricots and add them in the last 5 minutes.'),
 ('Servește cald, cu miere deasupra.','Sirva quente, com mel por cima.','Serve warm with honey on top.')]),
('gb1ovazcoaptstafide',('Ovăz copt cu mere și stafide','Aveia assada com maçã e uvas-passas','Baked oats with apple and raisins'),30,'ro','ovaz:50,lapte:150,mar:120,stafide:15,oua:1',[
 ('Încinge cuptorul la 180 de grade.','Preaqueça o forno a 180 graus.','Heat the oven to 180 degrees C.'),
 ('Amestecă ovăzul cu laptele și oul, apoi adaugă mărul ras și stafidele.','Misture a aveia com o leite e o ovo e acrescente a maçã ralada e as uvas-passas.','Mix the oats with the milk and egg, then add the grated apple and raisins.'),
 ('Toarnă într-un vas termorezistent și coace 20 de minute, până se rumenește.','Despeje em uma forma refratária e asse por 20 minutos, até dourar.','Pour into an ovenproof dish and bake for 20 minutes until golden.')]),
('gb1overnightchefir',('Overnight oats cu chefir, caise uscate și migdale','Overnight oats com kefir, damascos secos e amêndoas','Overnight oats with kefir, dried apricots and almonds'),5,'med','ovaz:40,chefir:200,caise:25,migdale:10,chia:8',[
 ('Amestecă ovăzul, chefirul și semințele de chia într-un borcan.','Misture a aveia, o kefir e as sementes de chia em um pote.','Mix the oats, kefir and chia seeds in a jar.'),
 ('Adaugă caisele tăiate mărunt și lasă la frigider peste noapte.','Acrescente os damascos picados e deixe na geladeira durante a noite.','Add the finely chopped apricots and refrigerate overnight.'),
 ('Dimineața presară migdalele tocate și servește rece.','De manhã, polvilhe as amêndoas picadas e sirva frio.','In the morning, sprinkle with the chopped almonds and serve cold.')]),
('gb1overnightstruguri',('Overnight oats cu iaurt grecesc, struguri și semințe de floarea-soarelui','Overnight oats com iogurte grego, uvas e sementes de girassol','Overnight oats with Greek yogurt, grapes and sunflower seeds'),5,'med','ovaz:40,iaurtg:100,lapte:100,struguri:60,floarea:10',[
 ('Amestecă ovăzul, iaurtul și laptele într-un borcan și lasă la frigider peste noapte.','Misture a aveia, o iogurte e o leite em um pote e deixe na geladeira durante a noite.','Mix the oats, yogurt and milk in a jar and refrigerate overnight.'),
 ('Dimineața taie strugurii în jumătăți.','De manhã, corte as uvas ao meio.','In the morning, halve the grapes.'),
 ('Adaugă strugurii și semințele de floarea-soarelui deasupra.','Acrescente as uvas e as sementes de girassol por cima.','Top with the grapes and sunflower seeds.')]),
('gb1iaurtgrapefruit',('Iaurt grecesc cu grapefruit, miere și susan','Iogurte grego com toranja, mel e gergelim','Greek yogurt with grapefruit, honey and sesame'),8,'med','iaurtg:200,grapefruit:1,miere:6,susan:8',[
 ('Curăță grapefruitul și separă-l în felii fără pieliță.','Descasque a toranja e separe em gomos sem a pele branca.','Peel the grapefruit and cut out the segments without the membrane.'),
 ('Pune iaurtul într-un bol și așază deasupra feliile de grapefruit.','Coloque o iogurte em uma tigela e disponha os gomos de toranja por cima.','Put the yogurt in a bowl and arrange the grapefruit segments on top.'),
 ('Toarnă mierea și presară semințele de susan.','Regue com o mel e polvilhe as sementes de gergelim.','Drizzle with the honey and sprinkle with the sesame seeds.')]),
('gb1salatafructeiaurt',('Salată de fructe cu iaurt grecesc, rodie și nuci','Salada de frutas com iogurte grego, romã e nozes','Fruit salad with Greek yogurt, pomegranate and walnuts'),10,'med','kiwi:100,portocale:100,rodie:0.5,iaurtg:100,nuci:10',[
 ('Curăță kiwi și portocala și taie-le cubulețe.','Descasque o kiwi e a laranja e corte em cubos.','Peel the kiwi and orange and cut them into cubes.'),
 ('Desprinde sâmburii de rodie și amestecă-i cu celelalte fructe.','Retire as sementes da romã e misture com as outras frutas.','Pull out the pomegranate seeds and mix them with the other fruit.'),
 ('Pune iaurtul deasupra și presară nucile sparte.','Coloque o iogurte por cima e polvilhe as nozes picadas.','Top with the yogurt and sprinkle with the chopped walnuts.')]),
('gb1smoothieverde',('Smoothie verde cu spanac, banană și iaurt','Smoothie verde com espinafre, banana e iogurte','Green smoothie with spinach, banana and yogurt'),5,'med','spanac:60,banana:100,iaurtn:150,lapte:100,ovaz:20',[
 ('Pune spanacul dezghețat, banana tăiată și ovăzul în blender.','Coloque o espinafre descongelado, a banana cortada e a aveia no liquidificador.','Put the thawed spinach, sliced banana and oats in the blender.'),
 ('Adaugă iaurtul și laptele.','Acrescente o iogurte e o leite.','Add the yogurt and milk.'),
 ('Mixează 1 minut până devine neted și servește imediat.','Bata por 1 minuto até ficar liso e sirva imediatamente.','Blend for 1 minute until smooth and serve right away.')]),
('gb1smoothiearahide',('Smoothie cu banană, unt de arahide și cacao','Smoothie de banana com pasta de amendoim e cacau','Banana smoothie with peanut butter and cocoa'),5,'med','banana:120,lapte:200,untarahide:20,iaurtn:100,cacao:5',[
 ('Taie banana bucăți și pune-o în blender.','Corte a banana em pedaços e coloque no liquidificador.','Cut the banana into pieces and put it in the blender.'),
 ('Adaugă laptele, iaurtul, untul de arahide și cacao.','Acrescente o leite, o iogurte, a pasta de amendoim e o cacau.','Add the milk, yogurt, peanut butter and cocoa.'),
 ('Mixează 1 minut și servește rece.','Bata por 1 minuto e sirva gelado.','Blend for 1 minute and serve cold.')]),
('gb1clatiteurda',('Clătite cu urdă și caise uscate','Panquecas com urdă e damascos secos','Pancakes with urdă and dried apricots'),25,'ro','fainaint:45,oua:1,lapte:130,urda:80,caise:25',[
 ('Amestecă făina cu oul și laptele într-un aluat subțire.','Misture a farinha com o ovo e o leite em uma massa fina.','Whisk the flour with the egg and milk into a thin batter.'),
 ('Coace 3 clătite într-o tigaie ușor unsă, 1-2 minute pe fiecare parte.','Cozinhe 3 panquecas em uma frigideira levemente untada, 1 a 2 minutos de cada lado.','Cook 3 pancakes in a lightly oiled pan, 1-2 minutes per side.'),
 ('Amestecă urda cu caisele tăiate mărunt și umple clătitele.','Misture a urdă com os damascos picados e recheie as panquecas.','Mix the urdă with the finely chopped apricots and fill the pancakes.')]),
('gb1painepierduta',('Pâine prăjită în ou cu mere și miere','Rabanada com maçã e mel','French toast with apple and honey'),15,'fr','paine:80,oua:1,lapte:60,unt:5,mar:100,miere:5',[
 ('Bate oul cu laptele într-o farfurie adâncă.','Bata o ovo com o leite em um prato fundo.','Beat the egg with the milk in a shallow dish.'),
 ('Înmoaie feliile de pâine în amestec și rumenește-le în unt, 2 minute pe fiecare parte.','Mergulhe as fatias de pão na mistura e doure na manteiga, 2 minutos de cada lado.','Dip the bread slices in the mixture and brown them in the butter, 2 minutes per side.'),
 ('Taie mărul felii și servește-l peste pâine, cu miere.','Corte a maçã em fatias e sirva sobre o pão, com mel.','Slice the apple and serve it over the toast with honey.')]),
('gb1terciimalai',('Terci de mălai cu lapte, brânză de vaci și miere','Mingau de fubá com leite, queijo fresco e mel','Cornmeal porridge with milk, fresh cheese and honey'),15,'ro','malai:50,lapte:250,branzavaci:80,miere:5',[
 ('Încălzește laptele și toarnă mălaiul în ploaie, amestecând.','Aqueça o leite e despeje o fubá em chuva, mexendo.','Heat the milk and pour in the cornmeal in a thin stream, stirring.'),
 ('Fierbe 8 minute la foc mic, până se îngroașă.','Cozinhe por 8 minutos em fogo baixo até engrossar.','Cook for 8 minutes on low heat until thickened.'),
 ('Servește cald cu brânza de vaci și mierea.','Sirva quente com o queijo fresco e o mel.','Serve warm with the fresh cheese and honey.')]),
('gb1iaurtkaki',('Iaurt cu granola, kaki și semințe de dovleac','Iogurte com granola, caqui e sementes de abóbora','Yogurt with granola, persimmon and pumpkin seeds'),5,'med','iaurtn:150,granola:40,kaki:100,dovleacs:8',[
 ('Pune iaurtul într-un bol.','Coloque o iogurte em uma tigela.','Put the yogurt in a bowl.'),
 ('Curăță kaki și taie-l cubulețe.','Descasque o caqui e corte em cubos.','Peel the persimmon and dice it.'),
 ('Adaugă granola, kaki și semințele de dovleac deasupra.','Acrescente a granola, o caqui e as sementes de abóbora por cima.','Top with the granola, persimmon and pumpkin seeds.')]),
('gb1avocadofeta',('Pâine integrală cu avocado, feta și semințe de dovleac','Pão integral com abacate, feta e sementes de abóbora','Wholegrain toast with avocado, feta and pumpkin seeds'),8,'med','paineint:70,avocado:0.5,feta:30,dovleacs:8,lamaie:5',[
 ('Prăjește pâinea și pisează avocado cu zeama de lămâie.','Torre o pão e amasse o abacate com o suco de limão.','Toast the bread and mash the avocado with the lemon juice.'),
 ('Întinde avocado pe pâine și sfărâmă feta deasupra.','Espalhe o abacate no pão e esfarele a feta por cima.','Spread the avocado on the bread and crumble the feta on top.'),
 ('Presară semințele de dovleac și piper.','Polvilhe as sementes de abóbora e pimenta.','Sprinkle with the pumpkin seeds and pepper.')]),
('gb1wrapou',('Wrap cu ou, spanac și brânză cremă','Wrap com ovo, espinafre e cream cheese','Wrap with egg, spinach and cream cheese'),12,'med','tortilla:1.5,oua:2,spanac:60,branzacrema:30,ulei:3',[
 ('Călește spanacul dezghețat în ulei 3 minute.','Refogue o espinafre descongelado no óleo por 3 minutos.','Sauté the thawed spinach in the oil for 3 minutes.'),
 ('Adaugă ouăle bătute și amestecă până se prind, 2-3 minute.','Acrescente os ovos batidos e mexa até firmar, por 2 a 3 minutos.','Add the beaten eggs and stir until set, about 2-3 minutes.'),
 ('Unge tortilla cu brânză cremă, pune umplutura și rulează.','Espalhe o cream cheese na tortilha, coloque o recheio e enrole.','Spread the tortilla with cream cheese, add the filling and roll it up.')]),
('gb1ovazsarat',('Ovăz sărat cu ou poșat, spanac și parmezan','Aveia salgada com ovo poché, espinafre e parmesão','Savoury oats with poached egg, spinach and Parmesan'),15,'med','ovaz:50,oua:1,spanac:50,parmezan:10,ulei:3',[
 ('Fierbe ovăzul în 250 ml de apă cu sare 5 minute, până se îngroașă.','Cozinhe a aveia em 250 ml de água com sal por 5 minutos, até engrossar.','Cook the oats in 250 ml of salted water for 5 minutes until thickened.'),
 ('Călește spanacul dezghețat în ulei 2 minute și amestecă-l în terci.','Refogue o espinafre descongelado no óleo por 2 minutos e misture ao mingau.','Sauté the thawed spinach in the oil for 2 minutes and stir it into the oats.'),
 ('Poșează oul 3 minute în apă clocotită și pune-l deasupra.','Faça o ovo poché por 3 minutos em água fervente e coloque por cima.','Poach the egg for 3 minutes in simmering water and place it on top.'),
 ('Presară parmezan ras și piper.','Polvilhe parmesão ralado e pimenta.','Sprinkle with grated Parmesan and pepper.')]),
]
emit_recipes('b1b',R)

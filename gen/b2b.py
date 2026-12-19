import sys;sys.path.insert(0,__import__('os').path.dirname(__import__('os').path.abspath(__file__)))
from lib import *
R=[
('gb2grisafine',('Griș cu lapte, zmeură și iaurt grecesc','Sêmola com leite, framboesas e iogurte grego','Semolina with milk, raspberries and Greek yogurt'),15,'ro','gris:40,lapte:250,zmeura:60,iaurtg:60,miere:5',[
 ('Încălzește laptele și toarnă grișul în ploaie, amestecând continuu.','Aqueça o leite e despeje a sêmola em chuva, mexendo sempre.','Heat the milk and pour in the semolina in a thin stream, stirring constantly.'),
 ('Fierbe 4 minute la foc mic, apoi toarnă în bol.','Cozinhe por 4 minutos em fogo baixo e despeje na tigela.','Cook for 4 minutes on low heat, then pour into a bowl.'),
 ('Adaugă iaurtul, zmeura dezghețată și mierea.','Acrescente o iogurte, as framboesas descongeladas e o mel.','Top with the yogurt, thawed raspberries and honey.')]),
('gb2orezmere',('Orez cu lapte, mere și scorțișoară','Arroz-doce com maçã e canela','Rice pudding with apple and cinnamon'),35,'ro','orez:50,lapte:250,mar:100,scortisoara:1,nuci:10',[
 ('Spală orezul și fierbe-l în lapte la foc mic 25-30 de minute, amestecând des.','Lave o arroz e cozinhe no leite em fogo baixo por 25 a 30 minutos, mexendo com frequência.','Rinse the rice and simmer it in the milk on low heat for 25-30 minutes, stirring often.'),
 ('Rade mărul și adaugă-l împreună cu scorțișoara în ultimele 5 minute.','Rale a maçã e acrescente junto com a canela nos últimos 5 minutos.','Grate the apple and add it with the cinnamon in the last 5 minutes.'),
 ('Servește cu nucile sparte deasupra.','Sirva com as nozes picadas por cima.','Serve with the chopped walnuts on top.')]),
('gb2cuscusdulce',('Cușcuș cu lapte, stafide și migdale','Cuscuz com leite, uvas-passas e amêndoas','Couscous with milk, raisins and almonds'),10,'med','cuscus:50,lapte:200,stafide:15,migdale:15,miere:5',[
 ('Încălzește laptele aproape de fierbere și toarnă-l peste cușcuș.','Aqueça o leite quase até ferver e despeje sobre o cuscuz.','Heat the milk until nearly boiling and pour it over the couscous.'),
 ('Acoperă 5 minute, apoi afânează cu furculița.','Tampe por 5 minutos e solte com um garfo.','Cover for 5 minutes, then fluff with a fork.'),
 ('Adaugă stafidele, migdalele tocate și mierea.','Acrescente as uvas-passas, as amêndoas picadas e o mel.','Stir in the raisins, chopped almonds and honey.')]),
('gb2quinoarodie',('Quinoa cu iaurt grecesc, rodie și miere','Quinoa com iogurte grego, romã e mel','Quinoa with Greek yogurt, pomegranate and honey'),20,'med','quinoa:50,iaurtg:150,rodie:0.5,miere:6,nuci:10',[
 ('Fierbe quinoa spălată în dublul volumului de apă 12 minute și lasă-o să se răcorească.','Cozinhe a quinoa lavada em duas vezes o volume de água por 12 minutos e deixe esfriar.','Boil the rinsed quinoa in twice its volume of water for 12 minutes and let it cool.'),
 ('Pune iaurtul într-un bol și adaugă quinoa.','Coloque o iogurte em uma tigela e acrescente a quinoa.','Put the yogurt in a bowl and add the quinoa.'),
 ('Adaugă sâmburii de rodie, nucile sparte și mierea.','Acrescente as sementes de romã, as nozes picadas e o mel.','Top with the pomegranate seeds, chopped walnuts and honey.')]),
('gb2bviaurtzmeura',('Brânză de vaci cu iaurt, zmeură și semințe de in','Queijo fresco com iogurte, framboesas e linhaça','Fresh cheese with yogurt, raspberries and flaxseed'),5,'med','branzavaci:150,iaurtn:100,zmeura:80,seminteinul:12,nuci:10',[
 ('Amestecă brânza de vaci cu iaurtul într-un bol.','Misture o queijo fresco com o iogurte em uma tigela.','Mix the fresh cheese with the yogurt in a bowl.'),
 ('Adaugă zmeura dezghețată.','Acrescente as framboesas descongeladas.','Add the thawed raspberries.'),
 ('Presară semințele de in și nucile sparte și servește.','Polvilhe a linhaça e as nozes picadas e sirva.','Sprinkle with the flaxseed and chopped walnuts and serve.')]),
('gb2mascarponesmochine',('Pâine cu mascarpone, smochine și nuci','Pão com mascarpone, figos e nozes','Bread with mascarpone, figs and walnuts'),8,'it','paineint:60,mascarpone:40,smochine:30,nuci:10,cottage:60',[
 ('Prăjește pâinea și amestecă mascarpone cu cottage.','Torre o pão e misture o mascarpone com o cottage.','Toast the bread and mix the mascarpone with the cottage cheese.'),
 ('Întinde crema pe pâine.','Espalhe o creme no pão.','Spread the cream on the bread.'),
 ('Adaugă smochinele tăiate și nucile sparte.','Acrescente os figos cortados e as nozes picadas.','Top with the chopped figs and walnuts.')]),
('gb2bananetigaie',('Banane la tigaie cu iaurt și nuci','Bananas salteadas com iogurte e nozes','Pan-fried bananas with yogurt and walnuts'),10,'med','banana:150,iaurtg:120,nuci:15,unt:5,miere:5',[
 ('Taie bananele în două pe lungime.','Corte as bananas ao meio no sentido do comprimento.','Cut the bananas in half lengthwise.'),
 ('Rumenește-le în unt 2 minute pe fiecare parte.','Doure-as na manteiga por 2 minutos de cada lado.','Brown them in the butter for 2 minutes per side.'),
 ('Servește cu iaurtul, nucile sparte și mierea.','Sirva com o iogurte, as nozes picadas e o mel.','Serve with the yogurt, chopped walnuts and honey.')]),
('gb2mareoapte',('Mere coapte cu ovăz și nuci','Maçãs assadas com aveia e nozes','Baked apples with oats and walnuts'),35,'ro','mar:200,ovaz:25,nuci:15,miere:6,iaurtn:100',[
 ('Încinge cuptorul la 180 de grade și scobește mijlocul merelor.','Preaqueça o forno a 180 graus e retire o miolo das maçãs.','Heat the oven to 180 degrees C and core the apples.'),
 ('Umple merele cu amestec de ovăz, nuci tocate și miere.','Recheie as maçãs com uma mistura de aveia, nozes picadas e mel.','Fill the apples with a mix of oats, chopped walnuts and honey.'),
 ('Coace 25 de minute, până se înmoaie, și servește cu iaurt.','Asse por 25 minutos, até amolecer, e sirva com iogurte.','Bake for 25 minutes until soft and serve with yogurt.')]),
('gb2perecoapte',('Pere coapte cu ricotta și miere','Peras assadas com ricota e mel','Baked pears with ricotta and honey'),30,'it','pere:200,ricotta:100,miere:8,nuci:10',[
 ('Încinge cuptorul la 190 de grade, taie perele în două și scobește sâmburii.','Preaqueça o forno a 190 graus, corte as peras ao meio e retire as sementes.','Heat the oven to 190 degrees C, halve the pears and scoop out the cores.'),
 ('Coace perele 20 de minute, până se înmoaie.','Asse as peras por 20 minutos, até amolecerem.','Bake the pears for 20 minutes until soft.'),
 ('Umple jumătățile cu ricotta și toarnă mierea și nucile sparte.','Recheie as metades com ricota e regue com o mel e as nozes picadas.','Fill the halves with ricotta and top with the honey and chopped walnuts.')]),
('gb2smoothieananas',('Smoothie de ananas cu chefir și ovăz','Smoothie de abacaxi com kefir e aveia','Pineapple smoothie with kefir and oats'),5,'med','ananas:150,chefir:250,ovaz:30,banana:60',[
 ('Taie ananasul și banana bucăți.','Corte o abacaxi e a banana em pedaços.','Cut the pineapple and banana into pieces.'),
 ('Pune-le în blender cu chefirul și ovăzul.','Coloque no liquidificador com o kefir e a aveia.','Put them in a blender with the kefir and oats.'),
 ('Mixează 1 minut și servește rece.','Bata por 1 minuto e sirva gelado.','Blend for 1 minute and serve cold.')]),
('gb2granolatigaie',('Granola de casă la tigaie cu iaurt','Granola caseira na frigideira com iogurte','Pan-toasted homemade granola with yogurt'),12,'ro','ovaz:40,nuci:10,floarea:8,miere:8,iaurtn:150,stafide:10',[
 ('Prăjește ovăzul într-o tigaie uscată 4 minute, amestecând.','Toste a aveia em uma frigideira seca por 4 minutos, mexendo.','Toast the oats in a dry pan for 4 minutes, stirring.'),
 ('Adaugă nucile tocate, semințele și mierea și amestecă 1 minut.','Acrescente as nozes picadas, as sementes e o mel e misture por 1 minuto.','Add the chopped walnuts, seeds and honey and stir for 1 minute.'),
 ('Lasă granola să se răcorească și servește-o cu iaurtul și stafidele.','Deixe a granola esfriar e sirva com o iogurte e as uvas-passas.','Let the granola cool and serve it with the yogurt and raisins.')]),
('gb2fursecuriovaz',('Fursecuri de ovăz cu banană și stafide, cu lapte','Biscoitos de aveia com banana e uvas-passas, com leite','Oat cookies with banana and raisins, with milk'),25,'ro','ovaz:60,banana:100,stafide:20,nuci:10,lapte:200',[
 ('Încinge cuptorul la 180 de grade.','Preaqueça o forno a 180 graus.','Heat the oven to 180 degrees C.'),
 ('Pisează banana și amestec-o cu ovăzul, stafidele și nucile tocate.','Amasse a banana e misture com a aveia, as uvas-passas e as nozes picadas.','Mash the banana and mix it with the oats, raisins and chopped walnuts.'),
 ('Formează 4-5 fursecuri pe o tavă și coace 15 minute.','Forme 4 a 5 biscoitos em uma assadeira e asse por 15 minutos.','Shape 4-5 cookies on a tray and bake for 15 minutes.'),
 ('Servește cu un pahar de lapte.','Sirva com um copo de leite.','Serve with a glass of milk.')]),
('gb2meidovleac',('Terci de mei cu dovleac și semințe de dovleac','Mingau de painço com abóbora e sementes de abóbora','Millet porridge with pumpkin and pumpkin seeds'),30,'ro','mei:50,dovleac:150,lapte:200,dovleacs:10,miere:5',[
 ('Taie dovleacul cubulețe și fierbe-l cu meiul în lapte și 100 ml de apă, 20 de minute.','Corte a abóbora em cubos e cozinhe com o painço no leite e 100 ml de água por 20 minutos.','Dice the pumpkin and cook it with the millet in the milk and 100 ml of water for 20 minutes.'),
 ('Pisează ușor cu furculița până obții un terci cremos.','Amasse levemente com um garfo até obter um mingau cremoso.','Mash lightly with a fork into a creamy porridge.'),
 ('Servește cu mierea și semințele de dovleac prăjite.','Sirva com o mel e as sementes de abóbora torradas.','Serve with the honey and toasted pumpkin seeds.')]),
('gb2dovleaccopt',('Dovleac copt cu iaurt grecesc, miere și nuci','Abóbora assada com iogurte grego, mel e nozes','Roasted pumpkin with Greek yogurt, honey and walnuts'),35,'ro','dovleac:250,iaurtg:150,miere:8,nuci:15,scortisoara:1',[
 ('Încinge cuptorul la 200 de grade și taie dovleacul felii.','Preaqueça o forno a 200 graus e corte a abóbora em fatias.','Heat the oven to 200 degrees C and cut the pumpkin into slices.'),
 ('Presară scorțișoară și coace 25 de minute, până se înmoaie.','Polvilhe canela e asse por 25 minutos, até amolecer.','Sprinkle with cinnamon and roast for 25 minutes until soft.'),
 ('Servește dovleacul cald cu iaurt, miere și nuci.','Sirva a abóbora quente com iogurte, mel e nozes.','Serve the warm pumpkin with yogurt, honey and walnuts.')]),
('gb2grisportocale',('Budincă de griș cu portocale','Pudim de sêmola com laranja','Semolina pudding with oranges'),20,'ro','gris:40,lapte:250,portocale:150,miere:8,migdale:10',[
 ('Fierbe grișul în lapte 5 minute, amestecând, și toarnă în două caserole.','Cozinhe a sêmola no leite por 5 minutos, mexendo, e despeje em duas forminhas.','Cook the semolina in the milk for 5 minutes, stirring, and pour into two ramekins.'),
 ('Lasă la rece 15 minute.','Deixe esfriar por 15 minutos.','Chill for 15 minutes.'),
 ('Curăță portocalele, taie-le felii și servește-le peste budincă cu miere și migdale.','Descasque as laranjas, corte em fatias e sirva sobre o pudim com mel e amêndoas.','Peel the oranges, slice them and serve over the pudding with honey and almonds.')]),
('gb2cremarodie',('Pâine cu brânză cremă, rodie și miere','Pão com cream cheese, romã e mel','Bread with cream cheese, pomegranate and honey'),6,'med','paineint:60,branzacrema:40,rodie:0.5,miere:5,cottage:80',[
 ('Prăjește pâinea și amestecă brânza cremă cu cottage.','Torre o pão e misture o cream cheese com o cottage.','Toast the bread and mix the cream cheese with the cottage cheese.'),
 ('Întinde crema pe pâine.','Espalhe o creme no pão.','Spread the cream on the bread.'),
 ('Adaugă sâmburii de rodie și mierea.','Acrescente as sementes de romã e o mel.','Top with the pomegranate seeds and honey.')]),
('gb2ovazcacaozmeura',('Ovăz rece cu cacao, zmeură și iaurt','Aveia fria com cacau, framboesas e iogurte','Cold oats with cocoa, raspberries and yogurt'),5,'med','ovaz:40,iaurtn:120,lapte:100,cacao:8,zmeura:80,miere:5',[
 ('Amestecă ovăzul cu iaurtul, laptele, cacao și mierea și lasă la frigider peste noapte.','Misture a aveia com o iogurte, o leite, o cacau e o mel e deixe na geladeira durante a noite.','Mix the oats with the yogurt, milk, cocoa and honey and refrigerate overnight.'),
 ('Dimineața dezgheață zmeura.','De manhã, descongele as framboesas.','In the morning, thaw the raspberries.'),
 ('Pune zmeura deasupra și servește rece.','Coloque as framboesas por cima e sirva frio.','Top with the raspberries and serve cold.')]),
('gb2smoothiemorcov',('Smoothie de morcov, portocală și ghimbir cu iaurt','Smoothie de cenoura, laranja e gengibre com iogurte','Carrot, orange and ginger smoothie with yogurt'),8,'med','morcovi:100,portocale:150,ghimbir:3,iaurtg:120,ovaz:20',[
 ('Curăță morcovul și taie-l bucăți mici; curăță portocalele.','Descasque a cenoura e corte em pedaços pequenos; descasque as laranjas.','Peel the carrot and cut it into small pieces; peel the oranges.'),
 ('Pune totul în blender cu ghimbirul ras, iaurtul și ovăzul.','Coloque tudo no liquidificador com o gengibre ralado, o iogurte e a aveia.','Put everything in a blender with the grated ginger, yogurt and oats.'),
 ('Mixează 2 minute până devine neted.','Bata por 2 minutos até ficar liso.','Blend for 2 minutes until smooth.')]),
('gb2iaurttarate',('Iaurt cu tărâțe de ovăz, mere și scorțișoară','Iogurte com farelo de aveia, maçã e canela','Yogurt with oat bran, apple and cinnamon'),5,'med','iaurtn:200,tarate:25,mar:100,scortisoara:1,nuci:10',[
 ('Pune iaurtul într-un bol și amestecă tărâțele de ovăz.','Coloque o iogurte em uma tigela e misture o farelo de aveia.','Put the yogurt in a bowl and stir in the oat bran.'),
 ('Rade mărul deasupra.','Rale a maçã por cima.','Grate the apple on top.'),
 ('Presară scorțișoara și nucile sparte.','Polvilhe a canela e as nozes picadas.','Sprinkle with the cinnamon and chopped walnuts.')]),
('gb2bagelridichi',('Bagel integral cu brânză cremă și ridichi','Bagel integral com cream cheese e rabanetes','Wholegrain bagel with cream cheese and radishes'),8,'fr','bagel:1,branzacrema:40,ridichi:60,oua:1,verdeata:3',[
 ('Fierbe oul 8 minute, curăță-l și taie-l felii.','Cozinhe o ovo por 8 minutos, descasque e corte em fatias.','Boil the egg for 8 minutes, peel and slice it.'),
 ('Taie bagelul în două, prăjește-l și unge-l cu brânză cremă.','Corte a bagel ao meio, torre e espalhe o cream cheese.','Halve the bagel, toast it and spread with cream cheese.'),
 ('Adaugă ridichile felii, oul și verdeața.','Acrescente os rabanetes fatiados, o ovo e as ervas.','Top with the sliced radishes, egg and herbs.')]),
('gb2wraphumus',('Wrap cu humus, ton și legume proaspete','Wrap de homus com atum e legumes frescos','Hummus wrap with tuna and fresh vegetables'),8,'med','tortilla:1.5,humus:50,ton:60,castraveti:60,rucola:20',[
 ('Unge tortilla cu humus.','Espalhe o homus na tortilha.','Spread the tortilla with hummus.'),
 ('Adaugă tonul scurs, castraveții tăiați fâșii și rucola.','Acrescente o atum escorrido, o pepino em tiras e a rúcula.','Add the drained tuna, cucumber strips and rocket.'),
 ('Rulează strâns și taie în două.','Enrole firme e corte ao meio.','Roll tightly and cut in half.')]),
('gb2tofuardeicopt',('Tofu la tigaie cu ardei copt pe pâine integrală','Tofu na frigideira com pimentão assado no pão integral','Pan-fried tofu with roasted pepper on wholegrain bread'),15,'as','tofu:120,ardeicopt:50,paineint:60,ulei:4,usturoi:3',[
 ('Taie tofu felii groase și usucă-le cu un prosop.','Corte o tofu em fatias grossas e seque com um pano.','Cut the tofu into thick slices and pat them dry.'),
 ('Rumenește tofu în ulei 3 minute pe fiecare parte, cu usturoiul pisat.','Doure o tofu no óleo por 3 minutos de cada lado, com o alho amassado.','Brown the tofu in the oil for 3 minutes per side with the crushed garlic.'),
 ('Servește pe pâine prăjită, cu fâșii de ardei copt.','Sirva sobre o pão torrado, com tiras de pimentão assado.','Serve on toasted bread with strips of roasted pepper.')]),
('gb2cartofiouabv',('Cartofi la cuptor cu ou și brânză de vaci','Batatas assadas com ovo e queijo fresco','Baked potatoes with egg and fresh cheese'),40,'ro','cartofi:250,oua:2,branzavaci:80,ulei:5,verdeata:5',[
 ('Încinge cuptorul la 200 de grade și taie cartofii felii groase.','Preaqueça o forno a 200 graus e corte as batatas em fatias grossas.','Heat the oven to 200 degrees C and cut the potatoes into thick slices.'),
 ('Amestecă-i cu ulei, sare și piper și coace 25 de minute.','Misture com óleo, sal e pimenta e asse por 25 minutos.','Toss with oil, salt and pepper and roast for 25 minutes.'),
 ('Fierbe ouăle 8 minute și taie-le.','Cozinhe os ovos por 8 minutos e corte.','Boil the eggs for 8 minutes and slice them.'),
 ('Servește cartofii cu ouăle, brânza de vaci și verdeață.','Sirva as batatas com os ovos, o queijo fresco e ervas.','Serve the potatoes with the eggs, fresh cheese and herbs.')]),
('gb2painecottagemar',('Pâine de secară cu cottage, mere și scorțișoară','Pão de centeio com cottage, maçã e canela','Rye bread with cottage cheese, apple and cinnamon'),6,'ro','painesecara:70,cottage:120,mar:100,scortisoara:1,miere:5',[
 ('Prăjește pâinea de secară și unge-o cu cottage.','Torre o pão de centeio e espalhe o cottage.','Toast the rye bread and spread it with cottage cheese.'),
 ('Taie mărul felii subțiri și așază-le deasupra.','Corte a maçã em fatias finas e disponha por cima.','Slice the apple thinly and arrange it on top.'),
 ('Presară scorțișoară și toarnă puțină miere.','Polvilhe canela e regue com um pouco de mel.','Sprinkle with cinnamon and drizzle with a little honey.')]),
]
emit_recipes('b2b',R)

import sys;sys.path.insert(0,__import__('os').path.dirname(__import__('os').path.abspath(__file__)))
from lib import *
# id, ro, pt, en, unit, preț (lei/kg|l|buc), flags, cat, kcal, prot, carb (la 100 g/ml sau pe bucată), pachet, zile, congelabil, NUT[na mg, grăsimi sat g, fibre g, zahăr g]
N=[
('musli','Musli fără zahăr adăugat','Muesli sem açúcar adicionado','Sugar-free muesli','g',24,'gluten nuts','CM',370,10,62,500,180,0,[10,1.5,8,12]),
('granola','Granola cu nuci','Granola com nozes','Granola with nuts','g',34,'gluten nuts','CM',450,10,60,400,120,0,[15,3,6,18]),
('quinoa','Quinoa','Quinoa','Quinoa','g',38,'','CM',368,14,64,500,365,0,[5,0.7,7,1.5]),
('hrisca','Hrișcă','Trigo-sarraceno','Buckwheat','g',14,'','CM',343,13,71,500,365,0,[1,0.7,10,1]),
('gris','Griș','Sêmola','Semolina','g',7,'gluten','CM',360,11,73,500,365,0,[1,0.2,3,1]),
('cuscus','Cușcuș','Cuscuz marroquino','Couscous','g',13,'gluten','CM',360,13,73,500,365,0,[10,0.2,5,2]),
('painesecara','Pâine de secară','Pão de centeio','Rye bread','g',14,'gluten','CM',259,8.5,48,500,5,1,[500,0.3,6,3]),
('bagel','Bagel integral','Bagel integral','Wholegrain bagel','buc',3.2,'gluten','CM',250,10,48,4,5,1,[400,0.4,5,5]),
('tarate','Tărâțe de ovăz','Farelo de aveia','Oat bran','g',16,'gluten','CM',246,17,66,400,180,0,[3,1.2,15,1]),
('fainaint','Făină integrală','Farinha integral','Wholemeal flour','g',6.5,'gluten','CM',340,13,64,1000,180,0,[3,0.3,10,1]),
('unt','Unt','Manteiga','Butter','g',58,'dairy','LO',717,0.9,0.1,200,30,1,[11,51,0,0.1]),
('miere','Miere','Mel','Honey','g',48,'honey','CM',304,0.3,82,400,730,0,[4,0,0,82]),
('untarahide','Unt de arahide','Pasta de amendoim','Peanut butter','g',32,'nuts','CM',600,25,12,350,365,0,[400,8,6,5]),
('cacao','Cacao neagră','Cacau em pó','Cocoa powder','g',55,'','CM',228,20,12,100,365,0,[20,8,33,1]),
('seminteinul','Semințe de in','Sementes de linhaça','Flaxseed','g',22,'','CM',534,18,29,250,365,0,[30,3.7,27,1.6]),
('floarea','Semințe de floarea-soarelui','Sementes de girassol','Sunflower seeds','g',15,'','CM',584,21,20,250,180,0,[9,4.5,9,2.6]),
('susan','Susan','Gergelim','Sesame seeds','g',26,'','CM',573,18,23,200,365,0,[11,7,12,0.3]),
('stafide','Stafide','Uvas-passas','Raisins','g',24,'','CM',299,3,79,200,365,0,[11,0,4,59]),
('caise','Caise uscate','Damascos secos','Dried apricots','g',32,'','CM',241,3.4,63,200,365,0,[10,0,7,53]),
('smochine','Smochine uscate','Figos secos','Dried figs','g',40,'','CM',249,3.3,64,200,365,0,[10,0.1,10,48]),
('arahide','Arahide prăjite nesărate','Amendoim torrado sem sal','Unsalted roasted peanuts','g',26,'nuts','CM',585,24,21,200,180,0,[6,7,8,4]),
('branzacrema','Brânză cremă','Queijo cremoso','Cream cheese','g',38,'dairy','LO',250,6,4,150,14,0,[400,13,0,3.5]),
('chefir','Chefir','Kefir','Kefir','ml',9,'dairy','LO',52,3.4,4.7,500,10,0,[40,1.4,0,4.7]),
('urda','Urdă','Ricota fresca (urdă)','Urdă fresh cheese','g',24,'dairy','LO',174,11,3,250,5,0,[120,5,0,3]),
('cottage','Brânză cottage','Queijo cottage','Cottage cheese','g',28,'dairy','LO',98,11,3.4,200,7,0,[350,1.7,0,3]),
('feta','Brânză feta','Queijo feta','Feta cheese','g',38,'dairy','LO',264,14,4,200,14,0,[1100,15,0,4]),
('parmezan','Parmezan','Parmesão','Parmesan','g',75,'dairy','LO',431,38,4,100,60,1,[1600,19,0,0]),
('rodie','Rodie','Romã','Pomegranate','buc',6,'','LF',190,3.5,42,1,14,0,[8,0.4,11,38]),
('struguri','Struguri','Uvas','Grapes','g',14,'','LF',69,0.7,18,500,7,0,[2,0.1,0.9,16]),
('grapefruit','Grapefruit','Toranja','Grapefruit','buc',4.5,'','LF',90,1.8,22,1,14,0,[0,0,3.7,16]),
('dovleac','Dovleac','Abóbora','Pumpkin','g',4.5,'','LF',26,1,6.5,1000,14,0,[1,0.1,0.5,2.8]),
('verdeata','Verdeață proaspătă (pătrunjel, mărar)','Ervas frescas (salsa, endro)','Fresh herbs (parsley, dill)','g',50,'','LF',36,3,5,50,5,0,[56,0,3.3,0.9]),
('sunca','Șuncă de curcan','Presunto de peru','Turkey ham','g',52,'meat','CP',105,18,1.5,120,7,1,[1100,0.8,0,1]),
('bacon','Bacon','Bacon','Bacon','g',55,'meat pork','CP',417,13,1,150,14,1,[1700,13,0,0]),
('sardine','Sardine în ulei (conservă)','Sardinha em óleo (conserva)','Sardines in oil (canned)','g',58,'fish','CP',208,25,0,120,365,0,[500,3,0,0]),
]
CATN={'LF':'LF','LO':'LO','CP':'CP','CM':'CM'}
emit_ingredients('00_ing',[(a,b,c,d,e,f,g,CATN[h],*t) for (a,b,c,d,e,f,g,h,*t) in N])
print(len(N),'ingrediente')

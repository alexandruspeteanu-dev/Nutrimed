import sys;sys.path.insert(0,__import__('os').path.dirname(__import__('os').path.abspath(__file__)))
from lib import *
N=[
('scortisoara','Scorțișoară','Canela','Cinnamon','g',120,'','CM',247,4,81,40,730,0,[10,0.3,53,2]),
('cocosfulgi','Fulgi de cocos','Coco ralado','Desiccated coconut','g',38,'','CM',660,6,24,200,180,0,[20,57,16,7]),
('merisoare','Merișoare uscate','Cranberries secas','Dried cranberries','g',55,'','CM',308,0.1,82,150,365,0,[5,0,5,65]),
('zmeura','Zmeură congelată','Framboesas congeladas','Frozen raspberries','g',45,'','LF',52,1.2,12,300,180,1,[1,0,6.5,4.4]),
('tahini','Pastă de susan (tahini)','Pasta de gergelim (tahine)','Tahini','g',55,'','CM',595,17,21,300,180,0,[115,7.5,9,0.5]),
('mei','Mei decorticat','Painço','Hulled millet','g',12,'','CM',378,11,73,500,365,0,[5,0.7,8.5,1]),
('mascarpone','Mascarpone','Mascarpone','Mascarpone','g',45,'dairy','LO',429,4.6,3.5,250,14,0,[40,24,0,3.5]),
('rosiiuscate','Roșii uscate în ulei','Tomates secos em óleo','Sun-dried tomatoes in oil','g',60,'','CM',213,5,23,200,60,0,[700,3,6,13]),
('mustar','Muștar','Mostarda','Mustard','g',20,'','CM',66,4,6,200,180,0,[1200,0.3,3,2]),
('castravetimurati','Castraveți murați','Pepinos em conserva','Pickled cucumbers','g',9,'','CM',15,0.7,2.3,670,180,0,[1200,0,1,1]),
('laptebatut','Lapte bătut','Leitelho (lapte bătut)','Buttermilk (lapte bătut)','ml',9,'dairy','LO',40,3.3,4.8,450,10,0,[50,1,0,4.8]),
('ridichi','Ridichi','Rabanetes','Radishes','g',9,'','LF',16,0.7,3.4,250,7,0,[39,0,1.6,1.9]),
('ardeicopt','Ardei copt (borcan)','Pimentão assado (conserva)','Roasted peppers (jar)','g',22,'','CM',30,1,6,330,180,0,[500,0,2,4]),
]
emit_ingredients('01_ing',N)
print(len(N),'ingrediente')

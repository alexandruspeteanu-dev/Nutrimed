(function(){
var P={
"Scorțișoară": "Canela",
"Fulgi de cocos": "Coco ralado",
"Merișoare uscate": "Cranberries secas",
"Zmeură congelată": "Framboesas congeladas",
"Pastă de susan (tahini)": "Pasta de gergelim (tahine)",
"Mei decorticat": "Painço",
"Mascarpone": "Mascarpone",
"Roșii uscate în ulei": "Tomates secos em óleo",
"Muștar": "Mostarda",
"Castraveți murați": "Pepinos em conserva",
"Lapte bătut": "Leitelho (lapte bătut)",
"Ridichi": "Rabanetes",
"Ardei copt (borcan)": "Pimentão assado (conserva)"
};
var E={
"Scorțișoară": "Cinnamon",
"Fulgi de cocos": "Desiccated coconut",
"Merișoare uscate": "Dried cranberries",
"Zmeură congelată": "Frozen raspberries",
"Pastă de susan (tahini)": "Tahini",
"Mei decorticat": "Hulled millet",
"Mascarpone": "Mascarpone",
"Roșii uscate în ulei": "Sun-dried tomatoes in oil",
"Muștar": "Mustard",
"Castraveți murați": "Pickled cucumbers",
"Lapte bătut": "Buttermilk (lapte bătut)",
"Ridichi": "Radishes",
"Ardei copt (borcan)": "Roasted peppers (jar)"
};
Object.keys(P).forEach(function(k){if(typeof PT_DATA!=='undefined')PT_DATA[k]=P[k];if(typeof EN_DATA!=='undefined')EN_DATA[k]=E[k];});
})();

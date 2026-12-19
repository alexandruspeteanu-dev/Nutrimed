(function(){
var P={
"Cotlete de miel": "Costeletas de borrego",
"Doradă (file)": "Dourada (filetes)",
"Sparanghel": "Espargos",
"Camembert": "Camembert",
"Găluște de cartofi (gnocchi)": "Nhoque"
};
var E={
"Cotlete de miel": "Lamb chops",
"Doradă (file)": "Sea bream fillet",
"Sparanghel": "Asparagus",
"Camembert": "Camembert",
"Găluște de cartofi (gnocchi)": "Potato gnocchi"
};
Object.keys(P).forEach(function(k){if(typeof PT_DATA!=='undefined')PT_DATA[k]=P[k];if(typeof EN_DATA!=='undefined')EN_DATA[k]=E[k];});
})();

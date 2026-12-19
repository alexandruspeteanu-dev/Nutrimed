(function(){
var P={
"Zahăr": "Açúcar",
"Maioneză": "Maionese",
"Drojdie proaspătă": "Fermento fresco",
"Ciocolată neagră": "Chocolate preto",
"Ciolan afumat de porc": "Chispe fumado de porco",
"Carne de miel (pulpă)": "Carne de borrego (perna)"
};
var E={
"Zahăr": "Sugar",
"Maioneză": "Mayonnaise",
"Drojdie proaspătă": "Fresh yeast",
"Ciocolată neagră": "Dark chocolate",
"Ciolan afumat de porc": "Smoked pork knuckle",
"Carne de miel (pulpă)": "Lamb meat (leg)"
};
Object.keys(P).forEach(function(k){if(typeof PT_DATA!=='undefined')PT_DATA[k]=P[k];if(typeof EN_DATA!=='undefined')EN_DATA[k]=E[k];});
})();

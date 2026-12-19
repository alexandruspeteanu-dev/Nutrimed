(function(){
var P={
"Prune uscate": "Ameixas secas",
"Fulgi de porumb fără zahăr": "Flocos de milho sem açúcar",
"Brânză de burduf": "Queijo burduf (romeno)",
"Pastramă de curcan": "Pastrami de peru",
"Orz perlat": "Cevada perolada",
"Gem de fructe fără zahăr adăugat": "Geleia de frutas sem açúcar adicionado",
"Unt de migdale": "Pasta de amêndoa"
};
var E={
"Prune uscate": "Dried prunes",
"Fulgi de porumb fără zahăr": "Sugar-free corn flakes",
"Brânză de burduf": "Burduf cheese",
"Pastramă de curcan": "Turkey pastrami",
"Orz perlat": "Pearl barley",
"Gem de fructe fără zahăr adăugat": "Fruit jam with no added sugar",
"Unt de migdale": "Almond butter"
};
Object.keys(P).forEach(function(k){if(typeof PT_DATA!=='undefined')PT_DATA[k]=P[k];if(typeof EN_DATA!=='undefined')EN_DATA[k]=E[k];});
})();

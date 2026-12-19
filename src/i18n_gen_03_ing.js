(function(){
var P={
"Zacuscă de legume": "Zacusca de legumes (pasta romena)",
"Vișine congelate": "Ginjas congeladas",
"Semințe de dovleac": "Sementes de abóbora",
"Brânză topită": "Queijo fundido",
"Mango congelat": "Manga congelada"
};
var E={
"Zacuscă de legume": "Vegetable relish (zacuscă)",
"Vișine congelate": "Frozen sour cherries",
"Semințe de dovleac": "Pumpkin seeds",
"Brânză topită": "Processed cheese spread",
"Mango congelat": "Frozen mango"
};
Object.keys(P).forEach(function(k){if(typeof PT_DATA!=='undefined')PT_DATA[k]=P[k];if(typeof EN_DATA!=='undefined')EN_DATA[k]=E[k];});
})();

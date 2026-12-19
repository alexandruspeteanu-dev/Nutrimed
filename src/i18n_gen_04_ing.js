(function(){
var P={
"Cod (file congelat)": "Bacalhau fresco (filete congelados)",
"Calamar inele congelat": "Anéis de lula congelados",
"Cârnați proaspeți de porc": "Salsichas frescas de porco",
"Bulgur": "Bulgur",
"Lapte de cocos": "Leite de coco",
"Pastă de curry": "Pasta de caril",
"Păstârnac": "Pastinaca",
"Costiță de porc": "Costelinha de porco"
};
var E={
"Cod (file congelat)": "Cod fillet (frozen)",
"Calamar inele congelat": "Frozen squid rings",
"Cârnați proaspeți de porc": "Fresh pork sausages",
"Bulgur": "Bulgur",
"Lapte de cocos": "Coconut milk",
"Pastă de curry": "Curry paste",
"Păstârnac": "Parsnip",
"Costiță de porc": "Pork ribs"
};
Object.keys(P).forEach(function(k){if(typeof PT_DATA!=='undefined')PT_DATA[k]=P[k];if(typeof EN_DATA!=='undefined')EN_DATA[k]=E[k];});
})();

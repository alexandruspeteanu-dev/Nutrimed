(function(){
var E={'Piept de curcan':'Turkey breast','Carne tocată de curcan':'Ground turkey','Cotlet de porc fără os':'Boneless pork chop','Ceafă de porc fără os':'Boneless pork neck','Mușchiuleț de porc':'Pork tenderloin','Ficat de pui':'Chicken liver','Aripioare de pui':'Chicken wings','Orez basmati':'Basmati rice','Fenicul':'Fennel','Cașcaval':'Kashkaval cheese'};
var P={'Piept de curcan':'Peito de peru','Carne tocată de curcan':'Carne moída de peru','Cotlet de porc fără os':'Costeleta de porco sem osso','Ceafă de porc fără os':'Copa lombo de porco sem osso','Mușchiuleț de porc':'Lombo de porco','Ficat de pui':'Fígado de frango','Aripioare de pui':'Asinhas de frango','Orez basmati':'Arroz basmati','Fenicul':'Funcho','Cașcaval':'Queijo cascaval'};
Object.keys(E).forEach(function(k){if(typeof EN_DATA!=='undefined')EN_DATA[k]=E[k];if(typeof PT_DATA!=='undefined')PT_DATA[k]=P[k];});
})();

(function(){
var K1='Planul pune la prânz și cină rețete cu carne sau pește. Poți schimba oricând o masă cu orice rețetă dorești, de exemplu ovăz cu iaurt, mere și nuci.',K2='Oricând poți schimba o masă din plan cu altă rețetă, inclusiv ovăz cu fructe.',K3='fără cost în plus',K4='Metabolism de bază (formula Mifflin-St Jeor): {n} × {n} + {n} × {n} − {n} × {n} − {n} =';
if(typeof EN_UI!=='undefined'){
EN_UI[K1]='The plan puts recipes with meat or fish at lunch and dinner. You can swap any meal for any recipe you like at any time, for example oats with yogurt, apples and walnuts.';
EN_UI[K2]='You can swap any meal in the plan for another recipe at any time, including oats with fruit.';
EN_UI[K3]='no extra cost';
EN_UI[K4]='Basal metabolism (Mifflin-St Jeor formula): {n} × {n} + {n} × {n} − {n} × {n} − {n} =';
EN_PH.push(['zile','days']);}
if(typeof PT_UI!=='undefined'){
PT_UI[K1]='O plano coloca, no almoço e no jantar, receitas com carne ou peixe. Você pode trocar qualquer refeição por qualquer receita que quiser, a qualquer momento, por exemplo aveia com iogurte, maçã e nozes.';
PT_UI[K2]='Você pode trocar a qualquer momento uma refeição do plano por outra receita, inclusive aveia com frutas.';
PT_UI[K3]='sem custo extra';
PT_UI[K4]='Metabolismo basal (fórmula de Mifflin-St Jeor): {n} × {n} + {n} × {n} − {n} × {n} − {n} =';
PT_PH.push(['zile','dias']);}
})();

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

(function(){
var K={a:'Planul și preferințele se salvează automat (ultima salvare la {n}:{n}).',b:'Planul și preferințele se salvează automat.',c:'Se salvează…',d:'Ultimele modificări nu s-au putut salva.',e:'Poți încerca din nou sau poți ieși oricum.',f:'Încearcă din nou',g:'Ieși oricum',h:'Datele din cont au fost încărcate'};
if(typeof EN_UI!=='undefined'){EN_UI[K.a]='Your plan and preferences are saved automatically (last saved at {n}:{n}).';EN_UI[K.b]='Your plan and preferences are saved automatically.';EN_UI[K.c]='Saving…';EN_UI[K.d]='Your latest changes could not be saved.';EN_UI[K.e]='You can try again or sign out anyway.';EN_UI[K.f]='Try again';EN_UI[K.g]='Sign out anyway';EN_UI[K.h]='Your account data has been loaded';}
if(typeof PT_UI!=='undefined'){PT_UI[K.a]='O plano e as preferências são salvos automaticamente (último salvamento às {n}:{n}).';PT_UI[K.b]='O plano e as preferências são salvos automaticamente.';PT_UI[K.c]='Salvando…';PT_UI[K.d]='Não foi possível salvar as últimas alterações.';PT_UI[K.e]='Você pode tentar de novo ou sair mesmo assim.';PT_UI[K.f]='Tentar de novo';PT_UI[K.g]='Sair mesmo assim';PT_UI[K.h]='Os dados da conta foram carregados';}
})();

(function(){
var A={'Salvat în cont la {n}:{n}.':['Saved to your account at {n}:{n}.','Salvo na conta às {n}:{n}.'],'Totul e salvat în cont.':['Everything is saved to your account.','Tudo está salvo na conta.'],'Nu am putut salva. Verifică internetul și încearcă din nou.':['Could not save. Check your internet and try again.','Não foi possível salvar. Verifique a internet e tente de novo.']};
Object.keys(A).forEach(function(k){if(typeof EN_UI!=='undefined')EN_UI[k]=A[k][0];if(typeof PT_UI!=='undefined')PT_UI[k]=A[k][1];});
})();

(function(){
var A={'Ești sigur că vrei să ieși?':['Are you sure you want to sign out?','Tem certeza de que quer sair?'],'Ai modificări nesalvate. Dacă ieși fără să salvezi, se pierd.':['You have unsaved changes. If you sign out without saving, they will be lost.','Você tem alterações não salvas. Se sair sem salvar, elas serão perdidas.']};
Object.keys(A).forEach(function(k){if(typeof EN_UI!=='undefined')EN_UI[k]=A[k][0];if(typeof PT_UI!=='undefined')PT_UI[k]=A[k][1];});
})();

(function(){
var A={'Evaluarea ta':['Your rating','Sua avaliação'],'{n} stele':['{n} stars','{n} estrelas'],'1 vot':['1 vote','1 voto'],'{n} voturi':['{n} votes','{n} votos'],'Media evaluărilor':['Average rating','Média das avaliações'],'Conectează-te în cont ca votul tău să conteze în media tuturor.':['Sign in so your vote counts toward the overall average.','Entre na conta para que seu voto conte na média de todos.'],'Nu o mai punem în planurile viitoare.':['We will not put it in future plans.','Não vamos mais colocá-la em planos futuros.'],'Nicio rețetă exclusă. Rețetele evaluate cu 1 sau 2 stele nu mai apar în planuri.':['No recipes excluded. Recipes you rate 1 or 2 stars will no longer appear in plans.','Nenhuma receita excluída. Receitas avaliadas com 1 ou 2 estrelas não aparecem mais nos planos.']};
Object.keys(A).forEach(function(k){if(typeof EN_UI!=='undefined')EN_UI[k]=A[k][0];if(typeof PT_UI!=='undefined')PT_UI[k]=A[k][1];});
})();
(function(){var E={"Taie ceapa și ardeiul gras roșu fâșii subțiri, iar ciupercile felii.": "Slice the onion and red bell pepper into thin strips and the mushrooms into slices.", "Încinge uleiul într-o tigaie și călește ceapa și ardeiul 3 minute.": "Heat the oil in a pan and sauté the onion and pepper for 3 minutes.", "Adaugă ciupercile cu un praf de sare și piper și gătește 5 minute, apoi spanacul încă 1 minut până se înmoaie. Scoate legumele din tigaie.": "Add the mushrooms with a pinch of salt and pepper and cook for 5 minutes, then the spinach for 1 more minute until wilted. Take the vegetables out of the pan.", "Bate ouăle cu un praf de sare și toarnă-le în aceeași tigaie, la foc mic, 2-3 minute.": "Beat the eggs with a pinch of salt and pour them into the same pan over low heat for 2-3 minutes.", "Pune legumele pe jumătate din omletă, împătură-o și servește-o cu pâinea integrală.": "Place the vegetables on half of the omelette, fold it over and serve with the whole-grain bread.", "Omletă cu ciuperci, spanac și ardei roșu": "Omelette with mushrooms, spinach and red pepper"},P={"Taie ceapa și ardeiul gras roșu fâșii subțiri, iar ciupercile felii.": "Corte a cebola e o pimentão vermelho em tiras finas e os cogumelos em fatias.", "Încinge uleiul într-o tigaie și călește ceapa și ardeiul 3 minute.": "Aqueça o óleo numa frigideira e refogue a cebola e o pimentão por 3 minutos.", "Adaugă ciupercile cu un praf de sare și piper și gătește 5 minute, apoi spanacul încă 1 minut până se înmoaie. Scoate legumele din tigaie.": "Junte os cogumelos com uma pitada de sal e pimenta e cozinhe por 5 minutos, depois o espinafre por mais 1 minuto até murchar. Retire os legumes da frigideira.", "Bate ouăle cu un praf de sare și toarnă-le în aceeași tigaie, la foc mic, 2-3 minute.": "Bata os ovos com uma pitada de sal e despeje na mesma frigideira em fogo baixo por 2-3 minutos.", "Pune legumele pe jumătate din omletă, împătură-o și servește-o cu pâinea integrală.": "Coloque os legumes sobre metade da omelete, dobre e sirva com o pão integral.", "Omletă cu ciuperci, spanac și ardei roșu": "Omelete com cogumelos, espinafre e pimentão vermelho"};Object.keys(E).forEach(function(k){if(typeof EN_DATA!=='undefined')EN_DATA[k]=E[k];if(typeof PT_DATA!=='undefined')PT_DATA[k]=P[k];});})();

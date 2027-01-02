(function(){
var P={
"Paste cu ton, roșii și măsline": "Massa com atum, tomate e azeitonas",
"Fierbe pastele în apă cu sare 9–10 minute și scurge-le.": "Coza a massa em água com sal 9–10 minutos e escorra.",
"Căliște roșiile tăiate cubulețe și măslinele feliate 3 minute în ulei.": "Salteie o tomate em cubos e as azeitonas fatiadas 3 minutos no azeite.",
"Adaugă tonul scurs și pastele, amestecă, pune piper și servește.": "Junte o atum escorrido e a massa, misture, tempere com pimenta e sirva.",
"Ton cu paste, roșii și măsline": "Atum com massa, tomate e azeitonas",
"Paste cu ricotta, spanac și ou": "Massa com ricota, espinafres e ovo",
"Omletă cu carne de curcan și roșii": "Omelete com carne de peru e tomate",
"Rumenește carnea tocată de curcan 4 minute în ulei.": "Doure a carne picada de peru 4 minutos no azeite.",
"Adaugă roșiile tăiate mărunt și gătește încă 2 minute.": "Junte o tomate picado e cozinhe mais 2 minutos.",
"Toarnă ouăle bătute, gătește 3 minute și servește cu pâine.": "Junte os ovos batidos, cozinhe 3 minutos e sirva com pão.",
"Fierbe cartofii curățați 20 de minute, apoi pasează-i cu untul și laptele cald.": "Coza as batatas descascadas 20 minutos e esmague-as com a manteiga e o leite morno.",
"Amestecă carnea cu oul, sare și piper, formează 4 chiftele și prăjește-le 4–5 minute pe fiecare parte.": "Misture a carne com o ovo, sal e pimenta, forme 4 almôndegas e frite-as 4–5 minutos de cada lado.",
"Fierbe fasolea verde 6 minute și servește-o cu piureul și chiftelele.": "Coza o feijão-verde 6 minutos e sirva com o puré e as almôndegas.",
"Căliște ceapa și ardeiul tăiate mărunt 5 minute în ulei.": "Salteie a cebola e o pimento picados 5 minutos no azeite.",
"Adaugă carnea tocată de curcan și rumenește-o 5 minute.": "Junte a carne picada de peru e doure-a 5 minutos.",
"Pune fasolea scursă, pasta de roșii și 300 ml apă, fierbe 20 de minute, condimentează și servește fierbinte.": "Junte o feijão escorrido, o concentrado de tomate e 300 ml de água, coza 20 minutos, tempere e sirva quente."
};
var E={
"Paste cu ton, roșii și măsline": "Pasta with tuna, tomatoes and olives",
"Fierbe pastele în apă cu sare 9–10 minute și scurge-le.": "Boil the pasta in salted water for 9–10 minutes and drain.",
"Căliște roșiile tăiate cubulețe și măslinele feliate 3 minute în ulei.": "Sauté the diced tomatoes and sliced olives in oil for 3 minutes.",
"Adaugă tonul scurs și pastele, amestecă, pune piper și servește.": "Add the drained tuna and the pasta, stir, add pepper and serve.",
"Ton cu paste, roșii și măsline": "Tuna with pasta, tomatoes and olives",
"Paste cu ricotta, spanac și ou": "Pasta with ricotta, spinach and egg",
"Omletă cu carne de curcan și roșii": "Omelette with turkey mince and tomatoes",
"Rumenește carnea tocată de curcan 4 minute în ulei.": "Brown the turkey mince in oil for 4 minutes.",
"Adaugă roșiile tăiate mărunt și gătește încă 2 minute.": "Add the chopped tomatoes and cook for 2 more minutes.",
"Toarnă ouăle bătute, gătește 3 minute și servește cu pâine.": "Pour in the beaten eggs, cook for 3 minutes and serve with bread.",
"Fierbe cartofii curățați 20 de minute, apoi pasează-i cu untul și laptele cald.": "Boil the peeled potatoes for 20 minutes, then mash them with the butter and warm milk.",
"Amestecă carnea cu oul, sare și piper, formează 4 chiftele și prăjește-le 4–5 minute pe fiecare parte.": "Mix the meat with the egg, salt and pepper, shape 4 patties and fry them 4–5 minutes per side.",
"Fierbe fasolea verde 6 minute și servește-o cu piureul și chiftelele.": "Boil the green beans for 6 minutes and serve with the mash and the patties.",
"Căliște ceapa și ardeiul tăiate mărunt 5 minute în ulei.": "Sauté the chopped onion and pepper in oil for 5 minutes.",
"Adaugă carnea tocată de curcan și rumenește-o 5 minute.": "Add the turkey mince and brown it for 5 minutes.",
"Pune fasolea scursă, pasta de roșii și 300 ml apă, fierbe 20 de minute, condimentează și servește fierbinte.": "Add the drained beans, tomato paste and 300 ml water, simmer for 20 minutes, season and serve hot."
};
Object.keys(P).forEach(function(k){if(typeof PT_DATA!=='undefined')PT_DATA[k]=P[k];if(typeof EN_DATA!=='undefined')EN_DATA[k]=E[k];});
})();

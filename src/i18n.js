/* Limbi: română (sursă) și portugheză braziliană. Traducerea se aplică pe text, după randare. */
var LANG='ro';
try{var sl=localStorage.getItem('spor-lang');if(sl==='pt'||sl==='ro'||sl==='en')LANG=sl;else{var nl=(navigator.language||'en')+'';LANG=/^ro/i.test(nl)?'ro':/^pt/i.test(nl)?'pt':'en';}}catch(e){LANG='en';}
var PT_UI={
"Alege cel puțin o masă.":"Escolha pelo menos uma refeição.",
"Alege între {n} și {n} kcal.":"Escolha entre {n} e {n} kcal.",
"Lasă cel puțin o zi.":"Deixe pelo menos um dia.",
"Nu am alte rețete pentru această masă cu restricțiile alese.":"Não tenho outras receitas para esta refeição com as restrições escolhidas.",
"Plan refăcut pentru {n} lei":"Plano refeito para {n} lei",
"Plan refăcut pentru {n} kcal pe zi":"Plano refeito para {n} kcal por dia",
"Ținta de calorii a fost scoasă":"A meta de calorias foi removida",
"Rețeta a fost pusă în plan":"A receita foi colocada no plano",
"Scrie o sumă mai mare ca 0.":"Digite um valor maior que 0.",
"Peste buget":"Acima do orçamento",
"Rezerva e folosită":"Reserva em uso",
"Ai schimbat setările după ultimul plan.":"Você mudou os ajustes depois do último plano.",
"Regenerează planul":"Gerar o plano de novo",
"Bugetul e prea mic pentru aceste setări. Încearcă mai puține mese, mai puține zile sau mai puține restricții.":"O orçamento é pequeno demais para estes ajustes. Tente menos refeições, menos dias ou menos restrições.",
"Lista apare după ce generezi un plan.":"A lista aparece depois que você gerar um plano.",
"Nicio rețetă nu se potrivește. Încearcă „Toate mesele” sau altă căutare.":"Nenhuma receita combina. Tente “Todas as refeições” ou outra busca.",
"Nu e nimic de cumpărat pentru setările actuale.":"Não há nada para comprar com os ajustes atuais.",
"Nu există încă un plan. Deschide Setări și apasă „Generează planul”.":"Ainda não há um plano. Abra Ajustes e toque em “Gerar o plano”.",
"Cu suma aleasă nu încape: mărește suma sau scade ținta.":"Com o valor escolhido não cabe: aumente o valor ou diminua a meta.",
"+{n} lei la total":"+{n} lei no total",
"Același prânz toată săptămâna":"O mesmo almoço a semana toda",
"Aceste alegeri sunt reguli: nicio rețetă nu le încalcă.":"Estas escolhas são regras: nenhuma receita as desrespeita.",
"Aceste produse nu intră în cost și nu apar pe lista de cumpărături. Sarea, piperul și condimentele sunt presupuse din casă.":"Estes itens não entram no custo nem na lista de compras. Sal, pimenta e temperos são considerados como já tendo em casa.",
"Activ":"Ativo",
"Acum țin cont de cuptor, microunde și blender. Rețetele pentru friteuză, oală lentă, oală sub presiune și grătar le adaug în curând.":"Por enquanto considero forno, micro-ondas e liquidificador. Em breve adiciono receitas para air fryer, panela elétrica de cozimento lento, panela de pressão e churrasqueira.",
"Adolescenți {n}–{n}":"Adolescentes {n}–{n}",
"Alege ce contează cel mai mult acum.":"Escolha o que mais importa agora.",
"Alege din listă":"Escolher da lista",
"Alegem mesele…":"Escolhendo as refeições…",
"Alergii și intoleranțe":"Alergias e intolerâncias",
"Alimente pe care nu le vreau":"Alimentos que não quero",
"Alocat":"Alocado",
"Altă rețetă":"Outra receita",
"Altă valoare":"Outro valor",
"Am deja în casă":"Já tenho em casa",
"Am și copii":"Tenho também crianças",
"Antrenamente zilnice sau muncă fizică":"Treinos diários ou trabalho físico",
"Anulează ultima":"Desfazer a última",
"Aragaz":"Fogão",
"Aragaz, Cuptor, Cuptor cu microunde":"Fogão, Forno, Micro-ondas",
"Asiatic":"Asiático",
"Astăzi":"Hoje",
"Atinge ce ai. Rețetele se potrivesc cu asta.":"Toque no que você tem. As receitas se adaptam a isso.",
"Atinge o masă ca să vezi ingredientele și pașii. Poți alege rețeta dorită din listă la fiecare masă.":"Toque em uma refeição para ver os ingredientes e os passos. Você pode escolher a receita que quiser da lista em cada refeição.",
"Bifează alimentele care nu-ți plac.":"Marque os alimentos de que você não gosta.",
"Bifează ce ai pus în coș. Cumperi ambalaje întregi, iar sub fiecare produs vezi în ce zile îl folosești.":"Marque o que já colocou no carrinho. Você compra embalagens inteiras e, abaixo de cada produto, vê em quais dias ele é usado.",
"Blender":"Liquidificador",
"Bucătărie":"Cozinha",
"Buget":"Orçamento",
"Buget în lei":"Orçamento em lei",
"Buget, glisor":"Orçamento, controle deslizante",
"Bugetul pentru cumpărături":"Orçamento para as compras",
"Bărbat":"Homem",
"Ca acasă":"Como em casa",
"Calorii":"Calorias",
"Calorii pe zi":"Calorias por dia",
"Calorii pe zi pentru fiecare persoană":"Calorias por dia para cada pessoa",
"Calorii pe zi pentru fiecare persoană. Porțiile fiecărei mese se măresc sau se micșorează ca să ajungi la țintă, în limita bugetului.":"Calorias por dia para cada pessoa. As porções de cada refeição aumentam ou diminuem para chegar à meta, dentro do orçamento.",
"Cantitățile se calculează pentru {n} porții de adult pe masă.":"As quantidades são calculadas para {n} porções de adulto por refeição.",
"Carne și pește":"Carnes e peixes",
"Caută rețetă":"Buscar receita",
"Caută rețetă sau ingredient":"Buscar receita ou ingrediente",
"Caută un aliment":"Buscar um alimento",
"Ce ai în bucătărie?":"O que você tem na cozinha?",
"Ce mese vrei în plan?":"Quais refeições você quer no plano?",
"Ce nu se termină în plan și cu ce poți folosi restul.":"O que sobra do plano e como aproveitar o resto.",
"Ce nu vrei să vezi niciodată?":"O que você nunca quer ver?",
"Ce rămâne dintr-un ambalaj se mănâncă a doua zi":"O que sobra de uma embalagem é comido no dia seguinte",
"Ce vrei să obții?":"O que você quer alcançar?",
"Ce zile planificăm?":"Quais dias vamos planejar?",
"Ceva nou aproape în fiecare zi":"Algo novo quase todo dia",
"Cheltuiesc mai puțin pe mâncare":"Gastar menos com comida",
"Chestionar CosmoBite Budget":"Questionário CosmoBite Budget",
"Cine mănâncă?":"Quem vai comer?",
"Cină":"Jantar",
"Continuă":"Continuar",
"Copii {n}–{n}":"Crianças {n}–{n}",
"Cost la casă":"Custo no caixa",
"Cum calculăm asta":"Como calculamos isso",
"Cum mănânci?":"Como você se alimenta?",
"Cum vrei să se simtă săptămâna?":"Como você quer que a semana seja?",
"Cumperi ambalaje întregi, iar resturile intră în alte mese. Nu aruncăm nimic.":"Você compra embalagens inteiras e as sobras entram em outras refeições. Não jogamos nada fora.",
"Cumpărături":"Compras",
"Cuptor":"Forno",
"Cuptor cu microunde":"Micro-ondas",
"Când începe planul?":"Quando o plano começa?",
"Cât de activ ești?":"Qual é o seu nível de atividade?",
"Cât mai puține repetări. Cel mai mult gătit.":"O mínimo de repetições. É o que mais dá trabalho na cozinha.",
"Câte puțin din amândouă":"Um pouco de cada",
"Câteva date despre tine":"Alguns dados sobre você",
"Câtă repetiție accepți?":"Quanta repetição você aceita?",
"Cămară":"Despensa",
"Dacă nu mănânci dimineața sau îți faci singur ceva, lasă masa nebifată.":"Se você não come de manhã ou prepara algo por conta própria, deixe a refeição desmarcada.",
"Din catalogul Lidl {n}–{n} decembrie: {n}% din cost. Alte prețuri de raft Lidl observate: {n}%. Estimări: {n}%.":"Do catálogo Lidl de {n} a {n} de dezembro: {n}% do custo. Outros preços de prateleira do Lidl observados: {n}%. Estimativas: {n}%.",
"Duminică":"Domingo",
"Familie, fără stres":"Família, sem estresse",
"Femeie":"Mulher",
"Fiecare zi se verifică față de ținta ta. Vezi imediat dacă planul acoperă ce ai nevoie.":"Cada dia é conferido com a sua meta. Veja na hora se o plano cobre o que você precisa.",
"Foarte activ":"Muito ativo",
"Friteuză cu aer cald":"Air fryer",
"Fără gluten":"Sem glúten",
"Fără lactoză":"Sem lactose",
"Fără nuci":"Sem nozes",
"Fără ouă":"Sem ovos",
"Fără pește":"Sem peixe",
"Fără porc":"Sem carne de porco",
"Fără țintă":"Sem meta",
"Generează alt plan":"Gerar outro plano",
"Generează planul":"Gerar o plano",
"Generos · {n} lei":"Generoso · {n} lei",
"Glisează din nou":"Deslizar de novo",
"Glisează la dreapta ce ai mânca, la stânga ce n-ai mânca.":"Deslize para a direita o que você comeria e para a esquerda o que não comeria.",
"Greutate (kg)":"Peso (kg)",
"Grătar":"Churrasqueira",
"Gătesc pentru familie, fără stres":"Cozinho para a família, sem estresse",
"Gătit o dată și mâncat de mai multe ori, săptămâna rămâne rapidă și ieftină. Unora le place, altora nu.":"Cozinhar uma vez e comer várias vezes deixa a semana rápida e barata. Algumas pessoas gostam, outras não.",
"Gătit o singură dată, într-o tranșă mare.":"Cozinhado uma única vez, em uma porção grande.",
"Gătit în lot":"Preparo em lote",
"Ingrediente pentru {n} persoane":"Ingredientes para {n} pessoas",
"Ingrediente pentru {n} persoană":"Ingredientes para {n} pessoa",
"Joi":"Quinta-feira",
"Lactate și ouă":"Laticínios e ovos",
"Latino":"Latino",
"Le folosim doar ca să calculăm câte calorii și proteine îți trebuie. Rămân în telefonul tău.":"Usamos apenas para calcular de quantas calorias e proteínas você precisa. Ficam no seu celular.",
"Le poți schimba oricând. Sunt estimări orientative, nu sfat medical.":"Você pode mudar a qualquer momento. São estimativas orientativas, não aconselhamento médico.",
"Legume și fructe":"Legumes e frutas",
"Linia marcată este limita de {n}%. Ultimele {n}% ({n} lei) acoperă diferențele de preț din magazin.":"A linha marcada é o limite de {n}%. Os últimos {n}% ({n} lei) cobrem as diferenças de preço na loja.",
"Luni":"Segunda-feira",
"Mai mult":"Mais",
"Mai mult: persoane":"Mais: pessoas",
"Mai mult: zile":"Mais: dias",
"Mai multe calorii și proteine":"Mais calorias e proteínas",
"Mai puțin":"Menos",
"Mai puțin: persoane":"Menos: pessoas",
"Mai puțin: zile":"Menos: dias",
"Marți":"Terça-feira",
"Masă":"Refeição",
"Mediteranean":"Mediterrâneo",
"Mese":"Refeições",
"Mese pe zi":"Refeições por dia",
"Metabolism de bază (formula Mifflin-St Jeor): {n} × {n} + {n} × {n} − {n} × {n} + {n} =":"Metabolismo basal (fórmula de Mifflin-St Jeor): {n} × {n} + {n} × {n} − {n} × {n} + {n} =",
"Mexican":"Mexicano",
"Mic dejun":"Café da manhã",
"Miercuri":"Quarta-feira",
"Mod de alimentație":"Tipo de alimentação",
"Muncă de birou, puțină mișcare":"Trabalho de escritório, pouco movimento",
"Mâine":"Amanhã",
"Nu":"Não",
"Nu am inclus ce ai în casă: ulei.":"Não incluí o que você já tem em casa: óleo.",
"Nu intră în plan":"Não entra no plano",
"O săptămână de mâncare, pe bugetul tău":"Uma semana de comida, dentro do seu orçamento",
"O înclinație, niciodată o regulă. Planul se apropie de ce-ți place, dar nu exclude nimic.":"Uma inclinação, nunca uma regra. O plano se aproxima do que você gosta, mas não exclui nada.",
"Oală lentă":"Panela de cozimento lento",
"Oală sub presiune":"Panela de pressão",
"Obiectiv":"Objetivo",
"Obiectiv, date personale, gusturi, bucătărie, zile și buget, pas cu pas.":"Objetivo, dados pessoais, gostos, cozinha, dias e orçamento, passo a passo.",
"Obișnuit · {n} lei":"Normal · {n} lei",
"Ordine A–Z":"Ordem A–Z",
"Pași":"Passos",
"Pe porție":"Por porção",
"Pe porție: ≈ {n} kcal · {n} g proteine · {n} g carbohidrați. Valori orientative.":"Por porção: ≈ {n} kcal · {n} g de proteínas · {n} g de carboidratos. Valores aproximados.",
"Pentru alergii serioase, verifică și etichetele produselor.":"Em caso de alergias graves, confira também os rótulos dos produtos.",
"Pentru familie":"Para a família",
"Pentru toți cei de la masă, pe cele {n} zile alese.":"Para todos à mesa, nos {n} dias escolhidos.",
"Persoane":"Pessoas",
"Picant":"Picante",
"Plan":"Plano",
"Planul are ≈ {n} kcal pe zi pe persoană, sub nevoile obișnuite ale unui adult. Alege o țintă de calorii din Setări sau mărește bugetul.":"O plano tem ≈ {n} kcal por dia por pessoa, abaixo da necessidade usual de um adulto. Escolha uma meta de calorias em Ajustes ou aumente o orçamento.",
"Planul tău e gata":"Seu plano está pronto",
"Plimbări sau {n}–{n} antrenamente pe săptămână":"Caminhadas ou {n}–{n} treinos por semana",
"Ponderea bugetului pentru Cină":"Peso do orçamento para o Jantar",
"Ponderea bugetului pentru Mic dejun":"Peso do orçamento para o Café da manhã",
"Ponderea bugetului pentru Prânz":"Peso do orçamento para o Almoço",
"Post":"Jejum",
"Post ortodox miercuri și vineri":"Jejum ortodoxo às quartas e sextas",
"Prag proteine":"Meta mínima de proteínas",
"Pregătim săptămâna ta":"Preparando a sua semana",
"Primul plan începe mâine, {n} dec..":"O primeiro plano começa amanhã, {n} dez..",
"Proteine minime pe zi":"Proteínas mínimas por dia",
"Proteine și calorii, zi de zi":"Proteínas e calorias, dia após dia",
"Proteine: {n} g pentru fiecare kg ({n} kg) =":"Proteínas: {n} g para cada kg ({n} kg) =",
"Prototip":"Protótipo",
"Prânz":"Almoço",
"Punem laolaltă obiectivele, preferințele și bugetul.":"Juntamos objetivos, preferências e orçamento.",
"Rapid și ușor":"Rápido e fácil",
"Refă chestionarul":"Refazer o questionário",
"Refă planul":"Refazer o plano",
"Restricții alimentare":"Restrições alimentares",
"Rezervă {n}%":"Reserva de {n}%",
"Rețetele alese de tine din listă rămân în plan. Prototip: o parte din prețuri sunt din oferta Lidl {n}–{n} decembrie, restul sunt estimări.":"As receitas que você escolheu da lista permanecem no plano. Protótipo: parte dos preços vem da oferta do Lidl de {n} a {n} de dezembro; o resto são estimativas.",
"Rețetele alese de tine rămân în plan, restul se refac.":"As receitas que você escolheu permanecem no plano; as demais são refeitas.",
"Rețetele care conțin aceste alimente nu apar în plan și nici în lista de rețete.":"Receitas com esses alimentos não aparecem no plano nem na lista de receitas.",
"Rețetele sunt orientate spre proteine și carbohidrați din legume, leguminoase și cereale integrale. Valorile nutriționale sunt orientative.":"As receitas priorizam proteínas e carboidratos de legumes, leguminosas e grãos integrais. Os valores nutricionais são aproximados.",
"Rămâne după plan":"Sobra depois do plano",
"Sari peste chestionar":"Pular o questionário",
"Sari peste zilele în care mănânci în oraș sau improvizezi.":"Pule os dias em que você come fora ou improvisa.",
"Scrie suma":"Digite o valor",
"Se ține ~{n} zile în frigider. Congelează porțiile pentru ziua {n}.":"Dura ~{n} dias na geladeira. Congele as porções do dia {n}.",
"Se ține ~{n} zile. Ultima folosire e în ziua {n}, cumpără-l mai târziu.":"Dura ~{n} dias. O último uso é no dia {n}; compre mais tarde.",
"Secțiuni":"Seções",
"Sedentar":"Sedentário",
"Setări":"Ajustes",
"CosmoBite Budget":"CosmoBite Budget",
"Spui câți lei ai. CosmoBite Budget alege mesele și face lista de cumpărături, cu prețuri reale din Lidl, Kaufland, Penny, Mega Image, Carrefour, Auchan, Selgros și Profi.":"Você diz quantos lei tem. O CosmoBite Budget escolhe as refeições e monta a lista de compras, com preços reais do Lidl, Kaufland, Penny, Mega Image, Carrefour, Auchan, Selgros e Profi.",
"Strâns · {n} lei":"Econômico · {n} lei",
"Suma ta":"Seu valor",
"Suma în lei":"Valor em lei",
"Sumele de mai sus sunt orientative, pe baza prețurilor din Lidl.":"Os valores acima são orientativos, com base nos preços do Lidl.",
"Sâmbătă":"Sábado",
"Toate mesele":"Todas as refeições",
"Toată oala: gătești o dată pentru cele {n} mese":"A panela toda: você cozinha uma vez para as {n} refeições",
"Total estimat":"Total estimado",
"Totalul e calculat pe ambalaje întregi, așa cum le cumperi. Restul dintr-un ambalaj e refolosit în alte mese din plan. Neutilizat la final: ≈ {n} lei din produse care se strică.":"O total é calculado com embalagens inteiras, como você compra. O que sobra de uma embalagem é reaproveitado em outras refeições do plano. Não utilizado no final: ≈ {n} lei em produtos perecíveis.",
"Totalul include ambalajele întregi. Prețurile reale diferă puțin de la magazin la magazin.":"O total inclui as embalagens inteiras. Os preços reais variam um pouco de loja para loja.",
"Unele mese se repetă de două-trei ori.":"Algumas refeições se repetem duas ou três vezes.",
"Ușor activ":"Levemente ativo",
"Vegan":"Vegano",
"Vegetarian":"Vegetariano",
"Vineri":"Sexta-feira",
"Vreau masă musculară":"Quero ganhar massa muscular",
"Vreau să mănânc mai sănătos":"Quero comer de forma mais saudável",
"Vreau să slăbesc":"Quero emagrecer",
"Vârstă":"Idade",
"Zile":"Dias",
"adult":"adulto",
"adulți":"adultos",
"carbohidrați":"carboidratos",
"din casă":"de casa",
"din {n} lei ·":"de {n} lei ·",
"dum. {n}":"dom. {n}",
"duminică":"domingo",
"feluri":"pratos",
"g":"g",
"grăsimi":"gorduras",
"joi":"quinta-feira",
"joi {n}":"qui. {n}",
"kcal":"kcal",
"lei":"lei",
"luni":"segunda-feira",
"luni · {n} dec.":"segunda-feira · {n} dez.",
"mar. {n}":"ter. {n}",
"marți":"terça-feira",
"mese":"refeições",
"mie. {n}":"qua. {n}",
"miercuri":"quarta-feira",
"pentru {n} zile, {n} persoane · ≈ {n} lei pe zi":"para {n} dias, {n} pessoas · ≈ {n} lei por dia",
"pentru {n} zile, {n} persoană · ≈ {n} lei pe zi":"para {n} dias, {n} pessoa · ≈ {n} lei por dia",
"post":"jejum",
"proteine":"proteínas",
"rămân {n} lei":"sobram {n} lei",
"schimbă suma":"mudar o valor",
"se repetă":"se repetem",
"sâm. {n}":"sáb. {n}",
"sâmbătă":"sábado",
"vin. {n}":"sex. {n}",
"vineri":"sexta-feira",
"{n} buc":"{n} un.",
"{n} dec.":"{n} dez.",
"{n} din {n}":"{n} de {n}",
"{n} excluse":"{n} excluídos",
"{n} g proteine":"{n} g de proteínas",
"{n} g proteine · sub pragul de {n} g":"{n} g de proteínas · abaixo da meta de {n} g",
"{n} g proteine ✓":"{n} g de proteínas ✓",
"{n} min · ≈ {n} lei / porție":"{n} min · ≈ {n} lei / porção",
"{n} min · ≈ {n} lei / porție · porție ×{n}":"{n} min · ≈ {n} lei / porção · porção ×{n}",
"{n} zile · {n} mese":"{n} dias · {n} refeições",
"{n}–{n} antrenamente pe săptămână":"{n}–{n} treinos por semana",
"· {n} kcal · {n} g carbohidrați · pe persoană":"· {n} kcal · {n} g de carboidratos · por pessoa",
"Îl poți adăuga la o salată sau o supă.":"Você pode adicionar a uma salada ou sopa.",
"Îmi place":"Eu curto",
"În aceste zile mesele sunt fără carne, pește, ouă și lactate":"Nesses dias as refeições são sem carne, peixe, ovos e laticínios",
"Înapoi":"Voltar",
"Limba":"Idioma",
"Română":"Română",
"Înapoi la cardul de dinainte":"Voltar ao cartão anterior",
"Încape în buget":"Cabe no orçamento",
"Începe":"Começar",
"Închide lista":"Fechar a lista",
"Înclinațiile tale":"Suas preferências",
"Înmulțit cu activitatea ({n}) =":"Multiplicado pela atividade ({n}) =",
"Înălțime (cm)":"Altura (cm)",
"în plan acum":"no plano agora",
"Țintele tale nutriționale rămân ale tale, indiferent cine mai e la masă.":"Suas metas nutricionais continuam sendo suas, não importa quem mais esteja à mesa.",
"Țintele tale zilnice":"Suas metas diárias",
"Țintă de calorii mai mică, cu destule proteine":"Meta de calorias menor, com proteínas suficientes",
"Țintă: {n} kcal pe zi pe persoană. Planul are ≈ {n} kcal.":"Meta: {n} kcal por dia por pessoa. O plano tem ≈ {n} kcal.",
"≈ {n} kcal · {n} g proteine":"≈ {n} kcal · {n} g de proteínas",
"≈ {n} kcal · {n} g proteine · {n} g carbohidrați · {n} min":"≈ {n} kcal · {n} g de proteínas · {n} g de carboidratos · {n} min",
"≈ {n} lei pe adult · ≈ {n} lei pe porție pe zi · Generos":"≈ {n} lei por adulto · ≈ {n} lei por porção por dia · Generoso",
"≈ {n} lei pe adult · ≈ {n} lei pe porție pe zi · Obișnuit":"≈ {n} lei por adulto · ≈ {n} lei por porção por dia · Normal",
"≈ {n} lei pe adult · ≈ {n} lei pe porție pe zi · Strâns":"≈ {n} lei por adulto · ≈ {n} lei por porção por dia · Econômico"
};
/* Fraze pentru texte compuse dinamic (cheile sunt cu litere mici). */
var PT_PH=[
["peste noapte","durante a noite"],["pentru","para"],["mic dejun","café da manhã"],["prânz","almoço"],["cină","jantar"],["am doar","tenho apenas"],["rețetă potrivită","receita adequada"],["rețete potrivite","receitas adequadas"],["restricțiilor și alimentelor excluse, așa că se repetă des.","às restrições e aos alimentos excluídos, então se repete com frequência."],["nu am nicio rețetă potrivită restricțiilor și alimentelor excluse. acea masă lipsește din plan.","não tenho nenhuma receita adequada às restrições e aos alimentos excluídos. Essa refeição fica fora do plano."],
["poți găti:","você pode cozinhar:"],["în plan:","no plano:"],["în plan","no plano"],
["preț lidl observat în dec.","preço Lidl observado em dez."],["preț lidl din august","preço Lidl de agosto"],["preț lidl","preço Lidl"],["preț estimat","preço estimado"],
["oferta de joi","oferta de quinta"],["cu lidl plus","com Lidl Plus"],["observat în","observado em"],
["folosești","você usa"],["folosit integral","usado por inteiro"],["rămân","sobram"],["buc","un."],
["sau","ou"],["ziua","dia"],["dec.","dez."],["ian.","jan."],["feb.","fev."],["apr.","abr."],["iun.","jun."],["iul.","jul."],["aug.","ago."],["sep.","set."],["oct.","out."],
["luni","segunda-feira"],["marți","terça-feira"],["miercuri","quarta-feira"],["joi","quinta-feira"],["vineri","sexta-feira"],["sâmbătă","sábado"],["duminică","domingo"],
["post","jejum"]
];
var PT_DATA={
/* ingrediente */
"Fulgi de ovăz":"Aveia em flocos","Lapte":"Leite","Lapte vegetal":"Bebida vegetal","Banane":"Bananas","Mere":"Maçãs","Kiwi":"Kiwi","Portocale":"Laranjas","Avocado":"Abacate","Ouă":"Ovos","Pâine":"Pão","Pâine integrală":"Pão integral","Telemea":"Queijo tipo feta","Brânză de vaci":"Queijo cottage","Iaurt grecesc":"Iogurte grego","Smântână":"Creme azedo","Roșii":"Tomates","Castraveți":"Pepinos","Ardei gras":"Pimentão","Salată iceberg":"Alface-americana","Ceapă":"Cebola","Usturoi":"Alho","Cartofi":"Batatas","Morcovi":"Cenouras","Varză":"Repolho","Dovlecei":"Abobrinha","Spanac congelat":"Espinafre congelado","Ciuperci":"Cogumelos","Orez brun":"Arroz integral","Paste făinoase":"Macarrão","Paste fără gluten":"Macarrão sem glúten","Mălai":"Fubá","Fasole boabe la conservă":"Feijão em conserva","Linte":"Lentilha","Năut la conservă":"Grão-de-bico em conserva","Piept de pui":"Peito de frango","Pulpe de pui":"Coxas de frango","Carne tocată (porc/vită)":"Carne moída (porco/boi)","Păstrăv eviscerat":"Truta eviscerada","Ton la conservă":"Atum em conserva","Ulei":"Óleo","Pastă de roșii":"Extrato de tomate","Tofu":"Tofu","Nuci":"Nozes","Varză murată":"Chucrute","Spată de porc fără os":"Paleta suína desossada","Clementine":"Clementinas","Kaki":"Caqui",
/* rețete */
"Ovăz cu brânză de vaci și mere":"Aveia com queijo cottage e maçã","Omletă cu spanac și telemea":"Omelete com espinafre e queijo feta","Ochiuri cu salată de roșii și castraveți":"Ovos fritos com salada de tomate e pepino","Iaurt grecesc cu ovăz, kiwi și nuci":"Iogurte grego com aveia, kiwi e nozes","Brânză de vaci cu portocală și nuci":"Queijo cottage com laranja e nozes","Tofu scramble cu spanac și ardei":"Tofu mexido com espinafre e pimentão","Terci de ovăz cu mere, nuci și lapte vegetal":"Mingau de aveia com maçã, nozes e bebida vegetal","Ouă cu avocado și salată de roșii":"Ovos com abacate e salada de tomate","Terci de mălai cu lapte vegetal și banană":"Mingau de fubá com bebida vegetal e banana","Salată de fructe cu nuci":"Salada de frutas com nozes","Piept de pui cu legume la tigaie și orez brun":"Peito de frango com legumes na frigideira e arroz integral","Salată cu piept de pui și năut":"Salada com peito de frango e grão-de-bico","Pulpe de pui la cuptor cu legume":"Coxas de frango assadas com legumes","Chiftele la cuptor cu salată de roșii și castraveți":"Almôndegas assadas com salada de tomate e pepino","Linte cu legume și ou fiert":"Lentilha com legumes e ovo cozido","Linte cu spanac și legume":"Lentilha com espinafre e legumes","Năut cu spanac și roșii":"Grão-de-bico com espinafre e tomate","Tofu la tigaie cu legume și orez brun":"Tofu na frigideira com legumes e arroz integral","Salată de ton cu fasole și legume":"Salada de atum com feijão e legumes","Păstrăv la cuptor cu dovlecei și cartofi":"Truta assada com abobrinha e batatas","Varză călită cu pui":"Repolho refogado com frango","Omletă cu legume și ciuperci":"Omelete com legumes e cogumelos","Salată cu brânză de vaci și legume":"Salada com queijo cottage e legumes","Supă de pui cu legume":"Sopa de frango com legumes","Ciorbă de legume cu linte":"Sopa de legumes com lentilha","Fasole bătută cu ceapă și varză murată":"Purê de feijão com cebola e chucrute","Dovlecei cu carne tocată și orez brun":"Abobrinha com carne moída e arroz integral","Tocăniță de pui cu ciuperci și ardei":"Ensopado de frango com cogumelos e pimentão","Ghiveci de legume la cuptor cu telemea și ou":"Legumes assados com queijo feta e ovo","Paste cu pui și spanac":"Macarrão com frango e espinafre","Paste fără gluten cu pui și spanac":"Macarrão sem glúten com frango e espinafre","Salată de năut și tofu cu legume":"Salada de grão-de-bico e tofu com legumes","Chili de fasole cu carne tocată":"Chili de feijão com carne moída","Clătite proteice cu ovăz și brânză de vaci":"Panquecas proteicas de aveia e queijo cottage","Shakshuka cu ouă, ardei și spanac":"Shakshuka com ovos, pimentão e espinafre","Brioșe cu ouă, spanac și telemea":"Muffins de ovo com espinafre e queijo feta","Ovăz peste noapte cu iaurt grecesc și clementine":"Aveia da noite com iogurte grego e clementinas","Bowl cu pui, orez brun și avocado":"Bowl de frango, arroz integral e abacate","Salată de ton cu iaurt grecesc și castraveți":"Salada de atum com iogurte grego e pepino","Chifteluțe de pui cu legume la cuptor":"Almôndegas de frango com legumes assados","Supă cremă de dovlecei cu iaurt și ou fiert":"Creme de abobrinha com iogurte e ovo cozido","Piept de pui umplut cu spanac și telemea":"Peito de frango recheado com espinafre e queijo feta","Frittata cu legume și ciuperci":"Frittata de legumes e cogumelos","Ciuperci umplute cu brânză de vaci":"Cogumelos recheados com queijo cottage","Spată de porc la cuptor cu varză călită":"Paleta suína assada com repolho refogado","Bowl cu năut, tofu și legume":"Bowl de grão-de-bico, tofu e legumes","Pui marinat în iaurt cu salată":"Frango marinado no iogurte com salada","Dovlecei umpluți cu carne și orez":"Abobrinha recheada com carne e arroz",
/* pași */
"Încălzește laptele și fierbe ovăzul 4-5 minute.":"Aqueça o leite e cozinhe a aveia por 4 a 5 minutos.",
"Lasă să se răcorească puțin și amestecă brânza de vaci.":"Deixe esfriar um pouco e misture o queijo cottage.",
"Adaugă mărul tăiat cubulețe.":"Acrescente a maçã cortada em cubinhos.",
"Călește spanacul dezghețat în ulei 3 minute.":"Refogue o espinafre descongelado no óleo por 3 minutos.",
"Bate ouăle, toarnă-le peste spanac și adaugă telemeaua mărunțită.":"Bata os ovos, despeje sobre o espinafre e acrescente o queijo feta esfarelado.",
"Gătește 3-4 minute și servește cu pâine integrală.":"Cozinhe por 3 a 4 minutos e sirva com pão integral.",
"Prăjește ouăle în ulei.":"Frite os ovos no óleo.",
"Taie roșiile și castraveții și condimentează cu sare.":"Corte os tomates e os pepinos e tempere com sal.",
"Servește ochiurile lângă salată.":"Sirva os ovos fritos ao lado da salada.",
"Pune iaurtul într-un bol.":"Coloque o iogurte em uma tigela.",
"Adaugă ovăzul și lasă 5 minute să se înmoaie.":"Acrescente a aveia e deixe amolecer por 5 minutos.",
"Pune deasupra kiwi feliat și nucile sparte.":"Cubra com kiwi fatiado e nozes quebradas.",
"Pune brânza de vaci în bol.":"Coloque o queijo cottage em uma tigela.",
"Curăță portocala și taie-o bucăți.":"Descasque a laranja e corte em pedaços.",
"Adaugă fructele și nucile sparte.":"Acrescente as frutas e as nozes quebradas.",
"Sfărâmă tofu cu furculița.":"Amasse o tofu com um garfo.",
"Călește ceapa și ardeiul în ulei 3 minute.":"Refogue a cebola e o pimentão no óleo por 3 minutos.",
"Adaugă tofu și spanacul dezghețat și gătește 5 minute, cu sare și piper.":"Acrescente o tofu e o espinafre descongelado e cozinhe por 5 minutos, com sal e pimenta.",
"Taie mărul cubulețe.":"Corte a maçã em cubinhos.",
"Fierbe ovăzul în laptele vegetal 5 minute.":"Cozinhe a aveia na bebida vegetal por 5 minutos.",
"Adaugă mărul și nucile sparte.":"Acrescente a maçã e as nozes quebradas.",
"Fierbe ouăle 8 minute și curăță-le.":"Cozinhe os ovos por 8 minutos e descasque.",
"Taie avocado, roșiile și castraveții.":"Corte o abacate, os tomates e os pepinos.",
"Servește totul împreună, cu sare și piper.":"Sirva tudo junto, com sal e pimenta.",
"Încălzește laptele vegetal.":"Aqueça a bebida vegetal.",
"Adaugă mălaiul în ploaie și amestecă 5-6 minute.":"Acrescente o fubá aos poucos, como uma chuva, e mexa por 5 a 6 minutos.",
"Servește cu banană feliată.":"Sirva com banana fatiada.",
"Curăță și taie fructele.":"Descasque e corte as frutas.",
"Amestecă-le într-un bol.":"Misture em uma tigela.",
"Presară nucile sparte.":"Salpique as nozes quebradas.",
"Fierbe orezul brun 25 de minute.":"Cozinhe o arroz integral por 25 minutos.",
"Taie puiul fâșii și rumenește-l în ulei 6-8 minute.":"Corte o frango em tiras e doure no óleo por 6 a 8 minutos.",
"Adaugă legumele tăiate și gătește 8 minute; servește cu orezul.":"Acrescente os legumes cortados e cozinhe por 8 minutos; sirva com o arroz.",
"Fierbe sau prăjește puiul 8-10 minute și taie-l fâșii.":"Cozinhe ou frite o frango por 8 a 10 minutos e corte em tiras.",
"Taie salata, roșiile și castraveții.":"Corte a alface, os tomates e os pepinos.",
"Amestecă totul cu năutul scurs, ulei și sare.":"Misture tudo com o grão-de-bico escorrido, óleo e sal.",
"Taie legumele bucăți mari.":"Corte os legumes em pedaços grandes.",
"Așază pulpele peste legume în tavă, cu ulei, sare și usturoi.":"Disponha as coxas sobre os legumes em uma assadeira, com óleo, sal e alho.",
"Coace la 200 de grade 40-45 de minute.":"Asse a 200 graus por 40 a 45 minutos.",
"Amestecă carnea cu ceapa rasă, oul și pâinea înmuiată; formează chiftele.":"Misture a carne com a cebola ralada, o ovo e o pão amolecido; modele as almôndegas.",
"Coace-le pe hârtie de copt 20 de minute la 200 de grade.":"Asse sobre papel manteiga por 20 minutos a 200 graus.",
"Servește cu salată de roșii și castraveți.":"Sirva com salada de tomate e pepino.",
"Fierbe lintea cu morcovul tăiat 25 de minute.":"Cozinhe a lentilha com a cenoura cortada por 25 minutos.",
"Călește ceapa în ulei și adaug-o peste linte, cu usturoiul.":"Refogue a cebola no óleo e junte à lentilha, com o alho.",
"Servește cu un ou fiert tăiat felii.":"Sirva com um ovo cozido fatiado.",
"Fierbe lintea cu morcovul 20 de minute.":"Cozinhe a lentilha com a cenoura por 20 minutos.",
"Călește ceapa în ulei, adaugă spanacul și usturoiul.":"Refogue a cebola no óleo, acrescente o espinafre e o alho.",
"Amestecă totul și mai fierbe 5 minute.":"Misture tudo e cozinhe mais 5 minutos.",
"Călește ceapa și usturoiul în ulei.":"Refogue a cebola e o alho no óleo.",
"Adaugă spanacul dezghețat și pasta de roșii.":"Acrescente o espinafre descongelado e o extrato de tomate.",
"Pune năutul scurs și fierbe 10 minute.":"Junte o grão-de-bico escorrido e cozinhe por 10 minutos.",
"Rumenește tofu tăiat cuburi în ulei.":"Doure o tofu cortado em cubos no óleo.",
"Adaugă legumele tăiate și gătește 8 minute; servește cu orez.":"Acrescente os legumes cortados e cozinhe por 8 minutos; sirva com arroz.",
"Scurge tonul și fasolea.":"Escorra o atum e o feijão.",
"Taie roșiile, castraveții și ceapa.":"Corte os tomates, os pepinos e a cebola.",
"Amestecă totul cu ulei și sare.":"Misture tudo com óleo e sal.",
"Taie cartofii felii și coace-i 15 minute la 200 de grade, cu ulei.":"Corte as batatas em fatias e asse por 15 minutos a 200 graus, com óleo.",
"Spală păstrăvul, condimentează-l cu sare și usturoi pisat; așază-l în tavă cu dovleceii tăiați.":"Lave a truta, tempere com sal e alho amassado; coloque na assadeira com a abobrinha cortada.",
"Mai coace 25 de minute, până se rumenește.":"Asse mais 25 minutos, até dourar.",
"Taie varza fideluță și puiul cuburi.":"Corte o repolho em tiras finas e o frango em cubos.",
"Rumenește puiul cu ceapa în ulei.":"Doure o frango com a cebola no óleo.",
"Adaugă varza și pasta de roșii și fierbe 25 de minute, amestecând.":"Acrescente o repolho e o extrato de tomate e cozinhe por 25 minutos, mexendo.",
"Călește ceapa, ardeiul și ciupercile în ulei 5 minute.":"Refogue a cebola, o pimentão e os cogumelos no óleo por 5 minutos.",
"Adaugă spanacul dezghețat.":"Acrescente o espinafre descongelado.",
"Toarnă ouăle bătute și gătește 4 minute, la foc mic.":"Despeje os ovos batidos e cozinhe por 4 minutos, em fogo baixo.",
"Taie legumele cubulețe.":"Corte os legumes em cubinhos.",
"Amestecă-le cu brânza de vaci, ulei și sare.":"Misture com o queijo cottage, óleo e sal.",
"Servește cu pâine integrală.":"Sirva com pão integral.",
"Fierbe pulpele cu ceapa și morcovul 30 de minute.":"Cozinhe as coxas com a cebola e a cenoura por 30 minutos.",
"Adaugă dovleceii tăiați cubulețe.":"Acrescente a abobrinha cortada em cubinhos.",
"Fierbe încă 10 minute și scoate carnea de pe os.":"Cozinhe mais 10 minutos e retire a carne do osso.",
"Taie legumele cubulețe și înăbușă ceapa în ulei.":"Corte os legumes em cubinhos e refogue a cebola no óleo.",
"Adaugă legumele, lintea și apă; fierbe 25 de minute.":"Acrescente os legumes, a lentilha e água; cozinhe por 25 minutos.",
"Pune pasta de roșii și mai fierbe 5 minute.":"Junte o extrato de tomate e cozinhe mais 5 minutos.",
"Scurge fasolea și pasat-o cu furculița.":"Escorra o feijão e amasse com um garfo.",
"Călește ceapa în ulei și adaug-o peste fasole, cu usturoiul pisat.":"Refogue a cebola no óleo e junte ao feijão, com o alho amassado.",
"Servește cu varză murată.":"Sirva com chucrute.",
"Rumenește carnea cu ceapa în ulei.":"Doure a carne com a cebola no óleo.",
"Adaugă dovleceii cubulețe și pasta de roșii; fierbe 20 de minute și servește cu orez.":"Acrescente a abobrinha em cubinhos e o extrato de tomate; cozinhe por 20 minutos e sirva com arroz.",
"Rumenește pulpele în ulei 8 minute.":"Doure as coxas no óleo por 8 minutos.",
"Adaugă ceapa, ardeiul și ciupercile și gătește 5 minute.":"Acrescente a cebola, o pimentão e os cogumelos e cozinhe por 5 minutos.",
"Pune pasta de roșii și puțină apă; fierbe 25 de minute și adaugă smântâna la final.":"Junte o extrato de tomate e um pouco de água; cozinhe por 25 minutos e acrescente o creme azedo no final.",
"Taie legumele cubulețe și amestecă-le în tavă cu ulei, sare și puțină apă.":"Corte os legumes em cubinhos e misture na assadeira com óleo, sal e um pouco de água.",
"Coace 35 de minute la 190 de grade.":"Asse por 35 minutos a 190 graus.",
"Sparge oul deasupra, adaugă telemeaua și mai coace 7 minute.":"Quebre o ovo por cima, acrescente o queijo feta e asse mais 7 minutos.",
"Fierbe pastele în apă cu sare.":"Cozinhe o macarrão em água com sal.",
"Rumenește puiul tăiat cuburi în ulei 8 minute, adaugă usturoiul și spanacul dezghețat.":"Doure o frango cortado em cubos no óleo por 8 minutos, acrescente o alho e o espinafre descongelado.",
"Amestecă cu pastele.":"Misture com o macarrão.",
"Fierbe pastele fără gluten conform instrucțiunilor de pe pachet.":"Cozinhe o macarrão sem glúten conforme as instruções da embalagem.",
"Scurge năutul și taie tofu cuburi.":"Escorra o grão-de-bico e corte o tofu em cubos.",
"Taie roșiile și castraveții.":"Corte os tomates e os pepinos.",
"Amestecă totul cu ulei, sare și piper.":"Misture tudo com óleo, sal e pimenta.",
"Adaugă ardeiul tăiat, pasta de roșii și fasolea scursă.":"Acrescente o pimentão cortado, o extrato de tomate e o feijão escorrido.",
"Fierbe 20 de minute, cu sare, piper și boia.":"Cozinhe por 20 minutos, com sal, pimenta e páprica.",
"Mixează ovăzul, oul, brânza de vaci și jumătate din banană până obții un aluat omogen.":"Bata no liquidificador a aveia, o ovo, o queijo cottage e metade da banana até obter uma massa homogênea.",
"Încinge o tigaie unsă cu puțin ulei și toarnă mici porții de aluat.":"Aqueça uma frigideira untada com um pouco de óleo e despeje pequenas porções de massa.",
"Rumenește 2-3 minute pe fiecare parte și servește cu restul bananei feliate.":"Doure por 2 a 3 minutos de cada lado e sirva com o resto da banana fatiada.",
"Călește ceapa și ardeiul tăiat în ulei 5 minute.":"Refogue a cebola e o pimentão cortado no óleo por 5 minutos.",
"Adaugă pasta de roșii, spanacul dezghețat și puțină apă; fierbe 8 minute.":"Acrescente o extrato de tomate, o espinafre descongelado e um pouco de água; cozinhe por 8 minutos.",
"Fă două adâncituri, sparge ouăle în ele și gătește sub capac 5 minute; servește cu pâine integrală.":"Faça dois buraquinhos, quebre os ovos neles e cozinhe tampado por 5 minutos; sirva com pão integral.",
"Amestecă ouăle bătute cu spanacul dezghețat și stors, ardeiul tăiat mărunt și telemeaua mărunțită.":"Misture os ovos batidos com o espinafre descongelado e espremido, o pimentão picado e o queijo feta esfarelado.",
"Toarnă compoziția în forme de brioșe.":"Despeje a mistura em forminhas de muffin.",
"Coace 18 minute la 190 de grade.":"Asse por 18 minutos a 190 graus.",
"Amestecă ovăzul cu iaurtul și laptele într-un borcan.":"Misture a aveia com o iogurte e o leite em um pote.",
"Lasă la frigider peste noapte.":"Deixe na geladeira durante a noite.",
"Dimineața adaugă clementinele curățate și nucile sparte.":"De manhã, acrescente as clementinas descascadas e as nozes quebradas.",
"Rumenește puiul tăiat fâșii în ulei 7-8 minute.":"Doure o frango cortado em tiras no óleo por 7 a 8 minutos.",
"Pune în bol orezul, puiul, avocado, roșiile și castraveții tăiați.":"Coloque na tigela o arroz, o frango, o abacate, os tomates e os pepinos cortados.",
"Scurge tonul și amestecă-l cu iaurtul grecesc.":"Escorra o atum e misture com o iogurte grego.",
"Adaugă castraveții tăiați cubulețe și ceapa mărunțită.":"Acrescente o pepino em cubinhos e a cebola picada.",
"Condimentează cu sare și piper și servește cu pâine integrală.":"Tempere com sal e pimenta e sirva com pão integral.",
"Taie puiul în bucăți mici și mixează-l cu oul, ovăzul și ceapa rasă; formează chifteluțe.":"Corte o frango em pedaços pequenos e bata com o ovo, a aveia e a cebola ralada; modele as almôndegas.",
"Taie legumele bucăți mari și amestecă-le cu ulei și sare.":"Corte os legumes em pedaços grandes e misture com óleo e sal.",
"Coace totul într-o tavă 25 de minute la 200 de grade.":"Asse tudo em uma assadeira por 25 minutos a 200 graus.",
"Călește ceapa în ulei, adaugă dovleceii și cartoful cubulețe și apă cât să acopere.":"Refogue a cebola no óleo, acrescente a abobrinha e a batata em cubinhos e água até cobrir.",
"Fierbe 15 minute și mixează cu un blender.":"Cozinhe por 15 minutos e bata no liquidificador.",
"Servește cu iaurt grecesc și un ou fiert tăiat.":"Sirva com iogurte grego e um ovo cozido cortado.",
"Fă o buzunar în piept de pui cu un cuțit.":"Faça um bolso no peito de frango com uma faca.",
"Umple-l cu spanac dezghețat și stors, telemea și usturoi, apoi închide-l cu scobitori.":"Recheie com espinafre descongelado e espremido, queijo feta e alho, e feche com palitos.",
"Rumenește în ulei 4 minute pe fiecare parte și coace 15 minute la 190 de grade; servește cu salată de roșii și castraveți.":"Doure no óleo por 4 minutos de cada lado e asse por 15 minutos a 190 graus; sirva com salada de tomate e pepino.",
"Călește ceapa, ardeiul și ciupercile în ulei 6 minute.":"Refogue a cebola, o pimentão e os cogumelos no óleo por 6 minutos.",
"Toarnă ouăle bătute cu telemeaua mărunțită.":"Despeje os ovos batidos com o queijo feta esfarelado.",
"Gătește sub capac, la foc mic, 8 minute, până se prinde.":"Cozinhe tampado, em fogo baixo, por 8 minutos, até firmar.",
"Scoate picioarele ciupercilor și toacă-le mărunt.":"Retire os cabos dos cogumelos e pique bem miúdo.",
"Amestecă-le cu brânza de vaci, oul și usturoiul pisat și umple pălăriile.":"Misture com o queijo cottage, o ovo e o alho amassado e recheie as cabeças.",
"Coace 20 de minute la 190 de grade; servește cu roșii.":"Asse por 20 minutos a 190 graus; sirva com tomates.",
"Condimentează carnea cu sare, piper și usturoi (dacă ai) și coace-o 40 de minute la 190 de grade.":"Tempere a carne com sal, pimenta e alho (se tiver) e asse por 40 minutos a 190 graus.",
"Cât se coace, înăbușă varza tăiată fideluță cu ceapa și morcovul rași în ulei, 20 de minute.":"Enquanto assa, refogue o repolho em tiras finas com a cebola e a cenoura raladas no óleo, por 20 minutos.",
"Servește carnea feliată cu varza.":"Sirva a carne fatiada com o repolho.",
"Scurge năutul și rumenește-l în ulei 8 minute, apoi adaugă tofu cuburi încă 5 minute.":"Escorra o grão-de-bico e doure no óleo por 8 minutos; depois acrescente o tofu em cubos por mais 5 minutos.",
"Taie ardeiul și castraveții.":"Corte o pimentão e os pepinos.",
"Pune totul într-un bol și condimentează cu sare și piper.":"Coloque tudo em uma tigela e tempere com sal e pimenta.",
"Amestecă pulpele cu iaurtul, usturoiul pisat și sare; lasă 15 minute.":"Misture as coxas com o iogurte, o alho amassado e sal; deixe marinar por 15 minutos.",
"Rumenește la tigaie, sub capac, 25 de minute, întorcând o dată.":"Doure na frigideira, tampado, por 25 minutos, virando uma vez.",
"Taie dovleceii în două pe lungime și scobește miezul.":"Corte as abobrinhas ao meio no sentido do comprimento e retire o miolo.",
"Amestecă carnea cu orezul crud, ceapa și miezul tocat; umple dovleceii.":"Misture a carne com o arroz cru, a cebola e o miolo picado; recheie as abobrinhas.",
"Coace 35 de minute la 190 de grade cu pasta de roșii și puțină apă în tavă.":"Asse por 35 minutos a 190 graus, com o extrato de tomate e um pouco de água na assadeira."
};
var _dc={};
function nz(s){return s.replace(/\d+(?:[.,]\d+)?/g,'{n}');}
function dictBuild(l){
  var UI=l==='en'?(typeof EN_UI!=='undefined'?EN_UI:{}):PT_UI,PH=l==='en'?(typeof EN_PH!=='undefined'?EN_PH:[]):PT_PH,DATA=l==='en'?(typeof EN_DATA!=='undefined'?EN_DATA:{}):PT_DATA;
  var D={map:{},n:{},ui:UI,rx:null};
  PH.forEach(function(p){D.map[p[0]]=p[1];});
  Object.keys(UI).forEach(function(k){if(/\d/.test(k)&&k.indexOf('{n}')<0){var nk=nz(k);if(UI[nk]===undefined)D.ui2=D.ui2||{},D.ui2[nk]=nz(UI[k]);}});
  Object.keys(DATA).forEach(function(k){
    if(/\d/.test(k)){D.n[nz(k)]=nz(DATA[k]);}
    else{D.map[k.toLowerCase()]=DATA[k];D.n[k]=DATA[k];}
  });
  var keys=Object.keys(D.map).sort(function(a,b){return b.length-a.length;});
  function esc(x){return x.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');}
  D.rx=keys.length?new RegExp('(?<![\\p{L}\\p{N}])(?:'+keys.map(esc).join('|')+')(?![\\p{L}\\p{N}])','giu'):null;
  _dc[l]=D;return D;
}
function fillN(tpl,nums){var i=0;return tpl.replace(/\{n\}/g,function(){return i<nums.length?nums[i++]:'';});}
function tx(s){
  if(LANG==='ro'||!s)return s;
  var D=_dc[LANG]||dictBuild(LANG);
  var m=/^(\s*)([\s\S]*?)(\s*)$/.exec(s),lead=m[1],core=m[2],trail=m[3];
  if(!core)return s;
  if(core.indexOf('✓ ')===0)return lead+'✓ '+tx(core.slice(2))+trail;
  var c=core.replace(/ /g,' '),nums=[];
  var key=c.replace(/\d+(?:[.,]\d+)?/g,function(x){nums.push(LANG==='en'?x.replace(',','.'):x);return '{n}';});
  var out;
  if(D.ui[key]!==undefined)out=fillN(D.ui[key],nums);
  else if(D.ui2&&D.ui2[key]!==undefined)out=fillN(D.ui2[key],nums);
  else if(D.n[key]!==undefined)out=fillN(D.n[key],nums);
  else{
    var rx=/^Ziua ((?:\{n\}(?:, )?)+) · (.+)$/.exec(key);
    var many=false,pre='';
    if(rx){many=rx[1].indexOf(',')>-1;key=rx[2];pre=(LANG==='en'?(many?'Days ':'Day '):(many?'Dias ':'Dia '))+rx[1]+' · ';}
    var r=D.rx?key.replace(D.rx,function(w){
      var o=D.map[w.toLowerCase()];
      if(o===undefined)return w;
      return (w.charAt(0)!==w.charAt(0).toLowerCase()&&o.charAt(0)===o.charAt(0).toLowerCase())?o.charAt(0).toUpperCase()+o.slice(1):o;
    }):key;
    out=fillN(pre+r,nums);
  }
  return lead+out+trail;
}
var I18N_ATTR=['placeholder','aria-label','title'];
function trNode(n){
  if(n.parentNode&&n.parentNode.closest&&n.parentNode.closest('.pv'))return;
  if(n._o===undefined)n._o=n.nodeValue;
  var v=LANG==='ro'?n._o:tx(n._o);
  if(n.nodeValue!==v)n.nodeValue=v;
}
function trAttrs(e){
  I18N_ATTR.forEach(function(a){
    var cur=e.getAttribute(a);if(cur===null)return;
    e._oa=e._oa||{};
    if(e._oa[a]===undefined)e._oa[a]=cur;
    var v=LANG==='ro'?e._oa[a]:tx(e._oa[a]);
    if(cur!==v)e.setAttribute(a,v);
  });
}
function trTree(root){
  if(!root)return;
  if(root.nodeType===3){trNode(root);return;}
  if(root.nodeType!==1)return;
  if(/^(SCRIPT|STYLE)$/.test(root.nodeName))return;
  var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT|NodeFilter.SHOW_ELEMENT),n;
  trAttrs(root);
  while((n=w.nextNode())){
    if(n.nodeType===3){if(!/^(SCRIPT|STYLE)$/.test(n.parentNode.nodeName))trNode(n);}
    else trAttrs(n);
  }
}
var I18N_OBS=null;
var I18N_CFG={childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:I18N_ATTR};
function i18nStart(){
  if(typeof MutationObserver==='undefined')return;
  I18N_OBS=new MutationObserver(function(recs){
    I18N_OBS.disconnect();
    recs.forEach(function(r){
      if(r.type==='childList')Array.prototype.forEach.call(r.addedNodes,trTree);
      else if(r.type==='characterData'){r.target._o=r.target.nodeValue;trNode(r.target);}
      else if(r.type==='attributes'){if(r.target._oa)delete r.target._oa[r.attributeName];trAttrs(r.target);}
    });
    I18N_OBS.observe(document.body,I18N_CFG);
  });
  I18N_OBS.disconnect();trTree(document.body);I18N_OBS.observe(document.body,I18N_CFG);
}
function setLang(l){
  LANG=(l==='pt'||l==='en')?l:'ro';
  try{localStorage.setItem('spor-lang',LANG);}catch(e){}
  try{if(typeof acctLang==='function')acctLang();}catch(e){}
  try{if(typeof legalRefresh==='function')legalRefresh();}catch(e){}
  try{document.documentElement.lang=LANG==='pt'?'pt-BR':LANG;}catch(e){}
  if(I18N_OBS)I18N_OBS.disconnect();
  trTree(document.body);
  if(I18N_OBS)I18N_OBS.observe(document.body,I18N_CFG);
  Array.prototype.forEach.call(document.querySelectorAll('[data-l]'),function(b){b.setAttribute('aria-pressed',String(b.dataset.l===LANG));});
}
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-l]');if(b)setLang(b.dataset.l);});

# Reguli de potrivire ingredient -> produse din Monitorul Prețurilor.
# id: (regex obligatoriu, regex de excludere, tip)   tip: g = preț/kg, ml = preț/l, buc = preț/bucată
# Numele produselor sunt normalizate: litere mici, fără diacritice.
X_COMMON = r"\bcopii\b|bebe|baby|hipp|nestle naturnes|pisic|caini|whiskas|pedigree|felix|friskies|sapun|sampon|gel de dus|crema de fata|deodorant|parfum|odorizant|airwick"
R = {
 'ovaz': (r"fulgi.*ovaz|ovaz.*fulgi", r"tarate|batoane|baton|cereale cu|biscuit|cioc|terci", 'g'),
 'lapte': (r"^(?!.*(batut|praf|condensat|cocos|soia|migdale|ovaz|orez|vegetal|cioc|cafea|bautura)).*\blapte\b.*(3[.,]5|1[.,]5|3[.,]8|consum|integral)", r"iaurt|branz|unt|smantana|caramel|biscuit|napolitan|ciocolata|kefir|chefir", 'ml'),
 'laptev': (r"bautura (de |din )?(soia|ovaz|migdale|orez)|lapte de (soia|ovaz|migdale)", r"cioc|cafea|vanilie|barista", 'ml'),
 'banana': (r"^banane\b|\bbanane (kg|vrac|import)", r"chips|uscat|piure|suc", 'g'),
 'mar': (r"^mere\b|\bmere (golden|red|gala|ionatan|starkin|idared|granny|fuji|jonagold|romanesti)", r"suc|piure|chips|uscat|otet|placinta|strudel", 'g'),
 'kiwi': (r"^kiwi\b", r"suc|uscat", 'g'),
 'portocale': (r"^portocale\b", r"suc|nectar|gem|marmelad", 'g'),
 'avocado': (r"^avocado\b", r"crema|guacamole|ulei", 'buc'),
 'oua': (r"\boua\b.*(\bm\b|marime m|cls\.? ?m|clasa m|\bl\b|marime l|10)", r"prepelita|cioc|kinder|milka|lichid|albus|galbenus|fiert|vopsit|paste|taitei|praf|surpriz", 'buc'),
 'paine': (r"^paine\b|\bpaine (alba|feliata|toast|maia|graham|taraneasca|rustica|casei)", r"integral|secara|pesmet|crutoane|gluten|burger|hot dog|chifl", 'g'),
 'paineint': (r"paine.*integral|integral.*paine", r"pesmet|crutoane|biscuit", 'g'),
 'telemea': (r"\btelemea\b", r"oaie|capra|bivolita", 'g'),
 'branzavaci': (r"branza (proaspata )?de vaci", r"desert|cu fructe|cioc|placinta|pateu", 'g'),
 'iaurtg': (r"iaurt.*grec", r"fructe|capsuni|piersic|vanilie|cioc|miere|cirese|zmeura|afine|caramel|mango", 'g'),
 'smantana': (r"\bsmantana\b", r"dulce|frisca|pentru gatit|sos|dip|cu ", 'g'),
 'rosii': (r"^rosii\b(?!.*(cherry|uscat|conserv|pasat|decojit|tocat|bulion|pasta|suc|sos))", r"", 'g'),
 'castraveti': (r"^castraveti\b(?!.*(murat|otet|cornichon|in otet|bulgaresti))", r"", 'g'),
 'ardei': (r"^ardei gras|^ardei (rosu|galben|verde|kapia|capia)", r"copt|umplut|borcan|conserv|pasta|zacusca|uscat|boia|praf", 'g'),
 'iceberg': (r"salata iceberg|^iceberg", r"amestec|mix", 'buc'),
 'ceapa': (r"^ceapa (galbena|uscata|alba|rosie)?\b", r"verde|praf|prajita|murata|chips|crispy", 'g'),
 'usturoi': (r"^usturoi\b", r"praf|granul|pasta|sos|verde|murat|afumat", 'g'),
 'cartofi': (r"^cartofi\b(?!.*(prajit|pai|wedges|chips|piure|congelat|dulci|rosti|gratinat|steakhouse))", r"", 'g'),
 'morcovi': (r"^morcovi\b", r"suc|ras|baby|congelat", 'g'),
 'varza': (r"^varza (alba|dulce|noua)?\b", r"murata|rosie|bruxelles|chinezeasca|calita|salata", 'g'),
 'dovlecei': (r"^dovlecei\b", r"congelat|pane|zacusca", 'g'),
 'spanac': (r"spanac.*(congelat|tocat|frunze)|congelat.*spanac", r"lasagna|placinta|pizza|crema|sos|branz", 'g'),
 'ciuperci': (r"ciuperci (champignon|albe)|^champignon|^ciuperci\b", r"conserv|marinat|pleurotus|shiitake|uscat|pane|sos|crema|supa|feliate in|borcan", 'g'),
 'orez': (r"orez.*(brun|integral)", r"rondele|lapte|biscuit|expandat|tortilla|galete", 'g'),
 'paste': (r"\b(spaghete|penne|fusilli|farfalle|tagliatelle|macaroane|paste fainoase|spirale|tortiglioni|rigatoni|linguine|papardelle|pappardelle|fidea|melcisori)\b", r"fara gluten|integral|ou|oua|umplut|tortellini|ravioli|sos|gata|instant|carbonara|bolognese|pesto|fresh|proaspete|ready", 'g'),
 'pastefg': (r"(paste|spaghete|penne|fusilli).*fara gluten|fara gluten.*(paste|spaghete|penne|fusilli)", r"", 'g'),
 'malai': (r"\bmalai\b", r"pufuleti|biscuit", 'g'),
 'fasole': (r"fasole (boabe )?(alba|rosie|kidney|neagra|pestrita)?.*(conserv|cutie|borcan|\b4\d\d ?g|fiarta)|fasole (alba|rosie|kidney|neagra) .*\d", r"verde|uscat|pastai|ciorba|cu carnati|iahnie|scazuta|tomat|sos", 'g'),
 'linte': (r"\blinte\b", r"supa|ciorba|conserv|paste|chips|snack", 'g'),
 'nut': (r"\bnaut\b", r"humus|hummus|faina|chips|snack|falafel|crema|pasta", 'g'),
 'pui': (r"piept.*pui|pui.*piept|file.*pui|pui.*file", r"afumat|pane|crispy|snitel|parizer|sunca|salam|rulada|cordon|nugget|kebab|gratar gata|frigarui|marinat|condimentat|cu os|aripi|pastrama|feliat|crud uscat", 'g'),
 'pulpe': (r"pulp.*pui|pui.*pulp", r"afumat|pane|crispy|marinat|condimentat|gatit|kebab|frigarui|dezosat", 'g'),
 'tocata': (r"carne tocata|tocatura|tocata (de )?(porc|vita|mixt|amestec)", r"pui|curcan|mici|chiftele|burger|sos|bolognese|preparat", 'g'),
 'peste': (r"pastrav", r"afumat|file|fume|conserv|marinat|pane|icre|salata|pasta", 'g'),
 'ton': (r"\bton\b.*(ulei|suc propriu|apa|bucati|conserv|in )", r"salata|pasta|crema|steak|file congelat|pizza|sandwich|sos", 'g'),
 'ulei': (r"ulei (de )?floarea", r"spray|masline|cocos|rapita|porumb|nuca|in|susan|sampon|corp|copii|bebe", 'ml'),
 'passata': (r"pasta de rosii|bulion|passata|pasata|rosii pasate", r"sos|ketchup|uscat|cu busuioc si|picant|ardei|pizza", 'g'),
 'tofu': (r"\btofu\b", r"", 'g'),
 'nuci': (r"miez de nuc|nuci (miez|decojit)|^nuci\b", r"pecan|caju|macadamia|brazil|cocos|cu coaja|nucsoara|amestec|mix|cioc|caramel|glazurat", 'g'),
 'varzam': (r"varza murata|varza acra", r"sarmale|cu carne|calita", 'g'),
 'spata': (r"spata.*porc|porc.*spata", r"afumat|cu os|marinat|gatit|kaizer|rulada", 'g'),
 'clementine': (r"clementine|mandarin", r"suc|conserv|compot|gem|cioc", 'g'),
 'kaki': (r"\bkaki\b|\bpersimon|sharon", r"", 'g'),
 'musli': (r"\bmusli\b|\bmuesli\b", r"cioc|baton|caramel|miere|zahar", 'g'),
 'granola': (r"granola", r"baton|cioc|iaurt", 'g'),
 'quinoa': (r"\bquinoa\b|\bquinoa\b|chinoa", r"chips|snack|baton|rondele|paste|salata gata", 'g'),
 'hrisca': (r"hrisca", r"faina|rondele|paste|galete|fulgi", 'g'),
 'gris': (r"\bgris\b", r"budinca|cu lapte|desert|gata", 'g'),
 'cuscus': (r"cuscus|couscous", r"salata|gata|instant cu|condiment", 'g'),
 'painesecara': (r"paine.*secara|secara.*paine", r"pesmet|crutoane|galete|chips", 'g'),
 'bagel': (r"bagel", r"chips", 'buc'),
 'tarate': (r"tarate", r"paine|biscuit|baton", 'g'),
 'fainaint': (r"faina.*integral|integral.*faina", r"orez|naut|migdale|cocos|porumb|malai|paine|biscuit", 'g'),
 'unt': (r"^(?!.*(arahide|migdale|cacao|shea|corp|cu sare|aromat|ierburi|usturoi|tartinabil|grasime)).*\bunt\b.*(\b8[0-9]([.,]\d)? ?%|\b8[0-9]([.,]\d)? ?gr|\bunt de vaca|extra)", r"micropop|popcorn|floricele|margarin|biscuit|cozonac|croissant|paine|fursec|napolitan|aluat|foietaj|chips|popcorn|ghee", 'g'),
 'miere': (r"^miere\b|\bmiere (de )?(salcam|poliflora|tei|munte|manuka|rapita|floarea)", r"turta|cu nuci|cereale|propolis|ceai|bomboane|lamaie|ghimbir|batoane|bauturi|suc|biscuit", 'g'),
 'untarahide': (r"unt de arahide|crema de arahide|pasta de arahide", r"biscuit|cioc|baton|bomboane", 'g'),
 'cacao': (r"\bcacao\b.*(pudra|praf|neagra|degresat|100)|cacao (neagra|pudra)", r"cereale|biscuit|cioc|lapte|bautura|instant|crema|unt de cacao|baton|napolitan|cozonac", 'g'),
 'seminteinul': (r"seminte de in|in seminte|seminte in\b", r"ulei|faina|paine|biscuit|baton|galete|mix", 'g'),
 'floarea': (r"seminte.*floarea|floarea.*seminte", r"ulei|paine|biscuit|baton|galete|cu sare|prajite cu sare|in coaja", 'g'),
 'susan': (r"\bsusan\b", r"ulei|tahini|pasta|halva|baton|biscuit|crackers|covrig|paine|batoane|galete", 'g'),
 'stafide': (r"stafide", r"cozonac|biscuit|baton|cioc|mix|amestec|musli|chec", 'g'),
 'caise': (r"caise.*uscate|caise deshidratate", r"", 'g'),
 'smochine': (r"smochine", r"gem|dulceata|baton|cioc", 'g'),
 'arahide': (r"\barahide\b", r"unt|crema|pasta|cioc|glazur|baton|biscuit|in coaja|caramel|wasabi|cu sare|sarate|bomboane|mix", 'g'),
 'branzacrema': (r"crema de branza|branza (cremoasa|crema|tartinabila)|cream cheese|philadelphia|\bbranza crem", r"topita|desert|cheesecake|biscuit|cioc", 'g'),
 'chefir': (r"\b(chefir|kefir)\b", r"fructe|capsuni|vanilie|cioc", 'ml'),
 'urda': (r"\burda\b", r"placinta|clatit", 'g'),
 'cottage': (r"cottage", r"fructe|desert", 'g'),
 'feta': (r"\bfeta\b", r"salata|pateu|placinta|ardei|umplut|masline", 'g'),
 'parmezan': (r"parmezan|parmigiano|grana padano", r"sos|pesto|chips|crackers|biscuit|condiment", 'g'),
 'rodie': (r"^rodie|^rodii", r"suc|seminte", 'buc'),
 'struguri': (r"^struguri", r"suc|stafide|frunze|vin|must|otet", 'g'),
 'grapefruit': (r"^grapefruit", r"suc|nectar", 'buc'),
 'dovleac': (r"^dovleac\b(?!.*(seminte|ulei|placinta|crema|supa))", r"", 'g'),
 'verdeata': (r"^(patrunjel|marar|leustean)\b", r"uscat|deshidratat|condiment|radacina", 'g'),
 'sunca': (r"sunca.*curcan|curcan.*sunca", r"pizza|sandwich|salata|toast", 'g'),
 'bacon': (r"\bbacon\b", r"chips|sos|crackers|snack|aroma|pizza|salata|toast|sandwich|condiment", 'g'),
 'sardine': (r"sardine", r"pasta|crema|salata", 'g'),
 'scortisoara': (r"scortisoara", r"biscuit|cioc|ceai|cereale|baton|gumă|guma|chec|melc|rulou|zahar|mere", 'g'),
 'cocosfulgi': (r"(fulgi|nuca) de cocos|cocos (ras|razuit|fulgi)", r"lapte|ulei|cioc|baton|biscuit|bomboane|apa|crema", 'g'),
 'merisoare': (r"merisoare", r"suc|ceai|sos|mix|cioc|baton|musli|biscuit", 'g'),
 'zmeura': (r"zmeura.*congel|congel.*zmeura", r"mix|amestec|iaurt|inghetata", 'g'),
 'tahini': (r"tahini|tahina|pasta de susan", r"halva|humus|hummus", 'g'),
 'mei': (r"\bmei\b", r"pasari|canar|papagal|hrana", 'g'),
 'mascarpone': (r"mascarpone", r"tiramisu|desert|crema", 'g'),
 'rosiiuscate': (r"rosii uscate", r"pesto|sos|crema|pate|pateu|chips", 'g'),
 'mustar': (r"\bmustar\b", r"seminte|praf|sos de|maioneza|ketchup", 'g'),
 'castravetimurati': (r"castraveti.*(murati|otet|cornichon|in otet|bulgaresti)|castraveciori|cornichon", r"salata asortata", 'g'),
 'laptebatut': (r"lapte batut", r"", 'ml'),
 'ridichi': (r"^ridichi", r"negre|albe|daikon|seminte", 'g'),
 'ardeicopt': (r"ardei.*copt|ardei (gogosari )?coapti|ardei capia copt|gogosari", r"zacusca|pasta|umplut|crema|salata de vinete|zacusca", 'g'),
 'prune': (r"prune uscate|prune (deshidratate|fara samburi)", r"cioc|in ciocolata|gem|magiun|suc|rachiu|tuica|compot|palinca|lichior", 'g'),
 'fulgiporumb': (r"corn flakes|cornflakes|fulgi de porumb", r"cioc|zahar|miere|glazur|frosties|caramel|coat", 'g'),
 'burduf': (r"burduf", r"", 'g'),
 'pastramacurcan': (r"pastrama.*curcan|curcan.*pastrama", r"pizza|sandwich|salata", 'g'),
 'orzperlat': (r"\borz\b|arpacas|orzisor", r"bere|malt|cafea|cereale cu|frunze|iarba", 'g'),
 'gem': (r"(gem|dulceata|marmelada|crema de fructe|fructe tartinabile).*(fara zahar|zahar redus|indulc|fructoza|stevia|100% fructe)|(fara zahar|fara adaos de zahar).*(gem|dulceata|marmelada)", r"biscuit|cornulet|napolitan", 'g'),
 'untmigdale': (r"unt de migdale|crema de migdale|pasta de migdale", r"cioc|baton|biscuit", 'g'),
 'zacusca': (r"zacusca", r"pateu|ciuperci si", 'g'),
 'visine': (r"visine.*congel|congel.*visine", r"mix|amestec|placinta|strudel|iaurt|inghetata", 'g'),
 'semdovleac': (r"seminte.*dovleac|dovleac.*seminte", r"ulei|paine|biscuit|baton|galete|cu sare|in coaja|mix", 'g'),
 'branzatopita': (r"branza topita|branza.*topita|cascaval topit|\btopita\b", r"sos|chips|crackers|snack", 'g'),
 'mango': (r"mango.*congel|congel.*mango", r"mix|amestec|iaurt|inghetata|smoothie", 'g'),
 'cod': (r"\bcod\b.*(file|congel|bucati|portii)|file.*\bcod\b", r"pane|crispy|sos|ficat|bete|surimi|in aluat|batonase|cu legume|salata|icre|afumat|cod 1|cod 2|cod 3|cod 0|oua", 'g'),
 'calamar': (r"calamar|calmar|squid", r"pane|crispy|in aluat|salata|conserv|in ulei|chips", 'g'),
 'carnati': (r"carnati.*(proaspet|porc|pleascoi|de casa|oltenesti|gratar|plescoi)|carnati proaspeti", r"afumat|uscat|vita|pui|curcan|conserv|fasole|ciorba|cabanos|vienez|frankfurt|crenvurst|bere|pizza|chorizo|picanti uscati|uscati|semiafumat", 'g'),
 'bulgur': (r"bulgur", r"salata|gata|condiment", 'g'),
 'laptecocos': (r"lapte de cocos|crema de cocos|cocos lapte", r"bautura|ciocolata|cafea|praf|cocos ras", 'ml'),
 'curry': (r"pasta de curry|curry paste|curry (rosu|verde|galben|red|green|yellow)", r"sos gata|condiment praf|praf", 'g'),
 'pastarnac': (r"pastarnac|radacina.*patrunjel|patrunjel radacina", r"", 'g'),
 'costite': (r"costit.*porc|porc.*costit|coaste.*porc|porc.*coaste|costita", r"afumat|marinat|gratar gata|bbq|condimentat|fiart|gatit|sos|crud uscat|ardeleana|taraneasca|bacon", 'g'),
 'cotletmiel': (r"cotlet.*miel|miel.*cotlet|antricot.*miel|miel.*antricot", r"", 'g'),
 'dorada': (r"dorada|doradă|cipura", r"afumat|conserv", 'g'),
 'sparanghel': (r"sparanghel", r"conserv|borcan|crema|supa|congel", 'g'),
 'camembert': (r"camembert", r"pane|chips", 'g'),
 'gnocchi': (r"gnocchi|galuste de cartofi", r"sos|umplut|gata cu", 'g'),
 'zahar': (r"^zahar\b|\bzahar (alb|tos|cristal|tos alb)\b|zahar.*\b1 ?kg", r"vanil|pudra|brun|trestie|cuburi|bucati|cubulete|candel|caramel|fara zahar|redus|vanilat|zahar invertit|stevia|indulcitor|vata", 'g'),
 'maioneza': (r"maionez", r"salata|sos|ketchup|mustar|cu usturoi|ton|oua|vegana", 'g'),
 'drojdie': (r"drojdie.*(proaspat|presat|cub|42|25 ?g|500)|drojdie de panificatie(?!.*uscat)", r"uscat|instant|bere|tablete|nutritionala|inactiva|activa uscata", 'g'),
 'ciocolata': (r"ciocolata.*(amar|neagra|dark|7\d ?%|8\d ?%|9\d ?%|cacao 7|extra fin)|ciocolata (amaruie|neagra)", r"lapte|alba|umplut|crema|alune|biscuit|baton|napolitan|bomboane|praline|fructe|pudra|cereale|cu |pentru gatit|fondue|glazura|stafide|portocal", 'g'),
 'ciolan': (r"ciolan", r"fasole|ciorba|conserv|cu varza|gatit|fiert", 'g'),
 'miel': (r"pulpa.*miel|miel.*pulpa|carne de miel|^miel\b", r"cotlet|antricot|drob|organe|pastrama|tocata|mici|frigarui|cap|pipota|ficat|rinichi", 'g'),
 'antricot': (r"antricot.*vita|vita.*antricot|entrecote|ribeye|rib eye", r"porc|miel", 'g'),
 'muschivita': (r"(muschi|muschiulet|file).*vita|vita.*(muschi|muschiulet|file)|tenderloin", r"tocata|pastrama|afumat|uscat|burger|sunca|salam|crud uscat|bresaola", 'g'),
 'tonsteak': (r"(ton|tuna).*(steak|file|fileu|portii|congel)|steak.*ton", r"conserv|ulei|suc propriu|bucati|salata|apa|pasta|crema|tonic", 'g'),
 'rata': (r"(piept|magret).*rata|rata.*(piept|magret)", r"afumat|pate|pateu|ficat|crud uscat", 'g'),
 'somonaf': (r"somon.*afumat|afumat.*somon", r"crema|pasta|salata|pateu|spread|sushi|sandwich|tartin", 'g'),
 'prosciutto': (r"prosciutto|sunca (cruda|crud|uscata|serrano|parma)|jamon|serrano|crudo|speck", r"pizza|sandwich|salata|chips|aroma", 'g'),
 'afine': (r"(fructe de padure|afine|mix de fructe|frutti di bosco).*congel|congel.*(fructe de padure|afine)", r"iaurt|inghetata|smoothie|placinta|strudel|cereale|tarta", 'g'),
 'biban': (r"biban|pangasius|tilapia|merluciu|hake|sea bass|lup de mare", r"pane|crispy|in aluat|afumat|conserv|sos|bete|batonase", 'g'),
}
R.update({
 'soia': (r"sos (de )?soia|soy sauce", r"fasole|lapte|bautura|tofu|lecitina", 'ml'),
 'ghimbir': (r"^ghimbir\b|radacina de ghimbir", r"praf|ceai|bere|suc|confiat|murat|sirop|shot|bomboane|biscuit|turta|limonada|condiment", 'g'),
 'cocos': (r"lapte de cocos.*(light|lite|redus)|cocos.*light", r"bautura|cafea", 'ml'),
 'taitei': (r"taitei.*(chinez|wok|chow|ou|udon|ramen|noodle)|noodle|chow mein|udon", r"instant|supa|cup|pahar|cu gust|aroma|cu pui|cu vita|cu creveti", 'g'),
 'tortilla': (r"tortill|wrap", r"chips|nachos|kit|cina|salata|cu pui|cu ton|sandwich", 'buc'),
 'mozzarella': (r"mozzarella", r"pizza|sticks|pane|salata|sandwich|pesto|rosii si", 'g'),
 'masline': (r"masline", r"ulei|pasta|pate|pateu|crema|tapenade|pizza", 'g'),
 'creveti': (r"creveti|shrimp|prawn", r"chips|pane|crispy|in aluat|salata|sos|cocktail sauce|snack|aroma|surimi|sushi|in ulei", 'g'),
 'humus': (r"humus|hummus", r"chips|biscuit", 'g'),
 'ananas': (r"^ananas\b(?!.*(conserv|suc|felii in|bucati in|compot|deshidrat|uscat|confiat|cutie))", r"", 'g'),
 'porumb': (r"porumb.*(dulce|boabe|conserv|cutie)|boabe de porumb", r"fulgi|malai|popcorn|ulei|amidon|faina|chips|snack|tortilla|pufuleti|congelat|stiulet|copt", 'g'),
 'burger': (r"(carne tocata|tocatura).*vita|vita.*(tocata|tocat)|burger.*vita|vita.*burger", r"pui|curcan|porc si|mici|chiftele|sos|chifl|vegan|vegetal|preparat|gata", 'g'),
 'chilid': (r"chili.*dulce|sweet chili", r"chips|crackers|snack|aroma|nachos", 'ml'),
 'curmale': (r"curmale", r"sirop|crema|baton|cioc|umplute", 'g'),
 'curcan': (r"piept.*curcan|curcan.*piept|file.*curcan|curcan.*file", r"afumat|pastrama|sunca|parizer|salam|pane|marinat|feliat|crud uscat|rulada", 'g'),
 'curcant': (r"(carne tocata|tocatura).*curcan|curcan.*tocat", r"chiftele|burger gata|preparat", 'g'),
 'cotlet': (r"cotlet.*porc|porc.*cotlet", r"afumat|cu os|marinat|kaizer|pane|snitel|condimentat|uscat|crud|bacon|file afumat", 'g'),
 'ceafa': (r"ceafa.*porc|porc.*ceafa|^ceafa\b", r"afumat|marinat|condimentat|gatit|cu os|uscat|crud|feliat", 'g'),
 'musch': (r"muschi(ulet)?.*porc|porc.*muschi", r"afumat|marinat|condimentat|gatit|uscat|crud|feliat|file afumat|pastrama|sunca|rulada|vita|tiganesc|file de porc afumat", 'g'),
 'ficat': (r"ficat.*pui|pui.*ficat|ficatei", r"pate|pateu|crema|conserv", 'g'),
 'pulpede': (r"pulp.*pui.*(dezosat|fara os)|(dezosat|fara os).*pulp.*pui|pulpe superioare.*fara os", r"marinat|condimentat|pane|afumat|gatit|crispy|kebab", 'g'),
 'aripi': (r"aripi.*pui|pui.*aripi|aripioare", r"pane|crispy|marinat|picante|bbq|condimentat|gatit|afumat|hot wings", 'g'),
 'basmati': (r"orez.*basmati|basmati", r"rondele|brun|integral|salbatic|amestec|mix|gata|microunde|express|cu legume", 'g'),
 'fenicul': (r"fenicul|anason dulce", r"ceai|seminte|ulei", 'g'),
 'cascaval': (r"cascaval", r"pane|topit|afumat|sticks|pizza|sandwich|sos|chips|bete|crackers", 'g'),
 'brocoli': (r"broccoli.*congel|congel.*broccoli|^broccoli congelat", r"mix|amestec|cu sos|gratinat|supa|crema", 'g'),
 'conopida': (r"conopida", r"congel|mix|pane|murat|salata|supa|crema|orez de|piure", 'g'),
 'telina': (r"telina", r"suc|frunze|tulpin|apio|sare de|praf|salata gata|murat|crema|supa", 'g'),
 'vinete': (r"^vinete\b", r"salata|zacusca|coapte|crema|pasta|borcan|conserv|zacusca|pane|congel", 'g'),
 'sfecla': (r"sfecla rosie|^sfecla\b", r"suc|murat|salata|chips|conserv|borcan|otet|fiarta|zahar|pudra|praf", 'g'),
 'mazare': (r"mazare.*congel|congel.*mazare|^mazare (verde )?congelata", r"mix|amestec|cu morcov|ciorba|supa|crema|cu sos", 'g'),
 'fasolev': (r"fasole verde.*congel|congel.*fasole verde|fasole verde (taiata|fideluta|extrafina)", r"conserv|borcan|mix|amestec|cu sos|ciorba|salata", 'g'),
 'somon': (r"somon.*(file|congel|portii|steak|fileu)|file.*somon", r"afumat|crema|pasta|salata|conserv|pane|sushi|sos|icre|pateu|spread|tartin|marinat", 'g'),
 'macrou': (r"macrou.*(sos|tomat|rosii)", r"afumat|pasta|salata", 'g'),
 'cartofid': (r"cartofi dulci|batat", r"chips|congel|pai|prajiti|piure", 'g'),
 'ricotta': (r"ricotta", r"ravioli|tortellini|paste|placinta|desert|spanac si", 'g'),
 'iaurtn': (r"iaurt.*(0[.,]1|0[.,]2|0[.,]3|0[.,]5|1[.,]5|degresat|slab|light|0 ?%)", r"fructe|capsuni|piersic|vanilie|cioc|miere|cirese|zmeura|afune|afine|caramel|mango|bautura|de baut|cereale|grecesc|musli|banane|lamaie|cocos|visine|kefir|chefir", 'g'),
 'tocpui': (r"(carne tocata|tocatura).*pui|pui.*tocat", r"chiftele|burger gata|preparat|mici|curcan", 'g'),
 'chia': (r"\bchia\b", r"baton|biscuit|paine|galete|budinca|iaurt|cereale|bautura|mix", 'g'),
 'dovleacs': (r"seminte.*dovleac|dovleac.*seminte", r"ulei|paine|biscuit|baton|galete|cu sare|in coaja|mix", 'g'),
 'migdale': (r"\bmigdale\b", r"lapte|bautura|unt|crema|pasta|cioc|faina|biscuit|baton|glazurat|caramel|fulgi|feliate|ulei|pudra|mix|amestec|praline|cereale|prajitura|marțipan|martipan|sare", 'g'),
 'lamaie': (r"^lamai(e)?\b", r"suc|aroma|sirop|lamaiata|limonada|ceai|biscuit|napolitan|bomboane|apa|bautura|coaja confiata|sare|piper|detergent|vase|curat", 'g'),
 'praz': (r"^praz\b", r"supa|congel|crema", 'g'),
 'rucola': (r"rucola|rucula|ruccola|arugula", r"pesto|amestec|mix|salata gata|cu rosii", 'g'),
 'pere': (r"^pere\b", r"suc|nectar|conserv|compot|uscat|cioc|piure|gem|rachiu|palinca", 'g'),
 'capsuni': (r"capsuni.*congel|congel.*capsuni", r"mix|amestec|iaurt|inghetata|smoothie|desert", 'g'),
})

# Excluderi suplimentare găsite la verificarea pe Kaufland (20.12.2026)
_EXTRA = {
 'tortilla': r"pui|snack4u|vita|cu ", 'mozzarella': r"bagh|tomate", 'ananas': r"bucati|felii|giana|cutie|\d+ ?g\b",
 'curcan': r"\bcw\b|fox|crenv|parizer|salam", 'pui': r"crenv|\bcw\b|parizer|salam|sunca|rulada",
 'fenicul': r"salam", 'conopida': r"otet", 'sfecla': r"otet|felii|\bml\b|\d+ ?ml", 'fasolev': r"\d+ ?ml|conserv",
 'migdale': r"maxx|\d+ ?ml|bautura", 'unt': r"bagh|verdeat|usturoi", 'cacao': r"pernit|\bcr\b|cu cr",
 'susan': r"lipie|chimen", 'stafide': r"melc|crema|vanilie", 'smochine': r"bau|rac|sipit|\d+ ?l\b",
 'arahide': r"tablet", 'bacon': r"cartof|frescoverde|ceapa", 'merisoare': r"cookies|biscuit",
 'mei': r"pufulet|copii", 'rosiiuscate': r"masline", 'calamar': r"paste|calamarata", 'costite': r"fasole",
 'camembert': r"topit", 'ciocolata': r"turta|mini", 'clementine': r"\d+ ?l\b|\d+ ?ml|pet|sgr|revigo|bautura|suc",
 'rosii': r"cuburi|olympia|taiate|pasate", 'castraveti': r"\bpic\b|otet|murat|covasit|saramura",
 'ardei': r"otet|iuti|jalapeno|boia", 'ceapa': r"granul|praf|argintie|prajita", 'cartofi': r"10mm|fantasy|pai|piure|skin|crochete|bulete",
 'ciuperci': r"\d+ ?ml|feliate|felii|taiate|roua|conserv|intregi", 'tofu': r"sos|legume",
 'gris': r"malai|kukorica|porumb", 'tarate': r"paine|painisoara|chifl", 'mustar': r"dulce",
}
for _k, _v in _EXTRA.items():
    i, e, t = R[_k]
    R[_k] = (i, (e + '|' if e else '') + _v, t)

# produse procesate/deserturi care nu sunt niciodată ingredientul de bază
X_PROC = r"placint|foietaj|\bnuga|inghetat|\bingh\b|budinc|ecler|bisc|chifl|napolitan|cornulet|croissant|prajitur|tort\b|tableta|bomboan|caramel|\bmaxx\b|baton|snack|cereale cu|nuggets|\bfiert\b|feliat|\bfel\.|dressing|crutoane|\bsos\b"
X_PROC_SKIP = {'soia', 'chilid', 'curry', 'macrou', 'sardine', 'tofu', 'ciocolata', 'paine', 'paineint', 'painesecara', 'sunca', 'pastramacurcan', 'prosciutto', 'somonaf', 'ton', 'bagel', 'fasole'}
for _k, _v in {'unt': r"crema", 'cacao': r"aroma|rom\b", 'migdale': r"granola|masline", 'tarate': r"ulei|mix",
               'stafide': r"branza", 'arahide': r"corn", 'curcan': r"nugget"}.items():
    i, e, t = R[_k]; R[_k] = (i, e + '|' + _v, t)
for _k, _v in {'creveti': r"inst|supa|ramen|t\. ", 'conopida': r"gogonel", 'sfecla': r"cubur", 'cartofi': r"\bcub|paprika|wedges|\bfre\b|congel|prajit",
               'clementine': r"sirop|felii", 'migdale': r"\bcer\b|fitness|miere", 'susan': r"\bpui\b|file", 'merisoare': r"fursec"}.items():
    i, e, t = R[_k]; R[_k] = (i, e + '|' + _v, t)
for _k, _v in {'conopida': r"umplut|gogosar"}.items():
    i, e, t = R[_k]; R[_k] = (i, e + '|' + _v, t)
for _k, _v in {'conopida': r"amestec|mix", 'sfecla': r"fasii|bunatati|borcan"}.items():
    i, e, t = R[_k]; R[_k] = (i, e + '|' + _v, t)

# corecturi după verificarea Penny
X_PROC += r"|popcorn|praline|raffaello|ravioli|tortellini|paella|cheeseburger|to go|covrig|bougatsa|\btoast\b"
R['rata'] = (r"(piept|magret).*\brata\b|\brata\b.*(piept|magret)", R['rata'][1], 'g')
R['biban'] = (r"\b(biban|pangasius|tilapia|merluciu|hake|lup de mare)\b|sea bass", R['biban'][1] + "|rosii|cherry", 'g')
R['mei'] = (r"\bmei\b(?! tai)", R['mei'][1] + "|mei tai", 'g')
for _k, _v in {'creveti': r"midii|paella", 'somon': r"pastrav|somonat", 'migdale': r"coaja", 'feta': r"myzithra",
               'granola': r"iaurt|bifi|zuzu", 'fainaint': r"toast", 'cacao': r"\bbat\.|copil", 'cod': r"fasole|legume",
               'prosciutto': r"cotto|fiarta|fiert", 'gnocchi': r"pesto", 'ciolan': r"presat", 'varzam': r"zeama",
               'nuci': r"in coaja|coaja", 'sardine': r"intregi|congel", 'arahide': r"piper|copt|dec ", 'rucola': r"ravioli"}.items():
    i, e, t = R[_k]; R[_k] = (i, e + '|' + _v, t)
for _k, _v in {'creveti': r"paste|pizza", 'biban': r"\baf\b|trunchi"}.items():
    i, e, t = R[_k]; R[_k] = (i, e + '|' + _v, t)

# corecturi după verificarea Mega Image, Auchan, Carrefour
X_PROC += r"|chips|drajeu|\bsticks\b|bagheta|iahnie|pateu|minipateu|\bsw\b|sandwich|minibag"
X_PROC_SKIP.discard('ciocolata')
R['telina'] = (r"\btelina\b", R['telina'][1], 'g')
R['prosciutto'] = (r"prosciutto|sunca (cruda|crud|uscata|serrano|parma)|jamon|serrano|crudo|\bspeck\b", R['prosciutto'][1], 'g')
for _k, _v in {'mozzarella': r"pastra", 'creveti': r"mix|pelete|frosta", 'cascaval': r"saratele", 'spata': r"tocata",
               'rosii': r"passata|ciorchine", 'unt': r"alune", 'cacao': r"drajeu", 'varza': r"bruxel|china", 'cartofi': r"vitelotte|picant|special",
               'quinoa': r"salata|mix", 'gris': r"\bvin\b|pinot", 'tahini': r"patrunjel|naut", 'feta': r"kihi",
               'ciocolata': r"budinc", 'costite': r"barb|mier", 'bulgur': r"mix|quinoa", 'chia': r"amestec|\bov\b",
               'dovleacs': r"&sar|\bsar\b|sare", 'semdovleac': r"&sar|\bsar\b|sare", 'pulpede': r"gratar", 'somon': r"piper|usturoi",
               'cuscus': r"\bsal\b|ton", 'fenicul': r"\bcio\b|seminte|\d+ ?gr\b"}.items():
    i, e, t = R[_k]; R[_k] = (i, e + '|' + _v, t)
for _k, _v in {'paine': r"\bmix\b"}.items():
    i, e, t = R[_k]; R[_k] = (i, e + '|' + _v, t)
for _k, _v in {'pui': r"mazare|\+", 'burger': r"olymp|ceai", 'paste': r"\bgust\b", 'quinoa': r"tartine|crocante", 'fainaint': r"tortill",
               'cacao': r"crunch|olla", 'seminteinul': r"\bbis\b|catina", 'arahide': r"gustare|crocant", 'cottage': r"gingerbread",
               'merisoare': r"cozonac", 'mango': r"desert|latelli", 'pastarnac': r"patrunjel", 'maioneza': r"trufe", 'somonaf': r"pastrav",
               'nuci': r"prajit|sarat"}.items():
    i, e, t = R[_k]; R[_k] = (i, e + '|' + _v, t)
for _k, _v in {'pui': r"cremw|crenw", 'cascaval': r"specialitate"}.items():
    i, e, t = R[_k]; R[_k] = (i, e + '|' + _v, t)
X_PROC += r"|\bcioc\b|napolit|rulouri"
for _k, _v in {'antricot': r"avastar|skin"}.items():
    i, e, t = R[_k]; R[_k] = (i, e + '|' + _v, t)

# corecturi după verificarea Carrefour Băneasa
X_PROC += r"|\bmeniu\b|pufulet|smoothie|floricele|pernut|grisin|\bgustare\b|\bmouse\b|\bmousse\b|\bbors\b"
for _k, _v in {'curcan': r"fasole", 'telina': r"bors", 'sfecla': r"rondele", 'lamaie': r"disney", 'ardei': r"\bfas\b|fasii",
               'morcovi': r"rondele", 'dovlecei': r"rondele", 'orez': r"bautura", 'quinoa': r"granola", 'unt': r"porumb",
               'susan': r"cheese|crackers", 'rata': r"pastrama", 'prosciutto': r"york", 'maioneza': r"picant|sriracha",
               'kiwi': r"\bgold\b", 'ceafa': r"paprika", 'rosii': r"galbene|\bc\. "}.items():
    i, e, t = R[_k]; R[_k] = (i, e + '|' + _v, t)
for _k, _v in {'ficat': r"pasta", 'peste': r"ulei|legume", 'telina': r"otet|rasa", 'ardei': r"fas\d", 'rosii': r"intregi",
               'cacao': r"\bcorn\b", 'prosciutto': r"mousse|mouse", 'ceafa': r"\bmar\.|herbal"}.items():
    i, e, t = R[_k]; R[_k] = (i, e + '|' + _v, t)

# Carrefour: pieptul de curcan e doar BIO/ECO (de 3× mai scump) – nu e prețul obișnuit
R['curcan'] = (R['curcan'][0], R['curcan'][1] + r"|\bbio\b|\beco\b", R['curcan'][2])
R['rucola'] = (R['rucola'][0], R['rucola'][1] + r"|\bpui\b|salata", R['rucola'][2])
R['feta'] = (R['feta'][0], R['feta'][1] + r"|rulou|placinta|branzoaic|pateu", R['feta'][2])

# Adăugate 27.12.2026 pentru rețeta omavocaprese
R['rosiicherry'] = (r"rosii.*cherry|cherry.*rosii|tomate cherry", r"uscat|sos|pasta|conserv|in suc|bulion|deshidrat|marinat|pesto", 'g')
R['mozzmini'] = (r"mozzarella.*(mini|perle|bocconcini|cherry|ciliegine)|(mini|perle|bocconcini|ciliegine).*mozzarella", r"pizza|rasa|light|fum|pane|crispy|sticks|bastonas", 'g')
R['balsamic'] = (r"otet.*balsamic|aceto balsamico|balsamic.*vinegar", r"crema|glazura|reductie|sos|alb|bianco", 'ml')

# Adăugate 01.01.2027: produse greșite găsite la verificarea prețurilor între rețele
for _k, _v in {'calamar': r"walker|whisk|squidgame|\b0[.,]7 ?l\b", 'arahide': r"\bulei\b|m&m|\bm ?& ?m\b",
               'ceafa': r"condiment", 'tarate': r"fulgi cu", 'quinoa': r"bautur|\b1 ?l\b",
               'chilid': r"hot ?& ?sweet|hot and sweet", 'curcan': r"\bcopt\b"}.items():
    R[_k] = (R[_k][0], (R[_k][1] + '|' if R[_k][1] else '') + _v, R[_k][2])

# Adăugate 01.01.2027 (seara): potriviri greșite din ofertele de pe site-urile magazinelor
for _k, _v in {'masline': r"soocitzi|snack|crackers|covrig|biscuit|chips|grisin|focaccia", 'fasole': r"ciolan|carnati|cu carne",
               'susan': r"goldfish|bigster|snack|mix\b", 'arahide': r"\bmiere\b|nutline.*cu|crusta|fusion|paprica", 'floarea': r"sarate|coapte|prajite"}.items():
    if _k in R: R[_k] = (R[_k][0], (R[_k][1] + '|' if R[_k][1] else '') + _v, R[_k][2])
for _k, _v in {'creveti': r"fried rice|\brice\b|orez|wok|noodle", 'ciocolata': r"\bcalda\b|bautur|cacao instant"}.items():
    if _k in R: R[_k] = (R[_k][0], (R[_k][1] + '|' if R[_k][1] else '') + _v, R[_k][2])

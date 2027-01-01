# Textele legale ale CosmoBite Budget, în RO, PT și EN.
# Sunt folosite de tools/legal_build.py ca să genereze src/legal_text.js (în aplicație)
# și paginile publice termeni.html / confidentialitate.html.
# Înlocuiri: {OP} operatorul, {OPID} datele de identificare, {MAIL} adresa de contact, {DATE} data actualizării.

OP = {
    'name': 'Alexandru Speteanu',
    # Completează după înființarea PFA-ului, de exemplu: 'Alexandru Speteanu PFA, CUI 12345678, sediul în ...'
    'id_ro': 'persoană fizică, România (PFA în curs de înființare)',
    'id_pt': 'pessoa singular, Roménia (empresa individual em constituição)',
    'id_en': 'individual, Romania (sole proprietorship being registered)',
}
MAIL = 'contact@cosmobitebudget.ro'
DATE_T = {'ro': '1 ianuarie 2027', 'pt': '1 de janeiro de 2027', 'en': '1 January 2027'}  # termenii
DATE = {'ro': '1 ianuarie 2027', 'pt': '1 de janeiro de 2027', 'en': '1 January 2027'}
STORES = 'Lidl, Kaufland, Penny, Mega Image, Carrefour, Auchan, Selgros și Profi'

T = {}

# ---------------------------------------------------------------- RO
T['ro'] = {
'title_priv': 'Politica de confidențialitate și cookie-uri',
'title_terms': 'Termeni și condiții',
'brand': 'CosmoBite Budget este o platformă independentă și nu este afiliată, asociată sau sponsorizată de Lidl, Kaufland, Penny, Mega Image, Carrefour, Auchan, Selgros sau Profi. Mărcile menționate aparțin deținătorilor legali.',
'price': 'Prețurile afișate sunt orientative, preluate din surse publice și oferte periodice, și pot diferi de prețul final de la raft în funcție de magazin și stoc.',
'med': 'Informațiile nutriționale și meniurile generate au scop exclusiv informativ și nu înlocuiesc sfatul unui medic sau nutriționist autorizat.',
'priv': '''
<p class="lg-d">Ultima actualizare: {DATE}</p>
<h4>1. Cine răspunde de datele tale</h4>
<p>Operatorul datelor este {OP}, {OPID} (denumit mai departe „noi”). Pentru orice întrebare despre datele tale ne scrii la <a href="mailto:{MAIL}">{MAIL}</a>.</p>
<h4>2. Ce date folosim</h4>
<ul>
<li><b>Contul:</b> adresa de email și parola. Parola e păstrată de furnizorul de autentificare doar sub formă criptată; noi nu o vedem. Dacă intri cu Google, primim de la Google adresa de email și numele contului.</li>
<li><b>Preferințele alimentare și setările:</b> bugetul, numărul de persoane, magazinul ales, mesele dorite, alimentele excluse, ce ai în casă, țintele de calorii și macronutrienți și, dacă le completezi, datele din chestionar (de exemplu vârstă, sex, înălțime, greutate, nivel de activitate, obiectiv).</li>
<li><b>Date despre sănătate:</b> afecțiunile și restricțiile pe care le alegi (de exemplu diabet, tensiune, alergii, fără lactoză). Sunt date sensibile. Implicit rămân doar pe dispozitivul tău; le salvăm în cont doar dacă bifezi „Salvez afecțiunile și intoleranțele și în cont” (Setări → Afecțiuni medicale). Poți scoate bifa oricând, iar la următoarea salvare se șterg din cont.</li>
<li><b>Planurile:</b> meniurile generate, istoricul lor, lista de cumpărături bifată, rețetele favorite și notele date rețetelor (1–5 stele).</li>
<li><b>Planul de familie:</b> dacă îl folosești, membrii familiei văd planul și setările comune, precum și numele și adresa de email ale celorlalți membri. Afecțiunile și intoleranțele unui membru ajung în planul comun, unde le văd ceilalți membri, <b>numai dacă acel membru a bifat acordul</b> de mai sus; altfel nu sunt trimise familiei.</li>
<li><b>Date tehnice:</b> furnizorii noștri de găzduire și autentificare înregistrează, pentru securitate, adresa IP, tipul de browser și momentul accesului. Când ceva nu merge în aplicație, ea trimite automat un raport de eroare (mesajul erorii, pagina, tipul de browser, versiunea aplicației), fără emailul tău sau alte date din cont; rapoartele se șterg după 30 de zile.</li>
</ul>
<h4>3. De ce le folosim și pe ce bază legală</h4>
<ul>
<li>Ca să generăm planul de mese și lista de cumpărături și ca să-ți păstrăm datele în cont pe orice telefon: executarea contractului (Termenii și condițiile), art. 6 alin. (1) lit. b GDPR.</li>
<li>Ca să salvăm în cont afecțiunile alese: consimțământul tău explicit, art. 9 alin. (2) lit. a GDPR. Îl poți retrage oricând, fără să afecteze ce s-a întâmplat înainte.</li>
<li>Ca să calculăm media notelor rețetelor, să prevenim abuzurile și să păstrăm aplicația sigură: interesul nostru legitim, art. 6 alin. (1) lit. f GDPR. În media notelor apare doar nota, nu și cine a dat-o.</li>
<li>Ca să-ți trimitem emailuri despre cont (confirmare, resetare parolă): executarea contractului. Nu trimitem newslettere sau reclame.</li>
</ul>
<p>Planul de mese e generat automat, dar nu e o decizie cu efecte juridice sau la fel de importante asupra ta (art. 22 GDPR): poți schimba oricând orice rețetă sau tot planul.</p>
<h4>4. Cu cine le împărțim</h4>
<p>Nu vindem datele și nu le folosim pentru reclame. Lucrăm cu furnizori care prelucrează datele doar ca să-și presteze serviciul pentru noi:</p>
<table class="lg-t"><tr><th>Furnizor</th><th>Pentru ce</th><th>Ce date primește</th></tr>
<tr><td><b>Supabase</b></td><td>autentificare, baza de date a conturilor, jurnalul de erori</td><td>emailul, parola criptată, profilul (preferințe, afecțiuni salvate cu acordul tău), planurile, notele date rețetelor, planul de familie; rapoartele de eroare, fără date din cont</td></tr>
<tr><td><b>Cloudflare</b></td><td>găzduirea site-ului, protecție, domeniul, redirecționarea emailurilor trimise la adresele noastre, statistici de vizită</td><td>adresa IP și datele tehnice ale vizitei; statisticile (vizite, pagini, țară, tip de dispozitiv) sunt fără cookie-uri și nu te identifică; emailurile pe care ni le trimiți</td></tr>
<tr><td><b>Resend</b></td><td>emailurile despre cont (confirmare, resetare parolă), din servere din Irlanda (UE)</td><td>adresa de email și conținutul acelor emailuri</td></tr>
<tr><td><b>Google</b></td><td>„Continuă cu Google”, dacă îl alegi; căsuța de email în care citim mesajele trimise nouă</td><td>emailul și numele contului Google; mesajele pe care ni le trimiți</td></tr>
<tr><td><b>Stripe</b></td><td>plata abonamentului Premium, din servere din Irlanda (UE)</td><td>emailul, datele cardului (le vede doar Stripe, noi nu) și starea abonamentului</td></tr>
<tr><td><b>GitHub</b></td><td>codul aplicației și copiile de siguranță zilnice ale bazei de date</td><td>o copie criptată a bazei de date; cheia de decriptare o avem doar noi</td></tr>
</table>
<p>Unii furnizori pot prelucra date și în afara Spațiului Economic European. În acest caz transferul se face cu garanțiile prevăzute de GDPR, de exemplu decizii de adecvare sau clauze contractuale standard. Putem divulga date autorităților doar dacă legea ne obligă.</p>
<h4>5. Cookie-uri și stocare în browser</h4>
<p>Aplicația <b>nu folosește cookie-uri de reclamă sau de analiză</b>. Folosim doar stocarea locală din browser (localStorage), strict necesară ca aplicația să funcționeze: limba, planul și setările tale, starea conectării la cont. Pentru acestea nu e nevoie de acord, dar te informăm la prima vizită. Le poți șterge oricând din setările browserului; vei pierde planul salvat local.</p>
<p><b>Lista mea.</b> Produsele pe care le pui în tab-ul „Listă”, cantitățile și bifele rămân numai în browserul tău. Căutarea în produsele magazinelor se face pe telefon, într-un fișier public cu prețuri, fără să trimitem ce cauți. Când apeși „Trimite lista pe WhatsApp”, textul listei (produsele, magazinul și prețurile) pleacă prin aplicația aleasă de tine, după regulile ei; noi nu îl primim.</p>
<p><b>Locația.</b> Doar dacă apeși „Folosește locația mea”, telefonul îți cere acordul și aplicația află zona în care ești, rotunjită la aproximativ 100 m, ca să găsească cel mai apropiat magazin. Locația rămâne numai pe telefonul tău: nu o trimitem nicăieri, nu o salvăm în cont și o poți șterge oricând cu „Nu mai folosi locația”.</p>
<p>Dacă alegi „Continuă cu Google”, Google poate folosi propriile cookie-uri pe paginile sale, conform politicii Google. Dacă vom introduce vreodată reclame sau statistici care folosesc cookie-uri, îți vom cere înainte acordul, printr-un banner în care poți accepta sau refuza.</p>
<h4>6. Cât timp le păstrăm</h4>
<table class="lg-t"><tr><th>Ce</th><th>Cât timp</th></tr>
<tr><td>Contul (email, parolă) și tot ce e salvat în el</td><td>cât timp ai cont; butonul „Șterge contul” din aplicație îl șterge imediat</td></tr>
<tr><td>Planul, preferințele și afecțiunile din profil</td><td>până le ștergi cu „Șterge datele din cont” sau ștergi contul</td></tr>
<tr><td>Notele date rețetelor și locul în planul de familie</td><td>până ștergi contul sau ieși din familie cu „Ieși din familie”</td></tr>
<tr><td>Rapoartele de eroare</td><td>30 de zile</td></tr>
<tr><td>Copiile de siguranță criptate ale bazei de date</td><td>30 de zile, apoi se șterg automat; după ștergerea contului, datele tale mai pot exista în ele cel mult 30 de zile</td></tr>
<tr><td>Emailurile pe care ni le trimiți</td><td>cât e nevoie ca să-ți rezolvăm cererea</td></tr>
<tr><td>Datele salvate în browserul tău</td><td>până te deconectezi sau le ștergi din setările browserului</td></tr>
</table>
<p>Jurnalele tehnice ale furnizorilor (de exemplu adresa IP) se păstrează după regulile fiecărui furnizor. Dacă nu poți folosi butonul din aplicație, ne scrii la {MAIL} și ștergem contul în cel mult 30 de zile.</p>
<h4>7. Drepturile tale</h4>
<p>Ai dreptul de acces, rectificare, ștergere, restricționare a prelucrării, portabilitate și opoziție, precum și dreptul de a-ți retrage oricând consimțământul. Ne scrii la {MAIL} și îți răspundem în cel mult o lună. Ai și dreptul să depui plângere la Autoritatea Națională de Supraveghere a Prelucrării Datelor cu Caracter Personal (ANSPDCP), www.dataprotection.ro.</p>
<h4>8. Securitate</h4>
<p>Conexiunea e criptată (HTTPS), parolele sunt păstrate criptat, iar fiecare cont își vede doar propriile date (și, dacă e cazul, pe cele ale familiei comune). Niciun sistem nu e însă sigur sută la sută, așa că îți recomandăm o parolă pe care nu o folosești în altă parte.</p>
<h4>9. Vârsta minimă</h4>
<p>Contul poate fi creat de persoane de cel puțin 16 ani.</p>
<h4>10. Modificări</h4>
<p>Dacă schimbăm această politică, actualizăm data de sus, iar la schimbări importante te anunțăm în aplicație.</p>
''',
'terms': '''
<p class="lg-d">Ultima actualizare: {DATE_T}</p>
<h4>1. Cine suntem</h4>
<p>Aplicația CosmoBite Budget, disponibilă la cosmobitebudget.ro, este oferită de {OP}, {OPID} (denumit mai departe „noi”). Contact: <a href="mailto:{MAIL}">{MAIL}</a>.</p>
<h4>2. Ce face aplicația</h4>
<p>CosmoBite Budget generează meniuri săptămânale în funcție de bugetul și preferințele tale, estimează costul lor și face lista de cumpărături. Funcțiile de bază sunt gratuite. Opțional, poți cumpăra abonamentul <b>CosmoBite Premium</b> (fără reclame și plan de familie pentru până la 8 persoane):</p>
<ul>
<li><b>Preț.</b> Prețul final, cu toate taxele incluse, și perioada de facturare (lunar sau anual) sunt afișate înainte de plată. Preț de lansare până la 31 mai 2027: 17,99 lei pe lună sau 119,99 lei pe an; după această dată, 25,99 lei pe lună sau 149,99 lei pe an. Cine se abonează în perioada de lansare păstrează prețul de lansare cât timp nu anulează.</li>
<li><b>Reînnoire automată.</b> Abonamentul se reînnoiește automat la sfârșitul fiecărei perioade, la același preț, până îl anulezi.</li>
<li><b>Anulare.</b> Anulezi oricând din Cont → Gestionează abonamentul, înainte de data reînnoirii. Premium rămâne activ până la sfârșitul perioadei deja plătite; nu se mai face nicio plată după aceea.</li>
<li><b>Dreptul de retragere (OUG nr. 34/2014).</b> Ca consumator, ai 14 zile de la plată să te retragi din contract, fără motiv. Premium pornește imediat după plată numai dacă ceri expres acest lucru, printr-o bifă înainte de plată. Dacă te retragi în cele 14 zile, îți returnăm banii, minus o sumă proporțională cu zilele în care ai avut Premium. Ne scrii la adresa de contact de mai sus.</li>
<li><b>Plata</b> se face prin Stripe; noi nu vedem și nu păstrăm datele cardului. Abonamentele cumpărate prin Google Play sau App Store urmează și regulile acelor magazine pentru plată, anulare și rambursare.</li>
</ul>
<p>Folosind aplicația, accepți acești termeni; dacă nu ești de acord, te rugăm să nu o folosești.</p>
<h4>3. Contul</h4>
<p>Unele funcții (plan pe 7 zile, lista completă, planul de familie, salvarea în cont) cer un cont. Trebuie să ai cel puțin 16 ani, să dai o adresă de email reală și să-ți păstrezi parola secretă. Răspunzi de ce se întâmplă în contul tău. Poți renunța oricând la cont, conform Politicii de confidențialitate.</p>
<h4>4. Prețurile sunt orientative</h4>
<p>Prețurile afișate sunt orientative, preluate din surse publice și oferte periodice, și pot diferi de prețul final de la raft în funcție de magazin și stoc. Sursele includ date publice de prețuri (de exemplu Monitorul Prețurilor) și ofertele publicate de magazine pe paginile lor. Unele prețuri sunt estimate, iar aplicația arată acest lucru lângă produs. Prețul valabil este întotdeauna cel afișat în magazin la momentul cumpărării. Nu vindem produse și nu intermediem cumpărături.</p>
<h4>5. Informațiile nutriționale nu sunt sfat medical</h4>
<p>Informațiile nutriționale și meniurile generate au scop exclusiv informativ și nu înlocuiesc sfatul unui medic sau nutriționist autorizat. Valorile de calorii, proteine, carbohidrați, lipide și celelalte sunt estimări calculate din baze de date publice și pot diferi de produsele pe care le cumperi.</p>
<ul>
<li>Dacă ai o afecțiune (de exemplu diabet, boli de inimă sau de rinichi), ești însărcinată sau alăptezi, urmezi un tratament ori o dietă prescrisă, discută cu medicul înainte să schimbi alimentația.</li>
<li>Dacă ai alergii sau intoleranțe, verifică întotdeauna eticheta fiecărui produs. Filtrele din aplicație ajută, dar nu pot garanta lipsa unui alergen sau a urmelor acestuia.</li>
<li>Țintele de calorii și macronutrienți calculate de aplicație sunt aproximări generale, nu recomandări personalizate.</li>
</ul>
<h4>6. Mărcile magazinelor</h4>
<p>CosmoBite Budget este o platformă independentă și nu este afiliată, asociată sau sponsorizată de {STORES}. Mărcile și siglele menționate aparțin deținătorilor legali și sunt folosite doar ca să-ți arătăm de unde provine un preț.</p>
<h4>7. Ce nu ai voie să faci</h4>
<p>Nu ai voie să folosești aplicația în scopuri ilegale, să încerci să accesezi conturile altora, să perturbi funcționarea serviciului sau să copiezi automat conținutul aplicației în scop comercial.</p>
<h4>8. Proprietate intelectuală</h4>
<p>Aplicația, textele, rețetele, ilustrațiile și codul ne aparțin sau sunt folosite cu licență. Fotografiile și siglele terților aparțin autorilor lor, conform licențelor menționate. Poți folosi aplicația pentru uz personal.</p>
<h4>9. Răspundere</h4>
<p>Facem tot posibilul ca aplicația să funcționeze corect, dar o oferim „așa cum este”, fără garanția că va fi mereu disponibilă sau fără erori. În limitele permise de lege, nu răspundem pentru diferențele de preț față de raft, pentru produsele cumpărate sau pentru urmările alimentației alese pe baza meniurilor. Nimic din acești termeni nu limitează drepturile pe care le ai ca și consumator conform legii.</p>
<h4>10. Modificări și încetare</h4>
<p>Putem schimba aplicația sau acești termeni; la schimbări importante te anunțăm în aplicație. Putem suspenda un cont folosit abuziv. Tu poți înceta oricând folosirea aplicației.</p>
<h4>11. Legea aplicabilă și reclamații</h4>
<p>Termenii sunt guvernați de legea română. Pentru orice nemulțumire scrie-ne întâi la {MAIL}; încercăm să rezolvăm amiabil. Ca și consumator, te poți adresa și Autorității Naționale pentru Protecția Consumatorilor (ANPC), www.anpc.ro, inclusiv pentru soluționarea alternativă a litigiilor, sau instanțelor competente.</p>
''',
}

# ---------------------------------------------------------------- PT
T['pt'] = {
'title_priv': 'Política de privacidade e cookies',
'title_terms': 'Termos e condições',
'brand': 'O CosmoBite Budget é uma plataforma independente e não é afiliado, associado nem patrocinado pela Lidl, Kaufland, Penny, Mega Image, Carrefour, Auchan, Selgros ou Profi. As marcas mencionadas pertencem aos respetivos titulares.',
'price': 'Os preços apresentados são indicativos, obtidos de fontes públicas e ofertas periódicas, e podem diferir do preço final na prateleira conforme a loja e o stock.',
'med': 'As informações nutricionais e os menus gerados têm fins exclusivamente informativos e não substituem o conselho de um médico ou nutricionista autorizado.',
'priv': '''
<p class="lg-d">Última atualização: {DATE}</p>
<h4>1. Quem é responsável pelos seus dados</h4>
<p>O responsável pelo tratamento é {OP}, {OPID} (doravante “nós”). Para qualquer questão sobre os seus dados, escreva para <a href="mailto:{MAIL}">{MAIL}</a>.</p>
<h4>2. Que dados usamos</h4>
<ul>
<li><b>Conta:</b> o endereço de e-mail e a palavra-passe. A palavra-passe é guardada pelo fornecedor de autenticação apenas de forma cifrada; nós não a vemos. Se entrar com o Google, recebemos do Google o e-mail e o nome da conta.</li>
<li><b>Preferências alimentares e ajustes:</b> orçamento, número de pessoas, loja escolhida, refeições desejadas, alimentos excluídos, o que tem em casa, metas de calorias e macronutrientes e, se os preencher, os dados do questionário (por exemplo idade, sexo, altura, peso, nível de atividade, objetivo).</li>
<li><b>Dados de saúde:</b> as condições e restrições que escolher (por exemplo diabetes, tensão arterial, alergias, sem lactose). São dados sensíveis. Por defeito ficam só no seu dispositivo; só os guardamos na conta se marcar „Guardar as condições e intolerâncias também na conta” (Definições → Condições médicas). Pode desmarcar a qualquer momento e, na gravação seguinte, são apagados da conta.</li>
<li><b>Planos:</b> os menus gerados, o histórico, a lista de compras marcada, as receitas favoritas e as notas dadas às receitas (1–5 estrelas).</li>
<li><b>Plano familiar:</b> se o usar, os membros da família veem o plano e os ajustes comuns, bem como o nome e o e-mail dos outros membros. As condições e intolerâncias de um membro só chegam ao plano comum, onde os outros membros as veem, <b>se esse membro tiver dado o consentimento</b> acima; caso contrário, não são enviadas à família.</li>
<li><b>Dados técnicos:</b> os nossos fornecedores de alojamento e autenticação registam, por segurança, o endereço IP, o tipo de navegador e a hora do acesso. Quando algo falha na aplicação, ela envia automaticamente um relatório de erro (mensagem do erro, página, tipo de navegador, versão da aplicação), sem o seu e-mail nem outros dados da conta; os relatórios são apagados após 30 dias.</li>
</ul>
<h4>3. Porque os usamos e com que base legal</h4>
<ul>
<li>Para gerar o plano de refeições e a lista de compras e guardar os seus dados na conta em qualquer telemóvel: execução do contrato (Termos e condições), art. 6.º, n.º 1, al. b) do RGPD.</li>
<li>Para guardar na conta as condições de saúde escolhidas: o seu consentimento explícito, art. 9.º, n.º 2, al. a) do RGPD. Pode retirá-lo a qualquer momento, sem afetar o que aconteceu antes.</li>
<li>Para calcular a média das notas das receitas, prevenir abusos e manter a aplicação segura: o nosso interesse legítimo, art. 6.º, n.º 1, al. f) do RGPD. Na média aparece só a nota, não quem a deu.</li>
<li>Para enviar e-mails sobre a conta (confirmação, redefinição da palavra-passe): execução do contrato. Não enviamos newsletters nem publicidade.</li>
</ul>
<p>O plano de refeições é gerado automaticamente, mas não é uma decisão com efeitos jurídicos ou igualmente importantes sobre si (art. 22.º do RGPD): pode trocar qualquer receita ou o plano inteiro a qualquer momento.</p>
<h4>4. Com quem os partilhamos</h4>
<p>Não vendemos os dados nem os usamos para publicidade. Trabalhamos com fornecedores que só tratam os dados para nos prestar o serviço:</p>
<table class="lg-t"><tr><th>Fornecedor</th><th>Para quê</th><th>Que dados recebe</th></tr>
<tr><td><b>Supabase</b></td><td>autenticação, base de dados das contas, registo de erros</td><td>e-mail, palavra-passe cifrada, perfil (preferências, condições guardadas com o seu consentimento), planos, notas dadas às receitas, plano familiar; relatórios de erro, sem dados da conta</td></tr>
<tr><td><b>Cloudflare</b></td><td>alojamento do site, proteção, domínio, reencaminhamento dos e-mails enviados para os nossos endereços, estatísticas de visitas</td><td>endereço IP e dados técnicos da visita; as estatísticas (visitas, páginas, país, tipo de dispositivo) não usam cookies e não o identificam; os e-mails que nos envia</td></tr>
<tr><td><b>Resend</b></td><td>e-mails sobre a conta (confirmação, redefinição da palavra-passe), a partir de servidores na Irlanda (UE)</td><td>o endereço de e-mail e o conteúdo desses e-mails</td></tr>
<tr><td><b>Google</b></td><td>“Continuar com Google”, se o escolher; a caixa de correio onde lemos as mensagens que nos envia</td><td>e-mail e nome da conta Google; as mensagens que nos envia</td></tr>
<tr><td><b>Stripe</b></td><td>pagamento da assinatura Premium, a partir de servidores na Irlanda (UE)</td><td>e-mail, dados do cartão (só a Stripe os vê, nós não) e estado da assinatura</td></tr>
<tr><td><b>GitHub</b></td><td>código da aplicação e cópias de segurança diárias da base de dados</td><td>uma cópia cifrada da base de dados; só nós temos a chave para a decifrar</td></tr>
</table>
<p>Alguns fornecedores podem tratar dados fora do Espaço Económico Europeu. Nesse caso, a transferência é feita com as garantias previstas no RGPD, por exemplo decisões de adequação ou cláusulas contratuais-tipo. Só divulgamos dados às autoridades quando a lei o exige.</p>
<h4>5. Cookies e armazenamento no navegador</h4>
<p>A aplicação <b>não usa cookies de publicidade nem de análise</b>. Usamos apenas o armazenamento local do navegador (localStorage), estritamente necessário para a aplicação funcionar: idioma, plano e ajustes, estado da sessão. Para isto não é preciso consentimento, mas informamos na primeira visita. Pode apagá-lo a qualquer momento nos ajustes do navegador; perderá o plano guardado localmente.</p>
<p><b>A minha lista.</b> Os produtos que coloca no separador „Lista”, as quantidades e as marcações ficam apenas no seu navegador. A pesquisa nos produtos das lojas é feita no telemóvel, num ficheiro público de preços, sem enviarmos o que procura. Quando toca em „Enviar a lista no WhatsApp”, o texto da lista (produtos, loja e preços) segue pela aplicação que escolher, segundo as regras dela; nós não o recebemos.</p>
<p><b>Localização.</b> Só se tocar em „Usar a minha localização”, o telemóvel pede o seu consentimento e a aplicação obtém a zona onde está, arredondada a cerca de 100 m, para encontrar a loja mais próxima. A localização fica apenas no seu telemóvel: não a enviamos para lado nenhum, não a guardamos na conta e pode apagá-la a qualquer momento com „Deixar de usar a localização”.</p>
<p>Se escolher “Continuar com Google”, o Google pode usar os seus próprios cookies nas suas páginas, segundo a política do Google. Se um dia introduzirmos publicidade ou estatísticas que usem cookies, pediremos antes o seu consentimento, através de um banner onde pode aceitar ou recusar.</p>
<h4>6. Durante quanto tempo os guardamos</h4>
<table class="lg-t"><tr><th>O quê</th><th>Durante quanto tempo</th></tr>
<tr><td>A conta (e-mail, palavra-passe) e tudo o que nela está guardado</td><td>enquanto tiver conta; o botão “Apagar conta” na aplicação apaga-a de imediato</td></tr>
<tr><td>Plano, preferências e condições do perfil</td><td>até os apagar com “Apagar os dados da conta” ou apagar a conta</td></tr>
<tr><td>Notas dadas às receitas e lugar no plano familiar</td><td>até apagar a conta ou sair da família com “Sair da família”</td></tr>
<tr><td>Relatórios de erro</td><td>30 dias</td></tr>
<tr><td>Cópias de segurança cifradas da base de dados</td><td>30 dias, depois são apagadas automaticamente; depois de apagar a conta, os seus dados podem ainda existir nelas no máximo 30 dias</td></tr>
<tr><td>E-mails que nos envia</td><td>o tempo necessário para resolver o seu pedido</td></tr>
<tr><td>Dados guardados no seu navegador</td><td>até terminar a sessão ou os apagar nos ajustes do navegador</td></tr>
</table>
<p>Os registos técnicos dos fornecedores (por exemplo o endereço IP) são guardados segundo as regras de cada fornecedor. Se não conseguir usar o botão da aplicação, escreva para {MAIL} e apagamos a conta em até 30 dias.</p>
<h4>7. Os seus direitos</h4>
<p>Tem direito de acesso, retificação, apagamento, limitação do tratamento, portabilidade e oposição, bem como de retirar o consentimento a qualquer momento. Escreva para {MAIL} e respondemos em até um mês. Pode também apresentar reclamação à autoridade de proteção de dados da Roménia (ANSPDCP), www.dataprotection.ro, ou à autoridade do seu país.</p>
<h4>8. Segurança</h4>
<p>A ligação é cifrada (HTTPS), as palavras-passe são guardadas cifradas e cada conta vê apenas os seus próprios dados (e, se for o caso, os da família comum). Nenhum sistema é cem por cento seguro, por isso recomendamos uma palavra-passe que não use noutro lado.</p>
<h4>9. Idade mínima</h4>
<p>A conta pode ser criada por pessoas com pelo menos 16 anos.</p>
<h4>10. Alterações</h4>
<p>Se alterarmos esta política, atualizamos a data acima e, em alterações importantes, avisamos na aplicação.</p>
''',
'terms': '''
<p class="lg-d">Última atualização: {DATE_T}</p>
<h4>1. Quem somos</h4>
<p>A aplicação CosmoBite Budget, disponível em cosmobitebudget.ro, é oferecida por {OP}, {OPID} (doravante “nós”). Contacto: <a href="mailto:{MAIL}">{MAIL}</a>.</p>
<h4>2. O que a aplicação faz</h4>
<p>O CosmoBite Budget gera menus semanais conforme o seu orçamento e preferências, estima o custo e cria a lista de compras. As funções básicas são gratuitas. Opcionalmente, pode comprar a assinatura <b>CosmoBite Premium</b> (sem anúncios e plano familiar para até 8 pessoas):</p>
<ul>
<li><b>Preço.</b> O preço final, com todos os impostos incluídos, e o período de faturação (mensal ou anual) são mostrados antes do pagamento. Preço de lançamento até 31 de maio de 2027: 17,99 lei por mês ou 119,99 lei por ano; depois, 25,99 lei por mês ou 149,99 lei por ano. Quem subscrever no período de lançamento mantém esse preço enquanto não cancelar.</li>
<li><b>Renovação automática.</b> A assinatura renova-se automaticamente no fim de cada período, ao mesmo preço, até a cancelar.</li>
<li><b>Cancelamento.</b> Cancela a qualquer momento em Conta → Gerir assinatura, antes da data de renovação. O Premium fica ativo até ao fim do período já pago; depois disso não há mais pagamentos.</li>
<li><b>Direito de livre resolução.</b> Como consumidor, tem 14 dias a partir do pagamento para desistir do contrato, sem motivo. O Premium começa logo após o pagamento apenas se o pedir expressamente, marcando uma caixa antes de pagar. Se desistir nesses 14 dias, devolvemos o dinheiro, menos um valor proporcional aos dias em que teve Premium. Escreva-nos para o endereço de contacto acima.</li>
<li><b>O pagamento</b> é feito através da Stripe; não vemos nem guardamos os dados do cartão. As assinaturas compradas pelo Google Play ou pela App Store seguem também as regras dessas lojas para pagamento, cancelamento e reembolso.</li>
</ul>
<p>Ao usar a aplicação, aceita estes termos; se não concordar, por favor não a use.</p>
<h4>3. A conta</h4>
<p>Algumas funções (plano de 7 dias, lista completa, plano familiar, guardar na conta) exigem conta. Tem de ter pelo menos 16 anos, indicar um e-mail real e manter a palavra-passe secreta. É responsável pelo que acontece na sua conta. Pode desistir da conta a qualquer momento, segundo a Política de privacidade.</p>
<h4>4. Os preços são indicativos</h4>
<p>Os preços apresentados são indicativos, obtidos de fontes públicas e ofertas periódicas, e podem diferir do preço final na prateleira conforme a loja e o stock. As fontes incluem dados públicos de preços (por exemplo o Monitorul Prețurilor, na Roménia) e as ofertas publicadas pelas lojas nas suas páginas. Alguns preços são estimados e a aplicação indica-o junto ao produto. O preço válido é sempre o da loja no momento da compra. Não vendemos produtos nem intermediamos compras.</p>
<h4>5. As informações nutricionais não são conselho médico</h4>
<p>As informações nutricionais e os menus gerados têm fins exclusivamente informativos e não substituem o conselho de um médico ou nutricionista autorizado. Os valores de calorias, proteínas, hidratos de carbono, gorduras e outros são estimativas calculadas a partir de bases de dados públicas e podem diferir dos produtos que compra.</p>
<ul>
<li>Se tem uma doença (por exemplo diabetes, doença cardíaca ou renal), está grávida ou a amamentar, ou segue um tratamento ou dieta prescrita, fale com o seu médico antes de mudar a alimentação.</li>
<li>Se tem alergias ou intolerâncias, verifique sempre o rótulo de cada produto. Os filtros da aplicação ajudam, mas não garantem a ausência de um alergénio ou de vestígios.</li>
<li>As metas de calorias e macronutrientes calculadas pela aplicação são aproximações gerais, não recomendações personalizadas.</li>
</ul>
<h4>6. Marcas das lojas</h4>
<p>O CosmoBite Budget é uma plataforma independente e não é afiliado, associado nem patrocinado pela Lidl, Kaufland, Penny, Mega Image, Carrefour, Auchan, Selgros ou Profi. As marcas e logótipos mencionados pertencem aos respetivos titulares e são usados apenas para indicar a origem de um preço.</p>
<h4>7. O que não pode fazer</h4>
<p>Não pode usar a aplicação para fins ilegais, tentar aceder a contas de terceiros, perturbar o funcionamento do serviço ou copiar automaticamente o conteúdo para fins comerciais.</p>
<h4>8. Propriedade intelectual</h4>
<p>A aplicação, os textos, as receitas, as ilustrações e o código pertencem-nos ou são usados com licença. Fotografias e logótipos de terceiros pertencem aos seus autores, segundo as licenças indicadas. Pode usar a aplicação para uso pessoal.</p>
<h4>9. Responsabilidade</h4>
<p>Fazemos o possível para que a aplicação funcione corretamente, mas oferecemo-la “tal como está”, sem garantia de estar sempre disponível ou sem erros. Nos limites permitidos por lei, não respondemos por diferenças de preço face à prateleira, pelos produtos comprados ou pelas consequências da alimentação escolhida com base nos menus. Nada nestes termos limita os direitos que tem como consumidor nos termos da lei.</p>
<h4>10. Alterações e cessação</h4>
<p>Podemos alterar a aplicação ou estes termos; em alterações importantes avisamos na aplicação. Podemos suspender uma conta usada de forma abusiva. Pode deixar de usar a aplicação a qualquer momento.</p>
<h4>11. Lei aplicável e reclamações</h4>
<p>Estes termos regem-se pela lei romena, sem prejuízo das normas imperativas de proteção do consumidor do seu país. Para qualquer reclamação, escreva primeiro para {MAIL}; tentamos resolver de forma amigável. Como consumidor, pode também recorrer à autoridade de proteção do consumidor (na Roménia, a ANPC, www.anpc.ro), incluindo a resolução alternativa de litígios, ou aos tribunais competentes.</p>
''',
}

# ---------------------------------------------------------------- EN
T['en'] = {
'title_priv': 'Privacy and cookie policy',
'title_terms': 'Terms and conditions',
'brand': 'CosmoBite Budget is an independent platform and is not affiliated with, associated with or sponsored by Lidl, Kaufland, Penny, Mega Image, Carrefour, Auchan, Selgros or Profi. The trademarks mentioned belong to their respective owners.',
'price': 'Prices shown are indicative, taken from public sources and periodic offers, and may differ from the final shelf price depending on the store and stock.',
'med': 'Nutritional information and generated menus are for information only and do not replace the advice of a licensed doctor or nutritionist.',
'priv': '''
<p class="lg-d">Last updated: {DATE}</p>
<h4>1. Who is responsible for your data</h4>
<p>The data controller is {OP}, {OPID} (“we”). For any question about your data, write to <a href="mailto:{MAIL}">{MAIL}</a>.</p>
<h4>2. What data we use</h4>
<ul>
<li><b>Account:</b> your email address and password. The password is stored by the authentication provider only in encrypted form; we never see it. If you sign in with Google, we receive your email address and account name from Google.</li>
<li><b>Food preferences and settings:</b> budget, number of people, chosen store, meals, excluded foods, what you have at home, calorie and macronutrient targets and, if you fill them in, the quiz answers (for example age, sex, height, weight, activity level, goal).</li>
<li><b>Health data:</b> the conditions and restrictions you choose (for example diabetes, blood pressure, allergies, lactose-free). These are sensitive data. By default they stay only on your device; we save them in your account only if you tick „Save my conditions and intolerances to my account too” (Settings → Medical conditions). You can untick it at any time, and at the next save they are deleted from your account.</li>
<li><b>Plans:</b> generated menus, their history, the ticked shopping list, favourite recipes and the ratings you give recipes (1–5 stars).</li>
<li><b>Family plan:</b> if you use it, family members see the shared plan and settings, as well as the names and email addresses of the other members. A member's conditions and intolerances reach the shared plan, where the other members see them, <b>only if that member has given the consent</b> above; otherwise they are not sent to the family.</li>
<li><b>Technical data:</b> our hosting and authentication providers log, for security, your IP address, browser type and time of access. When something breaks in the app, it automatically sends an error report (error message, page, browser type, app version), without your email or other account data; reports are deleted after 30 days.</li>
</ul>
<h4>3. Why we use them and on what legal basis</h4>
<ul>
<li>To generate the meal plan and shopping list and keep your data in your account on any phone: performance of the contract (Terms and conditions), Art. 6(1)(b) GDPR.</li>
<li>To save the health conditions you choose in your account: your explicit consent, Art. 9(2)(a) GDPR. You can withdraw it at any time without affecting what happened before.</li>
<li>To calculate average recipe ratings, prevent abuse and keep the app secure: our legitimate interest, Art. 6(1)(f) GDPR. Averages show only the rating, not who gave it.</li>
<li>To send account emails (confirmation, password reset): performance of the contract. We do not send newsletters or advertising.</li>
</ul>
<p>The meal plan is generated automatically, but it is not a decision with legal or similarly significant effects on you (Article 22 GDPR): you can change any recipe or the whole plan at any time.</p>
<h4>4. Who we share them with</h4>
<p>We do not sell your data or use it for advertising. We work with providers that process data only to deliver their service to us:</p>
<table class="lg-t"><tr><th>Provider</th><th>What for</th><th>What data it receives</th></tr>
<tr><td><b>Supabase</b></td><td>authentication, the account database, the error log</td><td>email, encrypted password, profile (preferences, conditions saved with your consent), plans, recipe ratings, family plan; error reports, without account data</td></tr>
<tr><td><b>Cloudflare</b></td><td>website hosting, protection, the domain, forwarding emails sent to our addresses, visit statistics</td><td>IP address and technical visit data; the statistics (visits, pages, country, device type) use no cookies and do not identify you; the emails you send us</td></tr>
<tr><td><b>Resend</b></td><td>account emails (confirmation, password reset), from servers in Ireland (EU)</td><td>your email address and the content of those emails</td></tr>
<tr><td><b>Google</b></td><td>“Continue with Google”, if you choose it; the mailbox where we read the messages you send us</td><td>your Google account email and name; the messages you send us</td></tr>
<tr><td><b>Stripe</b></td><td>payment for the Premium subscription, from servers in Ireland (EU)</td><td>your email, card details (only Stripe sees them, we do not) and the subscription status</td></tr>
<tr><td><b>GitHub</b></td><td>the app's code and daily backups of the database</td><td>an encrypted copy of the database; only we hold the decryption key</td></tr>
</table>
<p>Some providers may process data outside the European Economic Area. In that case the transfer is made with the safeguards required by the GDPR, for example adequacy decisions or standard contractual clauses. We disclose data to authorities only when the law requires it.</p>
<h4>5. Cookies and browser storage</h4>
<p>The app <b>does not use advertising or analytics cookies</b>. We only use the browser's local storage (localStorage), strictly necessary for the app to work: language, your plan and settings, sign-in state. No consent is required for this, but we inform you on your first visit. You can clear it at any time in your browser settings; you will lose the plan saved locally.</p>
<p><b>My list.</b> The products you put in the “List” tab, their quantities and ticks stay only in your browser. Searching store products happens on your phone, in a public price file, without sending what you search for. When you tap “Send the list on WhatsApp”, the list text (products, store and prices) goes through the app you choose, under its rules; we do not receive it.</p>
<p><b>Location.</b> Only if you tap “Use my location”, your phone asks for your consent and the app gets your area, rounded to about 100 m, to find the nearest store. Your location stays only on your phone: we do not send it anywhere, we do not save it in your account, and you can delete it at any time with “Stop using my location”.</p>
<p>If you choose “Continue with Google”, Google may use its own cookies on its pages, under Google's policy. If we ever introduce advertising or statistics that use cookies, we will ask for your consent first, through a banner where you can accept or refuse.</p>
<h4>6. How long we keep them</h4>
<table class="lg-t"><tr><th>What</th><th>How long</th></tr>
<tr><td>Your account (email, password) and everything saved in it</td><td>for as long as you have an account; the “Delete account” button in the app deletes it immediately</td></tr>
<tr><td>Plan, preferences and conditions in your profile</td><td>until you delete them with “Delete account data” or delete your account</td></tr>
<tr><td>Recipe ratings and your place in the family plan</td><td>until you delete your account or leave the family with “Leave the family”</td></tr>
<tr><td>Error reports</td><td>30 days</td></tr>
<tr><td>Encrypted database backups</td><td>30 days, then deleted automatically; after you delete your account, your data may remain in them for at most 30 days</td></tr>
<tr><td>Emails you send us</td><td>as long as needed to handle your request</td></tr>
<tr><td>Data stored in your browser</td><td>until you sign out or clear it in your browser settings</td></tr>
</table>
<p>Providers' technical logs (for example IP addresses) are kept under each provider's own rules. If you cannot use the button in the app, write to {MAIL} and we will delete your account within 30 days.</p>
<h4>7. Your rights</h4>
<p>You have the right of access, rectification, erasure, restriction of processing, portability and objection, and the right to withdraw consent at any time. Write to {MAIL} and we will reply within one month. You may also lodge a complaint with the Romanian data protection authority (ANSPDCP), www.dataprotection.ro, or with the authority in your country.</p>
<h4>8. Security</h4>
<p>The connection is encrypted (HTTPS), passwords are stored encrypted and each account sees only its own data (and, where relevant, the shared family's). No system is one hundred percent secure, so we recommend a password you don't use anywhere else.</p>
<h4>9. Minimum age</h4>
<p>Accounts can be created by people aged at least 16.</p>
<h4>10. Changes</h4>
<p>If we change this policy, we update the date above and, for important changes, we let you know in the app.</p>
''',
'terms': '''
<p class="lg-d">Last updated: {DATE_T}</p>
<h4>1. Who we are</h4>
<p>The CosmoBite Budget app, available at cosmobitebudget.ro, is provided by {OP}, {OPID} (“we”). Contact: <a href="mailto:{MAIL}">{MAIL}</a>.</p>
<h4>2. What the app does</h4>
<p>CosmoBite Budget generates weekly menus based on your budget and preferences, estimates their cost and builds the shopping list. The basic features are free. Optionally, you can buy a <b>CosmoBite Premium</b> subscription (no ads and a family plan for up to 8 people):</p>
<ul>
<li><b>Price.</b> The final price, with all taxes included, and the billing period (monthly or yearly) are shown before payment. Launch price until 31 May 2027: 17.99 lei per month or 119.99 lei per year; after that, 25.99 lei per month or 149.99 lei per year. If you subscribe during the launch period you keep the launch price as long as you do not cancel.</li>
<li><b>Automatic renewal.</b> The subscription renews automatically at the end of each period, at the same price, until you cancel it.</li>
<li><b>Cancellation.</b> Cancel at any time in Account → Manage subscription, before the renewal date. Premium stays active until the end of the period already paid; no further payments are taken.</li>
<li><b>Right of withdrawal.</b> As a consumer, you have 14 days from payment to withdraw from the contract without giving a reason. Premium starts right after payment only if you expressly ask for it by ticking a box before paying. If you withdraw within those 14 days, we refund you, minus an amount proportional to the days you had Premium. Write to us at the contact address above.</li>
<li><b>Payment</b> is processed by Stripe; we do not see or keep your card details. Subscriptions bought through Google Play or the App Store also follow those stores' rules for payment, cancellation and refunds.</li>
</ul>
<p>By using the app you accept these terms; if you do not agree, please do not use it.</p>
<h4>3. Your account</h4>
<p>Some features (7-day plan, full list, family plan, saving to your account) require an account. You must be at least 16, give a real email address and keep your password secret. You are responsible for what happens in your account. You can give up your account at any time, as described in the Privacy policy.</p>
<h4>4. Prices are indicative</h4>
<p>Prices shown are indicative, taken from public sources and periodic offers, and may differ from the final shelf price depending on the store and stock. Sources include public price data (for example Monitorul Prețurilor in Romania) and offers published by stores on their own pages. Some prices are estimated, and the app says so next to the product. The valid price is always the one in the store at the time of purchase. We do not sell products or act as an intermediary for purchases.</p>
<h4>5. Nutritional information is not medical advice</h4>
<p>Nutritional information and generated menus are for information only and do not replace the advice of a licensed doctor or nutritionist. Values for calories, protein, carbohydrates, fat and others are estimates calculated from public databases and may differ from the products you buy.</p>
<ul>
<li>If you have a medical condition (for example diabetes, heart or kidney disease), are pregnant or breastfeeding, or follow a treatment or prescribed diet, talk to your doctor before changing your diet.</li>
<li>If you have allergies or intolerances, always check each product's label. The app's filters help, but cannot guarantee the absence of an allergen or its traces.</li>
<li>Calorie and macronutrient targets calculated by the app are general approximations, not personalised recommendations.</li>
</ul>
<h4>6. Store trademarks</h4>
<p>CosmoBite Budget is an independent platform and is not affiliated with, associated with or sponsored by Lidl, Kaufland, Penny, Mega Image, Carrefour, Auchan, Selgros or Profi. The trademarks and logos mentioned belong to their respective owners and are used only to show where a price comes from.</p>
<h4>7. What you may not do</h4>
<p>You may not use the app for illegal purposes, try to access other people's accounts, disrupt the service or automatically copy the app's content for commercial purposes.</p>
<h4>8. Intellectual property</h4>
<p>The app, texts, recipes, illustrations and code belong to us or are used under licence. Third-party photos and logos belong to their authors, under the licences indicated. You may use the app for personal use.</p>
<h4>9. Liability</h4>
<p>We do our best to keep the app working correctly, but we provide it “as is”, without a guarantee that it will always be available or error-free. To the extent permitted by law, we are not liable for price differences from the shelf, for products you buy or for the consequences of diet choices based on the menus. Nothing in these terms limits your statutory rights as a consumer.</p>
<h4>10. Changes and termination</h4>
<p>We may change the app or these terms; for important changes we let you know in the app. We may suspend an account used abusively. You may stop using the app at any time.</p>
<h4>11. Governing law and complaints</h4>
<p>These terms are governed by Romanian law, without prejudice to the mandatory consumer protection rules of your country. For any complaint, write to us first at {MAIL}; we try to settle things amicably. As a consumer you may also contact the consumer protection authority (in Romania, ANPC, www.anpc.ro), including for alternative dispute resolution, or the competent courts.</p>
''',
}

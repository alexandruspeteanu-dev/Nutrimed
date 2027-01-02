/* ===== Lista mea (tab-ul „Listă”) =====
   Scrii alimentele cu care vrei să gătești, iar aplicația caută magazinul din apropiere unde lista iese cea mai ieftină.
   Prețurile vin din aceleași surse ca planul (lista Lidl, Monitorul Prețurilor, ofertele săptămânii), pe ambalaje întregi.
   Fără locație, compară lanțurile între ele. Coșul se păstrează doar pe telefon. */
var COS={items:{},f:{},ch:{},done:{},open:{},q:'',pick:null,built:false};
function cosKey(){return KEY+'-cart';}
function cosLoad(){try{var o=JSON.parse(localStorage.getItem(cosKey())||'{}');COS.items={};Object.keys(o.items||{}).forEach(function(id){if((ING[id]&&PK[id])||cosIsTerm(id))COS.items[id]=Math.max(1,Math.min(20,parseInt(o.items[id],10)||1));});COS.f=o.f||{};COS.ch=o.ch||{};COS.done={};Object.keys(o.done||{}).forEach(function(id){if(COS.items[id])COS.done[id]=1;});}catch(e){}}
function cosSave(){try{localStorage.setItem(cosKey(),JSON.stringify({items:COS.items,f:COS.f,ch:COS.ch,done:COS.done||{}}));}catch(e){}}
function cosIds(){return Object.keys(COS.items);}
/* produse scrise liber („q:broccoli”): se caută în catalogul de produse al fiecărui lanț */
function cosIsTerm(id){return /^q:.{2,40}$/.test(id);}
function cosTermText(id){return id.slice(2);}
var CAT=null,CAT_LOADING=false;
function cosCatLoad(){if(CAT||CAT_LOADING)return;CAT_LOADING=true;
  fetch('catalog.json',{cache:'no-cache'}).then(function(r){return r.ok?r.json():null;}).then(function(d){CAT_LOADING=false;CAT=d||{chains:{}};if(COS.built){cosRenderSug();cosRenderRes();}},function(){CAT_LOADING=false;CAT={chains:{}};if(COS.built){cosRenderSug();cosRenderRes();}});}
function cosDd(x){return frNorm(x).replace(/[^a-z0-9 ]+/g,' ').replace(/(.)\1+/g,'$1');}
var CAT_IDX={};
/* toate produsele unui lanț care au în nume cuvintele căutate; f: 'all' | 'fresh' (nici congelat, nici conservă) | 'frozen' */
function cosMatches(chain,term,f){
  var C=CAT&&CAT.chains&&CAT.chains[chain];if(!C)return [];
  var idx=CAT_IDX[chain];if(!idx){idx=CAT_IDX[chain]=C.items.map(function(x){return ' '+cosDd(x[0])+' ';});}
  var W=cosTr(term).split(' ').filter(function(w){return w.length>1;});if(!W.length)return [];
  /* sinonime din magazin: „fasole boabe” (uscată) apare pe ambalaj ca „bob” sau „uscată”; „boabe” singur apare mai ales la conserve */
  /* cuvintele scurte („măr”, „ou”) se potrivesc doar ca un cuvânt întreg, altfel „mar” ar găsi și „mărar” */
  var has=function(n,a){return n.indexOf(' '+a+(a.length<=3?' ':''))>-1;};
  var qdrink=COS_DRINK.test(' '+W.join(' ')+' ');
  var run=function(W,stem){var A=W.map(function(w){var L=cosAlt(w);return stem?L:L.filter(function(a){return a!==cosStem(w)||a===w;});}),M=[];idx.forEach(function(n,i){if(!qdrink&&COS_DRINK.test(n))return;if(A.every(function(L){return L.some(function(a){return has(n,a);});}))M.push(C.items[i]);});return M;};
  var M=run(W,false);if(!M.length)M=run(W,true);
  var exact=M.filter(function(x){var n=' '+cosDd(x[0])+' ';return W.every(function(w){return w.length<5||cosAlt(w).some(function(a){return n.indexOf(' '+a+' ')>-1;});});});if(exact.length)M=exact;   /* „grana” caută întâi „grana”, nu „gran…” (grâu, Grand) */
  if(!M.length){var W2=W.map(function(w){return cosFix(w)||w;});if(W2.join(' ')!==W.join(' ')){M=run(W2,true);W=W2;}}   /* greșeli de scriere */
  var dry=W.some(function(w){return w==='boabe'||w==='bob'||w.indexOf('uscat')===0;})&&!W.some(function(w){return w.indexOf('conserv')===0;});
  if(f==='fresh')M=M.filter(function(x){return !((x[4]||0)&6);});else if(f==='frozen')M=M.filter(function(x){return (x[4]||0)&2;});
  /* produsul „curat” înaintea amestecurilor: primul cuvânt căutat apare printre primele două din nume (după marcă) */
  /* cât de devreme apare cuvântul căutat în nume: „Roșii cherry” înaintea „Varză roșie” */
  var A0=cosAlt(W[0]),early=function(x){var t=cosDd(x[0]).split(' ').filter(Boolean);for(var i=0;i<Math.min(t.length,6);i++){if(A0.some(function(a){return a.length<=3?t[i]===a:t[i].indexOf(a)===0;}))return i;}return 6;};
  var can=function(x){return dry&&((x[4]||0)&6)?1:0;};   /* la „boabe / uscată”: întâi produsele uscate, apoi conservele și congelatele */
  var qmix=COS_MIXED.test(' '+W.join(' ')+' ');
  var mixed=function(x){if(qmix)return 0;var n=' '+cosDd(x[0])+' ';if(COS_OTHER.test(n))return 1;var p=n.search(COS_MIXED);if(p<0)return 0;var q=cosAlt(W[0]).map(function(a){return n.indexOf(' '+a);}).filter(function(i){return i>-1;});return q.length&&Math.min.apply(null,q)>p?1:0;};
  var qproc=COS_PROC.test(' '+W.join(' ')+' '),proc=function(x){return !qproc&&COS_PROC.test(' '+cosDd(x[0])+' ')?1:0;};
  var ph=W.length>1?cosTr(term):'',phr=function(x){if(!ph)return 0;var n=' '+cosDd(x[0])+' ',P=W.filter(function(w){return !/^(de|din|cu|si)$/.test(w);}).map(cosAlt);for(var i=0;i<P[0].length;i++){var k=n.indexOf(' '+P[0][i]);if(k<0)continue;var rest=n.slice(k+1).split(' ').filter(function(t){return t&&!/^(de|din|cu|si)$/.test(t);});if(P.every(function(L,j){return rest[j]&&L.some(function(a){return rest[j].indexOf(a)===0;});}))return 0;}return 1;};
  var hard=function(x){if(qmix)return 0;var n=' '+cosDd(x[0])+' ',q=cosAlt(W[0]).map(function(a){return n.indexOf(' '+a);}).filter(function(i){return i>-1;});if(!q.length)return 0;var k=Math.min.apply(null,q),pre=n.slice(0,k+1);return COS_MIXED.test(pre)||/ si $/.test(pre)||COS_HEAD.test(pre.replace(/.* (\S+ )$/,' $1'))||/ (cr|covr|almete) /.test(pre)?1:0;};
  M=M.filter(function(x){return !hard(x);});
  if(/ de /.test(' '+cosDd(term)+' ')&&W.length>1)M=M.filter(function(x){return !phr(x);});   /* „suc de roșii” nu e „suc de struguri roșii” */
  return M.sort(function(a,b){return can(a)-can(b)||phr(a)-phr(b)||mixed(a)-mixed(b)||proc(a)-proc(b)||Math.min(early(a),2)-Math.min(early(b),2)||cosPer(a)-cosPer(b);});
}
/* cuvinte în portugheză / engleză -> cum apar în numele produselor din magazinele românești */
var COS_TR={feijao:'fasole',feijoes:'fasole',beans:'fasole',bean:'fasole',frango:'pui',chicken:'pui',peito:'piept',breast:'piept',coxa:'pulpe',coxas:'pulpe',thigh:'pulpe',thighs:'pulpe',
 batata:'cartofi',batatas:'cartofi',potato:'cartofi',potatoes:'cartofi',doce:'dulci',sweet:'dulci',cebola:'ceapa',cebolas:'ceapa',onion:'ceapa',onions:'ceapa',arroz:'orez',rice:'orez',
 ovo:'oua',ovos:'oua',egg:'oua',eggs:'oua',leite:'lapte',milk:'lapte',carne:'carne',meat:'carne',picada:'tocata',moida:'tocata',minced:'tocata',ground:'tocata',mince:'tocata',
 cenoura:'morcovi',cenouras:'morcovi',carrot:'morcovi',carrots:'morcovi',pimento:'ardei',pimentos:'ardei',pepper:'ardei',peppers:'ardei',brocolos:'broccoli',brocolis:'broccoli',
 tomate:'rosii',tomates:'rosii',tomato:'rosii',tomatoes:'rosii',queijo:'cascaval',cheese:'cascaval',pao:'paine',bread:'paine',manteiga:'unt',butter:'unt',iogurte:'iaurt',yogurt:'iaurt',yoghurt:'iaurt',
 peixe:'peste',fish:'peste',atum:'ton',tuna:'ton',massa:'paste',macarrao:'paste',pasta:'paste',maca:'mere',macas:'mere',apple:'mere',apples:'mere',alho:'usturoi',garlic:'usturoi',
 cogumelos:'ciuperci',cogumelo:'ciuperci',mushroom:'ciuperci',mushrooms:'ciuperci',espinafre:'spanac',spinach:'spanac',ervilha:'mazare',ervilhas:'mazare',peas:'mazare',pea:'mazare',
 milho:'porumb',corn:'porumb',porco:'porc',pork:'porc',vaca:'vita',beef:'vita',acucar:'zahar',sugar:'zahar',farinha:'faina',flour:'faina',azeite:'ulei masline',oleo:'ulei',oil:'ulei',
 salmao:'somon',salmon:'somon',camarao:'creveti',camaroes:'creveti',shrimp:'creveti',prawns:'creveti',congelado:'congelat',congelados:'congelat',frozen:'congelat',limao:'lamai',lemon:'lamai',
 laranja:'portocale',orange:'portocale',oranges:'portocale',uva:'struguri',grapes:'struguri',morango:'capsuni',morangos:'capsuni',strawberry:'capsuni',strawberries:'capsuni',
 alface:'salata',lettuce:'salata',pepino:'castraveti',cucumber:'castraveti',courgette:'dovlecei',abobrinha:'dovlecei',zucchini:'dovlecei',beringela:'vinete',eggplant:'vinete',aubergine:'vinete',
 couve:'varza',cabbage:'varza',grao:'naut',chickpeas:'naut',lentilhas:'linte',lentils:'linte',aveia:'ovaz',oats:'ovaz',mel:'miere',honey:'miere',nozes:'nuci',walnuts:'nuci',amendoas:'migdale',almonds:'migdale',
 presunto:'sunca',fiambre:'sunca',ham:'sunca',salsichas:'carnati',linguica:'carnati',sausages:'carnati',sausage:'carnati',peru:'curcan',turkey:'curcan',natas:'smantana',cream:'smantana'};
/* Căutare „ca Google”: sinonime, prescurtări din bonurile magazinelor, singular/plural și greșeli de scriere */
var COS_SYN=[['grana','padano','parmezan','parmigiano'],['busuioc','basilico'],['boabe','bob','uscat'],['rosii','rosie','tomate','tomat'],['dovlecel','dovlecei','zucchini','zuchini'],['vinete','vanata','vanat'],['mar','mere'],['para','pere'],
 ['ceapa','cepe'],['ou','oua'],['cartof','cartofi'],['morcov','morcovi'],['broccoli','brocoli'],['salata','laptuci','lettuce'],['patrunjel','patrunj'],['telina','telin'],
 ['smantana','smant'],['cascaval','casc'],['branza','branz','brinza'],['telemea','telem'],['mozzarella','mozarella','mozzarela','mozz'],['parmezan','parmigiano','parmesan'],
 ['iaurt','iaurturi','yogurt'],['lapte','lactat'],['tocata','toc','tocatura'],['dezosat','dezosate','dez','dezos'],['superioare','superioara','sup'],['inferioare','inferioara','inf'],
 ['aripi','aripioare','aripioara'],['pulpe','pulpa'],['carnati','carnat','carnaciori'],['crenvursti','crenvurst','frankfurter','wiener'],['sunca','jambon','prosciutto'],
 ['costita','bacon'],['vita','vitel','manzat','vacuta'],['pui','gaina','puisor'],['hering','scrumbie'],['paste','spaghete','spaghetti','penne','fusilli','macaroane','tagliatelle'],
 ['drojdie','drojdii'],['bulion','passata','pasta tomate'],['naut','naut'],['paine','franzela','pita'],['fulgi','fulg'],['ciuperci','ciuperca','champignon','champignons'],
 ['congelat','congelate','congelata','cong'],['proaspat','proaspata','proaspete','prosp'],['castravete','castraveti','castrav'],['ardei','ardeii'],['usturoi','usturoiul']];
var COS_SYNMAP=null;
function cosSynMap(){if(COS_SYNMAP)return COS_SYNMAP;COS_SYNMAP={};COS_SYN.forEach(function(g){g.forEach(function(w){COS_SYNMAP[w]=g;});});return COS_SYNMAP;}
/* tulpina unui cuvânt românesc: „rosie”→„rosi”, „castravete”→„castravet” (găsește și pluralul) */
function cosStem(w){if(w.length<5)return w;var t=w.replace(/(urile|uri|ele|ii|ie|ea|ul|e|i|a)$/,'');return t.length>=4?t:w.slice(0,4);}
function cosAlt(w){var g=cosSynMap()[w]||cosSynMap()[cosStem(w)];var L=(g||[w]).slice();if(L.indexOf(w)<0)L.push(w);var st=cosStem(w);if(L.indexOf(st)<0)L.push(st);return L;}
/* o literă în plus / lipsă / greșită */
function cosEd1(a,b){if(Math.abs(a.length-b.length)>1||a===b)return a===b;var i=0,j=0,d=0;while(i<a.length&&j<b.length){if(a[i]===b[j]){i++;j++;continue;}if(++d>1)return false;if(a.length>b.length)i++;else if(b.length>a.length)j++;else{i++;j++;}}return d+(a.length-i)+(b.length-j)<=1;}
var COS_VOC=null;
function cosVocab(){if(COS_VOC)return COS_VOC;var V={};if(CAT&&CAT.chains)Object.keys(CAT.chains).forEach(function(c){(CAT.chains[c].items||[]).forEach(function(x){cosDd(x[0]).split(' ').forEach(function(t){if(t.length>=4)V[t]=1;});});});return (COS_VOC=Object.keys(V));}
function cosFix(w){if(w.length<5)return null;var V=cosVocab(),best=null;for(var i=0;i<V.length;i++){if(V[i][0]===w[0]&&cosEd1(w,V[i])){best=V[i];break;}}return best;}
/* cuvinte care arată că produsul e un amestec sau altceva decât alimentul căutat */
/* produs prelucrat: dacă nu l-ai cerut, alimentul simplu vine înainte */
var COS_PROC=/ (pasate|pasat|tocate|uscate|uscat|murat|murati|murata|otet|saramura|conserva|borcan|pasta|pudra|praf|sos|pulbere|deshidratat|confiat|gem|dulceata|piure|suc|nectar|chips|afumat|afumate|marinat|marinate|pane|decojite|decojit|granulata|granulat|cuburi) /;
/* altceva decât alimentul, oriunde ar apărea în nume */
/* băuturi alcoolice: nu le arătăm la „busuioc” (Busuioacă) sau „roșii” (vin roșu) */
/* alimente care, puse înaintea cuvântului căutat, îl fac doar adjectiv: „fasole roșie”, „suc de portocale” */
var COS_HEAD=/^ (cirese|visine|capsuni|creveti|peste|fasole|linte|varza|ceapa|sfecla|cartofi|ardei|struguri|mere|pere|portocale|grepfrut|suc|paste|orez|cafea|fructe|piper|quinoa|naut|arahide|salata|icre) $/;
var COS_DRINK=/ (ursus|remix|dragaica|vin|vinul|bere|busuioaca|busuioca|bohotin|feteasca|tamaioasa|merlot|cabernet|sauvignon|pinot|riesling|chardonnay|muscat|rose|lichior|vodka|whisky|whiskey|rom|gin|tuica|palinca|rachiu|sampanie|spumant|prosecco|cidru|lager|brandy|coniac|vermut|dms|dsc|demisec|demidulce|sgr) /;
var COS_OTHER=/ (arah|chipsuri|jeleuri|pelete|fulgi|piure|bruschete|socitzi|amidon|ketchup|snacks|bisc|rolls|soia|sanpelegrino|cafea|arahide|humus|crutoane|icre|linte|germeni|brus|ata|tagliatele|tagliarele|almete|branza|br|top|prajita|caram|caramelizata|ulei|sticks|stick|covr|covrigei|covrigi|crackers|grisine|prepelita|cioco|ciocolata|kinder|jeleu|bomboane|surpriza|surp|fara|baton|napolitan|biscuit|chips|snack|torteloni|tortelini|ravioli|fidea|taitei) /;
var COS_MIXED=/ (cu|aroma|gust|sos|crema|chips|snack|biscuit|napolitan|bomboane|suc|nectar|bautura|ceai|condiment|cond|mix|salata de|pateu|pate|supa|ciorba|fidea|taitei|torteloni|tortelini|ravioli|kinder|cioco|ciocolata|baton|jeleu) /;
function cosTr(term){return cosDd(term).split(' ').map(function(w){var t=COS_TR[w]||COS_TR[w.replace(/s$/,'')];return t?cosDd(t):w;}).join(' ');}
function cosPer(x){return x[3]==='kg'||x[3]==='l'?x[1]:x[3]==='buc'?x[1]/x[2]:x[1]/x[2]*1000;}
function cosKind(x){return x[3]==='g'||x[3]==='kg'?'w':x[3]==='ml'||x[3]==='l'?'v':'b';}
/* produsul folosit la un lanț: cel ales de tine, altfel cel mai ieftin pe kg / l / bucată (din tipul de ambalaj cel mai des) */
function cosFind(chain,id){
  var M=cosMatches(chain,cosTermText(id),COS.f[id]||'all');if(!M.length)return null;
  var pick=COS.ch[id+'|'+chain];if(pick){var x=M.filter(function(y){return y[0]===pick;})[0];if(x)return x;}
  if(!COS_OTHER.test(' '+cosDd(cosTermText(id))+' ')){var tq=' '+cosDd(cosTermText(id))+' ',qp=COS_PROC.test(tq);M=M.filter(function(x){var n=' '+cosDd(x[0])+' ';return !COS_OTHER.test(n)&&(qp||!COS_PROC.test(n));});
    /* alimentul căutat trebuie să fie printre primele cuvinte din nume (după marcă), nu un ingredient pomenit la coadă */
    var A=cosAlt(cosTr(cosTermText(id)).split(' ')[0]);M=M.filter(function(x){var t=cosDd(x[0]).split(' ').filter(function(w){return w.length>1&&!/^\d/.test(w)&&!/^(de|din|cu|si|la)$/.test(w);});for(var i=0;i<Math.min(t.length,3);i++)if(A.some(function(a){return a.length<=3?t[i]===a:t[i].indexOf(a)===0;}))return true;return false;});
    if(!M.length)return null;}
  var cnt={};M.forEach(function(x){var k=cosKind(x);cnt[k]=(cnt[k]||0)+1;});
  var best=Object.keys(cnt).sort(function(a,b){return cnt[b]-cnt[a];})[0];
  return M.filter(function(x){return cosKind(x)===best;})[0];
}
function cosTags(x){var f=x[4]||0;return (f&2?' · congelat':'')+(f&4?' · conservă':'')+(f&1?' · <em class="cosof">ofertă</em>':'');}
function cosTermRow(r,chain){
  var M=cosMatches(chain,cosTermText(r.id),COS.f[r.id]||'all'),op=COS.open[r.id];
  var h='<li class="costerm-row"><span><small class="cosq0">'+frEsc(cosTermText(r.id))+'</small>'+frEsc(r.prod)+'<small>'+frEsc(r.lbl)+cosTags(r.x)+'</small>'+
    (M.length>1?'<button type="button" class="linkbtn" data-cos="vars" data-i="'+frEsc(r.id)+'" aria-expanded="'+!!op+'">'+(op?'Ascunde variantele':'Alte '+(M.length-1)+' variante')+'</button>':'')+'</span><b>'+money(r.cost)+' lei</b></li>';
  if(op)h+='<li class="cosvars"><div role="list">'+M.slice(0,25).map(function(x,i){var on=x[0]===r.prod;
    return '<button type="button" role="listitem" class="cosvar'+(on?' on':'')+'" data-cos="choose" data-i="'+frEsc(r.id)+'" data-c="'+frEsc(chain)+'" data-n="'+frEsc(x[0])+'"'+(on?' aria-current="true"':'')+'><span>'+frEsc(x[0])+'<small>'+frEsc(cosQtyLbl(x,1))+cosTags(x)+' · '+money(cosPer(x))+' lei/'+(cosKind(x)==='w'?'kg':cosKind(x)==='v'?'l':'buc')+'</small></span><b>'+money(x[1])+' lei</b></button>';}).join('')+'</div></li>';
  return h;
}
function cosQtyLbl(x,n){if(x[3]==='kg')return (n>1?n+' × ':'')+'preț pe kg · la greutate';if(x[3]==='l')return (n>1?n+' × ':'')+'1\u00a0l';if(x[3]==='buc')return x[2]>1?(n>1?n+' × ':'')+x[2]+'\u00a0buc':n+'\u00a0buc';return (n>1?n+' × ':'')+fmtAmt(x[2],x[3]==='g'?'g':'ml');}
function cosChainName(c){var x=STORES.filter(function(y){return y[0]===c;})[0];return x?x[1]:c;}
/* magazinele de comparat: cele din jur (cu locație) sau câte unul din fiecare lanț (fără locație) */
function cosCandidates(){
  var L=typeof geoAround==='function'?geoAround():[];
  if(L.length)return L.map(function(x){return {c:x.c,s:x.s,km:x.km};});
  return STORES.filter(function(x){return x[0]!=='other'&&x[0]!=='alt';}).map(function(x){return {c:x[0],s:null,km:null};});
}
/* prețul coșului la un magazin, pe produse */
function cosPrice(cand){
  var ids=cosIds();
  return geoAt(cand.c,cand.s,function(){
    /* aceeași cantitate la toate magazinele (ambalajul obișnuit din aplicație × bucăți), după prețul pe kg / bucată al magazinului */
    var rows=ids.map(function(id){var n=COS.items[id];
      if(cosIsTerm(id)){var x=cosFind(cand.c,id);
        return x?{id:id,n:n,term:1,x:x,prod:x[0],lbl:cosQtyLbl(x,n),cost:x[1]*n,real:true,offer:!!((x[4]||0)&1)}:{id:id,n:n,term:1,miss:1,cost:0};}
      var g=ING[id],base=g.pk0||PK[id][0],q=base*n;
      return {id:id,n:n,pack:base,u:g.u,cost:upr(id)*q,real:/^[rflc]$/.test(g.src||''),offer:g.src==='f'};});
    return {rows:rows,total:rows.reduce(function(a,r){return a+r.cost;},0),miss:rows.filter(function(r){return r.miss;}).length};
  });
}
function cosTick(id,name){var on=!!(COS.done&&COS.done[id]);
  return '<button type="button" class="costick" data-cos="tick" data-i="'+frEsc(id)+'" role="checkbox" aria-checked="'+on+'" aria-label="'+(on?'Debifează ':'Bifează ')+frEsc(name)+'">'+(on?'✓':'')+'</button>';}
function cosWithTick(li,id,name){var on=!!(COS.done&&COS.done[id]);return li.replace(/^<li class="([^"]*)">/,function(m,c){return '<li class="'+c+' costk'+(on?' done':'')+'">'+cosTick(id,name);});}
function cosShareText(cur){
  var L=['Lista mea CosmoBite · '+cosChainName(cur.x.c)+(cur.x.s?' '+geoName(cur.x.s.n):'')+' · '+money(cur.p.total)+' lei',''];
  cur.p.rows.forEach(function(r){var nm=r.term?cosTermText(r.id):ING[r.id].n;
    if(r.miss)L.push('☐ '+nm+' (nu e la acest magazin)');
    else{var ln=(r.term?r.prod:nm)+' · '+(r.term?r.lbl:cosPackLbl(r)).replace(/\u00a0/g,' ')+' · '+money(r.cost)+' lei';L.push(COS.done&&COS.done[r.id]?'☑ ~'+ln+'~':'☐ '+ln);}});
  L.push('','Total estimat: '+money(cur.p.total)+' lei (la casă poate diferi)','Făcută cu CosmoBite: https://cosmobitebudget.ro/#cos');
  return L.join('\n');}
function cosShare(){var t=COS.lastText;if(!t)return;
  if(navigator.share){navigator.share({text:t}).catch(function(){});return;}
  window.open('https://wa.me/?text='+encodeURIComponent(t),'_blank','noopener');}
function cosPackLbl(r){return r.u==='buc'?(r.pack*r.n)+'\u00a0buc':(r.n>1?r.n+' × ':'')+fmtAmt(r.pack,r.u);}
function cosRenderItems(){
  var ids=cosIds();
  el('cosSel').innerHTML=ids.length?ids.map(function(id){var t=cosIsTerm(id),g=t?{n:cosTermText(id),u:'buc'}:ING[id];
    return '<div class="cosit"><span class="cosn">'+frEsc(g.n)+(t?'<span class="cosflt" role="group" aria-label="Ce fel">'+[['all','Toate'],['fresh','Proaspăt'],['frozen','Congelat']].map(function(o){var on=(COS.f[id]||'all')===o[0];return '<button type="button" class="chip mini" data-cos="flt" data-i="'+frEsc(id)+'" data-f="'+o[0]+'" aria-pressed="'+on+'">'+o[1]+'</button>';}).join('')+'</span>':'<small>'+frEsc(fmtAmt((g.pk0||PK[id][0])*COS.items[id],g.u))+'</small>')+'</span>'+
      '<span class="cosq"><button type="button" class="stepb" data-cos="minus" data-i="'+frEsc(id)+'" aria-label="Mai puțin">−</button><b aria-live="polite">'+COS.items[id]+'</b>'+
      '<button type="button" class="stepb" data-cos="plus" data-i="'+frEsc(id)+'" aria-label="Mai mult">+</button>'+
      '<button type="button" class="cosx" data-cos="del" data-i="'+frEsc(id)+'" aria-label="Scoate '+frEsc(g.n)+'">×</button></span></div>';}).join('')+
    '<button type="button" class="chip ghost" data-cos="clear">Golește lista</button>':'<p class="hint">Lista e goală. Caută primul aliment mai sus.</p>';
}
/* căutarea: direct în produsele magazinelor din jur (fără locație: în toate lanțurile) */
function cosRenderSug(){
  var box=el('cosSug'),q=(COS.q||'').trim().replace(/\s+/g,' ').slice(0,40);
  if(q.length<2){box.innerHTML='';return;}
  if(!CAT){cosCatLoad();box.innerHTML='<p class="hint">Caut produsele în magazine…</p>';return;}
  var seen={},chains=[];cosCandidates().forEach(function(x){if(!seen[x.c]){seen[x.c]=1;chains.push(x.c);}});
  var all=[];chains.forEach(function(c){cosMatches(c,q,'all').forEach(function(x){all.push({c:c,x:x});});});
  var has=!!COS.items['q:'+q.toLowerCase()];
  if(!all.length){box.innerHTML='<p class="hint">Nu găsesc „'+frEsc(q)+'” în magazinele din jur. Încearcă alt cuvânt.</p>';return;}
  var W0=cosTr(q).split(' ')[0],early=function(x){return cosDd(x[0]).split(' ').filter(Boolean).slice(0,2).some(function(y){return y.indexOf(W0)===0;})?0:1;};
  all.sort(function(a,b){return early(a.x)-early(b.x)||a.x[1]-b.x[1];});
  var h='<button type="button" class="btn cosaddq" data-cos="term"'+(has?' disabled':'')+'>'+(has?'„'+frEsc(q)+'” e deja în listă':'Adaugă „'+frEsc(q)+'” în listă')+'</button>';
  var nc=chains.filter(function(c){return all.some(function(a){return a.c===c;});}).length,lim=COS.all?60:8;
  h+='<p class="hint">'+all.length+' produse în '+nc+' lanțuri. Atinge un produs ca să-l pui pe listă exact pe acela.</p><div class="cosprev" role="list">';
  all.slice(0,lim).forEach(function(a){h+='<button type="button" role="listitem" class="cosvar" data-cos="addp" data-c="'+frEsc(a.c)+'" data-n="'+frEsc(a.x[0])+'" data-fl="'+(a.x[4]||0)+'">'+(typeof storeLogo==='function'?storeLogo(a.c,cosChainName(a.c)):'')+'<span>'+frEsc(a.x[0])+'<small>'+frEsc(cosChainName(a.c))+' · '+frEsc(cosQtyLbl(a.x,1))+cosTags(a.x)+'</small></span><b>'+money(a.x[1])+' lei</b></button>';});
  h+='</div>';
  if(all.length>lim)h+='<button type="button" class="linkbtn" data-cos="more">Arată toate cele '+Math.min(all.length,60)+' de produse</button>';
  box.innerHTML=h;
}
function cosRenderRes(){
  var box=el('cosRes'),ids=cosIds();
  if(!ids.length){box.innerHTML='';return;}
  if(ids.some(cosIsTerm)&&!CAT){cosCatLoad();box.innerHTML='<p class="hint">Caut produsele în magazine…</p>';return;}
  var C=cosCandidates(),res=C.map(function(x){var p=cosPrice(x);return p?{x:x,p:p}:null;}).filter(Boolean);
  if(!res.length){box.innerHTML='<p class="hint">Nu am putut calcula prețurile acum.</p>';return;}
  var nowhere=ids.filter(function(id){return res.every(function(r){return r.p.rows.some(function(x){return x.id===id&&x.miss;});});});
  if(nowhere.length===ids.length){box.innerHTML='<p class="hint">Nu am găsit '+nowhere.map(function(id){return '„'+frEsc(cosTermText(id))+'”';}).join(', ')+' în niciun magazin din jur. Încearcă alt cuvânt, de exemplu numele de pe raft.</p>';return;}
  res.forEach(function(r){r.p.miss-=nowhere.length;});
  var sorted=res.slice().sort(function(a,b){return a.p.miss-b.p.miss||a.p.total-b.p.total||(a.x.km||0)-(b.x.km||0);}),best=sorted[0];
  var key=function(r){return r.x.c+'|'+(r.x.s?r.x.s.id:'');};
  var cur=COS.pick&&res.filter(function(r){return key(r)===COS.pick;})[0]||best;
  var geo=typeof geoGet==='function'&&geoGet();
  var h='<h3 class="frh3">'+(cur===best?'Cea mai ieftină listă':'Lista la magazinul ales')+'</h3>';
  h+='<div class="cosbest'+(cur===best?' top':'')+'">'+(typeof storeLogo==='function'?storeLogo(cur.x.c,cosChainName(cur.x.c)):'')+
    '<span class="geoin"><b>'+frEsc(cosChainName(cur.x.c))+'</b><small>'+(cur.x.s?frEsc(geoName(cur.x.s.n))+' · '+geoFmt(cur.x.km):'prețuri pentru tot lanțul')+'</small></span>'+
    '<span class="costot">'+money(cur.p.total)+' lei</span></div>';
  h+='<ul class="cosrows">'+cur.p.rows.map(function(r){
      if(r.term)return r.miss?'<li class="cosmiss"><span>'+frEsc(cosTermText(r.id))+'<small>nu l-am găsit la acest magazin</small></span><b>–</b></li>':
        cosWithTick(cosTermRow(r,cur.x.c),r.id,r.prod);
      return cosWithTick('<li class="cosing"><span>'+frEsc(ING[r.id].n)+'<small>'+cosPackLbl(r)+(r.offer?' · <em class="cosof">ofertă</em>':r.real?'':' · estimat')+'</small></span><b>'+money(r.cost)+' lei</b></li>',r.id,ING[r.id].n);}).join('')+
    '<li class="costr"><span>Total</span><b>'+money(cur.p.total)+' lei</b></li></ul>';
  h+='<p class="hint wn">Prețurile sunt estimative și nu reflectă neapărat suma de la casă: nu știm mereu cât cântărește fiecare pachet, iar prețurile se pot schimba în magazin.'+(cur.p.rows.some(function(r){return r.x&&r.x[3]==='kg';})?' La produsele la greutate (carne, pește, legume și fructe vrac) prețul e pe kg, iar totalul de aici socotește 1 kg; caserola sau punga cântărește cât cântărește.':'')+' Prețul valabil este cel de la raft.</p>';
  var nd=cur.p.rows.filter(function(r){return !r.miss&&COS.done&&COS.done[r.id];}).length,nt=cur.p.rows.filter(function(r){return !r.miss;}).length;
  COS.lastText=cosShareText(cur);
  h+='<div class="cosact"><span class="hint">'+(nd?'Ai bifat '+nd+' din '+nt+(nd===nt?'. Gata cumpărăturile!':''):'Bifează produsele pe măsură ce le pui în coș.')+'</span>'+
    (nd?'<button type="button" class="linkbtn" data-cos="untick">Debifează tot</button>':'')+'</div>'+
    '<button type="button" class="btn wa" data-cos="share">Trimite lista pe WhatsApp</button>';
  if(nowhere.length)h+='<p class="hint">Nu am găsit în niciun magazin: '+nowhere.map(function(id){return '„'+frEsc(cosTermText(id))+'”';}).join(', ')+'. Le poți scoate din listă sau încerca alt cuvânt.</p>';
  if(cur!==best)h+='<p class="hint">La '+frEsc(cosChainName(best.x.c))+' ar fi '+money(best.p.total)+' lei, cu '+money(cur.p.total-best.p.total)+' lei mai puțin.</p>';
  h+='<h3 class="frh3">'+(geo?'Magazinele din jur':'Toate lanțurile')+'</h3><div class="geolist" role="list">';
  sorted.forEach(function(r,i){var on=r===cur;
    h+='<button type="button" role="listitem" class="geoit'+(on?' on':'')+'" data-cos="pick" data-k="'+frEsc(key(r))+'"'+(on?' aria-current="true"':'')+'>'+
      (typeof storeLogo==='function'?storeLogo(r.x.c,cosChainName(r.x.c)):'')+'<span class="geoin"><b>'+frEsc(cosChainName(r.x.c))+'</b><small>'+(r.x.s?frEsc(geoName(r.x.s.n))+' · '+geoFmt(r.x.km):'tot lanțul')+'</small></span>'+
      '<span class="geopr">'+money(r.p.total)+' lei'+(r.p.miss?'<small class="cosdif">lipsesc '+r.p.miss+'</small>':i===0&&sorted.length>1?'<em>cel mai ieftin</em>':'<small class="cosdif">+'+money(r.p.total-best.p.total)+'</small>')+'</span></button>';});
  h+='</div>';
  if(!geo)h+='<p class="hint">Vrei magazinele de lângă tine? <button type="button" class="linkbtn" data-geo="ask">Folosește locația mea</button></p>';
  h+='<p class="hint">Prețurile sunt pentru cantitatea din listă, după prețul pe kilogram sau pe bucată al fiecărui magazin, din lista Lidl, din Monitorul Prețurilor (Consiliul Concurenței) și din ofertele săptămânii. Unde scrie „estimat”, magazinul nu are încă un preț publicat pentru acel produs.</p>';
  box.innerHTML=h;
}
function cosRenderAll(){cosRenderItems();cosRenderSug();cosRenderRes();}
function cosRender(){
  var v=el('v-cos');if(!v)return;
  if(!COS.built){
    cosLoad();
    v.innerHTML='<div class="frbox"><h2>Lista mea</h2><p class="hint">Caută alimentele necesare pentru a găti un preparat gustos. Căutăm în magazinele din jurul tău și îți arătăm unde le găsești cel mai ieftin, cu prețul fiecărui produs.</p>'
      +'<input id="cosQ" type="search" placeholder="Caută în magazine, de exemplu broccoli" aria-label="Caută în magazine" autocomplete="off">'
      +'<div class="chips" id="cosSug"></div><h4>În listă</h4><div id="cosSel"></div></div><div id="cosRes" aria-live="polite"></div>';
    var cosT=0;el('cosQ').addEventListener('input',function(){COS.q=this.value;COS.all=false;clearTimeout(cosT);cosT=setTimeout(cosRenderSug,180);});
    el('cosQ').addEventListener('focus',cosCatLoad);
    el('cosQ').addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();cosAddTerm(COS.q);}});
    v.addEventListener('click',function(e){var t=e.target.closest('[data-cos]');if(!t)return;var a=t.dataset.cos,id=t.dataset.i;
      if(a==='add')cosAdd(id);
      else if(a==='term')cosAddTerm(COS.q);
      else if(a==='more'){COS.all=true;cosRenderSug();}
      else if(a==='addp'){var q=String(COS.q||'').trim().replace(/\s+/g,' ').slice(0,40);if(q.length<2)return;var k='q:'+q.toLowerCase(),fl=+t.dataset.fl||0;
        /* produsul atins e cel folosit la lanțul lui; la celelalte magazine căutăm același fel (proaspăt sau congelat) */
        COS.ch[k+'|'+t.dataset.c]=t.dataset.n;COS.f[k]=fl&2?'frozen':fl&4?'all':'fresh';cosAddTerm(q);toast('Am pus pe listă: '+t.dataset.n);}
      else if(a==='flt'){COS.f[id]=t.dataset.f;Object.keys(COS.ch).forEach(function(k){if(k.indexOf(id+'|')===0)delete COS.ch[k];});cosSave();cosRenderItems();cosRenderRes();}
      else if(a==='vars'){COS.open[id]=!COS.open[id];cosRenderRes();}
      else if(a==='choose'){COS.ch[id+'|'+t.dataset.c]=t.dataset.n;COS.open[id]=false;cosSave();cosRenderRes();}
      else if(a==='plus'){COS.items[id]=Math.min(20,COS.items[id]+1);cosSave();cosRenderItems();cosRenderRes();}
      else if(a==='minus'){if(COS.items[id]>1)COS.items[id]--;else delete COS.items[id];cosSave();cosRenderItems();cosRenderSug();cosRenderRes();}
      else if(a==='del'){delete COS.items[id];delete COS.f[id];if(COS.done)delete COS.done[id];cosSave();cosRenderItems();cosRenderSug();cosRenderRes();}
      else if(a==='clear'){COS.items={};COS.f={};COS.ch={};COS.done={};COS.pick=null;cosSave();cosRenderAll();}
      else if(a==='tick'){COS.done=COS.done||{};if(COS.done[id])delete COS.done[id];else COS.done[id]=1;cosSave();cosRenderRes();}
      else if(a==='untick'){COS.done={};cosSave();cosRenderRes();}
      else if(a==='share')cosShare();
      else if(a==='pick'){COS.pick=t.dataset.k;cosRenderRes();var r=el('cosRes');if(r&&r.scrollIntoView)r.scrollIntoView({behavior:'smooth',block:'start'});}});
    COS.built=true;
  }
  cosRenderAll();
}
function cosAddTerm(q){q=String(q||'').trim().replace(/\s+/g,' ').slice(0,40);if(q.length<2)return;COS.items['q:'+q.toLowerCase()]=COS.items['q:'+q.toLowerCase()]||1;COS.q='';COS.all=false;var e=el('cosQ');if(e)e.value='';cosSave();cosRenderAll();}
function cosAdd(id){if(!ING[id]||!PK[id])return;COS.items[id]=1;COS.q='';var q=el('cosQ');if(q)q.value='';cosSave();cosRenderAll();}
/* după o locație nouă sau prețuri noi, refă comparația dacă pagina e deschisă */
document.addEventListener('cb-geo',function(){if(COS.built&&!el('v-cos').hidden)cosRenderRes();});

(function(){
  var en={'Caută alimentele necesare pentru a găti un preparat gustos. Căutăm în magazinele din jurul tău și îți arătăm unde le găsești cel mai ieftin, cu prețul fiecărui produs.':'Search for the foods you need to cook a tasty dish. We search the stores around you and show you where to find them cheapest, with the price of each product.','Listă':'List','Lista mea':'My list','Scrie alimentele cu care vrei să gătești. Îți arătăm magazinul din apropiere unde lista iese cea mai ieftină, cu prețul fiecărui produs.':'Type the foods you want to cook with. We show you the nearby store where the list is cheapest, with the price of each product.',
    'Caută un aliment':'Search for a food','În listă':'In the list','Golește lista':'Clear the list','Lista e goală. Caută primul aliment mai sus.':'The list is empty. Search for your first food above.','Lista e goală. Caută și adaugă alimentele cu care vrei să gătești.':'The list is empty. Search and add the foods you want to cook with.',
    'Nu găsesc alimentul. Încearcă alt cuvânt.':'I cannot find that food. Try another word.','Mai puțin':'Less','Mai mult':'More','Toate':'All','Proaspăt':'Fresh','Congelat':'Frozen','Ascunde variantele':'Hide the options','Ce fel':'What kind','Caută în magazine, de exemplu broccoli':'Search the stores, e.g. broccoli','Caută în magazine':'Search the stores','Caută alimentele necesare pentru a găti un preparat gustos. Căutăm în magazinele din jurul tău și îți arătăm unde le găsești cel mai ieftin, cu prețul fiecărui produs.':'Type the foods you want to cook with. We search all the products of the stores around you and show you where the list is cheapest, with the price of each product.','căutat în magazine':'searched in stores','nu l-am găsit la acest magazin':'not found at this store','Caut produsele în magazine…':'Searching the stores…',
    'Bifează produsele pe măsură ce le pui în coș.':'Tick the products as you put them in the cart.','Ai bifat {n} din {n}':'Ticked {n} of {n}','Ai bifat {n} din {n}. Gata cumpărăturile!':'Ticked {n} of {n}. Shopping done!','Debifează tot':'Untick all','Trimite lista pe WhatsApp':'Send the list on WhatsApp','Cea mai ieftină listă':'Cheapest list','Lista la magazinul ales':'List at the chosen store','prețuri pentru tot lanțul':'prices for the whole chain','tot lanțul':'whole chain','Total':'Total',
    'Magazinele din jur':'Nearby stores','Toate lanțurile':'All chains','ofertă':'offer','estimat':'estimate','Nu am putut calcula prețurile acum.':'We could not calculate the prices right now.',
    'Vrei magazinele de lângă tine?':'Want the stores near you?','Folosește locația mea':'Use my location',
    'Prețurile sunt pentru cantitatea din listă, după prețul pe kilogram sau pe bucată al fiecărui magazin, din lista Lidl, din Monitorul Prețurilor (Consiliul Concurenței) și din ofertele săptămânii. Unde scrie „estimat”, magazinul nu are încă un preț publicat pentru acel produs.':'Prices are for the amount in your list, using each store’s price per kilogram or per piece, from the Lidl list, the Price Monitor (Romanian Competition Council) and this week’s offers. Where it says “estimate”, the store has no published price for that product yet.'};
  var pt={'Caută alimentele necesare pentru a găti un preparat gustos. Căutăm în magazinele din jurul tău și îți arătăm unde le găsești cel mai ieftin, cu prețul fiecărui produs.':'Procure os alimentos necessários para cozinhar um prato saboroso. Procuramos nas lojas à sua volta e mostramos onde os encontra mais baratos, com o preço de cada produto.','Listă':'Lista','Lista mea':'A minha lista','Scrie alimentele cu care vrei să gătești. Îți arătăm magazinul din apropiere unde lista iese cea mai ieftină, cu prețul fiecărui produs.':'Escreva os alimentos com que quer cozinhar. Mostramos a loja próxima onde a lista fica mais barata, com o preço de cada produto.',
    'Caută un aliment':'Procure um alimento','În listă':'Na lista','Golește lista':'Limpar a lista','Lista e goală. Caută primul aliment mai sus.':'A lista está vazia. Procure o primeiro alimento acima.','Lista e goală. Caută și adaugă alimentele cu care vrei să gătești.':'A lista está vazia. Procure e adicione os alimentos com que quer cozinhar.',
    'Nu găsesc alimentul. Încearcă alt cuvânt.':'Não encontro esse alimento. Tente outra palavra.','Mai puțin':'Menos','Mai mult':'Mais','Toate':'Todos','Proaspăt':'Fresco','Congelat':'Congelado','Ascunde variantele':'Esconder as opções','Ce fel':'Que tipo','Caută în magazine, de exemplu broccoli':'Procure nas lojas, por ex. brócolos','Caută în magazine':'Procurar nas lojas','Caută alimentele necesare pentru a găti un preparat gustos. Căutăm în magazinele din jurul tău și îți arătăm unde le găsești cel mai ieftin, cu prețul fiecărui produs.':'Escreva os alimentos com que quer cozinhar. Procuramos em todos os produtos das lojas perto de si e mostramos onde a lista fica mais barata, com o preço de cada produto.','căutat în magazine':'procurado nas lojas','nu l-am găsit la acest magazin':'não encontrado nesta loja','Caut produsele în magazine…':'A procurar nas lojas…',
    'Bifează produsele pe măsură ce le pui în coș.':'Marque os produtos à medida que os coloca no carrinho.','Ai bifat {n} din {n}':'Marcou {n} de {n}','Ai bifat {n} din {n}. Gata cumpărăturile!':'Marcou {n} de {n}. Compras feitas!','Debifează tot':'Desmarcar tudo','Trimite lista pe WhatsApp':'Enviar a lista no WhatsApp','Cea mai ieftină listă':'Lista mais barata','Lista la magazinul ales':'Lista na loja escolhida','prețuri pentru tot lanțul':'preços para toda a cadeia','tot lanțul':'toda a cadeia','Total':'Total',
    'Magazinele din jur':'Lojas próximas','Toate lanțurile':'Todas as cadeias','ofertă':'promoção','estimat':'estimado','Nu am putut calcula prețurile acum.':'Não foi possível calcular os preços agora.',
    'Vrei magazinele de lângă tine?':'Quer as lojas perto de si?','Folosește locația mea':'Usar a minha localização',
    'Prețurile sunt pentru cantitatea din listă, după prețul pe kilogram sau pe bucată al fiecărui magazin, din lista Lidl, din Monitorul Prețurilor (Consiliul Concurenței) și din ofertele săptămânii. Unde scrie „estimat”, magazinul nu are încă un preț publicat pentru acel produs.':'Os preços são para a quantidade da lista, pelo preço por quilo ou por unidade de cada loja, da lista do Lidl, do Monitor de Preços (Conselho da Concorrência da Roménia) e das promoções da semana. Onde diz “estimado”, a loja ainda não tem um preço publicado para esse produto.'};
  function add(){var ch=false;if(typeof EN_UI!=='undefined')Object.keys(en).forEach(function(k){if(!(k in EN_UI)){EN_UI[k]=en[k];ch=true;}});if(typeof PT_UI!=='undefined')Object.keys(pt).forEach(function(k){if(!(k in PT_UI)){PT_UI[k]=pt[k];ch=true;}});if(ch&&typeof _dc!=='undefined')_dc={};}
  add();setTimeout(add,0);setTimeout(add,1500);
})();

/* ===== Căutare inteligentă comună (Frigider, Cămară, Alimente evitate, Scanare, Listă) =====
   Fără diacritice, singular/plural, sinonime, greșeli de scriere. Textul căutat e folosit doar
   pentru comparații: nu ajunge niciodată în pagină fără frEsc și nu e executat. */
function smartWords(q){q=String(q==null?'':q).slice(0,60);return cosTr(q).split(' ').filter(function(w){return w&&!/^(de|cu|si|la|in|din|pt|pentru|the|of|and|com|e|da|do)$/.test(w);}).slice(0,6);}
function smartScore(name,W){
  if(!W.length)return -1;var T=cosDd(name).split(' ').filter(Boolean),tot=0;
  for(var k=0;k<W.length;k++){
    var A=cosAlt(W[k]),best=-1;
    for(var i=0;i<T.length&&best!==0;i++)A.forEach(function(a){var s=T[i]===a?0:(T[i].indexOf(a)===0?1:(a.length>=4&&T[i].indexOf(a)>0?2:-1));if(s>=0){s=s*20+i;if(best<0||s<best)best=s;}});
    if(best<0)return -1;tot+=best;
  }
  return tot;
}
function smartFind(list,nameOf,q,limit){
  var W=smartWords(q);if(!W.length||W.join('').length<2)return [];
  var run=function(W){var R=[];list.forEach(function(it){var nm=nameOf(it),nms=Array.isArray(nm)?nm:[nm],sc=-1;nms.forEach(function(n){if(!n)return;var s=smartScore(n,W);if(s>=0&&(sc<0||s<sc))sc=s;});if(sc>=0)R.push({it:it,s:sc,l:String(nms[0]).length});});return R;};
  var R=run(W);
  if(!R.length){var V={};list.forEach(function(it){var nm=nameOf(it);(Array.isArray(nm)?nm:[nm]).forEach(function(n){cosDd(n||'').split(' ').forEach(function(t){if(t.length>=4)V[t]=1;});});});V=Object.keys(V);
    var W2=W.map(function(w){if(w.length<4)return w;for(var i=0;i<V.length;i++)if(cosEd1(w,V[i]))return V[i];return w;});if(W2.join()!==W.join())R=run(W2);}
  /* cuvânt scurt („măr”, „ou”): dacă există potriviri exacte, nu mai arătăm „mărar” sau „mare” */
  if(W.length===1&&W[0].length<=3&&R.some(function(x){return x.s<20;}))R=R.filter(function(x){return x.s<20;});
  R.sort(function(a,b){return a.s-b.s||a.l-b.l;});
  return R.slice(0,limit||8).map(function(x){return x.it;});
}
function smartIngName(id){var n=ING[id].n;if(typeof LANG!=='undefined'&&LANG!=='ro'&&typeof tx==='function'){var t=tx(n);if(t&&t!==n)return [n,t];}return n;}

/* ===== Lista mea (tab-ul „Listă”) =====
   Scrii alimentele cu care vrei să gătești, iar aplicația caută magazinul din apropiere unde lista iese cea mai ieftină.
   Prețurile vin din aceleași surse ca planul (lista Lidl, Monitorul Prețurilor, ofertele săptămânii), pe ambalaje întregi.
   Fără locație, compară lanțurile între ele. Coșul se păstrează doar pe telefon. */
var COS={items:{},q:'',pick:null,built:false};
function cosKey(){return KEY+'-cart';}
function cosLoad(){try{var o=JSON.parse(localStorage.getItem(cosKey())||'{}');COS.items={};Object.keys(o.items||{}).forEach(function(id){if((ING[id]&&PK[id])||cosIsTerm(id))COS.items[id]=Math.max(1,Math.min(20,parseInt(o.items[id],10)||1));});}catch(e){}}
function cosSave(){try{localStorage.setItem(cosKey(),JSON.stringify({items:COS.items}));}catch(e){}}
function cosIds(){return Object.keys(COS.items);}
/* produse scrise liber („q:broccoli”): se caută în catalogul de produse al fiecărui lanț */
function cosIsTerm(id){return /^q:.{2,40}$/.test(id);}
function cosTermText(id){return id.slice(2);}
var CAT=null,CAT_LOADING=false;
function cosCatLoad(){if(CAT||CAT_LOADING)return;CAT_LOADING=true;
  fetch('catalog.json',{cache:'no-cache'}).then(function(r){return r.ok?r.json():null;}).then(function(d){CAT_LOADING=false;CAT=d||{chains:{}};if(COS.built)cosRenderRes();},function(){CAT_LOADING=false;CAT={chains:{}};if(COS.built)cosRenderRes();});}
function cosDd(x){return frNorm(x).replace(/[^a-z0-9 ]+/g,' ').replace(/(.)\1+/g,'$1');}
var CAT_IDX={};
/* cel mai ieftin produs dintr-un lanț care are în nume toate cuvintele căutate (comparat pe kg / l / bucată) */
function cosFind(chain,term){
  var C=CAT&&CAT.chains&&CAT.chains[chain];if(!C)return null;
  var idx=CAT_IDX[chain];if(!idx){idx=CAT_IDX[chain]=C.items.map(function(x){return ' '+cosDd(x[0])+' ';});}
  var W=cosDd(term).split(' ').filter(function(w){return w.length>1;});if(!W.length)return null;
  var M=[];idx.forEach(function(n,i){if(W.every(function(w){return n.indexOf(' '+w)>-1;}))M.push(C.items[i]);});
  if(!M.length)return null;
  var kind=function(x){return x[3]==='g'||x[3]==='kg'?'w':x[3]==='ml'||x[3]==='l'?'v':'b';};
  var per=function(x){return x[3]==='kg'||x[3]==='l'?x[1]:x[3]==='buc'?x[1]/x[2]:x[1]/x[2]*1000;};
  var cnt={};M.forEach(function(x){var k=kind(x);cnt[k]=(cnt[k]||0)+1;});
  var best=Object.keys(cnt).sort(function(a,b){return cnt[b]-cnt[a];})[0];
  /* produsul „curat” înaintea amestecurilor: primul cuvânt căutat apare printre primele două din nume (după marcă) */
  var w0=W[0],early=function(x){var t=cosDd(x[0]).split(' ').filter(Boolean).slice(0,2);return t.some(function(y){return y.indexOf(w0)===0;})?0:1;};
  M=M.filter(function(x){return kind(x)===best;}).sort(function(a,b){return early(a)-early(b)||per(a)-per(b);});
  return M[0];
}
function cosQtyLbl(x,n){if(x[3]==='kg'||x[3]==='l')return (n>1?n+' × ':'')+'1\u00a0'+x[3];if(x[3]==='buc')return x[2]>1?(n>1?n+' × ':'')+x[2]+'\u00a0buc':n+'\u00a0buc';return (n>1?n+' × ':'')+fmtAmt(x[2],x[3]==='g'?'g':'ml');}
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
      if(cosIsTerm(id)){var x=cosFind(cand.c,cosTermText(id));
        return x?{id:id,n:n,term:1,prod:x[0],lbl:cosQtyLbl(x,n),cost:x[1]*n,real:true,offer:!!x[4]}:{id:id,n:n,term:1,miss:1,cost:0};}
      var g=ING[id],base=g.pk0||PK[id][0],q=base*n;
      return {id:id,n:n,pack:base,u:g.u,cost:upr(id)*q,real:/^[rflc]$/.test(g.src||''),offer:g.src==='f'};});
    return {rows:rows,total:rows.reduce(function(a,r){return a+r.cost;},0),miss:rows.filter(function(r){return r.miss;}).length};
  });
}
function cosPackLbl(r){return r.u==='buc'?(r.pack*r.n)+'\u00a0buc':(r.n>1?r.n+' × ':'')+fmtAmt(r.pack,r.u);}
function cosRenderItems(){
  var ids=cosIds();
  el('cosSel').innerHTML=ids.length?ids.map(function(id){var t=cosIsTerm(id),g=t?{n:cosTermText(id),u:'buc'}:ING[id];
    return '<div class="cosit"><span class="cosn">'+frEsc(g.n)+(t?'<small>căutat în magazine</small>':'<small>'+frEsc(fmtAmt((g.pk0||PK[id][0])*COS.items[id],g.u))+'</small>')+'</span>'+
      '<span class="cosq"><button type="button" class="stepb" data-cos="minus" data-i="'+id+'" aria-label="Mai puțin">−</button><b aria-live="polite">'+COS.items[id]+'</b>'+
      '<button type="button" class="stepb" data-cos="plus" data-i="'+id+'" aria-label="Mai mult">+</button>'+
      '<button type="button" class="cosx" data-cos="del" data-i="'+id+'" aria-label="Scoate '+frEsc(g.n)+'">×</button></span></div>';}).join('')+
    '<button type="button" class="chip ghost" data-cos="clear">Golește lista</button>':'<p class="hint">Lista e goală. Caută și adaugă alimentele cu care vrei să gătești.</p>';
}
function cosRenderSug(){
  var l=frSearch(COS.q).filter(function(id){return !COS.items[id]&&PK[id];}),q=(COS.q||'').trim().replace(/\s+/g,' ').slice(0,40);
  el('cosSug').innerHTML=l.map(function(id){return '<button type="button" class="chip" data-cos="add" data-i="'+id+'">+ <span>'+frEsc(ING[id].n)+'</span></button>';}).join('')+
    (q.length>=2&&!COS.items['q:'+q.toLowerCase()]?'<button type="button" class="chip costerm" data-cos="term">🔎 <span>Caută „'+frEsc(q)+'” în magazine</span></button>':'');
}
function cosRenderRes(){
  var box=el('cosRes'),ids=cosIds();
  if(!ids.length){box.innerHTML='';return;}
  if(ids.some(cosIsTerm)&&!CAT){cosCatLoad();box.innerHTML='<p class="hint">Caut produsele în magazine…</p>';return;}
  var C=cosCandidates(),res=C.map(function(x){var p=cosPrice(x);return p?{x:x,p:p}:null;}).filter(Boolean);
  if(!res.length){box.innerHTML='<p class="hint">Nu am putut calcula prețurile acum.</p>';return;}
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
        '<li><span>'+frEsc(r.prod)+'<small>'+frEsc(r.lbl)+(r.offer?' · <em class="cosof">ofertă</em>':'')+'</small></span><b>'+money(r.cost)+' lei</b></li>';
      return '<li><span>'+frEsc(ING[r.id].n)+'<small>'+cosPackLbl(r)+(r.offer?' · <em class="cosof">ofertă</em>':r.real?'':' · estimat')+'</small></span><b>'+money(r.cost)+' lei</b></li>';}).join('')+
    '<li class="costr"><span>Total</span><b>'+money(cur.p.total)+' lei</b></li></ul>';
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
    v.innerHTML='<div class="frbox"><h2>Lista mea</h2><p class="hint">Scrie alimentele cu care vrei să gătești. Îți arătăm magazinul din apropiere unde lista iese cea mai ieftină, cu prețul fiecărui produs.</p>'
      +'<input id="cosQ" type="search" placeholder="Caută un aliment" aria-label="Caută un aliment" autocomplete="off">'
      +'<div class="chips" id="cosSug"></div><h4>În listă</h4><div id="cosSel"></div></div><div id="cosRes" aria-live="polite"></div>';
    el('cosQ').addEventListener('input',function(){COS.q=this.value;cosRenderSug();});
    el('cosQ').addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();var l=frSearch(COS.q).filter(function(id){return !COS.items[id]&&PK[id];});if(l.length)cosAdd(l[0]);else cosAddTerm(COS.q);}});
    v.addEventListener('click',function(e){var t=e.target.closest('[data-cos]');if(!t)return;var a=t.dataset.cos,id=t.dataset.i;
      if(a==='add')cosAdd(id);
      else if(a==='term')cosAddTerm(COS.q);
      else if(a==='plus'){COS.items[id]=Math.min(20,COS.items[id]+1);cosSave();cosRenderItems();cosRenderRes();}
      else if(a==='minus'){if(COS.items[id]>1)COS.items[id]--;else delete COS.items[id];cosSave();cosRenderItems();cosRenderSug();cosRenderRes();}
      else if(a==='del'){delete COS.items[id];cosSave();cosRenderItems();cosRenderSug();cosRenderRes();}
      else if(a==='clear'){COS.items={};COS.pick=null;cosSave();cosRenderAll();}
      else if(a==='pick'){COS.pick=t.dataset.k;cosRenderRes();var r=el('cosRes');if(r&&r.scrollIntoView)r.scrollIntoView({behavior:'smooth',block:'start'});}});
    COS.built=true;
  }
  cosRenderAll();
}
function cosAddTerm(q){q=String(q||'').trim().replace(/\s+/g,' ').slice(0,40);if(q.length<2)return;COS.items['q:'+q.toLowerCase()]=1;COS.q='';var e=el('cosQ');if(e)e.value='';cosSave();cosRenderAll();}
function cosAdd(id){if(!ING[id]||!PK[id])return;COS.items[id]=1;COS.q='';var q=el('cosQ');if(q)q.value='';cosSave();cosRenderAll();}
/* după o locație nouă sau prețuri noi, refă comparația dacă pagina e deschisă */
document.addEventListener('cb-geo',function(){if(COS.built&&!el('v-cos').hidden)cosRenderRes();});

(function(){
  var en={'Listă':'List','Lista mea':'My list','Scrie alimentele cu care vrei să gătești. Îți arătăm magazinul din apropiere unde lista iese cea mai ieftină, cu prețul fiecărui produs.':'Type the foods you want to cook with. We show you the nearby store where the list is cheapest, with the price of each product.',
    'Caută un aliment':'Search for a food','În listă':'In the list','Golește lista':'Clear the list','Lista e goală. Caută și adaugă alimentele cu care vrei să gătești.':'The list is empty. Search and add the foods you want to cook with.',
    'Nu găsesc alimentul. Încearcă alt cuvânt.':'I cannot find that food. Try another word.','Mai puțin':'Less','Mai mult':'More','căutat în magazine':'searched in stores','nu l-am găsit la acest magazin':'not found at this store','Caut produsele în magazine…':'Searching the stores…',
    'Cea mai ieftină listă':'Cheapest list','Lista la magazinul ales':'List at the chosen store','prețuri pentru tot lanțul':'prices for the whole chain','tot lanțul':'whole chain','Total':'Total',
    'Magazinele din jur':'Nearby stores','Toate lanțurile':'All chains','ofertă':'offer','estimat':'estimate','Nu am putut calcula prețurile acum.':'We could not calculate the prices right now.',
    'Vrei magazinele de lângă tine?':'Want the stores near you?','Folosește locația mea':'Use my location',
    'Prețurile sunt pentru cantitatea din listă, după prețul pe kilogram sau pe bucată al fiecărui magazin, din lista Lidl, din Monitorul Prețurilor (Consiliul Concurenței) și din ofertele săptămânii. Unde scrie „estimat”, magazinul nu are încă un preț publicat pentru acel produs.':'Prices are for the amount in your list, using each store’s price per kilogram or per piece, from the Lidl list, the Price Monitor (Romanian Competition Council) and this week’s offers. Where it says “estimate”, the store has no published price for that product yet.'};
  var pt={'Listă':'Lista','Lista mea':'A minha lista','Scrie alimentele cu care vrei să gătești. Îți arătăm magazinul din apropiere unde lista iese cea mai ieftină, cu prețul fiecărui produs.':'Escreva os alimentos com que quer cozinhar. Mostramos a loja próxima onde a lista fica mais barata, com o preço de cada produto.',
    'Caută un aliment':'Procure um alimento','În listă':'Na lista','Golește lista':'Limpar a lista','Lista e goală. Caută și adaugă alimentele cu care vrei să gătești.':'A lista está vazia. Procure e adicione os alimentos com que quer cozinhar.',
    'Nu găsesc alimentul. Încearcă alt cuvânt.':'Não encontro esse alimento. Tente outra palavra.','Mai puțin':'Menos','Mai mult':'Mais','căutat în magazine':'procurado nas lojas','nu l-am găsit la acest magazin':'não encontrado nesta loja','Caut produsele în magazine…':'A procurar nas lojas…',
    'Cea mai ieftină listă':'Lista mais barata','Lista la magazinul ales':'Lista na loja escolhida','prețuri pentru tot lanțul':'preços para toda a cadeia','tot lanțul':'toda a cadeia','Total':'Total',
    'Magazinele din jur':'Lojas próximas','Toate lanțurile':'Todas as cadeias','ofertă':'promoção','estimat':'estimado','Nu am putut calcula prețurile acum.':'Não foi possível calcular os preços agora.',
    'Vrei magazinele de lângă tine?':'Quer as lojas perto de si?','Folosește locația mea':'Usar a minha localização',
    'Prețurile sunt pentru cantitatea din listă, după prețul pe kilogram sau pe bucată al fiecărui magazin, din lista Lidl, din Monitorul Prețurilor (Consiliul Concurenței) și din ofertele săptămânii. Unde scrie „estimat”, magazinul nu are încă un preț publicat pentru acel produs.':'Os preços são para a quantidade da lista, pelo preço por quilo ou por unidade de cada loja, da lista do Lidl, do Monitor de Preços (Conselho da Concorrência da Roménia) e das promoções da semana. Onde diz “estimado”, a loja ainda não tem um preço publicado para esse produto.'};
  function add(){var ch=false;if(typeof EN_UI!=='undefined')Object.keys(en).forEach(function(k){if(!(k in EN_UI)){EN_UI[k]=en[k];ch=true;}});if(typeof PT_UI!=='undefined')Object.keys(pt).forEach(function(k){if(!(k in PT_UI)){PT_UI[k]=pt[k];ch=true;}});if(ch&&typeof _dc!=='undefined')_dc={};}
  add();setTimeout(add,0);setTimeout(add,1500);
})();

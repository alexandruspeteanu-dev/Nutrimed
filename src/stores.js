/* Magazine, prețuri reale Lidl (prices.json) și estimări pentru celelalte lanțuri */
var STORES=[['lidl','Lidl',1],['kaufland','Kaufland',1.02],['penny','Penny',1.04],['auchan','Auchan',1.05],['selgros','Selgros',1.03],['carrefour','Carrefour',1.08],['profi','Profi',1.1],['mega','Mega Image',1.15],['supeco','Supeco',1.0],['metro','Metro',1.06],['altul','Alt magazin',1.1]];
var PRICES=null;
/* Logourile magazinelor (Wikimedia Commons, domeniu public / mărci înregistrate ale proprietarilor; folosite doar ca să identificăm magazinul) */
var STORE_LOGO={lidl:'img/store-lidl.svg',kaufland:'img/store-kaufland.svg',penny:'img/store-penny.svg',auchan:'img/store-auchan.svg',profi:'img/store-profi.png',mega:'img/store-mega.png',carrefour:'img/store-carrefour.png',selgros:'img/store-selgros.png'};
function storeLogo(id,name){var u=STORE_LOGO[id];return '<span class="slogo" aria-hidden="true">'+(u?'<img src="'+u+'" alt="" loading="lazy">':'<b>'+(id==='altul'?'…':name.charAt(0))+'</b>')+'</span>';}
/* Magazine cu intrare pe bază de card de client */
function storeNote(id){if(id==='metro')return '<p class="hint wn">Metro e magazin cash & carry: intri doar cu card de client. Metro nu își publică prețurile în Monitorul Prețurilor, așa că aici prețurile sunt estimate.</p>';return id==='selgros'?'<p class="hint wn">Selgros e magazin cash & carry: intri doar cu card de client (îl poți avea și în aplicația Selgros).</p>':'';}
function storeName(){return STORES.filter(function(x){return x[0]===S.store;})[0][1];}
function storeF(){return STORES.filter(function(x){return x[0]===S.store;})[0][2];}
function priceDate(){var m=((PRICES&&PRICES.date)||'').split('-');return m.length===3?m[2]+'.'+m[1]+'.'+m[0]:'';}
function clockSvg(){return '<svg class="clk" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>';}
function todayIso(){var d=new Date();return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2);}
function applyPrices(P){
  if(!P||!P.items)return;
  PRICES=P;
  Object.keys(ING).forEach(function(id){var g=ING[id];if(g.p0===undefined){g.p0=g.p;g.s0=g.src;}});
  Object.keys(P.items).forEach(function(id){
    var g=ING[id],it=P.items[id];if(!g||!(it.p>0))return;
    g.p0=it.p;g.s0=it.src==='c'?'c':'l';g.lbl=it.lbl;
    if(it.src!=='c'){g.plus=false;g.thu=false;}
    if(it.pack>0&&PK[id])PK[id][0]=it.pack;
  });
}
function applyStore(){
  var f=storeF();
  Object.keys(ING).forEach(function(id){
    var g=ING[id];if(g.p0===undefined){g.p0=g.p;g.s0=g.src;}
    if(PK[id]){if(g.pk0===undefined)g.pk0=PK[id][0];PK[id][0]=g.pk0;}
    if(S.store==='lidl'&&(g.s0==='l'||g.s0==='c')){g.p=g.p0;g.src=g.s0;}
    else{
      var R=PRICES&&PRICES.stores&&PRICES.stores[S.store],it=R&&R.items&&R.items[id];
      if(it&&it.p>0){g.p=it.p;g.src='r';g.rl=it.lbl||'';g.rd=R.date||'';g.rc=!!it.cat;g.rs=it.st||'';if(it.d)g.rd=it.d;if(it.pack>0&&PK[id]&&(g.u==='buc')===(it.pack<100))PK[id][0]=it.pack;
        /* magazinul cel mai apropiat (prețuri după locație), dacă are alt preț pentru același produs */
        var LS=(typeof geoStore==='function')?geoStore():null,lf=LS&&LS.f&&LS.f[id];if(lf>0){g.p=Math.round(g.p*lf*100)/100;g.rs=(typeof geoName==='function')?geoName(LS.n):LS.n;}}
      else{
        var vs=[g.p0];if(PRICES&&PRICES.stores)Object.keys(PRICES.stores).forEach(function(k){var t=PRICES.stores[k].items&&PRICES.stores[k].items[id];if(k!==S.store&&k!=='lidl'&&t&&t.p>0&&!t.cat)vs.push(t.p);});
        vs.sort(function(a,b){return a-b;});
        if(vs.length>=3){g.p=Math.round(vs[Math.floor(vs.length/2)]*100)/100;g.src='m';g.mn=vs.length;}
        else if(S.store==='lidl'){g.p=g.p0;g.src=g.s0;}
        else{g.p=Math.round(g.p0*f*100)/100;g.src='x';}
      }
    }
    /* Oferta săptămânii (din paginile de oferte ale magazinului), doar cât e valabilă și doar dacă e mai ieftină */
    var OF=PRICES&&PRICES.offers&&PRICES.offers[S.store],of=OF&&OF[id],td=todayIso();
    if(of&&of.p>0&&(!of.from||of.from<=td)&&of.until>=td&&of.p<g.p){g.p=of.p;g.src='f';g.ol=of.lbl||'';g.of=of.from||'';g.ou=of.until;g.oplus=!!of.plus;}
    if(S.up&&S.up[id]&&PK[id]&&PK[id][0]>0){g.p=Math.round(S.up[id]/PK[id][0]*(g.u==='buc'?1:1000)*10000)/10000;g.src='u';}
  });
  if(typeof geoRender==='function'&&!(typeof GEO_BUSY!=='undefined'&&GEO_BUSY))setTimeout(geoRender,0);
}
function loadRemotePrices(){
  try{
    /* Prețurile sunt deja în pagină; verificăm doar dacă între timp au apărut altele noi (după 15 s, cu revalidare: 304 dacă nu s-a schimbat nimic) */
    setTimeout(function(){fetch('prices.json',{cache:'no-cache'}).then(function(r){return r.ok?r.json():null;}).then(function(P){
      if(P&&P.items&&P.date&&(!PRICES||P.date>PRICES.date)){applyPrices(P);applyStore();NC={};refresh();}
    }).catch(function(){});},15000);
  }catch(e){}
}

/* ===== Prețuri după locație: magazinul cel mai apropiat din lanțul ales =====
   Locația se cere doar când utilizatorul apasă „Folosește locația mea”, se rotunjește (~100 m)
   și rămâne DOAR pe telefon (localStorage „cb-geo”); nu se trimite nicăieri și nu intră în contul sincronizat.
   prices_local.json (colectat săptămânal din Monitorul Prețurilor) are magazinele din toate orașele și municipiile României,
   cu un factor de preț pe ingredient față de magazinul de referință al lanțului. */
var GEO_KEY='cb-geo',GEO_MAX_KM=25,LOCAL=null,GEO_LOADING=false;
function geoGet(){try{var g=JSON.parse(localStorage.getItem(GEO_KEY)||'null');return g&&isFinite(g.lat)&&isFinite(g.lon)?g:null;}catch(e){return null;}}
function geoKm(a,b,c,d){var R=6371,r=Math.PI/180,x=Math.sin((c-a)*r/2),y=Math.sin((d-b)*r/2),h=x*x+Math.cos(a*r)*Math.cos(c*r)*y*y;return 2*R*Math.asin(Math.sqrt(h));}
function geoLoad(cb){
  if(LOCAL){cb&&cb();return;}if(GEO_LOADING)return;GEO_LOADING=true;
  fetch('prices_local.json',{cache:'no-cache'}).then(function(r){return r.ok?r.json():null;}).then(function(d){GEO_LOADING=false;LOCAL=d||{chains:{}};cb&&cb();try{document.dispatchEvent(new Event('cb-geo'));}catch(e){}},function(){GEO_LOADING=false;LOCAL={chains:{}};cb&&cb();});
}
/* magazinul folosit: cel ales din listă (pin), altfel cel mai apropiat din lanțul ales (sau null) */
var GEO_FORCE=null,GEO_OPEN=false,GEO_BUSY=false;
function geoNear(chain){
  var g=geoGet();if(!g||!LOCAL||!LOCAL.chains)return null;
  chain=chain||S.store;
  var C=LOCAL.chains[chain];if(!C||!C.stores||!C.stores.length)return null;
  var best=null,pin=g.pin&&g.pin.c===chain?g.pin.id:null;
  C.stores.forEach(function(s){var k=geoKm(g.lat,g.lon,+s.lat,+s.lon);
    if(pin&&s.id===pin){best={s:s,km:k,pin:1};pin='done';}
    else if(pin!=='done'&&(!best||k<best.km))best={s:s,km:k};});
  return best;
}
/* magazinul folosit pentru prețuri: doar dacă e destul de aproape (GEO_FORCE: calculul costului la alt magazin) */
function geoStore(){if(GEO_FORCE)return GEO_FORCE;var n=geoNear();return n&&n.km<=GEO_MAX_KM?n.s:null;}
/* magazinele din jur: toate până la 5 km (cel mult 3 de lanț) + cel mai apropiat din fiecare lanț până la 25 km */
function geoAround(){
  var g=geoGet();if(!g||!LOCAL||!LOCAL.chains)return [];
  var out=[],known={};STORES.forEach(function(x){known[x[0]]=1;});
  Object.keys(LOCAL.chains).forEach(function(c){
    if(!known[c])return;
    var L=(LOCAL.chains[c].stores||[]).map(function(s){return {c:c,s:s,km:geoKm(g.lat,g.lon,+s.lat,+s.lon)};}).filter(function(x){return x.km<=GEO_MAX_KM;});
    L.sort(function(a,b){return a.km-b.km;});
    L.forEach(function(x,i){if(i===0||(x.km<=5&&i<3))out.push(x);});
  });
  out.sort(function(a,b){return a.km-b.km;});
  return out.slice(0,12);
}
/* calculează fn() cu prețurile unui anume magazin (lanțul c, magazinul st sau null), apoi pune înapoi prețurile tale */
function geoAt(c,st,fn){
  var keep=S.store,t=null;GEO_BUSY=true;
  try{S.store=c;GEO_FORCE=st||null;applyStore();t=fn();}
  catch(e){t=null;}
  finally{S.store=keep;GEO_FORCE=null;applyStore();GEO_BUSY=false;}
  return t;
}
/* cât costă lista de cumpărături a planului de acum la un anume magazin */
function geoCost(c,st){
  if(typeof plan==='undefined'||!plan||typeof shopping!=='function')return null;
  return geoAt(c,st,function(){return shopping(plan).reduce(function(a,i){return a+i.cost;},0);});
}
function geoListHtml(){
  var L=geoAround();if(!L.length)return '<p class="hint">Nu avem încă magazine în zona ta.</p>';
  var cur=geoNear(),costs=L.map(function(x){return geoCost(x.c,x.s);}),min=null;
  costs.forEach(function(v){if(v!=null&&(min==null||v<min))min=v;});
  var h='<div class="geolist" role="list">',mark=-1;costs.forEach(function(v,i){if(mark<0&&v!=null&&min!=null&&Math.round(v)===Math.round(min))mark=i;});
  L.forEach(function(x,i){
    var on=x.c===S.store&&cur&&cur.s.id===x.s.id,nm=STORES.filter(function(y){return y[0]===x.c;})[0][1],v=costs[i];
    h+='<button type="button" role="listitem" class="geoit'+(on?' on':'')+'" data-geo="pick" data-c="'+cbEsc(x.c)+'" data-id="'+cbEsc(x.s.id)+'"'+(on?' aria-current="true"':'')+'>'+
      (typeof storeLogo==='function'?storeLogo(x.c,nm):'')+'<span class="geoin"><b>'+cbEsc(nm)+'</b><small>'+cbEsc(geoName(x.s.n))+' · '+geoFmt(x.km)+'</small></span>'+
      '<span class="geopr">'+(v!=null?'≈ '+Math.round(v)+' lei':'')+(i===mark&&L.length>1?'<em>cel mai ieftin</em>':'')+'</span></button>';
  });
  return h+'</div><p class="hint">Costul e pentru lista de cumpărături a planului tău de acum, la fiecare magazin. Atinge un magazin ca să-l folosești.</p>';
}
function geoAfter(){if(typeof applyStore==='function')applyStore();if(typeof afterChange==='function')afterChange();geoRender();try{document.dispatchEvent(new Event('cb-geo'));}catch(e){}}
function geoRender(){Array.prototype.forEach.call(document.querySelectorAll('.geo'),function(x){x.outerHTML=geoHtml();});}
function geoAsk(btn){
  if(!navigator.geolocation){toast('Telefonul nu permite aflarea locației.');return;}
  if(btn){btn.disabled=true;btn.textContent='Caut magazinele din apropiere…';}
  var ok=function(p){
    var g={lat:Math.round(p.coords.latitude*1000)/1000,lon:Math.round(p.coords.longitude*1000)/1000};
    try{localStorage.setItem(GEO_KEY,JSON.stringify(g));}catch(e){}
    geoLoad(function(){geoAfter();var n=geoNear();toast(n&&n.km<=GEO_MAX_KM?'Prețuri de la '+geoName(n.s.n)+', la '+geoFmt(n.km):'Nu avem încă magazine '+storeName()+' lângă tine. Folosim prețurile obișnuite.');});
  };
  /* mesajul spune ce s-a întâmplat de fapt: acces refuzat, locația oprită pe telefon sau fără semnal;
     dacă avem deja o locație salvată, rămânem pe ea */
  var fail=function(e){
    if(btn){btn.disabled=false;btn.textContent='Folosește locația mea';}
    var had=!!geoGet(),c=e&&e.code;
    toast((c===1?'Browserul nu are voie să afle locația. O poți permite din lacătul de lângă adresa site-ului → Permisiuni → Locație.':
      c===2?'Telefonul nu a putut afla locația. Verifică dacă locația (GPS) e pornită din setările telefonului.':
      'Nu am găsit locația la timp. Încearcă din nou, mai aproape de o fereastră.')+(had?' Folosim în continuare locația salvată.':''));
  };
  /* întâi rapid (rețea), apoi, dacă nu merge, cu GPS */
  navigator.geolocation.getCurrentPosition(ok,function(e){
    if(e&&e.code===1){fail(e);return;}
    navigator.geolocation.getCurrentPosition(ok,fail,{enableHighAccuracy:true,timeout:20000,maximumAge:600000});
  },{enableHighAccuracy:false,timeout:10000,maximumAge:600000});
}
function geoName(n){n=String(n||'');return n===n.toUpperCase()?n.toLowerCase().replace(/(^|[\s.\-])([a-zăâîșțşţ])/g,function(m,a,b){return a+b.toUpperCase();}):n;}
function geoFmt(km){return km<1?Math.round(km*1000/50)*50+' m':(Math.round(km*10)/10).toString().replace('.',',')+' km';}
function geoHtml(){
  var g=geoGet(),h='<div class="geo">';
  if(!g){h+='<button type="button" class="btn ghost geobtn" data-geo="ask">Folosește locația mea</button><p class="hint">Găsim magazinul '+storeName()+' cel mai apropiat de tine și îi folosim prețurile. Locația rămâne doar pe telefonul tău.</p>';}
  else if(!LOCAL){geoLoad(geoAfter);h+='<p class="hint">Caut magazinele din apropiere…</p>';}
  else{
    var n=geoNear();
    if(n&&n.km<=GEO_MAX_KM)h+='<p class="geon">Prețuri de la <b>'+cbEsc(geoName(n.s.n))+'</b> · la '+geoFmt(n.km)+'<br><small>'+cbEsc(n.s.a||'')+'</small></p>';
    else h+='<p class="hint">Nu avem încă magazine '+storeName()+' în zona ta. Folosim prețurile obișnuite ale lanțului.</p>';
    h+='<p class="geoact"><button type="button" class="linkbtn" data-geo="list" aria-expanded="'+GEO_OPEN+'">'+(GEO_OPEN?'Ascunde magazinele din jur':'Alege alt magazin')+'</button> · <button type="button" class="linkbtn" data-geo="ask">Actualizează locația</button> · <button type="button" class="linkbtn" data-geo="off">Nu mai folosi locația</button></p>';
    if(GEO_OPEN)h+=geoListHtml();
  }
  return h+'</div>';
}
document.addEventListener('click',function(e){
  var t=e.target.closest&&e.target.closest('[data-geo]');if(!t)return;
  if(t.dataset.geo==='ask')geoAsk(t);
  else if(t.dataset.geo==='list'){GEO_OPEN=!GEO_OPEN;geoRender();}
  else if(t.dataset.geo==='pick'){
    var g=geoGet();if(!g)return;g.pin={c:t.dataset.c,id:t.dataset.id};try{localStorage.setItem(GEO_KEY,JSON.stringify(g));}catch(x){}
    S.store=t.dataset.c;if(typeof save==='function')save();GEO_OPEN=false;geoAfter();
    var n=geoNear();if(n)toast('Prețuri de la '+storeName()+' '+geoName(n.s.n)+', la '+geoFmt(n.km));
  }
  else if(t.dataset.geo==='off'){try{localStorage.removeItem(GEO_KEY);}catch(x){}geoAfter();toast('Locația a fost ștearsă de pe telefon.');}
});
if(geoGet())geoLoad(geoAfter);
(function(){var en={"Browserul nu are voie să afle locația. O poți permite din lacătul de lângă adresa site-ului → Permisiuni → Locație.":"The browser is not allowed to get your location. You can allow it from the padlock next to the site address → Permissions → Location.","Telefonul nu a putut afla locația. Verifică dacă locația (GPS) e pornită din setările telefonului.":"Your phone could not get your location. Check that location (GPS) is turned on in the phone settings.","Nu am găsit locația la timp. Încearcă din nou, mai aproape de o fereastră.":"We could not find your location in time. Try again, closer to a window.","Folosim în continuare locația salvată.":"We keep using your saved location.","Alege alt magazin":"Choose another store","Ascunde magazinele din jur":"Hide nearby stores","cel mai ieftin":"cheapest","Nu avem încă magazine în zona ta.":"We have no stores in your area yet.","Costul e pentru lista de cumpărături a planului tău de acum, la fiecare magazin. Atinge un magazin ca să-l folosești.":"The cost is for your current plan’s shopping list at each store. Tap a store to use it.",'Folosește locația mea':'Use my location','Caut magazinele din apropiere…':'Looking for stores nearby…','Actualizează locația':'Update location','Nu mai folosi locația':'Stop using my location','Locația a fost ștearsă de pe telefon.':'Your location was deleted from this phone.','Nu am primit acces la locație. Poți încerca din nou oricând.':'No access to your location. You can try again anytime.','Telefonul nu permite aflarea locației.':'This phone does not allow location access.'};
var pt={"Browserul nu are voie să afle locația. O poți permite din lacătul de lângă adresa site-ului → Permisiuni → Locație.":"O navegador não tem permissão para obter a localização. Pode permiti-la no cadeado ao lado do endereço do site → Permissões → Localização.","Telefonul nu a putut afla locația. Verifică dacă locația (GPS) e pornită din setările telefonului.":"O telemóvel não conseguiu obter a localização. Verifique se a localização (GPS) está ligada nas definições.","Nu am găsit locația la timp. Încearcă din nou, mai aproape de o fereastră.":"Não encontrámos a localização a tempo. Tente de novo, mais perto de uma janela.","Folosim în continuare locația salvată.":"Continuamos a usar a localização guardada.","Alege alt magazin":"Escolher outra loja","Ascunde magazinele din jur":"Esconder lojas próximas","cel mai ieftin":"mais barato","Nu avem încă magazine în zona ta.":"Ainda não temos lojas na sua zona.","Costul e pentru lista de cumpărături a planului tău de acum, la fiecare magazin. Atinge un magazin ca să-l folosești.":"O custo é o da lista de compras do seu plano atual em cada loja. Toque numa loja para a usar.",'Folosește locația mea':'Usar a minha localização','Caut magazinele din apropiere…':'A procurar lojas próximas…','Actualizează locația':'Atualizar localização','Nu mai folosi locația':'Deixar de usar a localização','Locația a fost ștearsă de pe telefon.':'A localização foi apagada deste telemóvel.','Nu am primit acces la locație. Poți încerca din nou oricând.':'Sem acesso à localização. Pode tentar de novo quando quiser.','Telefonul nu permite aflarea locației.':'Este telemóvel não permite a localização.'};
function add(){if(typeof EN_UI!=='undefined')Object.keys(en).forEach(function(k){if(!(k in EN_UI))EN_UI[k]=en[k];});if(typeof PT_UI!=='undefined')Object.keys(pt).forEach(function(k){if(!(k in PT_UI))PT_UI[k]=pt[k];});}
add();setTimeout(add,0);setTimeout(add,1500);})();

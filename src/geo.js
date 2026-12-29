/* ===== Prețuri după locație: magazinul cel mai apropiat din lanțul ales =====
   Locația se cere doar când utilizatorul apasă „Folosește locația mea”, se rotunjește (~1 km)
   și rămâne DOAR pe telefon (localStorage „cb-geo”); nu se trimite nicăieri și nu intră în contul sincronizat.
   prices_local.json (colectat săptămânal din Monitorul Prețurilor) are magazinele din București, Ilfov și toate reședințele de județ,
   cu un factor de preț pe ingredient față de magazinul de referință al lanțului. */
var GEO_KEY='cb-geo',GEO_MAX_KM=25,LOCAL=null,GEO_LOADING=false;
function geoGet(){try{var g=JSON.parse(localStorage.getItem(GEO_KEY)||'null');return g&&isFinite(g.lat)&&isFinite(g.lon)?g:null;}catch(e){return null;}}
function geoKm(a,b,c,d){var R=6371,r=Math.PI/180,x=Math.sin((c-a)*r/2),y=Math.sin((d-b)*r/2),h=x*x+Math.cos(a*r)*Math.cos(c*r)*y*y;return 2*R*Math.asin(Math.sqrt(h));}
function geoLoad(cb){
  if(LOCAL){cb&&cb();return;}if(GEO_LOADING)return;GEO_LOADING=true;
  fetch('prices_local.json',{cache:'no-cache'}).then(function(r){return r.ok?r.json():null;}).then(function(d){GEO_LOADING=false;LOCAL=d||{chains:{}};cb&&cb();},function(){GEO_LOADING=false;LOCAL={chains:{}};cb&&cb();});
}
/* cel mai apropiat magazin din lanțul ales (sau null) */
function geoNear(chain){
  var g=geoGet();if(!g||!LOCAL||!LOCAL.chains)return null;
  var C=LOCAL.chains[chain||S.store];if(!C||!C.stores||!C.stores.length)return null;
  var best=null;C.stores.forEach(function(s){var k=geoKm(g.lat,g.lon,+s.lat,+s.lon);if(!best||k<best.km)best={s:s,km:k};});
  return best;
}
/* magazinul folosit pentru prețuri: doar dacă e destul de aproape */
function geoStore(){var n=geoNear();return n&&n.km<=GEO_MAX_KM?n.s:null;}
function geoAfter(){if(typeof applyStore==='function')applyStore();if(typeof afterChange==='function')afterChange();geoRender();}
function geoRender(){Array.prototype.forEach.call(document.querySelectorAll('.geo'),function(x){x.outerHTML=geoHtml();});}
function geoAsk(btn){
  if(!navigator.geolocation){toast('Telefonul nu permite aflarea locației.');return;}
  if(btn){btn.disabled=true;btn.textContent='Caut magazinele din apropiere…';}
  navigator.geolocation.getCurrentPosition(function(p){
    var g={lat:Math.round(p.coords.latitude*100)/100,lon:Math.round(p.coords.longitude*100)/100};
    try{localStorage.setItem(GEO_KEY,JSON.stringify(g));}catch(e){}
    geoLoad(function(){geoAfter();var n=geoNear();toast(n&&n.km<=GEO_MAX_KM?'Prețuri de la '+geoName(n.s.n)+', la '+geoFmt(n.km):'Nu avem încă magazine '+storeName()+' lângă tine. Folosim prețurile obișnuite.');});
  },function(){if(btn){btn.disabled=false;btn.textContent='Folosește locația mea';}toast('Nu am primit acces la locație. Poți încerca din nou oricând.');},{enableHighAccuracy:false,timeout:15000,maximumAge:600000});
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
    h+='<p class="geoact"><button type="button" class="linkbtn" data-geo="ask">Actualizează locația</button> · <button type="button" class="linkbtn" data-geo="off">Nu mai folosi locația</button></p>';
  }
  return h+'</div>';
}
document.addEventListener('click',function(e){
  var t=e.target.closest&&e.target.closest('[data-geo]');if(!t)return;
  if(t.dataset.geo==='ask')geoAsk(t);
  else if(t.dataset.geo==='off'){try{localStorage.removeItem(GEO_KEY);}catch(x){}geoAfter();toast('Locația a fost ștearsă de pe telefon.');}
});
if(geoGet())geoLoad(geoAfter);
(function(){var en={'Folosește locația mea':'Use my location','Caut magazinele din apropiere…':'Looking for stores nearby…','Actualizează locația':'Update location','Nu mai folosi locația':'Stop using my location','Locația a fost ștearsă de pe telefon.':'Your location was deleted from this phone.','Nu am primit acces la locație. Poți încerca din nou oricând.':'No access to your location. You can try again anytime.','Telefonul nu permite aflarea locației.':'This phone does not allow location access.'};
var pt={'Folosește locația mea':'Usar a minha localização','Caut magazinele din apropiere…':'A procurar lojas próximas…','Actualizează locația':'Atualizar localização','Nu mai folosi locația':'Deixar de usar a localização','Locația a fost ștearsă de pe telefon.':'A localização foi apagada deste telemóvel.','Nu am primit acces la locație. Poți încerca din nou oricând.':'Sem acesso à localização. Pode tentar de novo quando quiser.','Telefonul nu permite aflarea locației.':'Este telemóvel não permite a localização.'};
function add(){if(typeof EN_UI!=='undefined')Object.keys(en).forEach(function(k){if(!(k in EN_UI))EN_UI[k]=en[k];});if(typeof PT_UI!=='undefined')Object.keys(pt).forEach(function(k){if(!(k in PT_UI))PT_UI[k]=pt[k];});}
add();setTimeout(add,0);setTimeout(add,1500);})();

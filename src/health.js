/* Afecțiuni medicale: reguli alimentare generale (nu sfat medical) */
var HC=[['dia','Diabet zaharat','Carbohidrați moderați, repartizați pe mese, multe fibre, fără zahăr adăugat.'],
['col','Colesterol mărit','Puține grăsimi saturate, multe fibre, pește și leguminoase.'],
['hta','Tensiune mare sau boli de inimă','Puțin sodiu (sare), puține grăsimi saturate, multe legume și fibre.'],
['fic','Ficat gras','Stil mediteranean: puține zaharuri, puține grăsimi saturate, fibre, pește.']];
/* Stiluri de meniu (fără afecțiune): puțină sare, puțini carbohidrați, puține grăsimi, multe proteine și fibre */
var HD=[['sare','Meniu cu puțină sare','Sub 1,5 g sodiu pe zi (≈ 3,75 g sare), fără mezeluri sărate.'],
['carb','Meniu sărac în carbohidrați','Sub 25% din calorii din carbohidrați, mai multe proteine și legume.'],
['gras','Meniu sărac în grăsimi','Sub 25% din calorii din grăsimi, puține grăsimi saturate.'],
['prot','Meniu bogat în proteine și fibre','Cel puțin 27% din calorii din proteine și multe fibre.']];
var HALL=HC.concat(HD);
function hActive(){return HALL.filter(function(c){return S.health&&S.health[c[0]];}).map(function(c){return c[0];});}
function hcActive(){return HC.filter(function(c){return S.health&&S.health[c[0]];}).map(function(c){return c[0];});}
function hName(id){return HALL.filter(function(c){return c[0]===id;})[0][1];}
/* Limite pe zi, la 2000 kcal (se scalează cu ținta de calorii și cu mesele din zi) */
function hLimits(day){
  var act=hActive(),k=(S.kcal||2000)/2000,f=0,key,L={};
  for(key in day)if(day[key])f+=KSH[key]||0;
  f=f||1;
  function mx(n,v){L[n]=L[n]===undefined?v:Math.min(L[n],v);}
  function mn(n,v){L[n]=L[n]===undefined?v:Math.max(L[n],v);}
  act.forEach(function(a){
    if(a==='dia'){mx('c',0.40*(S.kcal||2000)*f/4);mx('su',45*k*f);mx('sf',16*k*f);mn('fi',28*k*f);}
    if(a==='col'){mx('sf',13*k*f);mn('fi',30*k*f);}
    if(a==='hta'){mx('na',1500*f);mx('sf',15*k*f);mn('fi',28*k*f);}
    if(a==='fic'){mx('su',45*k*f);mx('sf',15*k*f);mn('fi',28*k*f);}
    if(a==='sare'){mx('na',1500*f);}
    if(a==='carb'){mx('c',0.25*(S.kcal||2000)*f/4);}
    if(a==='gras'){mx('f',0.25*(S.kcal||2000)*f/9);mx('sf',12*k*f);}
    if(a==='prot'){mn('p',0.27*(S.kcal||2000)*f/4);mn('fi',35*k*f);}
  });
  return L;
}
function hDay(day){
  var t={k:0,p:0,c:0,na:0,sf:0,fi:0,su:0,f:0,fish:0},k,n;
  for(k in day){if(!day[k])continue;var rec=RBY[day[k]];n=nutr(rec,k);
    t.k+=n.k;t.p+=n.p;t.c+=n.c;t.na+=n.na;t.sf+=n.sf;t.fi+=n.fi;t.su+=n.su;
    t.f+=n.f;
    if(rec.ing.some(function(x){return x.id==='somon'||x.id==='peste'||x.id==='macrou'||x.id==='ton'||ING[x.id].f.indexOf('fish')>-1;}))t.fish=1;}
  return t;
}
function healthPen(day){
  var act=hActive();if(!act.length)return 0;
  var L=hLimits(day),t=hDay(day),pen=0,k;
  if(L.c!==undefined)pen+=Math.max(0,t.c-L.c)*0.4;
  if(L.na!==undefined)pen+=Math.max(0,t.na-L.na)*0.012;
  if(L.sf!==undefined)pen+=Math.max(0,t.sf-L.sf)*2;
  if(L.su!==undefined)pen+=Math.max(0,t.su-L.su)*0.3;
  if(L.fi!==undefined)pen+=Math.max(0,L.fi-t.fi)*0.6;
  if(L.f!==undefined)pen+=Math.max(0,t.f-L.f)*0.5;
  if(L.p!==undefined)pen+=Math.max(0,L.p-t.p)*0.35;
  if(S.health.dia)for(k in day){if(day[k]){var c=nutr(RBY[day[k]],k).c;if(c>55)pen+=(c-55)*0.3;}}
  if(S.health.dia||S.health.carb||S.health.prot)for(k in day){if(day[k]&&/^gd/.test(day[k]))pen-=5;}
  if(t.fish&&(S.health.col||S.health.hta||S.health.fic))pen-=1.5;
  return pen*PF();
}
function hOK(rec){
  var b=baseN(rec),a=hActive();
  if(a.indexOf('dia')>-1&&(b.c>65||b.su>22))return false;
  if(a.indexOf('col')>-1&&b.sf>9)return false;
  if(a.indexOf('hta')>-1&&(b.na>900||b.sf>10))return false;
  if(a.indexOf('fic')>-1&&(b.sf>10||b.su>22))return false;
  if(a.indexOf('sare')>-1&&b.na>700)return false;
  if(a.indexOf('carb')>-1&&b.c>55)return false;
  if(a.indexOf('gras')>-1&&(b.k-4*b.p-4*b.c)>0.35*b.k)return false;
  if(a.indexOf('prot')>-1&&b.p*4<0.2*b.k)return false;
  return true;
}
function healthPool(a){
  if(!hActive().length)return a;
  var b=a.filter(hOK);
  return b.length?b:a;
}
function fmtG(v){return String(Math.round(v*10)/10).replace('.',',');}
function healthDayHtml(dn,day){
  if(!hActive().length)return '';
  var L=hLimits(day),h='';
  function chip(txt,ok){return '<span class="dp '+(ok?'ok':'lo2')+'">'+txt+(ok?' ✓':'')+'</span> ';}
  if(L.c!==undefined)h+=chip(Math.round(dn.c)+' g carbohidrați',dn.c<=L.c);
  if(L.na!==undefined)h+=chip('sodiu '+fmtG(dn.na/1000)+' g',dn.na<=L.na);
  if(L.sf!==undefined)h+=chip(fmtG(dn.sf)+' g grăsimi saturate',dn.sf<=L.sf);
  if(L.su!==undefined)h+=chip(Math.round(dn.su)+' g zaharuri',dn.su<=L.su);
  if(L.f!==undefined)h+=chip(Math.round(dn.f)+' g grăsimi',dn.f<=L.f);
  if(L.p!==undefined)h+=chip(Math.round(dn.p)+' g proteine',dn.p>=L.p);
  if(L.fi!==undefined)h+=chip(Math.round(dn.fi)+' g fibre',dn.fi>=L.fi);
  return '<p class="hint daym hcrow">'+h+'</p>';
}
var HDISC='Sunt orientări alimentare generale și nu înlocuiesc sfatul medicului sau al dieteticianului. Dacă ai diabet, mai ales dacă folosești insulină sau alte medicamente, discută planul cu medicul tău înainte să-l urmezi.';
function healthBanner(){
  var a=hActive();if(!a.length)return '';
  return '<div class="hbanner hmasc">'+(typeof mascImg==='function'?mascImg('shield'):'')+'<div><b>Plan pentru: '+a.map(hName).join(', ')+'</b><p>'+HALL.filter(function(c){return a.indexOf(c[0])>-1;}).map(function(c){return c[2];}).join(' ')+' Gătește cu puțină sare sau fără.</p>'+(hcActive().length?'<p class="hint">'+HDISC+'</p>':'')+'</div></div>';
}
function healthChips(list){
  return '<div class="chips">'+(list||HC).map(function(c){return '<button type="button" class="chip" data-x="hc" data-c="'+c[0]+'" aria-pressed="'+(S.health[c[0]]?'true':'false')+'">'+c[1]+'</button>';}).join('')+'</div>';
}
function settingsExtra(){
  return '<div class="grp"><h2>Afecțiuni medicale</h2><p class="hint" style="margin-top:0">Alege dacă ai o afecțiune și meniul se adaptează. Poți alege mai multe.</p>'+healthChips()+'<p class="hint">Pentru alte afecțiuni (de exemplu rinichi sau gută) nu avem reguli. Cere un meniu de la medic sau dietetician. Celiachia se setează la „Fără gluten”.</p><p class="hint">'+HDISC+'</p>'+
    ((typeof ACCT!=='undefined'&&ACCT.user)?'<div class="chips"><button type="button" class="chip" data-x="hcons" aria-pressed="'+(!!S.hcons)+'">Salvez afecțiunile și intoleranțele și în cont</button></div><p class="hint">Sunt date despre sănătate. Fără această bifă rămân doar pe acest dispozitiv. Cu bifa, le salvăm în contul tău'+(ACCT.fam?' și în planul de familie, unde <b>le văd și ceilalți membri</b>, pentru că meniul e comun':' (iar dacă intri într-un plan de familie, le vor vedea și ceilalți membri, pentru că meniul e comun)')+'. Poți scoate bifa oricând; la următoarea salvare se șterg din cont.</p>':'')+'</div>'+
  '<div class="grp"><h2>Prânz și cină</h2><div class="chips"><button type="button" class="chip" data-x="mf" data-c="meat" aria-pressed="'+(S.meat!==false)+'">Cu carne sau pește</button></div><p class="hint">Oricând poți schimba o masă din plan cu altă rețetă, inclusiv ovăz cu fructe.</p></div>'+
  '<div class="grp"><h2>Rețete excluse</h2><div id="disl"></div></div>'+
  '<div class="grp"><h2>Stil de meniu</h2>'+healthChips(HD)+'</div>'+
  '<div class="grp"><h2>Bucătării</h2><div class="chips">'+CUIS.map(function(c){return '<button type="button" class="chip" data-x="cu" data-c="'+c[0]+'" aria-pressed="'+(!!S.cuis[c[0]])+'">'+cuisShort(c[1])+'</button>';}).join('')+'</div><p class="hint">Se aplică prânzurilor și cinelor. Dacă nu alegi nimic, folosim toate. Deserturile apar doar cu „Patiserie”.</p></div>'+
  '<div class="grp"><h2>Magazinul tău</h2><div class="chips">'+STORES.map(function(x){return '<button type="button" class="chip chip-store" data-x="store" data-s="'+x[0]+'" aria-pressed="'+(S.store===x[0]?'true':'false')+'">'+storeLogo(x[0],x[1])+x[1]+'</button>';}).join('')+'</div>'+storeNote(S.store)+(typeof geoHtml==='function'?geoHtml():'')+'<p class="hint">Prețurile sunt reale: Lidl din lista lor zilnică, celelalte magazine din Monitorul Prețurilor (Consiliul Concurenței). Plus ofertele de pe site-urile magazinelor, actualizate zilnic. Unde un produs lipsește, folosim o estimare. Logourile aparțin magazinelor; CosmoBite nu e partener al lor.</p></div>';
}

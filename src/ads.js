/* ===== Reclame cu recompensă (deocamdată reclame DE PROBĂ, până avem contul de reclame) =====
   Reguli: fiecare schimbare de rețetă cere o reclamă; „Refă planul”: prima dată pe zi gratis, apoi o reclamă la fiecare;
   Frigider: deschiderea unei rețete cere o reclamă (rămâne deschisă după); lista de cumpărături: la fiecare a 3-a
   refacere a planului, o reclamă ca să vezi produsele. Abonații Premium nu văd nicio reclamă.
   Active acum doar pe site-ul de test și pentru contul proprietarului, ca vizitatorii reali să nu vadă reclame de probă. */
var AD_KEY='cb-ads',AD_SEC=5;
function adWait(n){var L=(typeof LANG!=='undefined')?LANG:'ro';return (L==='en'?'Wait ':L==='pt'?'Aguarde ':'Așteaptă ')+n+' s';}
function adsOn(){
  try{if(typeof acctSubActive==='function'&&acctSubActive())return false;}catch(e){}
  var c=(typeof acctCfg==='function')?acctCfg():null;
  return !!((c&&c.env==='test')||(typeof ACCT!=='undefined'&&ACCT.planOwner===true));
}
function adToday(){var d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();}
function adSt(){var s=null;try{s=JSON.parse(localStorage.getItem(AD_KEY)||'null');}catch(e){}
  if(!s||s.d!==adToday())s={d:adToday(),regen:0,shopAt:-1,fr:{}};if(!s.fr)s.fr={};return s;}
function adSave(s){try{localStorage.setItem(AD_KEY,JSON.stringify(s));}catch(e){}}

/* fereastra reclamei de probă */
function adShow(label,cb){
  if(!adsOn()){cb();return;}
  var old=document.getElementById('adOv');if(old)old.remove();
  var o=document.createElement('div');o.id='adOv';o.className='adov';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');o.setAttribute('aria-label','Reclamă');
  var prem=(typeof acctSubOn==='function'&&acctSubOn())?'<button type="button" class="adprem" data-ad="prem">Treci la Premium și scapi de reclame</button>':'';
  o.innerHTML='<div class="adbox"><div class="adtag">Reclamă de probă</div><div class="adart"><span class="adlogo">AD</span><b>Aici va apărea reclama</b><small>Reclama reală vine după ce activăm contul de reclame.</small><i class="adbar"><i id="adFill"></i></i></div>'+
    '<p class="adrew">Recompensa: <b>'+label+'</b></p><button type="button" class="btn adgo" id="adGo" disabled>'+adWait(AD_SEC)+'</button>'+prem+'<button type="button" class="adno" data-ad="no">Renunț</button></div>';
  document.body.appendChild(o);
  var left=AD_SEC,go=document.getElementById('adGo'),fill=document.getElementById('adFill');
  requestAnimationFrame(function(){if(fill){fill.style.transition='width '+AD_SEC+'s linear';fill.style.width='100%';}});
  var tm=setInterval(function(){left--;if(left>0){go.textContent=adWait(left);return;}
    clearInterval(tm);go.disabled=false;go.textContent='Primește recompensa';},1000);
  o.addEventListener('click',function(e){
    var t=e.target.closest('#adGo,[data-ad]');if(!t)return;
    if(t.id==='adGo'){if(t.disabled)return;clearInterval(tm);o.remove();cb();return;}
    if(t.dataset.ad==='no'){clearInterval(tm);o.remove();return;}
    if(t.dataset.ad==='prem'){clearInterval(tm);o.remove();if(typeof acctOpen==='function'){ACCT.msg='';acctOpen();}}
  });
}

/* schimbarea rețetei: o reclamă la fiecare schimbare */
function adSwap(fn){adShow('rețeta nouă în plan',fn);}

/* „Refă planul”: prima refacere a zilei e gratis, apoi o reclamă la fiecare */
function adRegen(fn){
  var s=adSt(),run=function(){var s2=adSt();s2.regen++;adSave(s2);fn();};
  if(adsOn()&&s.regen>=1)adShow('planul refăcut',run);else run();
}

/* lista de cumpărături: la fiecare a 3-a refacere, o reclamă ca să vezi produsele */
function adShopLocked(){var s=adSt();return adsOn()&&s.regen>0&&s.regen%3===0&&s.shopAt!==s.regen;}
function adShopHtml(){return '<div class="lockbox adlock"><h3>Lista e gata</h3><p>Ai refăcut planul de mai multe ori azi. Vezi o reclamă scurtă și primești lista completă de cumpărături.</p><button type="button" class="btn" data-ad="shop">Vezi reclama și deschide lista</button></div>';}

/* Frigider: deschiderea unei rețete cere o reclamă; odată deblocată, rămâne deschisă azi */
document.addEventListener('click',function(e){
  var b=e.target.closest&&e.target.closest('[data-ad="shop"]');
  if(b){adShow('lista de cumpărături',function(){var s=adSt();s.shopAt=s.regen;adSave(s);if(typeof renderShop==='function')renderShop();});return;}
  var sm=e.target.closest&&e.target.closest('details.frm>summary');
  if(!sm||!adsOn())return;
  var dt=sm.parentNode,id=dt.getAttribute('data-id')||'';
  if(dt.open)return;
  var s=adSt();if(s.fr[id])return;
  e.preventDefault();
  adShow('ingredientele rețetei',function(){var s2=adSt();s2.fr[id]=1;adSave(s2);dt.open=true;});
},true);
(function(){var en={'Reclamă de probă':'Test ad','Aici va apărea reclama':'The ad will appear here','Reclama reală vine după ce activăm contul de reclame.':'The real ad comes once the ad account is active.','Recompensa:':'Reward:','Primește recompensa':'Get the reward','Treci la Premium și scapi de reclame':'Go Premium and get rid of ads','Renunț':'No thanks','rețeta nouă în plan':'the new recipe in your plan','planul refăcut':'the new plan','lista de cumpărături':'the shopping list','ingredientele rețetei':'the recipe ingredients','Lista e gata':'Your list is ready','Ai refăcut planul de mai multe ori azi. Vezi o reclamă scurtă și primești lista completă de cumpărături.':'You remade the plan several times today. Watch a short ad to get the full shopping list.','Vezi reclama și deschide lista':'Watch the ad and open the list'};
var pt={'Reclamă de probă':'Anúncio de teste','Aici va apărea reclama':'Aqui vai aparecer o anúncio','Reclama reală vine după ce activăm contul de reclame.':'O anúncio real chega quando ativarmos a conta de anúncios.','Recompensa:':'Recompensa:','Primește recompensa':'Receber a recompensa','Treci la Premium și scapi de reclame':'Passe para Premium e livre-se dos anúncios','Renunț':'Não, obrigado','rețeta nouă în plan':'a nova receita no plano','planul refăcut':'o plano refeito','lista de cumpărături':'a lista de compras','ingredientele rețetei':'os ingredientes da receita','Lista e gata':'A lista está pronta','Ai refăcut planul de mai multe ori azi. Vezi o reclamă scurtă și primești lista completă de cumpărături.':'Refez o plano várias vezes hoje. Veja um anúncio curto e receba a lista de compras completa.','Vezi reclama și deschide lista':'Ver o anúncio e abrir a lista'};
function add(){if(typeof EN_UI!=='undefined')Object.keys(en).forEach(function(k){if(!(k in EN_UI))EN_UI[k]=en[k];});if(typeof PT_UI!=='undefined')Object.keys(pt).forEach(function(k){if(!(k in PT_UI))PT_UI[k]=pt[k];});}
add();setTimeout(add,0);setTimeout(add,1500);})();

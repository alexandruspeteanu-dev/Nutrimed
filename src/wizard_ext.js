/* Extensii pentru chestionar: afecțiuni, magazin, căutare alimente, ecranul final */
var healthAsk=false;
WSTEPS.splice(WSTEPS.indexOf('diet')+1,0,'health');
WSTEPS.splice(WSTEPS.indexOf('budget'),0,'store');
WB.health=function(){
  var yes=healthAsk||hcActive().length>0;
  return '<h1 class="wz-h">Ai o afecțiune medicală?</h1><p class="wz-p">Dacă da, adaptăm meniul: mai puțin sodiu, grăsimi saturate sau carbohidrați, după caz.</p>'+
   '<button type="button" class="wz-opt" data-x="hq" data-v="no" aria-pressed="'+(!yes)+'"><span><b>Nu am</b></span><span class="ck" aria-hidden="true"></span></button>'+
   '<button type="button" class="wz-opt" data-x="hq" data-v="yes" aria-pressed="'+yes+'"><span><b>Da, am</b><i>Alegi una sau mai multe</i></span><span class="ck" aria-hidden="true"></span></button>'+
   (yes?'<h2 class="wz-h2">Care?</h2>'+HC.map(function(c){return '<button type="button" class="wz-opt" data-x="hc" data-c="'+c[0]+'" aria-pressed="'+(S.health[c[0]]?'true':'false')+'"><span><b>'+c[1]+'</b><i>'+c[2]+'</i></span><span class="ck" aria-hidden="true"></span></button>';}).join('')+
   '<p class="hint">Pentru alte afecțiuni (rinichi, gută) nu avem reguli. Cere un meniu de la medic sau dietetician. Celiachia se alege la pasul „Cum mănânci?”, ca „Fără gluten”.</p><div class="wz-card"><p class="hint" style="margin:0">'+HDISC+'</p></div>':'');
};
WB.store=function(){
  return '<h1 class="wz-h">Unde faci cumpărăturile?</h1><p class="wz-p">Calculăm planul cu prețurile reale ale magazinului ales, plus ofertele săptămânii acolo unde le avem.</p>'+
   STORES.map(function(x){return '<button type="button" class="wz-opt wz-store" data-x="store" data-s="'+x[0]+'" aria-pressed="'+(S.store===x[0]?'true':'false')+'">'+storeLogo(x[0],x[1])+'<span><b>'+x[1]+'</b><i>'+(x[0]==='lidl'?'Prețuri reale, din lista Lidl':(PRICES&&PRICES.stores&&PRICES.stores[x[0]])?'Prețuri reale, din Monitorul Prețurilor':'Preț estimat, în jur de '+Math.round((x[2]-1)*100)+'% peste Lidl')+'</i></span><span class="ck" aria-hidden="true"></span></button>';}).join('')+storeNote(S.store);
};
(function(){
  var av=WB.avoid;
  WB.avoid=function(){return av().replace(/<input id="wz-find"[^>]*>/,foodSearchHtml('wz'));};
  var fin=WB.final;
  WB.final=function(){
    var extra='<div class="frow" data-i="6"><span class="fk"></span><b>Magazin</b><span>'+storeName()+'</span></div>';
    var a=hActive();if(a.length)extra+='<div class="frow" data-i="7"><span class="fk"></span><b>Afecțiuni</b><span>'+a.map(hName).join(', ')+'</span></div>';
    return fin().replace('</div><p class="hint" id="wz-fm">',extra+'</div><p class="hint" id="wz-fm">');
  };
  var wr=wzRender;
  wzRender=function(k){wr(k);renderFoodChips();};
  var ss=syncSettings;
  syncSettings=function(){ss();syncExtra();};
})();
function syncExtra(){
  if(typeof renderDis==='function')renderDis();
  Array.prototype.forEach.call(document.querySelectorAll('.chip[data-x="cu"]'),function(x){x.setAttribute('aria-pressed',String(!!S.cuis[x.dataset.c]));});
  Array.prototype.forEach.call(document.querySelectorAll('[data-x="hc"]'),function(x){x.setAttribute('aria-pressed',String(!!S.health[x.dataset.c]));});
  Array.prototype.forEach.call(document.querySelectorAll('[data-x="store"]'),function(x){x.setAttribute('aria-pressed',String(S.store===x.dataset.s));});
  Array.prototype.forEach.call(document.querySelectorAll('[data-x="mf"]'),function(x){x.setAttribute('aria-pressed',String(x.dataset.c==='meat'?S.meat!==false:!!S.lightL));});
  renderFoodChips();
}
function inWiz(){return wiz()&&!wiz().hidden;}
function afterChange(){if(inWiz()){wzRender(true);}else{syncSettings();refresh();}}
document.addEventListener('click',function(e){
  var t=e.target.closest('[data-x]');
  if(!t){var b=e.target.closest('.fres');if(!b){Array.prototype.forEach.call(document.querySelectorAll('.fres'),function(x){x.hidden=true;});}return;}
  var a=t.dataset.x;
  if(a==='hc'){S.health[t.dataset.c]=S.health[t.dataset.c]?0:1;if(!S.health[t.dataset.c])delete S.health[t.dataset.c];save();afterChange();}
  else if(a==='hq'){healthAsk=t.dataset.v==='yes';if(!healthAsk)HC.forEach(function(c){delete S.health[c[0]];});save();wzRender(true);}
  else if(a==='hcons'){S.hcons=!S.hcons;save();afterChange();}
  else if(a==='mf'){if(t.dataset.c==='meat')S.meat=S.meat===false;else S.lightL=!S.lightL;save();afterChange();}
  else if(a==='store'){S.store=t.dataset.s;applyStore();save();afterChange();}
  else if(a==='fadd'){foodToggle(t.dataset.k,t.dataset.l);var inp=el(t.dataset.p+'-fs');if(inp)inp.value='';var bx=el(t.dataset.p+'-fr');if(bx){bx.hidden=true;bx.innerHTML='';}if(inWiz()){wzRender(true);}else{syncSettings();refresh();}}
  else if(a==='fdel'){delete S.dislike[t.dataset.k];save();if(inWiz())wzRender(true);else{syncSettings();refresh();}}
});
document.addEventListener('input',function(e){
  var id=e.target.id;if(id==='wz-fs')foodShow('wz',e.target.value);else if(id==='set-fs')foodShow('set',e.target.value);
});
document.addEventListener('keydown',function(e){
  if(e.key!=='Enter')return;var id=e.target.id;if(id!=='wz-fs'&&id!=='set-fs')return;
  e.preventDefault();var p=id.slice(0,id.indexOf('-')),r=foodResults(e.target.value);if(!r.length)return;
  var typed=fnz(e.target.value.trim()),pick=r.filter(function(x){return fnz(x.label)===typed&&x.key.indexOf('f:')!==0;})[0]||r[0];
  foodToggle(pick.key,pick.label);e.target.value='';foodShow(p,'');if(inWiz())wzRender(true);else{syncSettings();refresh();}
});
/* ilustrații pentru ingredientele noi */
Object.assign(VIS,{brocoli:['#3F8F3A','round'],conopida:['#EFE8D0','round'],telina:['#E6DDB4','cube'],vinete:['#6B3F7A','cube'],sfecla:['#8E1B4A','cube'],mazare:['#6DB04A','round'],fasolev:['#4C9A3F','strip'],somon:['#F08A6B','cube'],macrou:['#8B6B4A','cube'],cartofid:['#E58A3A','cube'],ricotta:['#FAF7EC','blob'],iaurtn:['#F6F3EA','blob'],tocpui:['#C98F6B','blob'],chia:['#6D6760','grain'],dovleacs:['#7FA24B','grain'],migdale:['#C9A27A','grain'],lamaie:['#F2D64B','slice','#FAF0A0'],praz:['#8FBF6A','slice','#DDEFC0'],rucola:['#3E8E3E','leaf'],pere:['#D8D98A','cube'],capsuni:['#D83A4A','round']});
/* Bucătării și aparatură: cartonașe care se aprind sau se sting */
WB.taste=function(){
  return '<h1 class="wz-h">Ce bucătării preferi?</h1><p class="wz-p">Atinge bucătăriile care îți plac. Dacă nu alegi niciuna, folosim toate. Deserturile apar doar dacă alegi „Patiserie”.</p>'+cuisGrid()+
   '<div class="wz-card"><p class="hint" style="margin:0">Alese: <b>'+cuisSummary()+'</b></p></div>';
};
WB.equip=function(){
  var on=EQUIP.filter(function(x){return S.equip[x[0]];}).map(function(x){return x[1];});
  return '<h1 class="wz-h">Ce ai în bucătărie?</h1><p class="wz-p">Atinge ce ai. Fiecare rețetă se potrivește cu asta.</p><div class="tg">'+EQUIP.map(function(x){var o=!!S.equip[x[0]];return '<button type="button" class="tile eqt" data-w="eq" data-e="'+x[0]+'" aria-pressed="'+o+'"><span class="ic"><svg viewBox="0 0 48 48" width="46" height="46" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+EQG[x[0]]+'</svg></span><img class="eqc" src="img/eq-'+x[0]+'.webp" alt="" loading="lazy" decoding="async"><img class="eqb" src="img/eq-'+x[0]+'-bw.webp" alt="" loading="lazy" decoding="async"><span class="tl">'+x[1]+'</span><span class="dot" aria-hidden="true"></span></button>';}).join('')+
   '<div class="tile tsum"><span class="tl2">Gătești cu</span><b>'+(on.join(', ')||'—')+'</b></div></div>';
};
document.addEventListener('click',function(e){
  var t=e.target.closest('[data-x="cu"]');if(!t)return;
  var c=t.dataset.c;
  if(S.cuis[c])delete S.cuis[c];else S.cuis[c]=1;
  save();afterChange();
});
(function(){
  var fin2=WB.final;
  WB.final=function(){
    var h=fin2(),x='<div class="frow" data-i="8"><span class="fk"></span><b>Bucătării</b><span>'+cuisSummary()+'</span></div>';
    return h.replace('</div><p class="hint" id="wz-fm">',x+'</div><p class="hint" id="wz-fm">');
  };
  var hq=WB.health;
  WB.health=function(){
    var h=hq(),st='<h2 class="wz-h2">Sau alege un stil de meniu</h2><p class="hint" style="margin-top:0">Nu cere o afecțiune. Poți alege mai multe.</p>'+HD.map(function(c){return '<button type="button" class="wz-opt" data-x="hc" data-c="'+c[0]+'" aria-pressed="'+(S.health[c[0]]?'true':'false')+'"><span><b>'+c[1]+'</b><i>'+c[2]+'</i></span><span class="ck" aria-hidden="true"></span></button>';}).join('');
    var i=h.lastIndexOf('<p class="hint">Pentru alte');
    return i>-1?h.slice(0,i)+st+h.slice(i):h+st;
  };
})();

/* Carne la prânz și cină */
(function(){var o=WB.meals;WB.meals=function(){return o()+'<h2 class="wz-h2">Prânz și cină</h2>'+opt('mf2','data-x="mf" data-c="meat"',S.meat!==false,'Cu carne sau pește','Planul pune la prânz și cină rețete cu carne sau pește. Poți schimba oricând o masă cu orice rețetă dorești, de exemplu ovăz cu iaurt, mere și nuci.');};})();

/* Super Portocala gătește planul la final */
(function(){var f=WB.final;WB.final=function(){return '<div class="wz-masc">'+mascImg('chef','big')+'</div>'+f();};})();

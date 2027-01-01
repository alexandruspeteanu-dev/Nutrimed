/* „Ce gătesc cu ce am?”: alegi ce ai în casă, iar aplicația caută prin toate rețetele pe cele pe care le poți face
   fără să cumperi nimic sau cumpărând cel mult două ingrediente. Totul rulează în browser; alegerea se păstrează local. */
var FR={sel:{},q:'',st:true,built:false};
/* bucăți interschimbabile: dacă ai una, merge oricare */
var FR_EQ=[['pui','pulpe','pulpede','aripi'],['cotlet','ceafa','musch','spata','costite'],['antricot','muschivita'],['rosii','rosiicherry'],['mozzarella','mozzmini'],['paine','paineint','painesecara'],['orez','basmati']];
var FR_STAPLE=['ulei'];
var FR_QUICK=['oua','pui','pulpe','cotlet','tocata','rosii','castraveti','ardei','ceapa','cartofi','morcovi','varza','ciuperci','branzavaci','telemea','cascaval','mozzarella','branzacrema','iaurtg','smantana','lapte','paste','orez','paine','fasole','linte','ton','spanac'];
var FR_ALIAS={'cotlet':'cotlet','cream cheese':'branzacrema','philadelphia':'branzacrema','branza cremoasa':'branzacrema','oua':'oua','ou':'oua','piept':'pui','pulpa':'pulpe','friptura':'cotlet','carne de porc':'cotlet','porc':'cotlet','vita':'antricot','carne tocata':'tocata','cherry':'rosiicherry','rucola':'rucola'};
function frKey(){return KEY+'-fridge';}
function frLoad(){try{var o=JSON.parse(localStorage.getItem(frKey())||'{}');FR.sel={};(o.sel||[]).forEach(function(id){if(ING[id])FR.sel[id]=true;});FR.st=o.st!==false;}catch(e){}}
function frSave(){try{localStorage.setItem(frKey(),JSON.stringify({sel:Object.keys(FR.sel),st:FR.st}));}catch(e){}}
function frNorm(s){return String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ș|ş/g,'s').replace(/ț|ţ/g,'t').trim();}
function frEsc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
function frGroup(id){for(var i=0;i<FR_EQ.length;i++)if(FR_EQ[i].indexOf(id)>-1)return FR_EQ[i];return [id];}
function frHave(id){if(FR.st&&FR_STAPLE.indexOf(id)>-1)return true;return frGroup(id).some(function(x){return FR.sel[x];});}
function frSearch(q){
  var n=frNorm(q);if(!n)return [];
  var out=[],seen={};
  Object.keys(FR_ALIAS).forEach(function(a){if(a.indexOf(n)===0&&ING[FR_ALIAS[a]]&&!seen[FR_ALIAS[a]]){seen[FR_ALIAS[a]]=1;out.push(FR_ALIAS[a]);}});
  var all=Object.keys(ING).filter(function(id){return !seen[id];}).map(function(id){var nm=frNorm(ING[id].n);if(typeof LANG!=='undefined'&&LANG!=='ro'&&typeof tx==='function'){var t2=frNorm(tx(ING[id].n));if(t2.indexOf(n)>-1&&nm.indexOf(n)<0)nm=t2;}var p=nm.indexOf(n);if(p<0){var dd=function(x){return x.replace(/(.)\1+/g,'$1');};p=dd(nm).indexOf(dd(n));}return {id:id,p:p<0?(nm.split(/[\s(]+/).some(function(w){return w.indexOf(n)===0;})?50:-1):(p===0?0:(nm.charAt(p-1)===' '?10:30))};})
    .filter(function(x){return x.p>=0;}).sort(function(a,b){return a.p-b.p||ING[a.id].n.length-ING[b.id].n.length;});
  return out.concat(all.map(function(x){return x.id;})).slice(0,8);
}
function frMatch(){
  var ids=Object.keys(FR.sel);if(!ids.length)return null;
  var ok=typeof allowed==='function'?allowed:function(){return true;};
  var res=RECIPES.map(function(rec){
    var miss=[],used=0;
    rec.ing.forEach(function(x){if(frHave(x.id)){if(FR_STAPLE.indexOf(x.id)<0)used++;}else miss.push(x);});
    var mc=miss.reduce(function(t,x){return t+x.q*upr(x.id);},0);
    return {rec:rec,miss:miss,used:used,mc:mc};
  }).filter(function(r){return r.used>0&&r.miss.length<=2&&ok(r.rec);});
  res.sort(function(a,b){return a.miss.length-b.miss.length||b.used-a.used||a.mc-b.mc||a.rec.min-b.rec.min;});
  return [res.filter(function(r){return !r.miss.length;}).slice(0,15),res.filter(function(r){return r.miss.length===1;}).slice(0,15),res.filter(function(r){return r.miss.length===2;}).slice(0,10)];
}
function frCard(r){
  var rec=r.rec,k=(rec.meals||'l').charAt(0);
  var h='<details class="meal frm" data-id="'+rec.id+'"><summary>'+art(rec,'sm')+'<span class="mt"><span class="mn">'+rec.name+'</span>';
  h+=r.miss.length?'<span class="frmiss"><span>Lipsește:</span> '+r.miss.map(function(x){return '<span class="frx">'+ING[x.id].n+'</span>';}).join(' ')+'</span>':'<span class="frok">Nu cumperi nimic în plus</span>';
  h+='</span><span class="mc"><span class="tmin">'+clockSvg()+rec.min+' min</span>'+(r.miss.length?'+ '+money(r.mc)+' lei':'0 lei')+'</span></summary><div class="mb">'+art(rec,'lg');
  h+=macros(rec,k)+'<h4>Ingrediente pentru o porție</h4><ul class="ing">';
  rec.ing.forEach(function(x){var g=ING[x.id],hv=frHave(x.id);
    h+='<li'+(hv?'':' class="frn"')+'><span>'+g.n+(hv?'<em>din casă</em>':'<em>de cumpărat</em>')+'</span><span>'+houseAmt(x.id,x.q,g.u)+'</span></li>';});
  h+='</ul><h4>Pași</h4><ol class="steps">'+rec.steps.map(function(s){return '<li>'+s+'</li>';}).join('')+'</ol>';
  h+='<div class="mfoot"><span>'+(r.miss.length?'≈ '+money(r.mc)+' lei pentru ce lipsește':'Nu cumperi nimic în plus')+'</span></div></div></details>';
  return h;
}
function frRenderSel(){
  var ids=Object.keys(FR.sel);
  el('frSel').innerHTML=ids.length?ids.map(function(id){return '<button type="button" class="chip frc" data-fr="del" data-i="'+id+'" aria-pressed="true"><span>'+ING[id].n+'</span> <span aria-hidden="true">×</span></button>';}).join('')+'<button type="button" class="chip ghost" data-fr="clear">Șterge tot</button>':'<p class="hint">Încă nu ai adăugat nimic.</p>';
  var qd=el('frQd');if(qd&&!FR.qt)qd.open=ids.length<3;
  var qa=FR_QUICK.filter(function(id){return ING[id]&&!FR.sel[id];}),qs=FR.qall?qa:qa.slice(0,8);
  el('frQuick').innerHTML=qs.map(function(id){return '<button type="button" class="chip" data-fr="add" data-i="'+id+'">+ <span>'+ING[id].n+'</span></button>';}).join('')+
    (qa.length>qs.length?'<button type="button" class="chip dmore" data-fr="qmore">+ încă '+(qa.length-qs.length)+'</button>':'');
}
function frRenderSug(){
  var l=frSearch(FR.q).filter(function(id){return !FR.sel[id];});
  el('frSug').innerHTML=l.map(function(id){return '<button type="button" class="chip" data-fr="add" data-i="'+id+'">+ <span>'+ING[id].n+'</span></button>';}).join('')||(FR.q?'<p class="hint">Nu găsesc ingredientul. Încearcă alt cuvânt.</p>':'');
}
function frRenderRes(){
  var g=frMatch(),h='';
  if(!g){el('frRes').innerHTML='<p class="hint">Adaugă câteva ingrediente ca să vezi rețetele.</p>';return;}
  var T=['Poți găti acum','Îți lipsește un ingredient','Îți lipsesc 2 ingrediente'];
  g.forEach(function(list,i){if(list.length)h+='<h3 class="frh3">'+T[i]+' <small>('+list.length+')</small></h3>'+list.map(frCard).join('');});
  el('frRes').innerHTML=h||'<p class="hint">Nu am găsit rețete cu aceste ingrediente. Mai adaugă câteva.</p>';
}
function frRender(){
  var v=el('v-frigider');if(!v)return;
  if(!FR.built){
    frLoad();
    v.innerHTML='<div class="frbox"><h2>Ce gătesc cu ce am?</h2><p class="hint">Scrie ce ai în frigider și în cămară. Îți arătăm rețetele pe care le poți face fără să cumperi nimic, sau aproape nimic.</p>'
      +'<input id="frQ" type="search" placeholder="Caută un ingredient" aria-label="Caută un ingredient" autocomplete="off">'
      +'<div class="chips" id="frSug"></div><h4>Ce ai în casă</h4><div class="chips" id="frSel"></div>'
      +'<details class="frq" id="frQd"><summary>Sugestii rapide</summary><div class="chips" id="frQuick"></div></details>'
      +'<label class="frst"><input type="checkbox" id="frSt"> <span>Am ulei, sare și condimente de bază</span></label>'
      +'<p class="hint">Ai carne deja gătită, de exemplu friptură sau pui rămas de la masă? Adaug-o la fel și sari peste pasul în care o gătești.</p></div><div id="frRes"></div>';
    el('frSt').checked=FR.st;
    el('frQd').querySelector('summary').addEventListener('click',function(){FR.qt=1;});
    el('frQ').addEventListener('input',function(){FR.q=this.value;frRenderSug();});
    el('frQ').addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();var l=frSearch(FR.q).filter(function(id){return !FR.sel[id];});if(l.length)frAdd(l[0]);}});
    el('frSt').addEventListener('change',function(){FR.st=this.checked;frSave();frRenderRes();});
    v.addEventListener('click',function(e){var t=e.target.closest('[data-fr]');if(!t)return;var a=t.dataset.fr;
      if(a==='qmore'){FR.qall=true;frRenderSel();return;}
      if(a==='add')frAdd(t.dataset.i);
      else if(a==='del'){delete FR.sel[t.dataset.i];frSave();frRenderSel();frRenderSug();frRenderRes();}
      else if(a==='clear'){FR.sel={};frSave();frRenderSel();frRenderSug();frRenderRes();}});
    FR.built=true;
  }
  frRenderSel();frRenderSug();frRenderRes();
}
function frAdd(id){if(!ING[id])return;FR.sel[id]=true;FR.q='';var q=el('frQ');if(q)q.value='';frSave();frRenderSel();frRenderSug();frRenderRes();}
(function(){
  var en={'Frigider':'Fridge','Ce gătesc cu ce am?':'What can I cook with what I have?','Scrie ce ai în frigider și în cămară. Îți arătăm rețetele pe care le poți face fără să cumperi nimic, sau aproape nimic.':'Type what you have in your fridge and pantry. We show you the recipes you can make without buying anything, or almost nothing.',
    'Caută un ingredient':'Search for an ingredient','Ce ai în casă':'What you have at home','Sugestii rapide':'Quick picks','Șterge tot':'Clear all','Încă nu ai adăugat nimic.':'You have not added anything yet.',
    'Am ulei, sare și condimente de bază':'I have oil, salt and basic spices','Ai carne deja gătită, de exemplu friptură sau pui rămas de la masă? Adaug-o la fel și sari peste pasul în care o gătești.':'Have meat that is already cooked, like leftover roast or chicken? Add it the same way and skip the step where you cook it.',
    'Adaugă câteva ingrediente ca să vezi rețetele.':'Add a few ingredients to see the recipes.','Poți găti acum':'You can cook now','Îți lipsește un ingredient':'You are missing one ingredient','Îți lipsesc {n} ingrediente':'You are missing {n} ingredients',
    'Nu am găsit rețete cu aceste ingrediente. Mai adaugă câteva.':'No recipes found with these ingredients. Add a few more.','Nu găsesc ingredientul. Încearcă alt cuvânt.':'I cannot find that ingredient. Try another word.',
    'Nu cumperi nimic în plus':'Nothing extra to buy','Lipsește:':'Missing:','de cumpărat':'to buy','≈ {n} lei pentru ce lipsește':'≈ {n} lei for what is missing','Ingrediente pentru o porție':'Ingredients for one serving','({n})':'({n})','{n} min':'{n} min'};
  var pt={'Frigider':'Geladeira','Ce gătesc cu ce am?':'O que cozinho com o que tenho?','Scrie ce ai în frigider și în cămară. Îți arătăm rețetele pe care le poți face fără să cumperi nimic, sau aproape nimic.':'Escreva o que você tem na geladeira e na despensa. Mostramos as receitas que você pode fazer sem comprar nada, ou quase nada.',
    'Caută un ingredient':'Procure um ingrediente','Ce ai în casă':'O que você tem em casa','Sugestii rapide':'Sugestões rápidas','Șterge tot':'Limpar tudo','Încă nu ai adăugat nimic.':'Você ainda não adicionou nada.',
    'Am ulei, sare și condimente de bază':'Tenho óleo, sal e temperos básicos','Ai carne deja gătită, de exemplu friptură sau pui rămas de la masă? Adaug-o la fel și sari peste pasul în care o gătești.':'Tem carne já cozida, como sobras de assado ou frango? Adicione do mesmo jeito e pule a etapa em que ela é cozida.',
    'Adaugă câteva ingrediente ca să vezi rețetele.':'Adicione alguns ingredientes para ver as receitas.','Poți găti acum':'Você pode cozinhar agora','Îți lipsește un ingredient':'Falta um ingrediente','Îți lipsesc {n} ingrediente':'Faltam {n} ingredientes',
    'Nu am găsit rețete cu aceste ingrediente. Mai adaugă câteva.':'Não encontramos receitas com esses ingredientes. Adicione mais alguns.','Nu găsesc ingredientul. Încearcă alt cuvânt.':'Não encontro esse ingrediente. Tente outra palavra.',
    'Nu cumperi nimic în plus':'Nada extra para comprar','Lipsește:':'Falta:','de cumpărat':'para comprar','≈ {n} lei pentru ce lipsește':'≈ {n} lei pelo que falta','Ingrediente pentru o porție':'Ingredientes para uma porção','({n})':'({n})','{n} min':'{n} min'};
  function add(){var ch=false;if(typeof EN_UI!=='undefined')Object.keys(en).forEach(function(k){if(!(k in EN_UI)){EN_UI[k]=en[k];ch=true;}});if(typeof PT_UI!=='undefined')Object.keys(pt).forEach(function(k){if(!(k in PT_UI)){PT_UI[k]=pt[k];ch=true;}});if(ch&&typeof _dc!=='undefined')_dc={};}
  add();setTimeout(add,0);setTimeout(add,1500);
})();

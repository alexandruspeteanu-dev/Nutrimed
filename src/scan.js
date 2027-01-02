/* SCOS DIN APLICAȚIE (27.12.2026): fișierul nu mai e inclus în build. Ca să-l repui, adaugă scan.js înapoi în lista din tools/build.py și intrarea „Scanează masa” în meniul din cosmo_ui.js. */
/* Scaner de mâncare (DEMO realist): poza e analizată doar în memorie și se aruncă la ieșire.
   Recunoașterea e simulată (alege 3 variante din bibliotecă); porția și felul se pot corecta. */
var SCAN={step:'idle',img:'',cands:[],rec:null,mult:1,q:'',msg:'',busy:0,seed:0};
function scanKey(){return KEY+'-scan';}
function scanToday(){var d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();}
function scanLog(){try{var o=JSON.parse(localStorage.getItem(scanKey())||'{}');return o.d===scanToday()?o.items||[]:[];}catch(e){return [];}}
function scanSave(items){try{localStorage.setItem(scanKey(),JSON.stringify({d:scanToday(),items:items}));}catch(e){}}
function scanGrams(rec){var g=0;rec.ing.forEach(function(x){var u=ING[x.id]&&ING[x.id].u;g+=u==='buc'?x.q*60:x.q;});return Math.max(150,Math.round(g/10)*10);}
function scanMacros(rec,m){var b=baseN(rec),k=b.k*m,p=b.p*m,c=b.c*m;return {k:k,p:p,c:c,f:Math.max(0,(k-4*p-4*c)/9)};}
function scanPool(){return RECIPES.filter(function(r){return !HOL[r.id]&&r.meals&&(r.meals.indexOf('l')>-1||r.meals.indexOf('d')>-1||r.meals.indexOf('b')>-1);});}
function scanFind(q){q=fnz(q||'').trim();if(q.length<2)return [];return smartFind(RECIPES,function(r){return typeof LANG!=='undefined'&&LANG!=='ro'&&typeof tx==='function'?[r.name,tx(r.name)]:r.name;},q,8);}
function scanResHtml(){
  var rs=scanFind(SCAN.q);if(!rs.length)return SCAN.q&&SCAN.q.length>1?'<p class="hint">Nu am găsit nicio masă cu numele ăsta.</p>':'';
  return '<div class="acts" style="flex-direction:column;align-items:stretch">'+rs.map(function(r){return '<button type="button" class="btn ghost" data-x="scanpick" data-id="'+r.id+'" style="text-align:left">'+r.name+'</button>';}).join('')+'</div>';
}
function scanDiscard(){
  if(SCAN.img){try{URL.revokeObjectURL(SCAN.img);}catch(e){}}
  SCAN.img='';SCAN.cands=[];SCAN.rec=null;SCAN.mult=1;SCAN.q='';SCAN.msg='';SCAN.step='idle';SCAN.busy++;
  ['sc-cam','sc-gal'].forEach(function(i){var f=el(i);if(f)try{f.value='';}catch(e){}});
}
function scanOpen(){
  var m=el('scan');if(!m){m=document.createElement('div');m.id='scan';m.className='sheet';m.setAttribute('role','dialog');m.setAttribute('aria-modal','true');m.setAttribute('aria-label','Scanează masa');document.body.appendChild(m);}
  m.hidden=false;scanRender();
}
function scanClose(){scanDiscard();var m=el('scan');if(m){m.hidden=true;m.innerHTML='';}}
function scanSlots(){
  var o=[];if(!plan)return o;
  plan.forEach(function(day,d){MEALS.forEach(function(M){var id=day&&day[M.k];if(id&&RBY[id])o.push({v:d+'|'+M.k,t:'Ziua '+(d+1)+' · '+M.n+' · '+RBY[id].name});});});
  return o;
}
function scanRender(){
  var m=el('scan');if(!m||m.hidden)return;
  var h='<div class="sh-back" data-x="scanx"></div><div class="sh-box" style="overflow-y:auto"><div class="sh-head"><h3>Scanează masa</h3><button type="button" class="x" data-x="scanx" aria-label="Închide">×</button></div>';
  var lab='style="display:inline-flex;align-items:center;justify-content:center;text-align:center"';
  if(SCAN.step==='idle'){
    h+='<p class="hint" style="margin-top:0"><b>Versiune demo.</b> Fotografiezi bolul, farfuria sau caserola. Poza e analizată doar în memorie și se aruncă la ieșire, nu se salvează și nu se trimite nicăieri. Recunoașterea e simulată deocamdată, deci verifici felul și porția.</p>';
    h+='<div class="acts"><label class="btn" for="sc-cam" '+lab+'>Fă o poză</label><label class="btn ghost" for="sc-gal" '+lab+'>Alege din galerie</label></div>';
    h+='<input id="sc-cam" type="file" accept="image/*" capture="environment" hidden><input id="sc-gal" type="file" accept="image/*" hidden>';
  }else if(SCAN.step==='busy'){
    h+=(SCAN.img?'<img src="'+SCAN.img+'" alt="" style="width:100%;max-height:220px;object-fit:cover;border-radius:14px">':'')+'<p class="tot" style="font-size:22px;margin:14px 0 4px">'+(SCAN.msg||'Analizez poza…')+'</p><p class="hint">Câteva secunde.</p>';
  }else if(SCAN.step==='result'&&SCAN.rec){
    var mm=SCAN.mult,mac=scanMacros(SCAN.rec,mm),g=Math.round(scanGrams(SCAN.rec)*mm/10)*10;
    if(SCAN.img)h+='<img src="'+SCAN.img+'" alt="" style="width:100%;max-height:200px;object-fit:cover;border-radius:14px">';
    h+='<p class="hint wn" style="margin-top:10px"><b>Demo:</b> felul recunoscut e o estimare simulată. Verifică-l și corectează-l dacă e nevoie.</p>';
    h+='<div class="grp" style="margin-top:8px"><p class="hint" style="margin:0">Am recunoscut</p><p style="font:700 21px/1.25 var(--display);margin:2px 0 10px">'+SCAN.rec.name+'</p>';
    if(SCAN.cands.length>1){h+='<p class="hint" style="margin:0 0 6px">Poate fi și:</p><div class="chips">'+SCAN.cands.filter(function(r){return r.id!==SCAN.rec.id;}).map(function(r){return '<button type="button" class="chip" data-x="scanpick" data-id="'+r.id+'">'+r.name+'</button>';}).join('')+'</div>';}
    h+='<label class="hint" for="sc-q" style="display:block;margin-top:10px">Nu e asta? Caută felul corect</label><input id="sc-q" type="search" placeholder="de exemplu: shakshuka" value="'+(SCAN.q||'').replace(/"/g,'&quot;')+'" autocomplete="off" style="width:100%;box-sizing:border-box;padding:12px 14px;border:1px solid var(--line);border-radius:12px;background:var(--surface);color:var(--ink);font:inherit"><div id="sc-res">'+scanResHtml()+'</div></div>';
    h+='<div class="grp" style="margin-top:12px"><h2 style="margin:0 0 4px">Porția</h2><p class="hint" style="margin:0 0 6px">Estimare: ≈ '+g+' g. Mută glisorul dacă porția ta e mai mică sau mai mare.</p><input id="sc-m" type="range" min="0.5" max="2" step="0.05" value="'+mm+'" aria-label="Mărimea porției" style="width:100%;accent-color:var(--accent)">';
    h+='<p class="tot" style="margin:8px 0 2px"><span id="sc-k">≈ '+Math.round(mac.k/10)*10+' kcal</span></p><p class="hint" id="sc-mac" style="margin:0">'+Math.round(mac.p)+' g proteine · '+Math.round(mac.c)+' g carbohidrați · '+Math.round(mac.f)+' g lipide</p></div>';
    var sl=scanSlots();
    h+='<div class="grp" style="margin-top:12px"><h2 style="margin:0 0 6px">Ce faci cu masa asta?</h2>';
    h+='<button type="button" class="btn" data-x="scanadd">Adaugă la ziua de azi</button>';
    if(sl.length){h+='<label class="hint" for="sc-slot" style="display:block;margin-top:12px">Sau înlocuiește o masă din meniu</label><select id="sc-slot" style="width:100%;box-sizing:border-box;padding:12px 10px;border:1px solid var(--line);border-radius:12px;background:var(--surface);color:var(--ink);font:inherit">'+sl.map(function(o){return '<option value="'+o.v+'">'+o.t+'</option>';}).join('')+'</select><button type="button" class="btn ghost" data-x="scanrep" style="margin-top:8px">Înlocuiește în meniu</button><p class="hint">În meniu, porția se ajustează după ținta ta de calorii, iar lista de cumpărături se actualizează.</p>';}
    h+='<button type="button" class="btn ghost" data-x="scanagain" style="margin-top:8px">Aruncă poza și scanează alta</button></div>';
  }
  var L=scanLog();
  if(L.length&&SCAN.step!=='busy'){
    var tk=0,tp=0,tc=0,tf=0;
    h+='<div class="grp" style="margin-top:14px"><h2 style="margin:0 0 6px">Mâncat azi</h2><ul class="ing" style="margin:0">'+L.map(function(x,i){tk+=x.k;tp+=x.p;tc+=x.c;tf+=x.f;return '<li><span>'+x.n+'</span><span>'+Math.round(x.k/10)*10+' kcal <button type="button" class="lnk" data-x="scandel" data-i="'+i+'" aria-label="Scoate">×</button></span></li>';}).join('')+'</ul>';
    h+='<p class="tot" style="margin:10px 0 2px">≈ '+Math.round(tk/10)*10+' kcal</p><p class="hint" style="margin:0">'+Math.round(tp)+' g proteine · '+Math.round(tc)+' g carbohidrați · '+Math.round(tf)+' g lipide</p></div>';
  }
  h+='</div>';
  m.innerHTML=h;
}
function scanSeed(url,f,cb){
  var im=new Image();
  im.onload=function(){
    var s=f.size+f.name.length;
    try{var c=document.createElement('canvas');c.width=c.height=8;var x=c.getContext('2d');x.drawImage(im,0,0,8,8);var d=x.getImageData(0,0,8,8).data;for(var i=0;i<d.length;i+=4)s+=d[i]*3+d[i+1]*5+d[i+2]*7;c.width=c.height=0;}catch(e){}
    cb(s);
  };
  im.onerror=function(){cb(f.size);};
  im.src=url;
}
function scanFile(f){
  if(!f)return;
  scanDiscard();
  SCAN.img=URL.createObjectURL(f);SCAN.step='busy';SCAN.msg='Recunosc alimentele…';var tok=++SCAN.busy;scanRender();
  scanSeed(SCAN.img,f,function(seed){
    setTimeout(function(){if(SCAN.busy!==tok)return;SCAN.msg='Estimez porția…';scanRender();},900);
    setTimeout(function(){
      if(SCAN.busy!==tok)return;
      var P=scanPool(),a=Math.abs(seed)%P.length,c=[P[a],P[(a*7+13)%P.length],P[(a*13+29)%P.length]];
      SCAN.cands=c;SCAN.rec=c[0];SCAN.mult=1;SCAN.step='result';scanRender();
    },1800);
  });
}
document.addEventListener('click',function(e){
  var t=e.target.closest('[data-x]');if(!t)return;var a=t.dataset.x;
  if(a==='scan'){scanOpen();}
  else if(a==='scanx'){scanClose();}
  else if(a==='scanagain'){scanDiscard();scanRender();}
  else if(a==='scanpick'){SCAN.rec=RBY[t.dataset.id]||SCAN.rec;SCAN.mult=1;SCAN.q='';scanRender();}
  else if(a==='scanadd'&&SCAN.rec){var mm=scanMacros(SCAN.rec,SCAN.mult),L=scanLog();L.push({n:SCAN.rec.name,k:mm.k,p:mm.p,c:mm.c,f:mm.f});scanSave(L);scanDiscard();scanRender();toast('Adăugat la ziua de azi');}
  else if(a==='scanrep'&&SCAN.rec){
    var sv=el('sc-slot');if(!sv||!plan)return;var pr=sv.value.split('|'),d=parseInt(pr[0],10),k=pr[1];
    if(!plan[d])return;
    plan[d][k]=SCAN.rec.id;locks[d+'-'+k]=SCAN.rec.id;save();refresh();scanDiscard();scanClose();toast('Masa a fost înlocuită în meniu');
  }
  else if(a==='scandel'){var L2=scanLog();L2.splice(parseInt(t.dataset.i,10),1);scanSave(L2);scanRender();}
});
document.addEventListener('change',function(e){
  var t=e.target;if(t&&(t.id==='sc-cam'||t.id==='sc-gal')&&t.files&&t.files[0])scanFile(t.files[0]);
});
document.addEventListener('input',function(e){
  var t=e.target;if(!t)return;
  if(t.id==='sc-q'){SCAN.q=t.value;var r=el('sc-res');if(r)r.innerHTML=scanResHtml();}
  else if(t.id==='sc-m'&&SCAN.rec){SCAN.mult=parseFloat(t.value)||1;var mac=scanMacros(SCAN.rec,SCAN.mult),k=el('sc-k'),o=el('sc-mac');if(k)k.textContent='≈ '+Math.round(mac.k/10)*10+' kcal';if(o)o.textContent=Math.round(mac.p)+' g proteine · '+Math.round(mac.c)+' g carbohidrați · '+Math.round(mac.f)+' g lipide';}
});

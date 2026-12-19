/* Scaner de mâncare (DEMO): poza rămâne în telefon, estimarea e simulată, felul se alege din listă */
var SCAN={img:'',rec:null,mult:1,q:'',msg:''};
function scanKey(){return KEY+'-scan';}
function scanToday(){var d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();}
function scanLog(){try{var o=JSON.parse(localStorage.getItem(scanKey())||'{}');return o.d===scanToday()?o.items||[]:[];}catch(e){return [];}}
function scanSave(items){try{localStorage.setItem(scanKey(),JSON.stringify({d:scanToday(),items:items}));}catch(e){}}
function scanMacros(rec,m){var b=baseN(rec),k=b.k*m,p=b.p*m,c=b.c*m;return {k:k,p:p,c:c,f:Math.max(0,(k-4*p-4*c)/9)};}
function scanPool(){return RECIPES.filter(function(r){return !HOL[r.id]&&r.meals&&(r.meals.indexOf('l')>-1||r.meals.indexOf('d')>-1||r.meals.indexOf('b')>-1);});}
function scanPick(seed){var P=scanPool();return P[Math.abs(seed)%P.length];}
function scanFind(q){
  q=fnz(q||'').trim();if(q.length<2)return [];
  return RECIPES.filter(function(r){return fnz(r.name).indexOf(q)>-1;}).slice(0,8);
}
function scanResHtml(){
  var rs=scanFind(SCAN.q);if(!rs.length)return SCAN.q&&SCAN.q.length>1?'<p class="hint">Nu am găsit nicio masă cu numele ăsta.</p>':'';
  return '<div class="acts" style="flex-direction:column;align-items:stretch">'+rs.map(function(r){return '<button type="button" class="btn ghost" data-x="scanpick" data-id="'+r.id+'" style="text-align:left">'+r.name+'</button>';}).join('')+'</div>';
}
function scanOpen(){
  var m=el('scan');if(!m){m=document.createElement('div');m.id='scan';m.className='sheet';m.setAttribute('role','dialog');m.setAttribute('aria-modal','true');m.setAttribute('aria-label','Scanează masa');document.body.appendChild(m);}
  m.hidden=false;scanRender();
}
function scanClose(){var m=el('scan');if(m)m.hidden=true;}
function scanRender(){
  var m=el('scan');if(!m||m.hidden)return;
  var h='<div class="sh-back" data-x="scanx"></div><div class="sh-box" style="overflow-y:auto"><div class="sh-head"><h3>Scanează masa</h3><button type="button" class="x" data-x="scanx" aria-label="Închide">×</button></div>';
  h+='<p class="hint" style="margin-top:0"><b>Versiune demo.</b> Recunoașterea automată din poză nu e activă încă. Poza rămâne în telefonul tău și nu se trimite nicăieri. Alegi tu felul de mâncare, iar aplicația calculează caloriile.</p>';
  h+='<div class="acts"><label class="btn" for="sc-cam" style="display:inline-flex;align-items:center;justify-content:center;text-align:center">Fă o poză</label><label class="btn ghost" for="sc-gal" style="display:inline-flex;align-items:center;justify-content:center;text-align:center">Alege din galerie</label></div>';
  h+='<input id="sc-cam" type="file" accept="image/*" capture="environment" hidden><input id="sc-gal" type="file" accept="image/*" hidden>';
  if(SCAN.img)h+='<img src="'+SCAN.img+'" alt="" style="width:100%;max-height:240px;object-fit:cover;border-radius:14px;margin-top:10px">';
  if(SCAN.msg)h+='<p class="hint wn">'+SCAN.msg+'</p>';
  h+='<label class="hint" for="sc-q" style="display:block;margin-top:12px">Caută felul de mâncare</label><input id="sc-q" type="search" class="inp" placeholder="de exemplu: shakshuka" value="'+(SCAN.q||'').replace(/"/g,'&quot;')+'" autocomplete="off" style="width:100%;box-sizing:border-box;padding:12px 14px;border:1px solid var(--line);border-radius:12px;background:var(--surface);color:var(--ink);font:inherit"><div id="sc-res">'+scanResHtml()+'</div>';
  if(SCAN.rec){
    var mm=scanMacros(SCAN.rec,SCAN.mult);
    h+='<div class="grp" style="margin-top:14px"><h2 style="margin:0 0 6px">'+SCAN.rec.name+'</h2>';
    h+='<div class="chips">'+[0.5,0.75,1,1.5,2].map(function(x){return '<button type="button" class="chip" data-x="scanmult" data-v="'+x+'" aria-pressed="'+(SCAN.mult===x?'true':'false')+'">'+String(x).replace('.',',')+'×</button>';}).join('')+'</div>';
    h+='<p class="tot" style="margin:10px 0 2px">≈ '+Math.round(mm.k/10)*10+' kcal</p><p class="hint" style="margin:0">'+Math.round(mm.p)+' g proteine · '+Math.round(mm.c)+' g carbohidrați · '+Math.round(mm.f)+' g lipide</p>';
    h+='<p class="hint">Valori orientative, pentru o porție obișnuită înmulțită cu mărimea aleasă.</p>';
    h+='<button type="button" class="btn" data-x="scanadd">Adaugă la ziua de azi</button></div>';
  }
  var L=scanLog();
  if(L.length){
    var tk=0,tp=0,tc=0,tf=0;
    h+='<div class="grp" style="margin-top:14px"><h2 style="margin:0 0 6px">Mâncat azi</h2><ul class="ing" style="margin:0">'+L.map(function(x,i){tk+=x.k;tp+=x.p;tc+=x.c;tf+=x.f;return '<li><span>'+x.n+'</span><span>'+Math.round(x.k/10)*10+' kcal <button type="button" class="lnk" data-x="scandel" data-i="'+i+'" aria-label="Scoate">×</button></span></li>';}).join('')+'</ul>';
    h+='<p class="tot" style="margin:10px 0 2px">≈ '+Math.round(tk/10)*10+' kcal</p><p class="hint" style="margin:0">'+Math.round(tp)+' g proteine · '+Math.round(tc)+' g carbohidrați · '+Math.round(tf)+' g lipide</p></div>';
  }
  h+='</div>';
  m.innerHTML=h;
}
function scanFile(f){
  if(!f)return;
  if(SCAN.img&&SCAN.img.indexOf('blob:')===0){try{URL.revokeObjectURL(SCAN.img);}catch(e){}}
  SCAN.img=URL.createObjectURL(f);
  SCAN.rec=scanPick(f.size+f.name.length);SCAN.mult=1;
  SCAN.msg='Demo: am ales un fel la întâmplare. Caută mai jos felul corect.';
  scanRender();
}
document.addEventListener('click',function(e){
  var t=e.target.closest('[data-x]');if(!t)return;var a=t.dataset.x;
  if(a==='scan'){scanOpen();}
  else if(a==='scanx'){scanClose();}
  else if(a==='scanpick'){SCAN.rec=RBY[t.dataset.id]||null;SCAN.mult=1;SCAN.q='';SCAN.msg='';scanRender();}
  else if(a==='scanmult'){SCAN.mult=parseFloat(t.dataset.v)||1;scanRender();}
  else if(a==='scanadd'&&SCAN.rec){var mm=scanMacros(SCAN.rec,SCAN.mult),L=scanLog();L.push({n:SCAN.rec.name,k:mm.k,p:mm.p,c:mm.c,f:mm.f});scanSave(L);SCAN.rec=null;SCAN.img='';SCAN.msg='';scanRender();toast('Adăugat la ziua de azi');}
  else if(a==='scandel'){var L2=scanLog();L2.splice(parseInt(t.dataset.i,10),1);scanSave(L2);scanRender();}
});
document.addEventListener('change',function(e){
  var t=e.target;if(t&&(t.id==='sc-cam'||t.id==='sc-gal')&&t.files&&t.files[0])scanFile(t.files[0]);
});
document.addEventListener('input',function(e){
  var t=e.target;if(t&&t.id==='sc-q'){SCAN.q=t.value;var r=el('sc-res');if(r)r.innerHTML=scanResHtml();}
});

/* Pagini legale în aplicație: Termeni și condiții, Confidențialitate. Textele vin din src/legal_text.js (generat). */
function legalT(){return LEGAL[LANG]||LEGAL.ro;}
/* Mențiunile scurte (neafiliere, prețuri, nutriție) se traduc prin dicționarul obișnuit */
setTimeout(function(){if(typeof EN_UI!=='undefined')EN_UI['Urmărește-ne']='Follow us';if(typeof PT_UI!=='undefined')PT_UI['Urmărește-ne']='Siga-nos';['brand','price','med','title_priv','title_terms'].forEach(function(k){
  if(typeof EN_UI!=='undefined')EN_UI[LEGAL.ro[k]]=LEGAL.en[k];if(typeof PT_UI!=='undefined')PT_UI[LEGAL.ro[k]]=LEGAL.pt[k];});if(typeof trTree==='function'&&LANG!=='ro')trTree(document.body);},0);
var LEGAL_OPEN=null;
function legalOpen(kind){
  var m=el('priv');if(!m){m=document.createElement('div');m.id='priv';m.className='sheet';m.setAttribute('role','dialog');m.setAttribute('aria-modal','true');document.body.appendChild(m);}
  var t=legalT(),title=t['title_'+kind];LEGAL_OPEN=kind;
  m.setAttribute('aria-label',title);
  m.innerHTML='<div class="sh-back" data-x="privx"></div><div class="sh-box"><div class="sh-head pv"><h3>'+title+'</h3><button type="button" class="x" data-x="privx" aria-label="×">×</button></div>'+
    '<div class="pv lg" lang="'+(LANG==='pt'?'pt-BR':LANG)+'">'+t[kind]+'<p class="lg-d">'+t.brand+'</p><p class="lg-d"><button type="button" class="lnk" data-x="'+(kind==='priv'?'terms':'priv')+'">'+t[kind==='priv'?'title_terms':'title_priv']+'</button></p></div></div>';
  m.hidden=false;var b=m.querySelector('.sh-box');if(b)b.scrollTop=0;
}
function legalRefresh(){var m=el('priv');if(m&&!m.hidden&&LEGAL_OPEN)legalOpen(LEGAL_OPEN);}
function legalLinks(){return '<button type="button" class="lnk" data-x="terms">Termeni și condiții</button> · <button type="button" class="lnk" data-x="priv">Politica de confidențialitate</button>';}
function salBadge(){return '<a class="sal" href="https://reclamatiisal.anpc.ro/" target="_blank" rel="noopener" aria-label="ANPC – Soluționarea alternativă a litigiilor"><img src="img/anpc-sal.png" width="201" height="50" alt="ANPC – Soluționarea alternativă a litigiilor"></a>';}
function legalFoot(){var r=LEGAL.ro;return '<div class="lg-foot"><p>'+r.brand+'</p><p>'+r.price+'</p><p>'+r.med+'</p><p>'+legalLinks()+' · <a class="lnk" href="/retete">Rețete ieftine</a></p>'+SOCIAL_HTML+'<p>'+salBadge()+'</p></div>';}
/* Informare la prima vizită: doar stocare strict necesară, fără cookie-uri de reclamă sau analiză */
function ckShow(){
  try{if(localStorage.getItem('cb-ck'))return;}catch(e){return;}
  if(el('ckbar'))return;
  var d=document.createElement('div');d.id='ckbar';d.setAttribute('role','region');d.setAttribute('aria-label','Informare despre stocare');
  d.innerHTML='<p>Folosim doar stocarea din browser necesară ca aplicația să funcționeze (limba, planul, contul). Nu folosim cookie-uri de reclamă sau de analiză.</p><div><button type="button" class="lnk" data-x="priv">Detalii</button><button type="button" class="btn" data-x="ckok">Am înțeles</button></div>';
  document.body.appendChild(d);
}
document.addEventListener('click',function(e){
  var t=e.target.closest&&e.target.closest('[data-x]');if(!t)return;
  var x=t.dataset.x;
  if(x==='priv'||x==='terms'){e.preventDefault();legalOpen(x);}
  else if(x==='privx'){var m=el('priv');if(m)m.hidden=true;LEGAL_OPEN=null;}
  else if(x==='ckok'){try{localStorage.setItem('cb-ck','1');}catch(er){}var b=el('ckbar');if(b)b.remove();}
});
setTimeout(ckShow,1500);

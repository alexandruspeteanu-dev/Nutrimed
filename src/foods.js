/* Căutare în orice aliment (pentru „Ce nu vrei să vezi niciodată”) */
var FOODVOC=('Agrișe,Alune de pădure,Alune de pământ,Ananas,Anghinare,Ansoa,Ardei iute,Ardei kapia,Avocado,Banane,Bacon,Bame,Bere,Busuioc,Brânză cu mucegai,Brânză de burduf,Brânză feta,Brânză topită,Broccoli,Bulgur,Cacao,Caise,Caju,Cartofi dulci,Cașcaval,Castraveți murați,Cătină,Cârnați,Chimen,Ciuperci,Ciocolată,Cocos,Conopidă,Coriandru,Creveți,Crap,Curcan,Curmale,Dovleac,Fasole boabe,Fasole verde,Ficat,Ficat de pui,Fistic,Gutui,Hamsii,Hering,Hrișcă,Iahnie,Icre,Inimi de pui,Iaurt,Kefir,Kiwi,Lămâie,Lapte,Lapte de capră,Lapte de cocos,Leuștean,Lime,Linte,Mac,Macrou,Mandarine,Mango,Maioneză,Mazăre,Mălai,Măsline,Mămăligă,Mei,Miere,Migdale,Mere,Mușchi de porc,Murături,Mustar,Năut,Nectarine,Nuci,Oțet,Orez,Ouă,Ovăz,Paprika,Paste,Pătrunjel,Pepene galben,Pepene verde,Pere,Pește,Pește afumat,Piersici,Pipote,Porumb,Praz,Prune,Pui,Quinoa,Ridichi,Roșii,Rucola,Salam,Salată verde,Sardine,Sfeclă roșie,Slănină,Smântână,Somon,Spanac,Stridii,Struguri,Suncă,Susan,Șampinioane,Șobolani,Telemea,Țelină,Tofu,Tonul,Ton,Trandafir,Turmeric,Unt,Usturoi,Vinete,Vită,Varză,Varză murată,Varză de Bruxelles,Zacuscă,Zahăr,Zmeură,Afine,Căpșuni,Ghimbir,Dovlecei,Ceapă,Ceapă verde,Morcovi,Cartofi,Pâine,Pâine integrală,Porc,Carne de porc,Carne de vită,Carne de pui,Carne tocată,Cârnăciori,Mici,Pastramă,Ciolan,Ciorbă,Supă,Aluat,Brânză de vaci,Urdă,Ricotta,Mozzarella,Parmezan,Smochine,Stafide,Semințe de dovleac,Semințe de floarea soarelui,Semințe de chia,Semințe de in,Fructe de mare,Calamar,Midii,Păstrăv,Biban,Somn,Șalău,Ciuperci pleurotus,Anason,Scorțișoară,Cimbru,Oregano,Rozmarin,Ardei gras,Ardei capia,Sparanghel,Spanac,Gogoșari,Gulie,Păstârnac,Dovleac copt,Napi,Cicoare,Andive,Fenicul').split(',');
function fesc(x){return String(x).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function fnz(s){return String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'');}
function dislikeHit(rec){
  var ks=Object.keys(S.dislike).filter(function(k){return k.indexOf('f:')===0;});
  if(!ks.length)return false;
  var nm=fnz(rec.name),ings=rec.ing.map(function(x){return fnz(ING[x.id].n);});
  return ks.some(function(k){var kw=k.slice(2);return nm.indexOf(kw)>-1||ings.some(function(n){return n.indexOf(kw)>-1;});});
}
function foodResults(q){
  var n=fnz(q.trim()),out=[],seen={};
  if(n.length<2)return out;
  smartFind(Object.keys(ING).filter(function(id){return id!=='ulei';}),smartIngName,q,9).forEach(function(id){out.push({key:id,label:ING[id].n});seen[fnz(ING[id].n)]=1;});
  var SW=smartWords(q);
  FOODVOC.forEach(function(v){
    var vn=fnz(v);if(smartScore(v,SW)<0||seen[vn]||out.length>=9)return;
    var dup=Object.keys(ING).some(function(id){var g=fnz(ING[id].n);return g.indexOf(vn)>-1||vn.indexOf(g)>-1;});
    if(dup&&out.some(function(o){return ING[o.key]&&(fnz(ING[o.key].n).indexOf(vn)>-1||vn.indexOf(fnz(ING[o.key].n))>-1);}))return;
    seen[vn]=1;out.push({key:'f:'+vn,label:v});
  });
  if(!out.some(function(o){return fnz(o.label)===n;})){var lab=q.trim().charAt(0).toUpperCase()+q.trim().slice(1);out.push({key:'f:'+n,label:lab});}
  return out;
}
function foodSearchHtml(p){
  return '<div class="fs"><input id="'+p+'-fs" class="wz-find" type="search" placeholder="Caută orice aliment, de exemplu țelină" autocomplete="off" aria-label="Caută un aliment" enterkeyhint="search"><div class="fres" id="'+p+'-fr" hidden></div><div class="chips fchips" id="'+p+'-fc"></div></div>';
}
function dislikeLabel(k){return ING[k]?ING[k].n:S.dislike[k];}
function renderFoodChips(){
  ['wz','set'].forEach(function(p){
    var c=el(p+'-fc');if(!c)return;
    var ks=Object.keys(S.dislike).filter(function(k){return k.indexOf('f:')===0;});
    c.innerHTML=ks.map(function(k){return '<button type="button" class="chip on" data-x="fdel" data-k="'+fesc(k)+'" aria-label="Scoate '+fesc(S.dislike[k])+'">'+fesc(S.dislike[k])+' ✕</button>';}).join('');
  });
  var n=Object.keys(S.dislike).length,dn=el('wz-dn');if(dn)dn.textContent=n?n+' excluse':'Nimic exclus încă';
}
function foodShow(p,q){
  var box=el(p+'-fr');if(!box)return;
  var res=q.trim().length>=2?foodResults(q):[];
  if(!res.length){box.hidden=true;box.innerHTML='';return;}
  box.hidden=false;
  box.innerHTML=res.map(function(r){var on=!!S.dislike[r.key];return '<button type="button" class="fr" data-x="fadd" data-p="'+p+'" data-k="'+fesc(r.key)+'" data-l="'+fesc(r.label)+'">'+fesc(r.label)+(on?'<i>exclus ✓</i>':ING[r.key]?'':'<i>adaugă</i>')+'</button>';}).join('');
}
function foodToggle(key,label){
  if(S.dislike[key])delete S.dislike[key];else S.dislike[key]=ING[key]?true:label;
  save();
}

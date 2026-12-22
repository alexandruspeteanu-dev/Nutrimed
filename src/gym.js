/* Sală: mese și gustări în plus, shake de proteine, plafon de lipide, plafoane zilnice pe ingrediente, mese adăugate automat. */
I('whey','Pudră proteică (whey)','g',140,'dairy',CM,'e',380,75,8);
ING.whey.li=6;
PK.whey=[1000,365];
if(typeof NUT!=='undefined')NUT.whey=[150,3,0,5];
RBY.shake={id:'shake',name:'Shake de proteine',meals:'p',min:2,ing:[{id:'whey',q:30}],
  steps:['Pune pudra în shaker cu 300 ml apă rece.','Agită 20 de secunde și bea-l după antrenament sau între mese.']};
function shakeSync(){
  var q=S.whey||0,r=RBY.shake;
  if(r.ing[0].q===q)return;
  r.ing[0].q=q;delete BN.shake;
  Object.keys(NC).forEach(function(k){if(k.indexOf('shake|')===0)delete NC[k];});
}
var SHK={key:'',on:false,k:0};
function shakeMemo(){
  var key=(S.whey||0)+'|'+(S.restr.lact||S.restr.vegan?1:0)+(S.dislike.whey?1:0);
  if(SHK.key!==key){shakeSync();SHK.key=key;SHK.on=S.whey>0&&allowed(RBY.shake);SHK.k=SHK.on?baseN(RBY.shake).k:0;}
  return SHK;
}
function shakeOn(){return shakeMemo().on;}
function shakeK(){return shakeMemo().k;}
function gymMode(){return !!S.gym||S.prof.goal==='masa';}

/* Mese principale și gustări, în ordinea în care le pornim */
var MAINS=['l','d','b','e','f'],SNACKS=['s','t','u'];
function mainsN(){return MAINS.filter(function(k){return S.meals[k];}).length;}
function snacksN(){return SNACKS.filter(function(k){return S.meals[k];}).length;}
function setMains(n){MAINS.forEach(function(k,i){S.meals[k]=i<n;delete S.autoM[k];if(i<n)delete S.noAuto[k];else S.noAuto[k]=1;});}
function setSnacks(n){SNACKS.forEach(function(k,i){S.meals[k]=i<n;delete S.autoM[k];if(i<n)delete S.noAuto[k];else S.noAuto[k]=1;});}
function mealToggle(k){
  S.meals[k]=!S.meals[k];
  if(S.meals[k])delete S.noAuto[k];else if(S.autoM[k]){delete S.autoM[k];S.noAuto[k]=1;}
}

/* Dacă ținta de calorii ar umfla porțiile, adăugăm o masă în loc să mărim porția */
var TYPK={};
function typK(k){
  var key=k+'|'+JSON.stringify(S.restr)+Object.keys(S.dislike).length;
  if(TYPK[key])return TYPK[key];
  var a=poolFor(k).map(function(r){return baseN(r).k;}).filter(function(x){return x>0;}).sort(function(x,y){return x-y;});
  return (TYPK[key]=a.length?a[Math.floor(a.length/2)]:400);
}
function projScale(){
  var sel=selMeals(),tot=sel.reduce(function(a,m){return a+KSH[m.k];},0),avail=Math.max(S.kcal*0.5,S.kcal-shakeK()),mx=0;
  if(!tot)return 9;
  sel.forEach(function(m){var sc=avail*KSH[m.k]/tot/typK(m.k);if(sc>mx)mx=sc;});
  return mx;
}
function autoMeals(){
  if(!S.autoM)S.autoM={};if(!S.noAuto)S.noAuto={};
  Object.keys(S.autoM).forEach(function(k){S.meals[k]=false;});S.autoM={};
  if(!S.kcal||!selMeals().length)return;
  var order=gymMode()?['s','t','e','u','f']:['s','t','e','u'],i;
  for(i=0;i<5&&projScale()>1.3;i++){
    var k=order.filter(function(x){return !S.meals[x]&&!S.noAuto[x]&&(x!=='t'||S.meals.s)&&(x!=='u'||S.meals.t)&&(x!=='f'||S.meals.e);})[0];
    if(!k)break;
    S.meals[k]=true;S.autoM[k]=1;
  }
}
function autoNote(){
  var ks=MEALS.filter(function(m){return S.autoM&&S.autoM[m.k]&&S.meals[m.k];});
  if(!ks.length)return '';
  return '<div class="note"><span>Ca să nu-ți măresc exagerat porțiile, am adăugat automat mese în plan:</span> '+ks.map(function(m){return '<b>'+m.n+'</b>';}).join(', ')+'. <span>Le poți scoate din Setări.</span></div>';
}

/* Plafoane pe zi, de persoană: nimeni nu mănâncă 500 g de iaurt într-o zi */
var CAPG=[[['iaurtg','iaurtn'],300],[['branzavaci','cottage','ricotta'],250],[['telemea','feta','cascaval','mozzarella','parmezan'],120],
  [['nuci','migdale','untarahide','chia','dovleacs','semdovleac','floarea','seminteinul'],60],[['oua'],5],[['lapte'],500]];
function dayAmt(day){
  var a={},k,rec,sc;
  for(k in day){if(!day[k]||k==='p')continue;rec=RBY[day[k]];if(!rec)continue;sc=slotScale(rec,k);
    rec.ing.forEach(function(x){a[x.id]=(a[x.id]||0)+x.q*sc;});}
  return a;
}
var CAPI={};CAPG.forEach(function(g,i){g[0].forEach(function(id){CAPI[id]=i;});});
function capVec(rec,k){
  var sc=slotScale(rec,k),key='_cv'+sc,v=rec[key];if(v)return v;
  v=[];CAPG.forEach(function(){v.push(0);});var any=false;
  rec.ing.forEach(function(x){var i=CAPI[x.id];if(i!==undefined){v[i]+=x.q*sc;any=true;}});
  return (rec[key]=any?v:0);
}
function capPen(day){
  var t=null,k,v,i,pen=0;
  for(k in day){if(!day[k]||k==='p')continue;v=capVec(RBY[day[k]],k);if(!v)continue;if(!t)t=v.slice();else for(i=0;i<v.length;i++)t[i]+=v[i];}
  if(!t)return 0;
  for(i=0;i<t.length;i++)if(t[i]>CAPG[i][1]*1.001)pen+=60+(t[i]-CAPG[i][1])/CAPG[i][1]*300;
  return pen;
}
function capOver(day){
  var a=dayAmt(day),o=[];
  CAPG.forEach(function(g){var t=0;g[0].forEach(function(id){t+=a[id]||0;});if(t>g[1]*1.001)o.push([g[0][0],t,g[1]]);});
  return o;
}
/* Același aliment principal (carne, pește, ouă, iaurt, brânză) cel mult o dată pe zi */
var DUPI={};'iaurtg iaurtn branzavaci cottage ricotta telemea feta cascaval mozzarella parmezan oua'.split(' ').forEach(function(id){DUPI[id]=1;});
Object.keys(PGM).forEach(function(id){DUPI[id]=1;});
function dupIds(rec){if(rec._du)return rec._du;var o=[];rec.ing.forEach(function(x){var id=x.id;if(DUPI[id]){var g=PGM[id]||id;if(o.indexOf(g)<0)o.push(g);}});return (rec._du=o);}
function dupPen(day){
  var seen={},pen=0,k;
  for(k in day){if(!day[k]||k==='p')continue;dupIds(RBY[day[k]]).forEach(function(g){if(seen[g])pen+=400;seen[g]=1;});}
  return pen;
}
function dayF(day){var f=0,k;for(k in day)if(day[k])f+=nutr(RBY[day[k]],k).f;return f;}
function dayK(day){var t=0,k;for(k in day)if(day[k])t+=nutr(RBY[day[k]],k).k;return t;}
function dayP(day){var t=0,k;for(k in day)if(day[k])t+=nutr(RBY[day[k]],k).p;return t;}
function dayBad(day){
  var b=capPen(day)+dupPen(day);
  if(S.fat){var f=dayF(day);if(f>S.fat)b+=200+(f-S.fat)*100;}
  return b;
}
/* După optimizare: repară zilele care trec de lipide sau de plafoane, schimbând câte o masă */
function fixDays(p,lk){
  if(!p)return p;
  p.forEach(function(day,d){
    var it,inDay;
    for(it=0;it<10;it++){
      var cur=dayBad(day);if(cur<=0)break;
      var k0=dayK(day),p0=dayP(day),best=null,bs=cur,k;
      for(k in day){
        if(k==='p'||!day[k]||(lk&&lk[d+'-'+k]))continue;
        var old=day[k],pool=poolFor(k,d),fo=nutr(RBY[old],k).f,fatOver=S.fat&&dayF(day)>S.fat,capBad=capPen(day)>0;
        if(fatOver&&!capBad)pool=pool.filter(function(r){return nutr(r,k).f<fo;});
        if(pool.length>120)pool=pool.slice().sort(function(a,b){return nutr(a,k).f-nutr(b,k).f;}).slice(0,120);
        inDay={};for(var z in day)if(day[z]&&z!==k)inDay[day[z]]=1;
        for(var i=0;i<pool.length;i++){
          var c=pool[i].id;if(c===old||inDay[c])continue;
          day[k]=c;
          var sc=dayBad(day);
          if(S.kcal)sc+=Math.abs(dayK(day)-S.kcal)/S.kcal*40;else sc+=Math.max(0,k0-dayK(day))/100;
          if(S.prot)sc+=Math.max(0,S.prot-dayP(day))*0.5;else sc+=Math.max(0,p0-dayP(day))*0.2;
          sc+=pcost(pool[i],k)*PF()*0.3;
          if(sc<bs){bs=sc;best=[k,c];}
        }
        day[k]=old;
      }
      if(!best)break;
      day[best[0]]=best[1];
    }
  });
  return p;
}
/* Gustare adăugată la cerere: nu trece de lipide și de plafoane */
function addSnackTo(day){
  var kk=SNACKS.filter(function(k){return !day[k];})[0];if(!kk)return '';
  var need=S.kcal-dayK(day),inDay={},z;for(z in day)if(day[z])inDay[day[z]]=1;
  var pl=poolFor(kk).filter(function(r){if(inDay[r.id])return false;day[kk]=r.id;var ok=dayBad(day)<=0;delete day[kk];return ok;});
  if(!pl.length)return '';
  pl=pl.slice().sort(function(a,b){return Math.abs(nutr(a,kk).k-need)-Math.abs(nutr(b,kk).k-need);}).slice(0,4);
  day[kk]=pl[rnd(pl.length)].id;return kk;
}

/* Setări: shake de proteine */
function wheyHtml(){
  return '<div class="grp" id="wheygrp"><h2>Shake de proteine</h2><p class="hint" style="margin-top:0">Câtă pudră proteică pui pe zi. Intră în proteine, calorii, cost și pe lista de cumpărături.</p><div class="chips">'+
    [0,25,30,50,60].map(function(v){return '<button type="button" class="chip" data-a="whey" data-v="'+v+'" aria-pressed="'+(S.whey===v)+'">'+(v?v+' g':'Fără')+'</button>';}).join('')+
    '</div><label class="big small" style="margin-top:10px"><input id="wheyg" type="number" inputmode="numeric" min="0" max="120" step="5" value="'+(S.whey||'')+'" placeholder="Alt număr" aria-label="Grame de pudră pe zi"><span>g</span></label>'+
    (S.restr.lact||S.restr.vegan?'<p class="hint wn">Pudra whey are lactoză, așa că nu intră în plan cu restricțiile alese.</p>':'')+'</div>';
}
function wheySet(v){
  v=Math.round(Math.max(0,Math.min(120,v||0))/5)*5;S.whey=v;shakeSync();
  if(plan)plan.forEach(function(day){if(shakeOn())day.p='shake';else delete day.p;});
  sig=curSig();save();refresh();
  var g=el('wheygrp');if(g)g.outerHTML=wheyHtml();
  toast(v?'Shake de '+v+' g pe zi adăugat în plan':'Shake-ul a fost scos din plan');
}
document.addEventListener('click',function(e){
  var t=e.target.closest&&e.target.closest('[data-a="whey"]');if(!t)return;
  wheySet(parseFloat(t.dataset.v));
});
document.addEventListener('change',function(e){if(e.target&&e.target.id==='wheyg'){var v=parseFloat(e.target.value);wheySet(isFinite(v)?v:0);}});

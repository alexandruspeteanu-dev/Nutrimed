/* Ambalaje: [mărime în g/ml/buc, zile cât se păstrează după cumpărare, se poate congela]. Cumperi doar ambalaje întregi. */
var PK={
  ovaz:[500,90],lapte:[1000,5],laptev:[1000,6],banana:[120,4],mar:[150,14],kiwi:[1000,10],portocale:[250,14],avocado:[1,4],
  oua:[10,21],paine:[400,5,1],paineint:[500,5,1],telemea:[200,10],branzavaci:[200,5],iaurtg:[400,5],smantana:[200,5],
  rosii:[150,6],castraveti:[300,6],ardei:[150,9],iceberg:[1,5],ceapa:[500,30],usturoi:[50,30],cartofi:[500,30],morcovi:[500,21],
  varza:[2000,21],dovlecei:[300,9],spanac:[450,90],ciuperci:[500,5],orez:[1000,365],paste:[500,365],pastefg:[400,365],malai:[1000,365],
  fasole:[400,4],linte:[500,365],nut:[400,4],pui:[500,3,1],pulpe:[1000,3,1],tocata:[500,2,1],peste:[350,2,1],ton:[160,4],
  ulei:[1000,365],passata:[500,10],spata:[500,2,1],clementine:[2300,14],kaki:[1000,7],tofu:[200,5],nuci:[100,60],varzam:[500,60]
};

for(var pk_ in PK_MORE)PK[pk_]=PK_MORE[pk_];
/* Stare */
var EQUIP=[['aragaz','Aragaz'],['cuptor','Cuptor'],['micro','Cuptor cu microunde'],['aer','Friteuză cu aer cald'],['lenta','Oală lentă'],['presiune','Oală sub presiune'],['gratar','Grătar'],['blender','Blender']];
var pfEdit=null;
var DEF={up:{},recent:[],carb:0,fat:0,mu:'g',gym:false,hol:'',budget:360,persons:2,days:7,meals:{b:true,l:true,s:true,t:false,d:true,e:false,u:false,f:false},w:{b:20,l:35,s:10,t:10,d:35,e:30,u:10,f:25},whey:0,noAuto:{},autoM:{},restr:{},pantry:{ulei:true},kcal:0,dislike:{linte:true},
  onb:false,pf:0,prof:{goal:'buget',sex:'f',age:30,h:165,w:65,act:1.375},prot:0,adults:2,kids:[0,0,0],taste:{},equip:{aragaz:1,cuptor:1,micro:1},rep:'mix',dayset:[1,1,1,1,1,1,1],startOff:1,fast:false,meat:true,lightL:false,store:'lidl',health:{},cuis:{},like:{},dis:{},fav:{},rate:{}};
var S=JSON.parse(JSON.stringify(DEF)),plan=null,locks={},sig='',checked={},hist=[],keepOpen=null,toastT=0,pick=null,TT={},NC={},BN={},KSH={b:0.23,l:0.37,s:0.1,t:0.1,d:0.3,e:0.27,u:0.08,f:0.22};
function capDays(){if(typeof acctCfg!=='function'||!acctCfg())return 14;if(typeof ACCT==='undefined'||!ACCT.ready||ACCT.user)return 7;return 3;}
function DN(){return Math.min(S.days,capDays());}
function shopLocked(){return typeof acctCfg==='function'&&!!acctCfg()&&ACCT.ready&&!ACCT.user;}
function PF(){return S.pf>0?S.pf:S.persons;}
function RM(){return (S.rep==='var'?1.4:S.rep==='same'?0.25:0.5)*(typeof ECON!=='undefined'&&ECON?0.4:1);}
function el(id){return document.getElementById(id);}
function money(x){return x.toFixed(2).replace('.',',');}
function trim(n){return String(+n.toFixed(2)).replace('.',',');}
function rnd(n){return Math.floor(Math.random()*n);}
function clampInt(v,a,b,d){v=parseInt(v,10);return isFinite(v)?Math.min(b,Math.max(a,v)):d;}
/* Semnătura setărilor: mesele noi (e, u, f) și shake-ul intră doar când sunt folosite, ca planurile salvate înainte să rămână valide */
function sigMW(){var m={},w={};['b','l','s','t','d','e','u','f'].forEach(function(k){var on=!!S.meals[k];if(on||'bsltd'.indexOf(k)>-1){m[k]=on;w[k]=S.w[k];}});return [m,w];}
function curSig(){var mw=sigMW(),a=[S.budget,S.persons,S.pf,DN(),S.kcal,S.prot,S.carb,S.fat,S.hol,S.dislike,mw[0],mw[1],S.restr,S.pantry,S.taste,S.equip,S.rep,S.dayset,S.fast,S.store,S.health,S.cuis,S.dis,S.meat,S.lightL];if(S.whey)a.push(S.whey);return JSON.stringify(a);}
function save(){try{localStorage.setItem(KEY,JSON.stringify({S:S,plan:plan,locks:locks,sig:sig,checked:checked,hist:hist,hv:2}));}catch(e){}if(typeof acctPush==='function')acctPush();}
function validPlan(p){
  if(!Array.isArray(p)||!p.length||p.length>14)return false;
  return p.every(function(day){
    if(!day||typeof day!=='object')return false;
    return Object.keys(day).every(function(k){return day[k]===null||!!RBY[day[k]];});
  });
}
function load(){
  try{
    var raw=localStorage.getItem(KEY);if(!raw)return;
    var d=JSON.parse(raw);if(!d||!d.S)return;
    var s=d.S,b=parseFloat(s.budget);
    S.budget=isFinite(b)&&b>=0?b:DEF.budget;
    S.persons=clampInt(s.persons,1,8,DEF.persons);
    S.days=clampInt(s.days,1,14,DEF.days);
    var kc=parseFloat(s.kcal);S.kcal=(kc>=800&&kc<=4500)?Math.round(kc):0;
    S.dislike={};
    if(s.dislike&&typeof s.dislike==='object'){Object.keys(s.dislike).forEach(function(id){if(ING[id]&&s.dislike[id])S.dislike[id]=true;else if(id.indexOf('f:')===0&&id.length<44&&typeof s.dislike[id]==='string'&&s.dislike[id].length<40)S.dislike[id]=s.dislike[id];});}
    else S.dislike={linte:true};
    MEALS.forEach(function(m){
      S.meals[m.k]=!!(s.meals&&s.meals[m.k]);
      var w=s.w?parseFloat(s.w[m.k]):NaN;
      S.w[m.k]=isFinite(w)?Math.min(60,Math.max(10,w)):DEF.w[m.k];
    });
    S.restr={};RESTR.forEach(function(x){if(s.restr&&s.restr[x[0]])S.restr[x[0]]=true;});
    S.pantry={};if(s.pantry)Object.keys(s.pantry).forEach(function(id){if(ING[id]&&s.pantry[id])S.pantry[id]=true;});
    S.recent=[];if(Array.isArray(s.recent))s.recent.slice(0,3).forEach(function(a){if(Array.isArray(a))S.recent.push(a.filter(function(id){return typeof id==='string'&&RBY[id];}).slice(0,60));});
    S.up={};if(s.up&&typeof s.up==='object')Object.keys(s.up).forEach(function(id){var v=parseFloat(s.up[id]);if(ING[id]&&PK[id]&&isFinite(v)&&v>0&&v<10000)S.up[id]=Math.round(v*100)/100;});
    S.onb=!!s.onb;S.pf=(+s.pf>0&&+s.pf<=12)?+s.pf:0;
    if(s.prof&&typeof s.prof==='object'){var pr=s.prof;S.prof={goal:/^(buget|slab|masa|sanat|familie)$/.test(pr.goal)?pr.goal:'buget',sex:pr.sex==='m'?'m':'f',age:clampInt(pr.age,14,90,30),h:clampInt(pr.h,120,220,165),w:clampInt(pr.w,35,200,65),act:[1.2,1.375,1.55,1.725].indexOf(+pr.act)>-1?+pr.act:1.375};}
    var pt=parseFloat(s.prot);S.prot=(pt>=20&&pt<=300)?Math.round(pt):0;
    var cb0=parseFloat(s.carb);S.carb=(cb0>=20&&cb0<=800)?Math.round(cb0):0;var ft0=parseFloat(s.fat);S.fat=(ft0>=15&&ft0<=300)?Math.round(ft0):0;
    S.mu=s.mu==='pct'?'pct':'g';S.gym=!!s.gym;S.hol=(s.hol==='craciun'||s.hol==='paste')?s.hol:'';
    S.adults=clampInt(s.adults,1,6,DEF.adults);
    S.kids=(Array.isArray(s.kids)&&s.kids.length===3)?s.kids.map(function(v){return clampInt(v,0,6,0);}):[0,0,0];
    S.taste={};if(s.taste&&typeof s.taste==='object')Object.keys(s.taste).forEach(function(t){if(s.taste[t]===1||s.taste[t]===-1)S.taste[t]=s.taste[t];});
    S.equip={};EQUIP.forEach(function(x){if(s.equip&&s.equip[x[0]])S.equip[x[0]]=1;});
    S.econ=!!s.econ;S.meat=s.meat!==false;S.lightL=!!s.lightL;
    S.whey=Math.round(clampInt(s.whey,0,120,0)/5)*5;S.noAuto={};S.autoM={};['noAuto','autoM'].forEach(function(f){if(s[f]&&typeof s[f]==='object')MEALS.forEach(function(m){if(s[f][m.k])S[f][m.k]=1;});});
    S.rep=/^(var|mix|same)$/.test(s.rep)?s.rep:'mix';
    S.dayset=(Array.isArray(s.dayset)&&s.dayset.length===7&&s.dayset.some(function(v){return v;}))?s.dayset.map(function(v){return v?1:0;}):[1,1,1,1,1,1,1];
    S.startOff=clampInt(s.startOff,0,7,1);S.fast=!!s.fast;S.hcons=!!s.hcons;
    S.cuis={};if(s.cuis&&typeof s.cuis==='object')CUIS.forEach(function(c){if(s.cuis[c[0]])S.cuis[c[0]]=1;});
    ['like','dis','fav'].forEach(function(f){S[f]={};if(s[f]&&typeof s[f]==='object')Object.keys(s[f]).forEach(function(id){if(RBY[id]&&s[f][id])S[f][id]=1;});});
    S.rate={};if(s.rate&&typeof s.rate==='object')Object.keys(s.rate).forEach(function(id){var v=parseInt(s.rate[id],10);if(RBY[id]&&v>=1&&v<=5)S.rate[id]=v;});
    Object.keys(S.like).forEach(function(id){if(!S.rate[id])S.rate[id]=5;});Object.keys(S.dis).forEach(function(id){if(!S.rate[id])S.rate[id]=1;});
    S.store=STORES.some(function(x){return x[0]===s.store;})?s.store:'lidl';
    S.health={};HC.forEach(function(c){if(s.health&&s.health[c[0]])S.health[c[0]]=1;});
    if(validPlan(d.plan)){
      plan=d.plan;sig=typeof d.sig==='string'?d.sig:'';
      if(d.locks&&typeof d.locks==='object')Object.keys(d.locks).forEach(function(key){
        if(/^\d+-[bldstefu]$/.test(key)&&RBY[d.locks[key]])locks[key]=d.locks[key];
      });
    }
    if(d.checked&&typeof d.checked==='object')checked=d.checked;
    hist=[];if(d.hv===2&&Array.isArray(d.hist))d.hist.slice(0,8).forEach(function(e){if(e&&typeof e.t==='string'&&validPlan(e.plan))hist.push({t:e.t,plan:e.plan});});
  }catch(e){}
}

/* Calcule */
function upr(id){var g=ING[id];return g.u==='buc'?g.p:g.p/1000;}
function packPrice(id){return upr(id)*PK[id][0];}
function pcost(rec,k){var t=0,sc=k?slotScale(rec,k):1;rec.ing.forEach(function(x){if(!S.pantry[x.id])t+=x.q*sc*upr(x.id);});return t;}
function baseN(rec){
  if(BN[rec.id])return BN[rec.id];
  var k=0,p=0,c=0,l=0,na=0,sf=0,fi=0,su=0;
  rec.ing.forEach(function(x){var g=ING[x.id],f=g.u==='buc'?x.q:x.q/100,nu=NUT[x.id]||[0,0,0,0];k+=f*g.k;p+=f*g.pr;c+=f*g.cb;l+=f*(g.li!=null?g.li:Math.max(0,(g.k-4*g.pr-4*g.cb)/9));na+=f*nu[0];sf+=f*nu[1];fi+=f*nu[2];su+=f*nu[3];});
  return (BN[rec.id]={k:k,p:p,c:c,f:l,na:na,sf:sf,fi:fi,su:su});
}
/* Mărirea sau micșorarea porției unei mese ca să se atingă ținta de calorii pe zi. */
function slotScale(rec,k){
  if(!S.kcal||!KSH[k])return 1;
  var tot=MEALS.reduce(function(a,m){return a+(S.meals[m.k]?KSH[m.k]:0);},0);
  var base=baseN(rec).k;if(base<=0||!tot)return 1;
  var sc=Math.max(S.kcal*0.5,S.kcal-shakeK())*(KSH[k]/tot)/base;
  sc=Math.round(sc*4)/4;
  return Math.max(0.75,Math.min(1.5,sc));
}
function nutr(rec,k){
  var sc=k?slotScale(rec,k):1,key=rec.id+'|'+sc;
  if(NC[key])return NC[key];
  var b=baseN(rec);
  return (NC[key]={k:b.k*sc,p:b.p*sc,c:b.c*sc,f:b.f*sc,na:b.na*sc,sf:b.sf*sc,fi:b.fi*sc,su:b.su*sc});
}
function nfmt(n){return '≈ '+Math.round(n.k/10)*10+' kcal · '+Math.round(n.p)+' g proteine · '+Math.round(n.c)+' g carbohidrați · '+Math.round(n.f)+' g lipide';}
var TAGS={mediteranean:'salatton nutspanac peste shakshuka ghiveci tonyaurt puisalata bowlnut salatanut puiiaurt frittata bvlegume avoou iaurtgn ciupumpl pastepui pastepuifg bvfructe fructe'.split(' '),
asiatic:'tofu tofuscr puilegume bowlpui bowlnut'.split(' '),
mexican:'chili tofuscr avoou bowlpui'.split(' '),
acasa:'supapui ciorba fasole tocpui varzapui chiftele pulpe dovleceiump spatacapu tocdov supacrema ovazbv ovazv tmalaiv linteou lintev ochiuri'.split(' '),
picant:'chili shakshuka fasole tocpui'.split(' '),
latino:'chili bowlpui avoou tocdov'.split(' '),
lot:'ciorba supapui chili tocpui ghiveci chiftepui chiftele briosaou pulpe varzapui lintev linteou overnight spatacapu supacrema fasole dovleceiump'.split(' '),
familie:'pulpe chiftele pastepui pastepuifg dovleceiump supapui chiftepui spatacapu tocdov ghiveci chili'.split(' ')};
function tagsOf(rec){var o=rec._t;if(o)return o;o=[];Object.keys(TAGS).forEach(function(t){if(TAGS[t].indexOf(rec.id)>-1||(TAGS_MORE[t]&&TAGS_MORE[t].split(' ').indexOf(rec.id)>-1))o.push(t);});if(rec.min<=15)o.push('rapid');rec._t=o;return o;}
function tasteScore(rec){var t=0;tagsOf(rec).forEach(function(g){t+=S.taste[g]||0;});return Math.max(-2,Math.min(2,t));}
function eqNeed(rec){var o=rec._e;if(o)return o;var tx=(rec.name+' '+rec.steps.join(' ')).toLowerCase();o=[];if(/cuptor|coace|tavă|\d{3} de grade/.test(tx))o.push('cuptor');if(/blender/.test(tx))o.push('blender');if(/microunde/.test(tx))o.push('micro');if(/friteuz/.test(tx))o.push('aer');rec._e=o;return o;}
function eqOK(rec){return eqNeed(rec).every(function(e){return S.equip[e];});}
var WD=['duminică','luni','marți','miercuri','joi','vineri','sâmbătă'];
var WDS=['DUM','LUN','MAR','MIE','JOI','VIN','SÂM'];
var MON=['ian.','feb.','mar.','apr.','mai','iun.','iul.','aug.','sep.','oct.','nov.','dec.'];
function dayInfo(d){
  var base=new Date();base.setHours(12,0,0,0);base.setDate(base.getDate()+(S.startOff||0));
  var n=-1,i,dt,wd;
  for(i=0;i<80;i++){
    dt=new Date(base.getTime());dt.setDate(base.getDate()+i);wd=dt.getDay();
    if(S.dayset[(wd+6)%7]){n++;if(n===d)return {name:WD[wd],date:dt.getDate()+' '+MON[dt.getMonth()],wd:wd};}
  }
  return {name:'Ziua '+(d+1),date:'',wd:-1};
}
function isFast(d){if(!S.fast)return false;var w=dayInfo(d).wd;return w===3||w===5;}
function fastOK(rec){return rec.ing.every(function(x){var f=ING[x.id].f;return f.indexOf('meat')<0&&f.indexOf('pork')<0&&f.indexOf('fish')<0&&f.indexOf('dairy')<0&&f.indexOf('egg')<0;});}
function allowed(rec){
  var ban={};
  Object.keys(S.restr).forEach(function(k){if(S.restr[k])BAN[k].forEach(function(f){ban[f]=1;});});
  var ht=HOL[rec.id];if(ht&&(!S.hol||(ht!=='any'&&ht!==S.hol)))return false;
  return eqOK(rec)&&!S.dis[rec.id]&&!dislikeHit(rec)&&rec.ing.every(function(x){return !S.dislike[x.id]&&ING[x.id].f.every(function(f){return !ban[f];});});
}
function mk(k){return (k==='t'||k==='u')?'s':k==='e'?'l':k==='f'?'d':k;}
function isMain(k){return k==='l'||k==='d'||k==='e'||k==='f';}
function isSnack(k){return k==='s'||k==='t'||k==='u';}
function cuisOK(x,k){var id=cuisId(x);if(id==='pt')return !!S.cuis.pt;if(k==='b'||isSnack(k)||!cuisAny())return true;return !!S.cuis[id];}
function hasMeat(rec){return rec.ing.some(function(x){var f=ING[x.id].f;return f.indexOf('meat')>-1||f.indexOf('pork')>-1||f.indexOf('fish')>-1;});}
var ECON=false;
function hasProt(rec){return hasMeat(rec)||rec.ing.some(function(x){return x.id==='oua';});}
function needMeat(k,f){return S.meat!==false&&!f&&(k==='d'||k==='e'||k==='f'||(k==='l'&&!S.lightL))&&!S.restr.veg&&!S.restr.vegan;}
function poolFor(k,d,ff){var f=ff||(d!=null&&isFast(d));var nm=needMeat(k,f);var base=RECIPES.filter(function(x){return (x.meals.indexOf(mk(k))>-1||(k==='l'&&S.lightL&&x.meals.indexOf('b')>-1&&!hasMeat(x)))&&allowed(x)&&(!f||fastOK(x))&&(cuisId(x)!=='pt'||S.cuis.pt);});if(nm){var mb=base.filter(ECON?hasProt:hasMeat);if(mb.length>=3)base=mb;}
  if(ECON&&isMain(k)&&base.length>8){var cs={};base.forEach(function(x){cs[x.id]=pcost(x,k);});base=base.slice().sort(function(a,b){return cs[a.id]-cs[b.id];}).slice(0,Math.max(8,Math.ceil(base.length*0.35)));}var c=base.filter(function(x){return cuisOK(x,k);});return healthPool(c.length>=3?c:base);}
function selMeals(){return MEALS.filter(function(m){return S.meals[m.k];});}
function targets(){
  var sel=selMeals(),sw=sel.reduce(function(a,m){return a+S.w[m.k];},0)||1,usable=S.budget*0.9,t={};
  sel.forEach(function(m){t[m.k]=usable*(S.w[m.k]/sw)/(DN()*PF());});
  return t;
}
/* Cât din fiecare ingredient trebuie în tot planul și în ce zile se folosește. */
function needs(p){
  var q={};
  p.forEach(function(day,d){
    for(var k in day){
      var id=day[k];if(!id)continue;
      var rec=RBY[id],sc=slotScale(rec,k),ing=rec.ing;
      for(var i=0;i<ing.length;i++){
        var x=ing[i];if(S.pantry[x.id])continue;
        var o=q[x.id]||(q[x.id]={q:0,days:[]});
        o.q+=x.q*PF()*sc;
        if(o.days.indexOf(d)<0)o.days.push(d);
      }
    }
  });
  return q;
}
/* legume și fructe la vrac: cântărești cât îți trebuie (rotunjit la 50 g), nu cumperi „5 × 150 g” */
function isLoose(id){var g=ING[id]||{};return (g.u==='g')&&/\bvrac\b/i.test(g.rl||g.lbl||'');}
function packsFor(id,qty){if(isLoose(id)){var w=Math.max(50,Math.ceil(qty/50-1e-9)*50);return w/PK[id][0];}var n=Math.ceil(qty/PK[id][0]-1e-9);return n<1?1:n;}
function realCost(p){
  var q=needs(p),t=0,id;
  for(id in q)t+=packsFor(id,q[id].q)*packPrice(id);
  return t;
}
/* Scorul planului: costul real pe ambalaje întregi plus penalizări (risipă, produse care se strică, repetări, puține proteine). Mai mic e mai bun. */
var RICH=false,PGM={pui:'pui',tocpui:'pui',pulpe:'pulpe',pulpede:'pulpe',aripi:'aripi',ficat:'ficat',tocata:'tocata',burger:'burger',curcan:'curcan',curcant:'curcan',somon:'somon',peste:'peste',ton:'ton',tonsteak:'ton',creveti:'creveti',macrou:'macrou',spata:'porc',cotlet:'porc',ceafa:'porc',musch:'porc',antricot:'vita',muschivita:'vita',rata:'rata',biban:'biban',tofu:'tofu'};
var PFAM={pui:'pasare',pulpe:'pasare',aripi:'pasare',ficat:'pasare',curcan:'pasare',rata:'pasare',somon:'peste',peste:'peste',ton:'peste',creveti:'peste',macrou:'peste',biban:'peste',vita:'rosie',tocata:'rosie',burger:'rosie',porc:'rosie',tofu:'veg'};
function pfam(rid){var g=pgrp(rid);return g?PFAM[g]||g:null;}
function pgrp(rid){
  var rec=RBY[rid];if(!rec)return null;if(rec._pg!==undefined)return rec._pg;
  var g=null,i,x;for(i=0;i<rec.ing.length&&!g;i++){x=rec.ing[i].id;if(PGM[x]&&x!=='tofu')g=PGM[x];}
  if(!g)for(i=0;i<rec.ing.length&&!g;i++)if(rec.ing[i].id==='tofu')g='tofu';
  rec._pg=g;return g;
}
var STAPLE={ulei:1,usturoi:1,ceapa:1,lamaie:1,soia:1,ghimbir:1,passata:1,morcovi:1,rosii:1,castraveti:1,ardei:1,paine:1,paineint:1,lapte:1,nuci:1,cocos:1,masline:1,chilid:1,humus:1,iceberg:1,rucola:1,cartofi:1,tortilla:1};
function mainIng(rid){var rec=RBY[rid];if(!rec)return [];if(rec._mi)return rec._mi;var o=[];rec.ing.forEach(function(x){if(!STAPLE[x.id]&&o.indexOf(x.id)<0)o.push(x.id);});rec._mi=o;return o;}
function sharedPen(day){
  var seen={},pen=0,k,w;
  for(k in day){if(!day[k])continue;w=isSnack(k)?0.5:(k==='p'?0:1);
    mainIng(day[k]).forEach(function(id){if(seen[id])pen+=(ECON?40:25)*Math.min(w,seen[id].w);else seen[id]={w:w};});
  }
  return pen;
}
function evalPlan(p){
  var q=needs(p),id,o,pk,pp,packs,pen=0,cost=0,lv,mx,i,d,day,k,rid,nx,over,key,cnt={},rc={},B90=S.budget*0.9,ksum,tk,wk=0;
  for(id in q){
    o=q[id];pk=PK[id];pp=packPrice(id);packs=packsFor(id,o.q);
    cost+=packs*pp;
    if(ING[id].src==='c')pen-=packs*pp*0.25;
    lv=pp*(packs-o.q/pk[0]);
    pen+=lv*(pk[1]<60?1.0:0.08);
    mx=0;for(i=0;i<o.days.length;i++)if(o.days[i]>mx)mx=o.days[i];
    if(mx>=pk[1])pen+=(mx-pk[1]+1)*(pk[2]?0.4:2.5);
  }
  if(cost>B90)pen+=(cost-B90)*(ECON?12:3.5);
  for(d=0;d<p.length;d++){
    day=p[d];ksum=0;
    for(k in day)ksum+=KSH[k]||0;
    for(k in day){
      rid=day[k];if(!rid)continue;
      nx=nutr(RBY[rid],k);
      pen-=(nx.p/20)*PF();
      pen-=tasteScore(RBY[rid])*1.2*PF();
      if(S.like[rid])pen-=1.5*PF();if(S.fav[rid])pen-=2.5*PF();
      pen+=Math.max(0,nx.c*4/Math.max(nx.k,1)-0.4)*10*PF();
      over=pcost(RBY[rid],k)-(TT[k]||99);if(over>0)pen+=over*PF()*0.6;
      key=k+rid;cnt[key]=(cnt[key]||0)+1;if(cnt[key]>1)pen+=(cnt[key]-1)*2.2*PF()*RM()*(RICH?3:1);
      if(S.recent&&S.recent.length){var rw=[5,3,2],ri;for(ri=0;ri<S.recent.length&&ri<3;ri++)if(S.recent[ri].indexOf(rid)>-1){pen+=rw[ri]*(k==='b'?(ECON?8:3):1);break;}}
      rc[rid]=(rc[rid]||0)+1;if(rc[rid]>1&&!(S.rep==='same'&&k==='l'))pen+=(rc[rid]-1)*2.5*RM()*(RICH?10:1);
      if(NZ[rid]===undefined)NZ[rid]=Math.random()*(k==='b'?(RICH?14:10):(RICH?7:3));pen-=NZ[rid];if(S.hol&&HOL[rid])pen-=12;if(S.gym&&/^gm1/.test(rid))pen-=8;if(/^gp1/.test(rid)&&S.budget/(S.persons*S.days)>30)pen-=10;
      if(d>0&&p[d-1][k]===rid)pen+=4*PF()*RM();
    }
    (function(){var seen={},kk;for(kk in day){if(!day[kk])continue;if(seen[day[kk]])pen+=500;seen[day[kk]]=1;}})();
    if(day.l&&day.d){var g1=pgrp(day.l),g2=pgrp(day.d);if(g1&&g1===g2)pen+=(RICH?70:30);}
    if(day.l&&day.d){var f1=pfam(day.l),f2=pfam(day.d);if(f1&&f1===f2)pen+=(RICH?60:25);}
    pen+=sharedPen(day);
    if(d>0){['l','d'].forEach(function(mk2){var a1=p[d-1][mk2],a2=day[mk2];if(a1&&a2){var h1=pgrp(a1);if(h1&&h1===pgrp(a2))pen+=(RICH?8:3);}});}
    if(S.kcal){var dk=0;for(k in day){if(day[k])dk+=nutr(RBY[day[k]],k).k;}wk+=dk;pen+=Math.abs(dk-S.kcal)/S.kcal*6*PF();}
    pen+=healthPen(day);
    if(S.prot){var dpp=0;for(k in day){if(day[k])dpp+=nutr(RBY[day[k]],k).p;}if(dpp<S.prot)pen+=(S.prot-dpp)*((S.carb||S.fat)?0.35:0.12)*PF();}
    if(S.carb||S.fat){var dcc=0,dff=0,nn2;for(k in day){if(day[k]){nn2=nutr(RBY[day[k]],k);dcc+=nn2.c;dff+=nn2.f;}}if(S.carb)pen+=Math.abs(dcc-S.carb)/S.carb*24*PF();if(S.fat)pen+=(dff>S.fat?(60+(dff-S.fat)*30):(S.fat-dff)/S.fat*24)*PF();}
    pen+=(capPen(day)+dupPen(day))*PF();
  }
  if(S.kcal&&p.length)pen+=Math.abs(wk/p.length-S.kcal)/S.kcal*10*PF();
  (function(){var gc={},tot=0,gk;p.forEach(function(day){['l','d'].forEach(function(mk2){if(!day[mk2])return;gk=pgrp(day[mk2]);if(gk){gc[gk]=(gc[gk]||0)+1;tot++;}});});
    var cap=Math.max(2,Math.ceil(tot*0.34));for(gk in gc)if(gc[gk]>cap)pen+=(gc[gk]-cap)*(RICH?10:5);})();
  if(RICH){var tgt=S.budget*0.88;if(cost<tgt)pen+=(tgt-cost)*0.55;return pen;}
  return cost*(ECON?1.4:0.5)+pen;
}
/* Dacă o zi iese sub țintă, adaugă gustări (a doua doar dacă mai lipsește) ca să se atingă ținta de calorii. */
function topUp(p){
  if(!S.kcal||!p)return p;
  p.forEach(function(day,d){
    ['s','t'].forEach(function(k){
      var dk=0,x;for(x in day)if(day[x])dk+=nutr(RBY[day[x]],x).k;
      var need=S.kcal-dk;if(need<S.kcal*0.04||day[k]||(k==='t'&&!day.s))return;
      var pool=poolFor(k);if(!pool.length)return;
      pool=pool.slice().sort(function(a,b){return Math.abs(nutr(a,k).k-need)-Math.abs(nutr(b,k).k-need);}).slice(0,4);
      var used={};p.forEach(function(dd){for(var y in dd)used[dd[y]]=(used[dd[y]]||0)+1;});
      var inDay={};for(var z in day)if(day[z])inDay[day[z]]=1;var pf=pool.filter(function(r){return !inDay[r.id];});if(pf.length)pool=pf;
      pool.sort(function(a,b){return (used[a.id]||0)-(used[b.id]||0);});
      day[k]=pool[0].id;
    });
  });
  return p;
}
var AVOID={},NZ={};
function generate(lk){
  AVOID={};NZ={};
  if(plan)plan.forEach(function(day,di){Object.keys(day).forEach(function(k){if(day[k])AVOID[di+'-'+k]=day[k];});});
  try{var gp=generate1(lk);
    try{var ids=[];gp.forEach(function(day){Object.keys(day).forEach(function(k){if(day[k]&&ids.indexOf(day[k])<0)ids.push(day[k]);});});if(!Array.isArray(S.recent))S.recent=[];S.recent.unshift(ids.slice(0,60));S.recent.length=Math.min(S.recent.length,3);}catch(e){}
    return gp;}finally{AVOID={};RICH=false;}
}
function generate1(lk){
  ECON=false;RICH=false;autoMeals();
  if(S.budget>0&&selMeals().length){ECON=true;var pc=generateCore(lk,500);ECON=false;if(pc&&realCost(pc)*1.5<S.budget*0.9)RICH=true;}
  var p=generate0(lk);S.econ=false;
  if(S.budget>0&&realCost(p)>S.budget*0.9){
    RICH=false;ECON=true;
    var t0=Date.now();
    for(var tr=0;tr<8&&Date.now()-t0<2000;tr++){var p2=generate0(lk);if(realCost(p2)<realCost(p)){p=p2;S.econ=true;}if(realCost(p)<=S.budget*0.9)break;}
    ECON=false;
  }
  return fixDays(p,lk);
}
function cloneP(p){return p.map(function(d){var o={};for(var k in d)o[k]=d[k];return o;});}
function lockedMap(){
  var N=DN();
  Object.keys(locks).forEach(function(key){
    var a=key.split('-'),d=parseInt(a[0],10),rec=RBY[locks[key]];
    if(!(d<N&&S.meals[a[1]]&&rec&&allowed(rec)))delete locks[key];
  });
  return locks;
}
function generate0(lk){
  if(S.rep!=='same'||!S.meals.l||DN()<2)return generateCore(lk,2500);
  var lp=poolFor('l',null,S.fast),cands=[],i,j,t;
  for(i=0;i<lp.length;i++){j=rnd(i+1);if(j!==i)cands[i]=cands[j];cands[j]=lp[i];}
  var av0=AVOID['0-l'];if(av0&&cands.length>1)cands=cands.filter(function(c){return c.id!==av0;});
  cands=cands.slice(0,6);if(!cands.length)return generateCore(lk,2500);
  var bestP=null,bestS=1e12;
  cands.forEach(function(c){
    var l2={},d;for(var key in lk)l2[key]=lk[key];
    for(d=0;d<DN();d++)if(!l2[d+'-l'])l2[d+'-l']=c.id;
    var p=generateCore(l2,900),sc=evalPlan(p);
    if(sc<bestS){bestS=sc;bestP=p;}
  });
  return bestP;
}
function generateCore(lk,its){
  var sel=selMeals(),N=DN(),pools={},fp={},slots=[],d,r;
  TT=targets();
  sel.forEach(function(m){pools[m.k]=poolFor(m.k);fp[m.k]=S.fast?poolFor(m.k,null,true):pools[m.k];});
  function PD(k,dd){
    var base=isFast(dd)?fp[k]:pools[k],av=AVOID[dd+'-'+k];
    if(!av||base.length<2)return base;
    var f=base.filter(function(x){return x.id!==av;});
    return f.length?f:base;
  }
  var bestP=null,bestS=1e12;
  for(r=0;r<2;r++){
    var p=[];slots=[];
    for(d=0;d<N;d++){
      var day={};
      sel.forEach(function(m){
        var key=d+'-'+m.k,pl=PD(m.k,d);
        if(lk[key]){day[m.k]=lk[key];return;}
        if(!pl.length){day[m.k]=null;return;}
        day[m.k]=pl[rnd(pl.length)].id;slots.push([d,m.k]);
      });
      if(shakeOn())day.p='shake';
      p.push(day);
    }
    if(!slots.length)return p;
    var cur=evalPlan(p),best=cloneP(p),bs=cur,iters=its||2500,i;
    for(i=0;i<iters;i++){
      var T=1.5*(1-i/iters)+0.02,s=slots[rnd(slots.length)],pl2=PD(s[1],s[0]);
      if(pl2.length<2)continue;
      var old=p[s[0]][s[1]],nw=pl2[rnd(pl2.length)].id;
      if(nw===old)continue;
      p[s[0]][s[1]]=nw;
      var ns=evalPlan(p);
      if(ns<=cur||Math.random()<Math.exp((cur-ns)/T)){cur=ns;if(cur<bs){bs=cur;best=cloneP(p);}}
      else p[s[0]][s[1]]=old;
    }
    if(bs<bestS){bestS=bs;bestP=best;}
  }
  return bestP;
}
function shopping(p){
  var q=needs(p);
  return Object.keys(q).map(function(id){
    var g=ING[id],pk=PK[id],o=q[id],packs=packsFor(id,o.q),pp=packPrice(id);
    var days=o.days.slice().sort(function(a,b){return a-b;}),last=days[days.length-1];
    return {id:id,n:g.n,u:g.u,need:o.q,packs:packs,pack:pk[0],left:Math.max(0,packs*pk[0]-o.q),cost:packs*pp,leftVal:Math.max(0,pp*(packs-o.q/pk[0])),
      c:g.c,src:g.src,lbl:g.lbl,plus:g.plus,thu:g.thu,days:days,last:last,life:pk[1],frz:!!pk[2],spoil:last>=pk[1]};
  });
}
function fmtAmt(q,u){
  if(u==='buc')return trim(Math.round(q*2)/2)+'\u00a0buc';
  if(q>=1000)return trim(q/1000)+(u==='g'?'\u00a0kg':'\u00a0l');
  return Math.round(q)+(u==='g'?'\u00a0g':'\u00a0ml');
}
function packLabel(i){
  if(isLoose(i.id))return 'vrac: cântărești ≈\u00a0'+fmtAmt(Math.round(i.packs*i.pack),i.u);
  if(i.u==='buc')return (i.packs*i.pack)+'\u00a0buc';
  return i.packs===1?fmtAmt(i.pack,i.u):i.packs+' × '+fmtAmt(i.pack,i.u);
}
function srcLabel(i){
  if(i.src==='u')return 'prețul tău';
  if(i.src==='r'){var g=ING[i.id]||{},d=(g.rd||'').split('-');if(g.rc)return g.rl;return (g.rl?g.rl+' · ':'')+'preț '+(g.rs||storeName())+(d.length===3?' din '+d[2]+'.'+d[1]+'.'+d[0]:'')+' (Monitorul Prețurilor)';}
  if(i.src==='f'){var g2=ING[i.id]||{},dm=function(x){var p=(x||'').split('-');return p.length===3?p[2]+'.'+p[1]:'';};return (g2.ol?g2.ol+' · ':'')+'ofertă '+storeName()+(g2.of?' '+dm(g2.of)+'–':' până la ')+dm(g2.ou)+(g2.oplus?' (cu '+({kaufland:'Kaufland Card',penny:'PENNY Card',mega:'cardul Connect',auchan:'cardul MyCLUB',carrefour:'cardul Act for Good',selgros:'aplicația Selgros'}[S.store]||'Lidl Plus')+' e și mai ieftin)':'');}
  if(i.src==='m')return 'preț estimat: mediana din '+((ING[i.id]||{}).mn||'')+' magazine (nu apare la '+storeName()+' în Monitorul Prețurilor)';
  if(i.src==='x')return 'preț estimat pentru '+storeName()+' (preț Lidl × '+String(storeF()).replace('.',',')+')';
  if(i.src==='l')return (i.lbl?i.lbl+' · ':'')+'preț Lidl din '+priceDate();
  if(i.src==='c')return 'preț Lidl '+(i.thu?'17–20 dec., oferta de joi':'14–20 dec.')+(i.plus?', cu Lidl Plus':'');
  if(i.src==='o')return 'preț Lidl observat în dec.';
  if(i.src==='a')return 'preț Lidl din august';
  return 'preț estimat';
}

/* Setări */
function stepper(f,label){
  return '<div class="step"><button type="button" data-a="step" data-f="'+f+'" data-d="-1" aria-label="Mai puțin: '+label+'">−</button><output id="v-'+f+'">0</output><button type="button" data-a="step" data-f="'+f+'" data-d="1" aria-label="Mai mult: '+label+'">+</button></div>';
}
function buildSettings(){
  var h='';
  h+='<div class="grp first"><h2>Buget</h2><label class="big"><input id="budget" type="number" inputmode="decimal" min="0" step="any" aria-label="Buget în lei" placeholder="Scrie suma"><span>lei</span></label><div class="chips" style="margin-top:12px">'+[250,360,500,750,1000].map(function(v){return '<button type="button" class="chip" data-a="preset" data-v="'+v+'" aria-pressed="false">'+v+' lei</button>';}).join('')+'</div><p class="hint" id="bhint"></p></div>';
  h+='<div class="grp two"><div><h2>Persoane</h2>'+stepper('persons','persoane')+'</div><div><h2>Zile</h2>'+stepper('days','zile')+'</div></div>';
  h+='<div class="grp"><h2>Mese pe zi</h2><div class="chips">'+MEALS.map(function(m){return '<button type="button" class="chip" data-a="meal" data-k="'+m.k+'" aria-pressed="false">'+m.n+'</button>';}).join('')+'</div>';
  h+='<div class="weights">'+MEALS.map(function(m){return '<label class="wt" id="wt-'+m.k+'"><span>'+m.n+'</span><input type="range" id="w-'+m.k+'" min="10" max="60" step="5" aria-label="Ponderea bugetului pentru '+m.n+'"><output id="o-'+m.k+'"></output></label>';}).join('')+'</div>';
  h+='<div id="alloc" class="alloc"></div></div>';
  h+='<div class="grp"><h2>Rețete de sărbători</h2><div class="chips">'+[['','Fără'],['craciun','Crăciun și Revelion'],['paste','Paște']].map(function(x){return '<button type="button" class="chip" data-a="hol" data-v="'+x[0]+'" aria-pressed="false">'+x[1]+'</button>';}).join('')+'</div><p class="hint">Adaugă în meniu preparate tradiționale de sărbătoare. Sunt mai bogate în calorii.</p></div>';
  h+='<div class="grp" id="gymgrp" hidden><h2>Calorii pe zi</h2><p class="hint" id="gymnote"></p><button type="button" class="btn ghost" data-a="gymoff">Calorii libere</button></div>';
  h+='<div class="grp" id="kgrp"><h2>Calorii pe zi</h2><div class="chips">'+[[0,'Fără țintă'],[1500,'1500 kcal'],[1800,'1800 kcal'],[2000,'2000 kcal'],[2500,'2500 kcal']].map(function(x){return '<button type="button" class="chip" data-a="kcal" data-v="'+x[0]+'" aria-pressed="false">'+x[1]+'</button>';}).join('')+'</div><label class="big small" style="margin-top:12px"><input id="kcal" type="number" inputmode="numeric" min="800" max="4500" step="any" placeholder="Altă valoare" aria-label="Calorii pe zi pentru fiecare persoană"><span>kcal</span></label><p class="hint">Calorii pe zi pentru fiecare persoană. Porțiile fiecărei mese se măresc sau se micșorează ca să ajungi la țintă, în limita bugetului.</p></div>';
  h+='<div class="grp"><h2>Macronutrienți pe zi</h2><p class="hint" style="margin-top:0">Pentru sport: proteine pe kilogram, lipide 1 g pe kilogram, iar restul caloriilor din carbohidrați.</p><label class="big small"><input id="macw" type="number" inputmode="numeric" min="35" max="200" placeholder="Greutatea ta" aria-label="Greutatea ta în kg"><span>kg</span></label><div class="chips" style="margin:12px 0">'+[2,2.1,2.2].map(function(r){return '<button type="button" class="chip" data-a="pkg" data-v="'+r+'" aria-pressed="false">'+String(r).replace('.',',')+' g proteine/kg</button>';}).join('')+'</div><div class="chips"><button type="button" class="chip" data-a="mu" data-v="g" aria-pressed="false">Grame</button><button type="button" class="chip" data-a="mu" data-v="pct" aria-pressed="false">Procente</button></div>'+[['macc','Carbohidrați'],['macp','Proteine'],['macf','Lipide']].map(function(x){return '<label class="big small" style="margin-top:12px"><input id="'+x[0]+'" type="number" inputmode="decimal" min="0" step="any" placeholder="'+x[1]+'" aria-label="'+x[1]+'"><span class="mu"></span></label>';}).join('')+'<p class="hint">Lasă câmpul gol dacă nu vrei țintă. Planul se apropie în fiecare zi de valorile tale, pe persoană. La procente, valorile se calculează din ținta de calorii.</p><p class="hint" id="machint"></p></div>';
  h+=wheyHtml();
  h+=settingsExtra();
  h+='<div class="grp"><h2>Alimente pe care nu le vreau</h2>'+foodSearchHtml('set')+CATS.map(function(c){var top=DIS_TOP[c]||[],ids=Object.keys(ING).filter(function(id){return ING[id].c===c&&id!=='ulei';}).sort(function(a,b){var x=top.indexOf(a),y=top.indexOf(b);x=x<0?99:x;y=y<0?99:y;return x-y||ING[a].n.localeCompare(ING[b].n,'ro');});return '<h4 class="sub">'+c+'</h4><div class="chips lim">'+ids.map(function(id,i){return '<button type="button" class="chip sm'+(i>=DIS_N?' xtra':'')+'" data-a="dis" data-i="'+id+'" aria-pressed="false">'+ING[id].n+'</button>';}).join('')+(ids.length>DIS_N?'<button type="button" class="chip sm dmore" data-a="dismore">+ încă '+(ids.length-DIS_N)+'</button>':'')+'</div>';}).join('')+'<p class="hint">Nu găsești un aliment? Scrie-l în căsuța de căutare de mai sus.</p><p class="hint">Rețetele care conțin aceste alimente nu apar în plan și nici în lista de rețete.</p></div>';
  h+='<div class="grp"><h2>Restricții alimentare</h2><div class="chips">'+RESTR.map(function(x){return '<button type="button" class="chip" data-a="restr" data-r="'+x[0]+'" aria-pressed="false">'+x[1]+'</button>';}).join('')+'</div><p class="hint">Pentru alergii serioase, verifică și etichetele produselor.</p><p class="hint">Rețetele sunt orientate spre proteine și carbohidrați din legume, leguminoase și cereale integrale. Valorile nutriționale vin din tabelul Ciqual (ANSES, Franța) și din USDA FoodData Central și sunt orientative.</p></div>';
  h+='<div class="grp"><h2>Am deja în casă</h2><div class="fs"><input id="pan-q" class="wz-find" type="search" placeholder="Caută ce ai în casă" autocomplete="off" aria-label="Caută un aliment pe care îl ai în casă" enterkeyhint="search"><div id="pan-r" class="frs" hidden></div></div>'+pantryChips()+'<p class="hint">Aceste produse nu intră în cost și nu apar pe lista de cumpărături. Sarea, piperul și condimentele sunt presupuse din casă.</p></div>';
  h+='<div class="grp"><button type="button" class="btn" id="genbtn" data-a="gen">Generează planul</button><p class="hint">Rețetele alese de tine din listă rămân în plan.</p></div>';
  h+='<div class="grp lg-set"><p class="hint">'+LEGAL.ro.brand+'</p><p>'+legalLinks()+'</p>'+SOCIAL_HTML+'</div>';
  el('v-setari').innerHTML=h;
}
function renderAlloc(){
  var sel=selMeals(),sw=sel.reduce(function(a,m){return a+S.w[m.k];},0)||1;
  MEALS.forEach(function(m){
    el('wt-'+m.k).hidden=!S.meals[m.k];
    el('o-'+m.k).textContent=Math.round(S.w[m.k]/sw*100)+'%';
  });
  var a=el('alloc');
  if(!sel.length){a.innerHTML='<div class="full mut">Alege cel puțin o masă.</div>';return;}
  var T=targets(),h='<div class="h">Masă</div><div class="h r">Alocat</div><div class="h r">Pe porție</div>';
  sel.forEach(function(m){
    h+='<div>'+m.n+'</div><div class="r">'+money(T[m.k]*DN()*PF())+' lei</div><div class="r">'+money(T[m.k])+' lei</div>';
  });
  h+='<div class="mut">Rezervă 10%</div><div class="r mut">'+money(S.budget*0.1)+' lei</div><div></div>';
  a.innerHTML=h;
}
function syncSettings(){
  var b=el('budget');if(document.activeElement!==b)b.value=S.budget;
  el('v-persons').textContent=S.persons;
  el('v-days').textContent=DN();
  el('bhint').textContent='pentru '+DN()+(DN()===1?' zi':' zile')+', '+S.persons+(S.persons===1?' persoană':' persoane')+' · ≈ '+money(S.budget/DN())+' lei pe zi';
  Array.prototype.forEach.call(document.querySelectorAll('[data-a="meal"]'),function(x){x.setAttribute('aria-pressed',String(!!S.meals[x.dataset.k]));});
  Array.prototype.forEach.call(document.querySelectorAll('[data-a="restr"]'),function(x){x.setAttribute('aria-pressed',String(!!S.restr[x.dataset.r]));});
  Array.prototype.forEach.call(document.querySelectorAll('[data-a="pantry"]'),function(x){x.setAttribute('aria-pressed',String(!!S.pantry[x.dataset.p]));});
  Array.prototype.forEach.call(document.querySelectorAll('[data-a="kcal"]'),function(x){var v=parseFloat(x.dataset.v);x.setAttribute('aria-pressed',String(v===0?!S.kcal:S.kcal===v));});
  Array.prototype.forEach.call(document.querySelectorAll('[data-a="dis"]'),function(x){x.setAttribute('aria-pressed',String(!!S.dislike[x.dataset.i]));});
  var kb=el('kcal');if(document.activeElement!==kb)kb.value=S.kcal||'';
  (function(){
    Array.prototype.forEach.call(document.querySelectorAll('[data-a="hol"]'),function(x){x.setAttribute('aria-pressed',String(x.dataset.v===S.hol));});
    var kg=el('kgrp'),gg=el('gymgrp');if(kg)kg.hidden=!!S.gym;if(gg)gg.hidden=!S.gym;if(S.gym)S.mu='g';var gn=el('gymnote');if(gn)gn.textContent='Mod sală: '+S.kcal+' kcal pe zi, calculate din proteine, lipide și carbohidrați (4 × proteine + 4 × carbohidrați + 9 × lipide). Modifici macronutrienții și caloriile se schimbă singure.';
    var mw=el('macw');if(mw&&document.activeElement!==mw)mw.value=S.prof.w||'';
    Array.prototype.forEach.call(document.querySelectorAll('[data-a="pkg"]'),function(x){var r=parseFloat(x.dataset.v),w=S.prof.w;x.setAttribute('aria-pressed',String(!!S.prot&&!!S.fat&&S.prot===Math.round(r*w)&&S.fat===Math.round(w)));});
    Array.prototype.forEach.call(document.querySelectorAll('[data-a="mu"]'),function(x){x.setAttribute('aria-pressed',String(x.dataset.v===S.mu));});
    var pc=S.mu==='pct'&&S.kcal,vals={macc:S.carb,macp:S.prot,macf:S.fat},fc={macc:4,macp:4,macf:9};
    Object.keys(vals).forEach(function(id){var inp=el(id);if(!inp)return;var sp=inp.parentNode.querySelector('.mu');if(sp)sp.textContent=pc?'%':'g';if(document.activeElement===inp)return;var g=vals[id];inp.value=g?(pc?Math.round(g*fc[id]/S.kcal*100):g):'';});
    var mc=el('machint');if(mc){var ps=S.mu==='pct'&&!S.kcal;mc.textContent=ps?'Alege mai întâi o țintă de calorii ca să folosești procente.':(S.carb||S.prot||S.fat)&&S.kcal?'Împreună: '+Math.round(((S.carb||0)*4+(S.prot||0)*4+(S.fat||0)*9)/S.kcal*100)+'% din calorii.':'';}
  })();
  Array.prototype.forEach.call(document.querySelectorAll('[data-a="preset"]'),function(x){x.setAttribute('aria-pressed',String(S.budget===parseFloat(x.dataset.v)));});
  MEALS.forEach(function(m){el('w-'+m.k).value=S.w[m.k];});
  el('genbtn').disabled=!selMeals().length;
  renderAlloc();
}


/* Ilustrații: farfurie desenată din ingredientele rețetei. */
var VIS={ovaz:['#D8C096','blob'],lapte:['#F6F3EA','blob'],laptev:['#F3EFE3','blob'],banana:['#F3D65E','slice'],mar:['#EDE9B7','cube'],kiwi:['#87B83A','slice','#C8E58A'],portocale:['#F5A02A','slice','#FBC96B'],clementine:['#F5A02A','slice','#FBC96B'],kaki:['#F08A2D','slice','#F7B66B'],avocado:['#9DBA4A','cube'],oua:['#FFFFFF','egg','#F5B82E'],paine:['#D9AB65','cube'],paineint:['#B8895A','cube'],telemea:['#F7F2E0','cube'],branzavaci:['#FBFAF3','pile'],iaurtg:['#FAF8F0','blob'],smantana:['#FFFEF8','blob'],rosii:['#D8392B','slice','#EF7A66'],castraveti:['#8CBF5C','slice','#C5E3A2'],ardei:['#E5A52A','strip'],iceberg:['#B4D898','leaf'],ceapa:['#EADCBB','strip'],cartofi:['#E7C673','cube'],morcovi:['#F28C28','slice','#F8B86A'],varza:['#C5DDA8','strip'],dovlecei:['#A9C46F','slice','#DDE7B0'],spanac:['#3E7B3C','leaf'],ciuperci:['#CDBB9F','slice','#E8DCC6'],orez:['#F4EEDF','grain'],paste:['#E9C86F','strip'],pastefg:['#E9C86F','strip'],malai:['#F2D45F','blob'],fasole:['#8C4E30','round'],linte:['#B87A3C','pile'],nut:['#D9B56E','round'],pui:['#E8BE92','cube'],pulpe:['#C98550','fillet'],tocata:['#8B4B34','round'],spata:['#C27D5D','cube'],peste:['#F1A78F','fillet'],ton:['#DE8E7A','pile'],tofu:['#F3E8C8','cube'],nuci:['#A97B4F','pile'],varzam:['#E8E5AE','strip']};
function hs(str){var h=2166136261;for(var i=0;i<str.length;i++){h^=str.charCodeAt(i);h=Math.imul(h,16777619);}return h>>>0;}
function rng(seed){var a=seed;return function(){a|=0;a=a+0x6D2B79F5|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
function artSvg(rec,cls){
  var R=rng(hs(rec.id)),name=rec.name,svg='',inner='#F3F1E9';
  var sauce=rec.ing.some(function(x){return x.id==='passata';})&&/Shakshuka|Chili|Tocăniță|Dovlecei umpluți/i.test(name);
  if(sauce)inner='#C9553B';
  else if(/Supă cremă/i.test(name))inner='#E9D9A8';
  else if(/Supă|Ciorbă/i.test(name))inner='#EBC27A';
  else if(/Terci|Ovăz|Iaurt|Brânză de vaci/i.test(name))inner='#F7F3E6';
  else if(/Fasole/i.test(name))inner='#B98557';
  var its=rec.ing.filter(function(x){return VIS[x.id];}).map(function(x){var g=ING[x.id];return {id:x.id,w:g.u==='buc'?x.q*60:x.q};});
  var tw=its.reduce(function(a,i){return a+i.w;},0)||1;
  its=its.filter(function(i){return i.w/tw>=0.07;}).sort(function(a,b){return b.w-a.w;}).slice(0,5);
  svg+='<circle cx="100" cy="104" r="88" fill="#000" opacity=".10"/><circle cx="100" cy="100" r="88" fill="#FBFAF6" stroke="#E3E0D5" stroke-width="2"/><circle cx="100" cy="100" r="68" fill="'+inner+'" stroke="#E6E3D8" stroke-width="2"/>';
  var n=its.length,a0=R()*6.283,ring=n<2?0:30,cr=n<2?42:n===2?34:n===3?29:25;
  function pt(cx,cy,rad){var a=R()*6.283,d=Math.sqrt(R())*rad;return [cx+Math.cos(a)*d,cy+Math.sin(a)*d];}
  its.forEach(function(it,idx){
    var v=VIS[it.id],c=v[0],kind=v[1],c2=v[2],ang=a0+idx*6.283/Math.max(n,1),cx=100+Math.cos(ang)*ring,cy=100+Math.sin(ang)*ring,f=it.w/tw,cnt=Math.max(4,Math.min(16,Math.round(4+f*18))),i,p,r;
    if(kind==='blob'){
      svg+='<ellipse cx="'+cx.toFixed(1)+'" cy="'+cy.toFixed(1)+'" rx="'+(cr*0.95).toFixed(1)+'" ry="'+(cr*0.75).toFixed(1)+'" fill="'+c+'" transform="rotate('+Math.round(R()*180)+' '+cx.toFixed(1)+' '+cy.toFixed(1)+')" opacity=".96"/>';
      for(i=0;i<4;i++){p=pt(cx,cy,cr*0.5);svg+='<circle cx="'+p[0].toFixed(1)+'" cy="'+p[1].toFixed(1)+'" r="'+(3+R()*3).toFixed(1)+'" fill="#fff" opacity=".35"/>';}
    }else if(kind==='egg'){
      for(i=0;i<Math.min(2,Math.round(f*5)+1);i++){p=pt(cx,cy,cr*0.45);svg+='<ellipse cx="'+p[0].toFixed(1)+'" cy="'+p[1].toFixed(1)+'" rx="15" ry="12" fill="#FFFFFF" stroke="#E7E3D6" stroke-width="1.5" transform="rotate('+Math.round(R()*40)+' '+p[0].toFixed(1)+' '+p[1].toFixed(1)+')"/><circle cx="'+p[0].toFixed(1)+'" cy="'+p[1].toFixed(1)+'" r="6" fill="'+c2+'"/>';}
    }else{
      for(i=0;i<cnt*(kind==='grain'?3:1);i++){
        p=pt(cx,cy,cr);
        var X=p[0].toFixed(1),Y=p[1].toFixed(1),rot=Math.round(R()*180);
        if(kind==='slice'){r=(5.5+R()*3).toFixed(1);svg+='<circle cx="'+X+'" cy="'+Y+'" r="'+r+'" fill="'+c+'" stroke="rgba(0,0,0,.16)" stroke-width="1"/><circle cx="'+X+'" cy="'+Y+'" r="'+(r*0.45).toFixed(1)+'" fill="'+(c2||c)+'" opacity=".7"/>';}
        else if(kind==='cube'){svg+='<rect x="'+(p[0]-5.5).toFixed(1)+'" y="'+(p[1]-5.5).toFixed(1)+'" width="11" height="11" rx="2.5" fill="'+c+'" stroke="rgba(0,0,0,.14)" stroke-width="1" transform="rotate('+rot+' '+X+' '+Y+')"/>';}
        else if(kind==='strip'){svg+='<line x1="'+X+'" y1="'+Y+'" x2="'+(p[0]+11).toFixed(1)+'" y2="'+Y+'" stroke="'+c+'" stroke-width="4" stroke-linecap="round" transform="rotate('+rot+' '+X+' '+Y+')"/>';}
        else if(kind==='leaf'){svg+='<ellipse cx="'+X+'" cy="'+Y+'" rx="9" ry="4.5" fill="'+c+'" stroke="rgba(0,0,0,.18)" stroke-width="1" transform="rotate('+rot+' '+X+' '+Y+')"/>';}
        else if(kind==='round'){r=(5+R()*2).toFixed(1);svg+='<circle cx="'+X+'" cy="'+Y+'" r="'+r+'" fill="'+c+'"/><circle cx="'+(p[0]-1.5).toFixed(1)+'" cy="'+(p[1]-1.8).toFixed(1)+'" r="1.8" fill="#fff" opacity=".3"/>';}
        else if(kind==='grain'){svg+='<ellipse cx="'+X+'" cy="'+Y+'" rx="3.2" ry="1.4" fill="'+c+'" stroke="#E4DCC6" stroke-width=".6" transform="rotate('+rot+' '+X+' '+Y+')"/>';}
        else if(kind==='fillet'){svg+='<rect x="'+(p[0]-11).toFixed(1)+'" y="'+(p[1]-5.5).toFixed(1)+'" width="22" height="11" rx="5.5" fill="'+c+'" stroke="rgba(0,0,0,.14)" stroke-width="1" transform="rotate('+rot+' '+X+' '+Y+')"/>';}
        else{svg+='<circle cx="'+X+'" cy="'+Y+'" r="'+(3+R()*1.6).toFixed(1)+'" fill="'+c+'"/>';}
      }
    }
  });
  var hot=!/Salată|Iaurt|Ovăz peste|Brânză de vaci|Bowl cu năut|Terci de ovăz cu|Fructe/i.test(name)||/Supă|Ciorbă/i.test(name);
  if(hot&&cls!=='xs'&&cls!=='sm')svg+='<g class="steam" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"><path d="M82 30c-6-6 6-10 0-18"/><path d="M100 28c-6-6 6-10 0-18"/><path d="M118 30c-6-6 6-10 0-18"/></g>';
  return '<span class="art '+cls+'" aria-hidden="true"><svg viewBox="0 0 200 200" preserveAspectRatio="xMidYMid meet" focusable="false">'+svg+'</svg>'+(function(){var ph=typeof PHOTOS==='undefined'?0:PHOTOS[rec.id]?rec.id:(typeof PHALIAS!=='undefined'&&PHALIAS[rec.id]);return ph?'<img class="phimg" src="img/'+(cls==='xs'||cls==='sm'?'t/':'')+ph+'.webp" alt="" loading="lazy" decoding="async">'+(ph!==rec.id&&cls!=='xs'&&cls!=='sm'?'<span class="phnote">Poză orientativă</span>':''):'';})()+'</span>';
}
function art(rec,cls){return artSvg(rec,cls);}
function pulse(){
  var m=document.querySelector('main');if(!m)return;
  m.classList.remove('fresh');void m.offsetWidth;m.classList.add('fresh');
  clearTimeout(pulse.t);pulse.t=setTimeout(function(){m.classList.remove('fresh');},900);
}

/* Plan */
function macros(rec,k){var n=nutr(rec,k),f=n.f;return '<div class="mac"><span class="mp"><b>'+Math.round(n.p)+' g</b> proteine</span><span class="mq"><b>'+Math.round(n.k)+'</b> kcal</span><span><b>'+Math.round(n.c)+' g</b> carbohidrați</span><span><b>'+Math.round(f)+' g</b> grăsimi</span></div>';}
function potHtml(id){
  var occ=[],tot={},rec=RBY[id];
  plan.forEach(function(day,d){for(var k in day)if(day[k]===id){occ.push(dayInfo(d).name);var sc=slotScale(rec,k);rec.ing.forEach(function(x){tot[x.id]=(tot[x.id]||0)+x.q*PF()*sc;});}});
  if(occ.length<2)return '';
  var h='<details class="pot"><summary>Toată oala: gătești o dată pentru cele '+occ.length+' mese</summary><p class="hint">În plan: '+occ.join(', ')+'.</p><ul class="ing">';
  Object.keys(tot).forEach(function(i){h+='<li><span>'+ING[i].n+'</span><span>'+fmtAmt(tot[i],ING[i].u)+'</span></li>';});
  return h+'</ul></details>';
}
function mealName(k){return MEALSX.filter(function(m){return m.k===k;})[0].n;}
/* Mascota de la buget */
var MASC_LAST='';
function mascotState(cls,kd,left){
  if(cls==='bad')return 'worry';
  var edited=Object.keys(locks).length>0||plan.some(function(day){return selMeals().some(function(m){return !Object.prototype.hasOwnProperty.call(day,m.k)&&poolFor(m.k).length>0;});});
  if(edited)return 'sad';
  if(cls==='warn')return 'rope';
  if(S.econ)return 'coin';
  var hasT=!!(S.kcal||S.prot),goal=S.prof&&S.prof.goal;
  var kOk=!S.kcal||Math.abs(kd-S.kcal)<=S.kcal*0.1;
  var pOk=!S.prot||plan.every(function(day){var p=0;for(var k in day)if(day[k])p+=nutr(RBY[day[k]],k).p;return p>=S.prot*0.97;});
  if(kOk&&pOk){
    if(S.budget>0&&left>=S.budget*0.15)return 'trophy';
    if(S.gym||goal==='masa')return 'gym';
    if(goal==='slab')return 'run';
    return hasT?'flex':'belly';
  }
  if(!pOk)return 'lift';
  if(!kOk)return 'tired';
  if(cbNight())return 'sleep';
  var wd=new Date().getDay();if(wd===0||wd===6)return 'chill';
  return 'ok';
}
function mascotHtml(cls,kd,left){
  var st=mascotState(cls,kd,left),txt,btn='';
  if(st==='worry'){txt='Of! Planul trece peste buget.';btn='<button type="button" class="lnk" data-a="editbudget">Mărește suma</button>';}
  else if(st==='sad'){txt='Hmm… mi-ai schimbat meniul. Sper că știi ce faci.';btn='<button type="button" class="lnk" data-a="mascreset">Pune la loc meniul meu</button>';}
  else if(st==='rope')txt='Echilibru pe muchie: încape, dar am folosit din rezerva de 10%.';
  else if(st==='trophy')txt='Campion! Obiective atinse și îți rămân bani în buzunar.';
  else if(st==='flex')txt=S.prot?'Toate obiectivele sunt atinse: în buget și cu proteinele la zi!':'Toate obiectivele sunt atinse: planul încape în buget!';
  else if(st==='coin'){txt='Bugetul e strâns, așa că am căutat fiecare bănuț: rețete ieftine și sățioase.';}
  else if(st==='gym'){txt='Antrenament reușit: proteinele și caloriile sunt la țintă, în buget!';}
  else if(st==='run'){txt='Pe drumul cel bun: caloriile sunt la țintă și planul încape în buget!';}
  else if(st==='lift'){txt='Ridic greu… Proteinele nu ajung la țintă în toate zilele.';btn='<button type="button" class="lnk" data-a="gen">Încearcă alt plan</button>';}
  else if(st==='tired'){txt='Uf… Caloriile planului sunt departe de țintă.';btn='<button type="button" class="lnk" data-a="tab" data-v="setari">Verifică setările</button>';}
  else if(st==='chill'){txt='E weekend! Planul e gata, tu doar savurează.';}
  else if(st==='belly')txt='Burta plină, buzunarul liniștit. Planul încape în buget!';
  else if(st==='sleep')txt='E târziu… Planul e gata, ne vedem mâine la cumpărături.';
  else txt='Planul e gata! Atinge o masă ca să vezi rețeta.';
  var pop=st!==MASC_LAST&&MASC_LAST!=='';MASC_LAST=st;
  return mascSay(st,txt,btn).replace('class="masc ','class="masc'+(pop?' pop':'')+' ');
}
function renderPlan(){
  var box=el('v-plan'),sy=window.pageYOffset||0,wasOpen={};
  [].forEach.call(box.querySelectorAll('details.meal[open][data-ok]'),function(x){wasOpen[x.getAttribute('data-ok')]=1;});
  if(!plan){box.innerHTML=mascSay('lost','Nu există încă un plan. Deschide Setări și apasă „Generează planul”.');return;}
  var items=shopping(plan),total=items.reduce(function(a,i){return a+i.cost;},0);
  var waste=items.reduce(function(a,i){return a+(i.life<60?i.leftVal:0);},0);
  var B=S.budget,usable=B*0.9,cls,pill;
  if(total>B+0.005){cls='bad';pill='Peste buget';}
  else if(total>usable){cls='warn';pill='Rezerva e folosită';}
  else{cls='good';pill='Încape în buget';}
  var left=B-total,pct=B>0?Math.min(100,total/B*100):100;
  var h='<div class="sum"><div class="sumtop"><div><div class="lbl">Cost la casă</div><div class="tot">'+money(total)+' <small>lei</small></div></div><span class="pill '+cls+'">'+pill+'</span></div>';
  h+='<div class="bar '+cls+'"><i style="width:'+pct+'%"></i><b></b></div>';
  h+='<div class="barnote"><span>din '+money(B)+' lei · <button type="button" class="lnk" data-a="editbudget">schimbă suma</button></span><span>'+(left>=0?'rămân '+money(left)+' lei':'lipsesc '+money(-left)+' lei')+'</span></div>';
  h+='@@MASC@@';
  h+='<div class="budrow"><label for="budget2">Suma ta</label><input id="budget2" type="number" inputmode="decimal" step="any" min="1" value="'+S.budget+'" aria-label="Suma în lei"><span>lei</span><button type="button" class="btn" data-a="applybudget">Refă planul</button></div>';
  h+='<p class="hint">„Cost la casă” e suma pe ambalaje întregi, așa cum le cumperi; prețul de lângă fiecare masă e doar costul porției, din cantitatea folosită. La carnea și legumele vândute la greutate socotim pachete obișnuite (de exemplu pulpele, 1 kg), dar greutatea reală diferă de la pachet la pachet. Restul dintr-un ambalaj e refolosit în alte mese din plan. Neutilizat la final: ≈ '+money(waste)+' lei din produse care se strică.</p>';
  h+='<p class="hint">Linia marcată este limita de 90%. Ultimele 10% ('+money(B*0.1)+' lei) acoperă diferențele de preț din magazin.</p>';
  if(S.econ)h+='<p class="hint wn">Suma aleasă e mică pentru ținta ta. Am ales cele mai ieftine rețete (ouă, pui, cartofi, orez, fasole), ca să te apropii cât se poate de buget.'+(cls==='bad'?' Tot nu încape: mărește suma, scade ținta de calorii sau treci unele mese pe ouă, fasole și orez.':'')+'</p>';
  if(cls==='bad'&&!S.econ)h+='<p class="hint">Bugetul e prea mic pentru aceste setări. Încearcă mai puține mese, mai puține zile sau mai puține restricții.</p>';
  var kt=0;plan.forEach(function(day){for(var k in day)if(day[k])kt+=nutr(RBY[day[k]],k).k;});
  var kd=kt/plan.length;
  if(S.carb||S.fat){var mcs=0,mps=0,mfs=0;plan.forEach(function(day){for(var k in day)if(day[k]){var nm=nutr(RBY[day[k]],k);mcs+=nm.c;mps+=nm.p;mfs+=nm.f;}});h+='<p class="hint">Media planului pe zi, pe persoană: '+Math.round(mcs/plan.length)+' g carbohidrați, '+Math.round(mps/plan.length)+' g proteine, '+Math.round(mfs/plan.length)+' g lipide.</p>';}
  if(S.kcal)h+='<p class="hint'+(cls==='bad'?' wn':'')+'">Țintă: '+S.kcal+' kcal pe zi pe persoană. Planul are ≈ '+Math.round(kd/10)*10+' kcal.'+(cls==='bad'?' Cu suma aleasă nu încape: mărește suma sau scade ținta.':'')+'</p>';
  else if(kd<1500)h+='<p class="hint wn">Planul are ≈ '+Math.round(kd/10)*10+' kcal pe zi pe persoană, sub nevoile obișnuite ale unui adult. Alege o țintă de calorii din Setări sau mărește bugetul.</p>';
  if(shopLocked())h+='<p class="hint wn">Fără cont poți planifica până la 3 zile și nu vezi lista de cumpărături. <button type="button" class="lnk" data-x="acct">Creează cont gratuit</button> pentru 7 zile și lista completă.</p>';
  h+='</div>';
  h=h.replace('@@MASC@@',mascotHtml(cls,kd,left));
  h+=autoNote();
  if(sig!==curSig()){
    h+=mascSay('think','Ai schimbat setările după ultimul plan. Mă gândesc la un meniu nou?','<button type="button" class="btn" data-a="gen">Regenerează planul</button>');
  }
  selMeals().forEach(function(m){
    var n=poolFor(m.k).length;
    if(n===0)h+=mascSay('lost','Pentru '+m.n.toLowerCase()+' nu am nicio rețetă potrivită restricțiilor și alimentelor excluse. Acea masă lipsește din plan.');
    else if(n<3)h+='<div class="note">Pentru '+m.n.toLowerCase()+' am doar '+n+(n===1?' rețetă potrivită':' rețete potrivite')+' restricțiilor și alimentelor excluse, așa că se repetă des.</div>';
  });
  var cntR={},tm=0;plan.forEach(function(day){for(var k in day)if(day[k]&&k!=='p'){cntR[day[k]]=(cntR[day[k]]||0)+1;tm++;}});
  var nf=Object.keys(cntR).length,nrep=Object.keys(cntR).filter(function(i){return cntR[i]>1;}).length;
  h+='<div class="stats"><div><b>'+nf+'</b><span>feluri</span></div><div><b>'+tm+'</b><span>mese</span></div><div><b>'+nrep+'</b><span>se repetă</span></div></div>';
  h+=healthBanner();
  h+='<p class="hint">Atinge o masă ca să vezi ingredientele și pașii. Poți alege rețeta dorită din listă la fiecare masă.</p>';
  plan.forEach(function(day,d){
    var ks=MEALSX.filter(function(m){return Object.prototype.hasOwnProperty.call(day,m.k);});
    var dc=0,dn={k:0,p:0,c:0,na:0,sf:0,fi:0,su:0,f:0};
    ks.forEach(function(m){if(day[m.k]){var rr=RBY[day[m.k]],nn=nutr(rr,m.k);dc+=pcost(rr,m.k)*PF();dn.k+=nn.k;dn.p+=nn.p;dn.c+=nn.c;dn.na+=nn.na;dn.sf+=nn.sf;dn.fi+=nn.fi;dn.su+=nn.su;dn.f+=nn.f;}});
    var di=dayInfo(d),fa=isFast(d),pok=!S.prot||dn.p>=S.prot*0.97;
    var tdy=new Date(),isT=di.wd===tdy.getDay()&&di.date===tdy.getDate()+' '+MON[tdy.getMonth()];
    var mainId=day.l||day.d||day.b||day.s||day.t,heroRec=mainId?RBY[mainId]:null;
    h+='<section class="day cbday'+(isT?' today':'')+'"'+(isT?' aria-current="date"':'')+'><div class="dhero">'+(heroRec?art(heroRec,'hero'):'')+'<span class="dbadge"><b>'+(di.wd>=0?WDS[di.wd]:String(d+1))+'</b><small>'+(di.date?di.date.split(' ')[0]:'')+'</small></span>'+(isT?'<span class="dtoday">Azi</span>':'')+'</div><h3><span>'+di.name.charAt(0).toUpperCase()+di.name.slice(1)+(di.date?' <span class="dd">'+di.date+'</span>':'')+(fa?' <span class="own">post</span>':'')+'</span><small>≈ '+money(dc)+' lei</small></h3><p class="hint daym"><span class="dp '+(pok?'ok':'lo2')+'">'+Math.round(dn.p)+' g proteine'+(S.prot?(pok?' ✓':' · sub pragul de '+S.prot+' g'):'')+'</span> · '+Math.round(dn.k/10)*10+' kcal · '+Math.round(dn.c)+' g carbohidrați'+((S.carb||S.fat)?' · '+Math.round(dn.f)+' g lipide':'')+' · pe persoană</p>';
    if(S.kcal&&dn.k<S.kcal*0.88)h+='<p class="hint daym">Îți mai lipsesc ≈ '+Math.round((S.kcal-dn.k)/10)*10+' kcal față de țintă. Poți adăuga o gustare (un pumn de semințe sau nuci ≈ 150–350 kcal) sau recuperezi în zilele următoare. <button type="button" class="lnk" data-a="addsnack" data-d="'+d+'">Adaugă o gustare</button></p>';
    if(S.fat&&dn.f>S.fat+0.5)h+='<p class="hint daym wn">Ziua are '+Math.round(dn.f)+' g lipide, peste ținta ta de '+S.fat+' g. Schimbă o masă din listă sau scade porția de ulei.</p>';
    h+=healthDayHtml(dn,day);
    ks.forEach(function(m){
      var id=day[m.k];
      if(!id){h+='<div class="meal"><div class="empty" style="padding:12px 0"><span class="mk">'+m.n+'</span> Nicio rețetă potrivită</div></div>';return;}
      var rec=RBY[id],pc=pcost(rec,m.k),key=d+'-'+m.k,open=keepOpen===key||!!wasOpen[key+':'+id],own=locks[key]===id;
      h+='<details class="meal" data-ok="'+key+':'+id+'"'+(open?' open':'')+'><summary>'+art(rec,'sm')+'<span class="mt"><span class="mk">'+m.n+'</span><span class="mn">'+rec.name+(own?' <span class="own">alegerea ta</span>':'')+(cntR[id]>1?' <span class="own">×'+cntR[id]+'</span>':'')+'</span></span><span class="mc"><span class="tmin">'+clockSvg()+rec.min+' min</span>≈ '+money(pc*PF())+' lei</span><span class="more"><button type="button" class="rmx" data-a="rmmeal" data-d="'+d+'" data-k="'+m.k+'">Scoate din meniu</button></span></summary><div class="mb">'+art(rec,'lg');
      h+='<p class="tmeta">'+clockSvg()+'<span>Timp de gătire: <b>'+rec.min+' min</b> · '+cuisName(rec)+'</span></p>';h+=macros(rec,m.k);h+=rateHtml(id,d,m.k);h+='<h4>Ingrediente pentru '+S.persons+(S.persons===1?' persoană':' persoane')+'</h4><ul class="ing">';
      rec.ing.forEach(function(x){
        var g=ING[x.id];
        h+='<li><span>'+g.n+(S.pantry[x.id]?'<em>din casă</em>':'')+'</span><span>'+houseAmt(x.id,x.q*PF()*slotScale(rec,m.k),g.u)+'</span></li>';
      });
      h+='</ul>'+condHtml(rec)+potHtml(id)+'<h4>Pași</h4><ol class="steps">'+rec.steps.map(function(s){return '<li>'+s+'</li>';}).join('')+'</ol><p class="hint">Pe porție: '+nfmt(nutr(rec,m.k))+'. Valori orientative.</p>';
      h+='<div class="mfoot"><span>'+rec.min+' min · ≈ '+money(pc)+' lei / porție (cantitatea folosită)'+(S.kcal&&slotScale(rec,m.k)!==1?' · porție ×'+trim(slotScale(rec,m.k)):'')+'</span></div>';
      if(m.k!=='p')h+='<div class="acts"><button type="button" class="btn ghost" data-a="pick" data-d="'+d+'" data-k="'+m.k+'">Alege din listă</button><button type="button" class="btn ghost" data-a="swap" data-d="'+d+'" data-k="'+m.k+'">Altă rețetă</button>'+(own?'<button type="button" class="btn ghost" data-a="unlock" data-d="'+d+'" data-k="'+m.k+'">Lasă aplicația să aleagă</button>':'')+'</div>';
      h+='</div></details>';
    });
    h+='</section>';
  });
  if(shopLocked()){
    var sm=selMeals(),dd,mi,pl2,rc;
    h+='<div class="lockdays" aria-hidden="true">';
    for(dd=DN();dd<7;dd++){
      h+='<section class="day lockday"><h3><span>'+dayInfo(dd).name.charAt(0).toUpperCase()+dayInfo(dd).name.slice(1)+(dayInfo(dd).date?' <span class="dd">'+dayInfo(dd).date+'</span>':'')+'</span><small>≈ ??? lei</small></h3><div class="lkb">';
      for(mi=0;mi<sm.length;mi++){pl2=poolFor(sm[mi].k);rc=pl2.length?pl2[(dd*7+mi*3)%pl2.length]:null;h+='<div class="meal"><div class="mk">'+sm[mi].n+'</div><div class="lkn">'+(rc?rc.name:'Rețetă')+'</div></div>';}
      h+='</div></section>';
    }
    h+='</div><div class="lockbox"><h3>Încă '+(7-DN())+' zile te așteaptă</h3><p>Cu un cont gratuit planifici toată săptămâna și primești lista de cumpărături.</p><button type="button" class="btn" data-x="acct">Creează cont gratuit</button></div>';
  }
  h+='<div style="margin-top:28px"><button type="button" class="btn ghost" data-a="gen">Generează alt plan</button><p class="hint">Rețetele alese de tine rămân în plan, restul se refac.</p><button type="button" class="btn ghost" data-w="redo" style="margin-top:10px">Refă chestionarul</button><p class="hint">Obiectiv, gusturi, bucătărie, zile și buget, de la capăt.</p></div>';
  h+=legalFoot();
  box.innerHTML=h;
  keepOpen=null;
  if(sy>0){window.scrollTo(0,sy);}
  if(typeof cbFocus==='function')setTimeout(cbFocus,0);
}

/* Cumpărături */
function ideasFor(id){
  var inPlan={};
  plan.forEach(function(day){for(var k in day)if(day[k])inPlan[day[k]]=1;});
  var l=RECIPES.filter(function(x){return allowed(x)&&!inPlan[x.id]&&x.ing.some(function(i){return i.id===id;});});
  l.sort(function(a,b){
    var qa=a.ing.filter(function(i){return i.id===id;})[0].q,qb=b.ing.filter(function(i){return i.id===id;})[0].q;
    return qb-qa;
  });
  return l.slice(0,2).map(function(x){return x.name;});
}
function shopText(){
  var items=shopping(plan),total=items.reduce(function(a,i){return a+i.cost;},0),L=[tx('Lista de cumpărături'),''],any=false;
  CATS.forEach(function(c){
    var list=items.filter(function(i){return i.c===c;}).sort(function(a,b){return a.n.localeCompare(b.n,'ro');});
    if(!list.length)return;
    L.push(tx(c).toUpperCase());
    list.forEach(function(i){var ln=tx(i.n)+' · '+tx(packLabel(i).replace(/\u00a0/g,' '))+' · '+money(i.cost)+' lei';L.push(checked[i.id]?'☑ ~'+ln+'~':'☐ '+ln);any=true;});
    L.push('');
  });
  L.push(tx('Total estimat')+': ≈ '+money(total)+' lei '+tx('(la casă poate diferi)'));
  L.push('',tx('Făcută cu CosmoBite')+': https://cosmobitebudget.ro/');
  var t=L.join('\n');
  return LANG==='en'?t.replace(/(\d),(\d)/g,'$1.$2'):t;
}
function shopShare(copyOnly){
  if(!plan)return;var t=shopText();
  function cp(){
    function ok(){toast('Lista a fost copiată.');}
    if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).then(ok,function(){fb();});}else fb();
    function fb(){var x=document.createElement('textarea');x.value=t;x.style.cssText='position:fixed;opacity:0';document.body.appendChild(x);x.select();try{document.execCommand('copy');ok();}catch(e){}document.body.removeChild(x);}
  }
  if(copyOnly||!navigator.share){if(!copyOnly&&!navigator.share){window.open('https://wa.me/?text='+encodeURIComponent(t),'_blank');}else cp();return;}
  navigator.share({title:'Lista de cumpărături',text:t}).catch(function(){});
}
function renderShop(){
  var box=el('v-cump');
  if(shopLocked()){box.innerHTML='<div class="lockbox"><h3>Lista de cumpărături e pentru conturi</h3><p>Creează un cont gratuit și primești lista completă de cumpărături, cu prețuri pe ambalaje întregi, plus planuri de până la 7 zile.</p><button type="button" class="btn" data-x="acct">Creează cont gratuit</button></div>';return;}
  if(!plan){box.innerHTML=mascSay('lost','Lista apare după ce generezi un plan.');return;}
  if(typeof adShopLocked==='function'&&adShopLocked()){box.innerHTML=adShopHtml();return;}
  var items=shopping(plan),total=items.reduce(function(a,i){return a+i.cost;},0);
  var sh=function(t){return total>0?Math.round(items.reduce(function(a,i){return a+(i.src===t?i.cost:0);},0)/total*100):0;};var pc1=sh('c')+sh('l'),pc2=sh('o')+sh('a'),pc3=Math.max(0,100-pc1-pc2);
  var nChk=items.filter(function(i){return checked[i.id];}).length,allChk=items.length>0&&nChk===items.length;
  var h=(allChk?mascSay('jump','Ai luat tot! Poftă bună la gătit!'):mascSay('cart',nChk?'Mai ai '+(items.length-nChk)+' produse de pus în coș.':'Lista e gata! Bifează ce pui în coș.'))+'<div class="shshare"><button type="button" class="btn" data-a="shshare">Trimite lista</button><button type="button" class="btn ghost" data-a="shcopy">Copiază lista</button></div><p class="hint" style="margin-top:0">Bifează ce ai pus în coș. Cumperi ambalaje întregi, iar sub fiecare produs vezi în ce zile îl folosești.</p>';
  h+=S.store==='lidl'?'<p class="hint">Prețuri reale Lidl, din lista zilnică de pe '+priceDate()+' și din catalog: '+(pc1+pc2)+'% din cost. Estimări: '+pc3+'%.</p>':(function(){var nr=items.filter(function(i){return i.src==='r';}).length,ne=items.length-nr;return '<p class="hint">'+(nr?'Prețuri din Monitorul Prețurilor pentru '+nr+' din '+items.length+' produse.'+(ne?' Pentru celelalte '+ne+' folosim un preț estimat, scris sub fiecare produs.':''):'Prețuri estimate: magazinul nu apare încă în Monitorul Prețurilor pentru aceste produse.')+'</p>';})()
  CATS.forEach(function(c){
    var list=items.filter(function(i){return i.c===c;}).sort(function(a,b){return a.n.localeCompare(b.n,'ro');});
    if(!list.length)return;
    var sub=list.reduce(function(a,i){return a+i.cost;},0);
    h+='<div class="cat"><h2><span>'+c+'</span><span>'+money(sub)+' lei</span></h2>';
    list.forEach(function(i){
      var on=!!checked[i.id],rest=i.left>i.pack*0.02?' · rămân '+fmtAmt(i.left,i.u):' · folosit integral';
      h+='<label class="it'+(on?' on':'')+'"><input type="checkbox" class="chk" data-id="'+i.id+'"'+(on?' checked':'')+'><span class="nm">'+i.n+'<em>'+packLabel(i)+' · folosești '+fmtAmt(i.need,i.u)+rest+'</em><em>Ziua '+i.days.map(function(d){return d+1;}).join(', ')+' · '+srcLabel(i)+' · <button type="button" class="lnk pfl" data-a="pfix" data-id="'+i.id+'">corectează prețul</button></em>';
      if(i.spoil)h+='<em class="wn">'+(i.frz?'Se ține ~'+i.life+' zile în frigider. Congelează porțiile pentru ziua '+(i.last+1)+'.':'Se ține ~'+i.life+' zile. Ultima folosire e în ziua '+(i.last+1)+', cumpără-l mai târziu.')+'</em>';
      h+='</span><span class="pr">'+money(i.cost)+' lei</span></label>';
      if(pfEdit===i.id)h+='<div class="pfbox"><label for="pfv">Cât costă ambalajul la raft?</label><div class="pfpk"><span>Ambalaj</span> <b>'+fmtAmt(i.pack,i.u)+'</b></div><div class="pfrow"><input id="pfv" type="number" inputmode="decimal" step="any" min="0.01" placeholder="lei" value="'+(S.up[i.id]||'')+'"><span>lei</span><button type="button" class="btn" data-a="pfsave" data-id="'+i.id+'">Salvează</button></div><div class="pfrow2">'+(S.up[i.id]?'<button type="button" class="lnk" data-a="pfreset" data-id="'+i.id+'">Șterge prețul meu</button>':'')+'<button type="button" class="lnk" data-a="pfcancel">Anulează</button></div></div>';
    });
    h+='</div>';
  });
  if(!items.length)h+='<p class="empty">Nu e nimic de cumpărat pentru setările actuale.</p>';
  var lo=items.filter(function(i){return i.life<60&&i.leftVal>=0.4;}).sort(function(a,b){return b.leftVal-a.leftVal;}).slice(0,5);
  if(lo.length){
    var lsum=lo.reduce(function(a,i){return a+i.leftVal;},0);
    h+='<div class="cat"><h2><span>Rămâne după plan</span><span>≈ '+money(lsum)+' lei</span></h2><p class="hint" style="margin-top:0">Ce nu se termină în plan și cu ce poți folosi restul.</p>';
    lo.forEach(function(i){
      var ideas=ideasFor(i.id);
      h+='<div class="lo"><b>'+i.n+'</b> · '+fmtAmt(i.left,i.u)+' (≈ '+money(i.leftVal)+' lei)<span class="mut">'+(ideas.length?'Poți găti: '+ideas.join(' sau '):'Îl poți adăuga la o salată sau o supă.')+'</span></div>';
    });
    h+='</div>';
  }
  h+='<div class="shtot"><span>Total estimat</span><span>'+money(total)+' lei</span></div>';
  h+='<p class="hint">Totalul include ambalajele întregi. Prețurile reale diferă puțin de la magazin la magazin.</p>';
  var home=Object.keys(S.pantry).filter(function(id){return S.pantry[id]&&ING[id];}).map(function(id){return ING[id].n.toLowerCase();});
  if(home.length)h+='<p class="hint">Nu am inclus ce ai în casă: '+home.join(', ')+'.</p>';
  h+=legalFoot();
  box.innerHTML=h;
}

/* Alegerea rețetei dintr-o listă */
function dlabel(dl){
  if(Math.abs(dl)<0.05)return {t:'fără cost în plus',c:'good'};
  if(dl<0)return {t:'−'+money(-dl)+' lei la total',c:'good'};
  return {t:'+'+money(dl)+' lei la total',c:dl>1.5?'warn':'mut'};
}
function openPick(d,k){
  pick={d:d,k:k,all:true,az:false};
  el('sh-sub').textContent=dayInfo(d).name+(dayInfo(d).date?' · '+dayInfo(d).date:'');
  el('sh-title').textContent=mealName(k);
  if(!el('pickm')&&typeof mascImg==='function')el('sh-sub').insertAdjacentHTML('afterend','<div class="pickm" id="pickm">'+mascImg('search')+'<span>Caut rețeta potrivită pentru tine…</span></div>');
  el('pq').value='';
  el('sheet').hidden=false;
  try{document.body.style.overflow='hidden';}catch(e){}
  renderPick();
  var box=document.querySelector('.sh-box');if(box&&box.focus)box.focus();
}
function closePick(){
  pick=null;el('sheet').hidden=true;
  try{document.body.style.overflow='';}catch(e){}
}
function renderPick(){
  if(!pick||!plan)return;
  var q=(el('pq').value||'').trim().toLowerCase(),cur=plan[pick.d][pick.k],base=realCost(plan);
  var list=RECIPES.filter(function(x){
    if(!allowed(x))return false;
    if(!pick.all&&x.meals.indexOf(mk(pick.k))<0)return false;
    if(pick.fav&&!S.fav[x.id])return false;
    if(q){
      var hay=x.name.toLowerCase()+' '+x.ing.map(function(i){return ING[i.id].n.toLowerCase();}).join(' ');
      if(hay.indexOf(q)<0)return false;
    }
    return true;
  }).map(function(x){
    plan[pick.d][pick.k]=x.id;var dl=realCost(plan)-base;plan[pick.d][pick.k]=cur;
    return {r:x,dl:dl};
  });
  list.forEach(function(it){it.fit=it.r.meals.indexOf(mk(pick.k))>-1?0:1;});
  list.sort(function(a,b){return pick.az?a.r.name.localeCompare(b.r.name,'ro'):(a.fit-b.fit||a.dl-b.dl||a.r.name.localeCompare(b.r.name,'ro'));});
  el('pchips').innerHTML='<button type="button" class="chip" data-a="pall" aria-pressed="'+pick.all+'">Toate rețetele</button><button type="button" class="chip" data-a="paz" aria-pressed="'+pick.az+'">Ordine A–Z</button><button type="button" class="chip" data-a="pfav" aria-pressed="'+!!pick.fav+'">Favorite</button>';
  var h='';
  list.forEach(function(it){
    var x=it.r,n=nutr(x,pick.k),dl=dlabel(it.dl),isCur=x.id===cur;
    h+='<button type="button" class="prow" data-a="choose" data-id="'+x.id+'"'+(isCur?' aria-current="true"':'')+'>'+art(x,'xs')+'<span class="pn">'+x.name+'</span><span class="pd '+(isCur?'mut':dl.c)+'">'+(isCur?'în plan acum':dl.t)+'</span><span class="ps">≈ '+Math.round(n.k/10)*10+' kcal · '+Math.round(n.p)+' g proteine · '+Math.round(n.c)+' g carbohidrați · '+x.min+' min</span></button>';
  });
  if(!list.length)h='<p class="empty">Nicio rețetă nu se potrivește. Încearcă „Toate rețetele” sau altă căutare.</p>';
  el('plist').innerHTML=h;
}
function choose(id){
  if(!pick||!RBY[id])return;
  var d=pick.d,k=pick.k;
  plan[d][k]=id;locks[d+'-'+k]=id;keepOpen=d+'-'+k;
  closePick();save();refresh();toast('Rețeta a fost pusă în plan');
}

/* Interfață */
function show(v){
  ['setari','plan','cump','frigider','cos'].forEach(function(k){var x=el('v-'+k);if(x)x.hidden=k!==v;});
  if(v==='frigider'&&typeof frRender==='function')frRender();
  if(v==='cos'&&typeof cosRender==='function')cosRender();
  Array.prototype.forEach.call(document.querySelectorAll('[data-a="tab"]'),function(b){
    if(b.dataset.v===v)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current');
  });
  try{localStorage.setItem(KEY+'-tab',v);}catch(e){}
  window.scrollTo(0,0);pulse();
}
function toast(msg){
  var t=el('toast');t.textContent=msg;t.hidden=false;
  clearTimeout(toastT);toastT=setTimeout(function(){t.hidden=true;},2800);
}
function refresh(){renderPlan();renderShop();}
function swap(d,k){
  var pl=poolFor(k,d),cur=plan[d][k];
  var c=pl.filter(function(x){return x.id!==cur&&!(d>0&&plan[d-1][k]===x.id)&&!(d<plan.length-1&&plan[d+1][k]===x.id);});
  if(!c.length)c=pl.filter(function(x){return x.id!==cur;});
  if(!c.length){toast('Nu am alte rețete pentru această masă cu restricțiile alese.');return;}
  plan[d][k]=c[rnd(c.length)].id;delete locks[d+'-'+k];
  keepOpen=d+'-'+k;save();refresh();
}
function histSnap(){
  if(!plan||!validPlan(plan))return;
  var js=JSON.stringify(plan);
  if(hist.length&&JSON.stringify(hist[0].plan)===js)return;
  hist.unshift({t:new Date().toISOString(),plan:JSON.parse(js)});
  if(hist.length>8)hist.length=8;
}
/* „Alimente pe care nu le vreau”: arătăm doar cele mai des evitate; restul se găsesc din căutare sau cu „+ încă N” */
var DIS_N=8,DIS_TOP={};DIS_TOP[LF]=['ceapa','usturoi','ciuperci','vinete','dovlecei','ardei','brocoli','conopida','spanac','varza','avocado','rosii'];
DIS_TOP[LO]=['lapte','oua','branzavaci','telemea','smantana','cascaval','iaurtg','unt','feta','branzatopita'];
DIS_TOP[CP]=['peste','ton','somon','creveti','ficat','tocata','ceafa','pui','curcan','bacon','carnati','miel'];
DIS_TOP[CM]=['fasole','nut','linte','masline','maioneza','nuci','arahide','tofu','cuscus','quinoa','malai','zacusca'];
/* „Am deja în casă”: 8 produse de bază, „+ încă N” din cămară, restul alimentelor doar din căutare (apar când sunt bifate) */
function pantryChips(){
  var cm=Object.keys(ING).filter(function(id){return ING[id].c===CM&&PANTRY.indexOf(id)<0;}).sort(function(a,b){return ING[a].n.localeCompare(ING[b].n,'ro');});
  var rest=Object.keys(ING).filter(function(id){return ING[id].c!==CM&&PANTRY.indexOf(id)<0;}).sort(function(a,b){return ING[a].n.localeCompare(ING[b].n,'ro');});
  var b=function(id,cls){return '<button type="button" class="chip'+cls+'" data-a="pantry" data-p="'+id+'" aria-pressed="'+(!!S.pantry[id])+'">'+ING[id].n+'</button>';};
  return '<div class="chips lim">'+PANTRY.map(function(id){return b(id,'');}).join('')+cm.map(function(id){return b(id,' xtra');}).join('')+rest.map(function(id){return b(id,' xtra2');}).join('')+
    '<button type="button" class="chip dmore" data-a="dismore">+ încă '+cm.length+'</button></div>';
}
function pantrySearch(q){
  var box=el('pan-r');if(!box)return;var n=fnz(q.trim());
  if(n.length<2){box.hidden=true;box.innerHTML='';return;}
  var r=smartFind(Object.keys(ING),smartIngName,q,8);
  box.hidden=false;
  box.innerHTML=r.length?r.map(function(id){return '<button type="button" class="fr" data-a="pantry" data-p="'+id+'">'+ING[id].n+(S.pantry[id]?' ✓':'')+'</button>';}).join(''):
    '<p class="hint">Nu folosim acest aliment în rețete, așa că nu schimbă costul planului.</p>';
}
function histLabel(e){
  var d=new Date(e.t),z=function(n){return ('0'+n).slice(-2);};
  var p=e.plan[0]||{},nm=[];['b','l','d'].forEach(function(k){if(p[k]&&RBY[p[k]])nm.push(RBY[p[k]].name);});
  return {when:z(d.getDate())+'.'+z(d.getMonth()+1)+' · '+z(d.getHours())+':'+z(d.getMinutes()),days:e.plan.length,first:nm.join(', ')};
}
function histHtml(){
  if(!hist.length)return '';
  var h='<div class="hist"><h3>Planuri anterioare</h3><p class="hint">Dacă ai făcut deja cumpărăturile pentru un plan, îl poți pune înapoi. Lista de cumpărături se actualizează.</p>';
  hist.forEach(function(e,i){var L=histLabel(e);h+='<div class="hrow"><div class="ht"><b>'+L.when+'</b> · '+L.days+' zile<span>Ziua 1: '+L.first+'</span></div><button type="button" class="btn ghost" data-a="histback" data-i="'+i+'">Pune înapoi</button></div>';});
  return h+'</div>';
}
function histBack(i){
  var e=hist[i];if(!e)return;
  var n=DN();
  if(e.plan.length<n){toast('Planul acela are doar '+e.plan.length+' zile. Schimbă numărul de zile din Setări.');return;}
  histSnap();
  plan=JSON.parse(JSON.stringify(e.plan)).slice(0,n);locks={};sig=curSig();checked={};
  save();refresh();window.scrollTo(0,0);toast('Planul a fost pus înapoi');
}
function gen(){
  if(!selMeals().length){toast('Alege cel puțin o masă.');show('setari');return;}
  if(typeof mascFlash==='function')mascFlash('chef','Gătesc un plan nou…');
  histSnap();
  plan=generate(lockedMap());sig=curSig();checked={};save();refresh();show('plan');
}
function regenQuiet(){
  if(!selMeals().length){syncSettings();refresh();return;}
  histSnap();
  plan=generate(lockedMap());sig=curSig();checked={};save();syncSettings();refresh();pulse();
}
function regenAll(){locks={};if(window.__MPB_TEST)window.__MPB_TEST.locks=locks;regenQuiet();}
document.addEventListener('click',function(e){
  var t=e.target.closest('[data-a]');if(!t)return;
  var a=t.dataset.a;
  if(a==='tab'){show(t.dataset.v);if(t.dataset.v==='setari')syncSettings();}
  else if(a==='step'){
    var f=t.dataset.f,max=f==='persons'?8:14;
    S[f]=Math.min(max,Math.max(1,S[f]+parseInt(t.dataset.d,10)));if(f==='persons')S.pf=0;
    save();syncSettings();refresh();
  }
  else if(a==='addsnack'){var dd=parseInt(t.dataset.d,10),day=plan[dd];if(day){if(SNACKS.every(function(k){return day[k];}))toast('Ai deja trei gustări în ziua asta.');else if(addSnackTo(day)){save();refresh();toast('Gustare adăugată');}else toast('Nu am găsit o gustare care să încapă în lipidele zilei.');}}
  else if(a==='meal'){mealToggle(t.dataset.k);save();syncSettings();refresh();}
  else if(a==='restr'){S.restr[t.dataset.r]=!S.restr[t.dataset.r];save();syncSettings();refresh();}
  else if(a==='pantry'){S.pantry[t.dataset.p]=!S.pantry[t.dataset.p];if(!S.pantry[t.dataset.p])delete S.pantry[t.dataset.p];save();syncSettings();refresh();var pq=el('pan-q');if(pq&&t.classList.contains('fr')){pq.value='';pantrySearch('');}}
  else if(a==='gen')gen();
  else if(a==='mascreset'){locks={};gen();toast('Am pus la loc meniul meu');}
  else if(a==='rmmeal'){e.preventDefault();var rmd=t.dataset.d,rmk=t.dataset.k;if(plan[rmd]){delete plan[rmd][rmk];delete locks[rmd+'-'+rmk];keepOpen=null;save();refresh();toast('Masa a fost scoasă din meniu.');}}
  else if(a==='shshare'){if(typeof mascFlash==='function')mascFlash('selfie','Gata de cumpărături!');shopShare(false);}
  else if(a==='shcopy'){if(typeof mascFlash==='function')mascFlash('selfie','Lista e copiată!');shopShare(true);}
  else if(a==='histback')histBack(parseInt(t.dataset.i,10));
  else if(a==='kcal'){S.kcal=parseFloat(t.dataset.v);save();regenQuiet();toast(S.kcal?'Plan refăcut pentru '+S.kcal+' kcal pe zi':'Ținta de calorii a fost scoasă');}
  else if(a==='pkg'){var rk=parseFloat(t.dataset.v),wk=S.prof.w;if(!S.kcal){toast('Alege mai întâi o țintă de calorii.');return;}var pg2=Math.round(rk*wk),fg2=Math.round(wk),cg2=Math.round((S.kcal-4*pg2-9*fg2)/4);if(cg2<20){toast('Caloriile sunt prea puține pentru aceste proteine și lipide.');return;}S.prot=pg2;S.fat=fg2;S.carb=Math.min(800,cg2);S.mu='g';save();regenQuiet();syncSettings();toast('Plan refăcut: '+pg2+' g proteine, '+fg2+' g lipide, '+S.carb+' g carbohidrați');}
  else if(a==='gymoff'){S.gym=false;save();syncSettings();toast('Poți alege din nou caloriile.');}
  else if(a==='hol'){S.hol=t.dataset.v;save();regenAll();syncSettings();toast(S.hol?'Plan refăcut cu rețete de sărbători':'Rețetele de sărbători au fost scoase');}
  else if(a==='mu'){S.mu=t.dataset.v==='pct'?'pct':'g';save();syncSettings();}
  else if(a==='dismore'){var g=t.parentNode;g.classList.add('all');t.remove();}
  else if(a==='dis'){S.dislike[t.dataset.i]=!S.dislike[t.dataset.i];if(!S.dislike[t.dataset.i])delete S.dislike[t.dataset.i];save();syncSettings();refresh();}
  else if(a==='applybudget'){var b2=el('budget2');var v2=b2?parseFloat(b2.value):NaN;if(!isFinite(v2)||v2<=0){toast('Scrie o sumă mai mare ca 0.');return;}adRegen(function(){S.budget=v2;save();if(typeof mascFlash==='function')mascFlash('calc','Recalculez bugetul…');regenAll();toast('Plan refăcut pentru '+money(S.budget)+' lei');});}
  else if(a==='preset'){S.budget=parseFloat(t.dataset.v);save();regenAll();toast('Plan refăcut pentru '+money(S.budget)+' lei');}
  else if(a==='editbudget'){show('setari');var bb=el('budget');if(bb){bb.focus();try{bb.select();}catch(x){}}}
  else if(a==='swap'){var swd=parseInt(t.dataset.d,10),swk=t.dataset.k;adSwap(function(){swap(swd,swk);});}
  else if(a==='pick')openPick(parseInt(t.dataset.d,10),t.dataset.k);
  else if(a==='pfix'){e.preventDefault();pfEdit=t.dataset.id;renderShop();var pv=el('pfv');if(pv)pv.focus();}
  else if(a==='pfcancel'){pfEdit=null;renderShop();}
  else if(a==='pfsave'){var pi=t.dataset.id,pv2=el('pfv'),vv=pv2?parseFloat(pv2.value):NaN;if(!isFinite(vv)||vv<=0||vv>=10000){toast('Scrie un preț mai mare ca 0.');return;}S.up[pi]=Math.round(vv*100)/100;pfEdit=null;applyStore();NC={};save();refresh();toast('Prețul tău a fost salvat.');}
  else if(a==='pfreset'){var pj=t.dataset.id;delete S.up[pj];pfEdit=null;applyStore();NC={};save();refresh();toast('Prețul tău a fost șters.');}
  else if(a==='unlock'){delete locks[t.dataset.d+'-'+t.dataset.k];keepOpen=t.dataset.d+'-'+t.dataset.k;save();refresh();}
  else if(a==='closepick')closePick();
  else if(a==='pall'){pick.all=!pick.all;renderPick();}
  else if(a==='paz'){pick.az=!pick.az;renderPick();}
  else if(a==='pfav'){pick.fav=!pick.fav;renderPick();}
  else if(a==='star'){
    var sid=t.dataset.id,sn=parseInt(t.dataset.n,10),scur=S.rate[sid]||0;
    if(scur===sn){delete S.rate[sid];delete S.like[sid];delete S.dis[sid];sn=0;}
    else{S.rate[sid]=sn;if(sn>=4){S.like[sid]=1;delete S.dis[sid];}else if(sn<=2){S.dis[sid]=1;delete S.like[sid];delete S.fav[sid];toast('Nu o mai punem în planurile viitoare.');}else{delete S.like[sid];delete S.dis[sid];}}
    keepOpen=t.dataset.d+'-'+t.dataset.k;save();refresh();renderDis();if(typeof acctVote==='function')acctVote(sid,sn);
  }
  else if(a==='rate'){
    var rid=t.dataset.id,rd=parseInt(t.dataset.d,10),rk=t.dataset.k;
    if(t.dataset.v==='up'){if(S.like[rid])delete S.like[rid];else{S.like[rid]=1;delete S.dis[rid];}keepOpen=rd+'-'+rk;save();refresh();}
    else{
      if(S.dis[rid]){delete S.dis[rid];keepOpen=rd+'-'+rk;save();refresh();renderDis();}
      else{S.dis[rid]=1;delete S.like[rid];delete S.fav[rid];
        plan.forEach(function(day,di){Object.keys(day).forEach(function(kk){if(day[kk]===rid){delete locks[di+'-'+kk];swap(di,kk);}});});
        save();refresh();renderDis();toast('Nu o mai punem în plan.');}
    }
  }
  else if(a==='rfav'){var fid=t.dataset.id;if(S.fav[fid])delete S.fav[fid];else{S.fav[fid]=1;delete S.dis[fid];}keepOpen=t.dataset.d+'-'+t.dataset.k;save();refresh();renderDis();toast(S.fav[fid]?'Adăugată la favorite.':'Scoasă din favorite.');}
  else if(a==='undis'){delete S.dis[t.dataset.id];delete S.rate[t.dataset.id];save();renderDis();toast('Rețeta poate apărea din nou.');}
  else if(a==='choose'){var chid=t.dataset.id;adSwap(function(){choose(chid);});}
});
document.addEventListener('input',function(e){
  if(e.target&&e.target.id==='pan-q'){pantrySearch(e.target.value);return;}
  var t=e.target;
  if(t.id==='budget'){
    var v=parseFloat(t.value);S.budget=isFinite(v)&&v>=0?v:0;
    save();renderAlloc();refresh();
  }else if(t.id==='budget2'){var v3=parseFloat(t.value);if(isFinite(v3)&&v3>0){S.budget=v3;save();}}
  else if(t.id==='kcal'){var v4=parseFloat(t.value);if(isFinite(v4)&&v4>=800&&v4<=4500){S.kcal=Math.round(v4);save();}}
  else if(t.id==='pq'){renderPick();}
  else if(t.id&&t.id.indexOf('w-')===0){
    S.w[t.id.slice(2)]=parseInt(t.value,10);
    save();renderAlloc();refresh();
  }
});
document.addEventListener('change',function(e){
  var t=e.target;
  if(t.id==='budget'||t.id==='budget2'){var v5=parseFloat(t.value);if(!isFinite(v5)||v5<=0){toast('Scrie o sumă mai mare ca 0.');return;}S.budget=v5;save();regenAll();toast('Plan refăcut pentru '+money(S.budget)+' lei');return;}
  if(t.id==='macw'){var vw=parseFloat(t.value);if(!isFinite(vw)||vw<35||vw>200){toast('Alege între 35 și 200 kg.');return;}S.prof.w=Math.round(vw);save();syncSettings();return;}
  if(t.id==='macc'||t.id==='macp'||t.id==='macf'){var vv=parseFloat(t.value),kf=t.id==='macf'?9:4,key2=t.id==='macc'?'carb':t.id==='macp'?'prot':'fat',g2=0;if(t.value===''||!isFinite(vv)||vv<=0)g2=0;else if(S.mu==='pct'){if(!S.kcal){toast('Alege mai întâi o țintă de calorii.');return;}g2=Math.round(S.kcal*vv/100/kf);}else g2=Math.round(vv);var lim={carb:[20,800],prot:[20,300],fat:[15,300]}[key2];if(g2&&(g2<lim[0]||g2>lim[1])){toast('Alege între '+lim[0]+' și '+lim[1]+' g.');return;}S[key2]=g2;if(S.gym&&S.carb&&S.prot&&S.fat)S.kcal=Math.max(800,Math.min(4500,Math.round(4*S.prot+4*S.carb+9*S.fat)));save();regenQuiet();toast('Plan refăcut pentru ținta ta de macronutrienți');return;}
  if(t.id==='kcal'){var v6=parseFloat(t.value);if(t.value===''){S.kcal=0;save();regenQuiet();return;}if(!isFinite(v6)||v6<800||v6>4500){toast('Alege între 800 și 4500 kcal.');return;}S.kcal=Math.round(v6);save();regenQuiet();toast('Plan refăcut pentru '+S.kcal+' kcal pe zi');return;}
  if(t.classList&&t.classList.contains('chk')){
    if(t.checked)checked[t.dataset.id]=true;else delete checked[t.dataset.id];
    save();
    var row=t.closest('.it');if(row)row.classList.toggle('on',t.checked);
  }
});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&pick)closePick();});
document.addEventListener('focusin',function(e){if(e.target&&e.target.id==='budget'){try{e.target.select();}catch(x){}}});

//WIZARD
applyPrices(PRICES_DEFAULT);load();applyStore();
if(plan&&plan.some(function(day){return Object.keys(day).some(function(k){return day[k]&&!allowed(RBY[day[k]]);});})){plan=null;}
if(!plan){TT=targets();plan=generate(lockedMap());sig=curSig();}
else TT=targets();
keepOpen=null;
buildSettings();syncSettings();refresh();(function(){var t='plan';try{t=localStorage.getItem(KEY+'-tab')||'plan';}catch(e){}var h=(location.hash||'').slice(1);if(/^(setari|plan|cump|frigider|cos)$/.test(h)){t=h;try{history.replaceState(null,'',location.pathname+location.search);}catch(e){}}show(/^(setari|plan|cump|frigider|cos)$/.test(t)?t:'plan');})();save();loadRemotePrices();
if(!window.__MPB_TEST){wizInit();i18nStart();setLang(LANG);acctInit();}
if(window.__MPB_TEST)window.__MPB_TEST={tx:tx,setLang:setLang,getLang:function(){return LANG;},S:S,get plan(){return plan;},set plan(v){plan=v;},locks:locks,generate:generate,lockedMap:lockedMap,shopping:shopping,realCost:realCost,evalPlan:evalPlan,RECIPES:RECIPES,RBY:RBY,ING:ING,PK:PK,targets:targets,setTT:function(){TT=targets();},nutr:nutr,allowed:allowed,hDay:hDay,hLimits:hLimits,poolFor:poolFor,applyStore:applyStore,renderPick:renderPick,openPick:openPick,choose:choose,slotScale:slotScale,capOver:capOver,dayF:dayF};
})();

/* Limbi: română (sursă) și portugheză braziliană. Traducerea se aplică pe text, după randare. */
var LANG='ro';
try{var sl=localStorage.getItem('spor-lang');if(sl==='pt'||sl==='ro'||sl==='en')LANG=sl;else{var nl=(navigator.language||'en')+'';LANG=/^ro/i.test(nl)?'ro':/^pt/i.test(nl)?'pt':'en';}}catch(e){LANG='en';}
/* Dicționarele PT/EN stau în pachetul separat i18n-*.js, descărcat doar când limba nu e româna. */
var PT_UI={},PT_PH=[],PT_DATA={},EN_UI={},EN_PH=[],EN_DATA={};
var I18N_SRC='__I18N_SRC__',I18N_ST=0,I18N_CB=[];
function i18nMergeObj(a,b){if(b)Object.keys(b).forEach(function(k){if(!(k in a))a[k]=b[k];});}
function i18nMerge(){var G=window.__I18N;if(!G)return;i18nMergeObj(PT_UI,G.PT_UI);i18nMergeObj(PT_DATA,G.PT_DATA);i18nMergeObj(EN_UI,G.EN_UI);i18nMergeObj(EN_DATA,G.EN_DATA);if(G.PT_PH)PT_PH.unshift.apply(PT_PH,G.PT_PH);if(G.EN_PH)EN_PH.unshift.apply(EN_PH,G.EN_PH);_dc={};}
function i18nDone(){try{document.documentElement.classList.remove('i18n-wait');}catch(e){}}
function i18nNeed(cb){
  if(I18N_ST===2||window.__I18N&&(i18nMerge(),I18N_ST=2)){if(cb)cb();return;}
  if(cb)I18N_CB.push(cb);if(I18N_ST===1)return;I18N_ST=1;
  var s=document.createElement('script');s.src=I18N_SRC;
  s.onload=function(){i18nMerge();I18N_ST=2;var c=I18N_CB;I18N_CB=[];c.forEach(function(f){try{f();}catch(e){}});i18nDone();};
  s.onerror=function(){I18N_ST=0;I18N_CB=[];i18nDone();};
  document.head.appendChild(s);
}
var _dc={};
function nz(s){return s.replace(/\d+(?:[.,]\d+)?/g,'{n}');}
function dictBuild(l){
  var UI=l==='en'?(typeof EN_UI!=='undefined'?EN_UI:{}):PT_UI,PH=l==='en'?(typeof EN_PH!=='undefined'?EN_PH:[]):PT_PH,DATA=l==='en'?(typeof EN_DATA!=='undefined'?EN_DATA:{}):PT_DATA;
  var D={map:{},n:{},ui:UI,rx:null};
  PH.forEach(function(p){D.map[p[0]]=p[1];});
  Object.keys(UI).forEach(function(k){if(/\d/.test(k)&&k.indexOf('{n}')<0){var nk=nz(k);if(UI[nk]===undefined)D.ui2=D.ui2||{},D.ui2[nk]=nz(UI[k]);}});
  Object.keys(DATA).forEach(function(k){
    if(/\d/.test(k)){D.n[nz(k)]=nz(DATA[k]);}
    else{D.map[k.toLowerCase()]=DATA[k];D.n[k]=DATA[k];}
  });
  var keys=Object.keys(D.map).sort(function(a,b){return b.length-a.length;});
  function esc(x){return x.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');}
  D.rx=keys.length?new RegExp('(?<![\\p{L}\\p{N}])(?:'+keys.map(esc).join('|')+')(?![\\p{L}\\p{N}])','giu'):null;
  _dc[l]=D;return D;
}
function fillN(tpl,nums){var i=0;return tpl.replace(/\{n\}/g,function(){return i<nums.length?nums[i++]:'';});}
function tx(s){
  if(LANG==='ro'||!s)return s;
  var D=_dc[LANG]||dictBuild(LANG);
  var m=/^(\s*)([\s\S]*?)(\s*)$/.exec(s),lead=m[1],core=m[2],trail=m[3];
  if(!core)return s;
  if(core.indexOf('✓ ')===0)return lead+'✓ '+tx(core.slice(2))+trail;
  var c=core.replace(/ /g,' '),nums=[];
  var key=c.replace(/\d+(?:[.,]\d+)?/g,function(x){nums.push(LANG==='en'?x.replace(',','.'):x);return '{n}';});
  var out;
  if(D.ui[key]!==undefined)out=fillN(D.ui[key],nums);
  else if(D.ui2&&D.ui2[key]!==undefined)out=fillN(D.ui2[key],nums);
  else if(D.n[key]!==undefined)out=fillN(D.n[key],nums);
  else{
    var rx=/^Ziua ((?:\{n\}(?:, )?)+) · (.+)$/.exec(key);
    var many=false,pre='';
    if(rx){many=rx[1].indexOf(',')>-1;key=rx[2];pre=(LANG==='en'?(many?'Days ':'Day '):(many?'Dias ':'Dia '))+rx[1]+' · ';}
    var r=D.rx?key.replace(D.rx,function(w){
      var o=D.map[w.toLowerCase()];
      if(o===undefined)return w;
      return (w.charAt(0)!==w.charAt(0).toLowerCase()&&o.charAt(0)===o.charAt(0).toLowerCase())?o.charAt(0).toUpperCase()+o.slice(1):o;
    }):key;
    out=fillN(pre+r,nums);
  }
  return lead+out+trail;
}
var I18N_ATTR=['placeholder','aria-label','title'];
function trNode(n){
  if(n.parentNode&&n.parentNode.closest&&n.parentNode.closest('.pv'))return;
  if(n._o===undefined)n._o=n.nodeValue;
  var v=LANG==='ro'?n._o:tx(n._o);
  if(n.nodeValue!==v)n.nodeValue=v;
}
function trAttrs(e){
  I18N_ATTR.forEach(function(a){
    var cur=e.getAttribute(a);if(cur===null)return;
    e._oa=e._oa||{};
    if(e._oa[a]===undefined)e._oa[a]=cur;
    var v=LANG==='ro'?e._oa[a]:tx(e._oa[a]);
    if(cur!==v)e.setAttribute(a,v);
  });
}
function trTree(root){
  if(!root)return;
  if(root.nodeType===3){trNode(root);return;}
  if(root.nodeType!==1)return;
  if(/^(SCRIPT|STYLE)$/.test(root.nodeName))return;
  var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT|NodeFilter.SHOW_ELEMENT),n;
  trAttrs(root);
  while((n=w.nextNode())){
    if(n.nodeType===3){if(!/^(SCRIPT|STYLE)$/.test(n.parentNode.nodeName))trNode(n);}
    else trAttrs(n);
  }
}
var I18N_OBS=null;
var I18N_CFG={childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:I18N_ATTR};
function i18nStart(){
  if(typeof MutationObserver==='undefined')return;
  I18N_OBS=new MutationObserver(function(recs){
    I18N_OBS.disconnect();
    recs.forEach(function(r){
      if(r.type==='childList')Array.prototype.forEach.call(r.addedNodes,trTree);
      else if(r.type==='characterData'){r.target._o=r.target.nodeValue;trNode(r.target);}
      else if(r.type==='attributes'){if(r.target._oa)delete r.target._oa[r.attributeName];trAttrs(r.target);}
    });
    I18N_OBS.observe(document.body,I18N_CFG);
  });
  I18N_OBS.disconnect();trTree(document.body);I18N_OBS.observe(document.body,I18N_CFG);
}
function setLang(l){
  LANG=(l==='pt'||l==='en')?l:'ro';
  if(LANG!=='ro'&&I18N_ST!==2){try{localStorage.setItem('spor-lang',LANG);}catch(e){}i18nNeed(function(){setLang(LANG);});if(I18N_ST!==2)return;}
  try{localStorage.setItem('spor-lang',LANG);}catch(e){}
  try{if(typeof acctLang==='function')acctLang();}catch(e){}
  try{if(typeof legalRefresh==='function')legalRefresh();}catch(e){}
  try{document.documentElement.lang=LANG==='pt'?'pt-BR':LANG;}catch(e){}
  if(I18N_OBS)I18N_OBS.disconnect();
  trTree(document.body);
  if(I18N_OBS)I18N_OBS.observe(document.body,I18N_CFG);
  Array.prototype.forEach.call(document.querySelectorAll('[data-l]'),function(b){b.setAttribute('aria-pressed',String(b.dataset.l===LANG));});
}
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-l]');if(b)setLang(b.dataset.l);});

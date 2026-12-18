/* Măsuri casnice (linguri, lingurițe), condimente, apreciere rețete */
var HM={ulei:15,soia:15,chilid:15,passata:16,dovleacs:9,chia:12,ovaz:6,malai:10,smantana:20,iaurtg:18,iaurtn:17,humus:15,ricotta:18,ghimbir:6};
function frac(n){n=Math.round(n*2)/2;var w=Math.floor(n),h=n-w;return (w?String(w):'')+(h?'½':'')||'0';}
function houseAmt(id,q,u){
  var base=fmtAmt(q,u),g=HM[id];
  if(id==='usturoi'&&q<=15){var n=Math.max(1,Math.round(q/5));return n+(n===1?' cățel':' căței')+' ('+base+')';}
  if(!g||u==='buc')return base;
  var tbsp=q/g,tsp=tbsp*3;
  if(tbsp>6)return base;
  if(tsp<3){var t=Math.max(0.5,Math.round(tsp*2)/2);return frac(t)+(t<=1?' linguriță':' lingurițe')+' ('+base+')';}
  var b=Math.max(1,Math.round(tbsp*2)/2);return frac(b)+(b<=1?' lingură':' linguri')+' ('+base+')';
}
var CONDS=[['Sare',/\bsare\b/i,'după gust'],['Piper',/\bpiper\b/i,'după gust'],['Boia dulce',/\bboia\b/i,1],['Paprika',/paprika/i,1],['Oregano',/oregano/i,1],['Busuioc',/busuioc/i,1],['Cimbru',/cimbru/i,1],['Chimen',/chimen/i,0.5],['Curry',/\bcurry\b/i,1],['Turmeric',/turmeric/i,0.5],['Coriandru',/coriandru/i,0.5],['Scorțișoară',/scor[țt]i[șs]oar/i,0.5],['Fulgi de ardei iute',/ardei iute|fulgi de chili|pudr[ăa] de chili/i,0.5],['Foi de dafin',/dafin/i,'1–2 foi'],['Pătrunjel',/pătrunjel/i,'un smoc'],['Mărar',/mărar/i,'un smoc'],['Ierburi aromatice',/ierburi/i,1]];
function condHtml(rec){
  var txt=rec.steps.join(' '),out='';
  if(rec.meals.indexOf('l')>-1||rec.meals.indexOf('d')>-1){if(!/\bsare\b/i.test(txt))txt+=' sare';if(!/\bpiper\b/i.test(txt))txt+=' piper';}
  CONDS.forEach(function(c){
    if(!c[1].test(txt))return;
    var a=c[2];
    if(typeof a==='number'){var t=Math.max(0.5,Math.round(a*S.persons/2*2)/2);a=frac(t)+(t<=1?' linguriță':' lingurițe');}
    out+='<li><span>'+c[0]+'</span><span>'+a+'</span></li>';
  });
  return out?'<h4>Condimente</h4><ul class="ing cond">'+out+'</ul>':'';
}
var THUMB_UP='<path d="M7 10v10H4V10h3zm3 10h7.5a2 2 0 0 0 1.95-1.55l1.3-6A2 2 0 0 0 18.8 10H14l.7-3.4a1.9 1.9 0 0 0-3.4-1.5L8 10v10z"/>';
var THUMB_DN='<path d="M17 14V4h3v10h-3zm-3-10H6.5a2 2 0 0 0-1.95 1.55l-1.3 6A2 2 0 0 0 5.2 14H10l-.7 3.4a1.9 1.9 0 0 0 3.4 1.5L16 14V4z"/>';
var RATE_AVG={};
var STAR_P='M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.8L12 16.8 6.8 19.6l1-5.8L3.5 9.7l5.9-.8L12 3.5z';
try{document.body.insertAdjacentHTML('beforeend','<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><linearGradient id="hstar" x1="0" x2="1" y1="0" y2="0"><stop offset="50%" stop-color="#f5b942"/><stop offset="50%" stop-color="#8a879c" stop-opacity=".35"/></linearGradient></defs></svg>');}catch(e){}
function starSvg(fill,size){return '<svg viewBox="0 0 24 24" width="'+size+'" height="'+size+'" aria-hidden="true"><path d="'+STAR_P+'" fill="'+(fill==='full'?'#f5b942':fill==='half'?'url(#hstar)':'#8a879c')+'"'+(fill==='empty'?' fill-opacity=".35"':'')+' stroke="'+(fill==='empty'?'#8a879c':'#f5b942')+'" stroke-opacity="'+(fill==='empty'?'.6':'1')+'" stroke-width="1.2" stroke-linejoin="round"/></svg>';}
function avgHtml(id){
  var a=RATE_AVG[id];if(!a||!a.n)return '';
  var v=Math.round(a.avg*2)/2,h='';
  for(var i=1;i<=5;i++)h+=starSvg(v>=i?'full':(v>=i-0.5?'half':'empty'),14);
  var txt=String(v).replace('.',',');
  return '<span class="avg" title="Media evaluărilor">'+h+'<b>'+txt+'</b><span>'+(a.n===1?'1 vot':a.n+' voturi')+'</span></span>';
}
function rateHtml(id,d,k){
  var r=S.rate[id]||0,st='';
  for(var i=1;i<=5;i++)st+='<button type="button" class="st" data-a="star" data-n="'+i+'" data-id="'+id+'" data-d="'+d+'" data-k="'+k+'" aria-label="'+i+' stele" aria-pressed="'+(i<=r)+'">'+starSvg(i<=r?'full':'empty',22)+'</button>';
  var fv=S.fav[id];
  var fb='<button type="button" class="rb" data-a="rfav" data-v="fav" data-id="'+id+'" data-d="'+d+'" data-k="'+k+'" aria-pressed="'+(!!fv)+'"><svg viewBox="0 0 24 24" width="18" height="18" fill="'+(fv?'currentColor':'none')+'" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M12 20.5s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.6a4.3 4.3 0 0 1 7.5 2.9c0 5.4-7.5 10-7.5 10z"/></svg>Favorită</button>';
  var guest=(typeof ACCT!=='undefined'&&ACCT.ready&&!ACCT.user&&ACCT.sb)?'<p class="hint rg">Conectează-te în cont ca votul tău să conteze în media tuturor.</p>':'';
  return '<div class="rate"><div class="rr"><span class="rl">Evaluarea ta</span><span class="stars" role="group" aria-label="Evaluarea ta">'+st+'</span></div>'+avgHtml(id)+fb+'</div>'+guest;
}
function renderDis(){
  var e=document.getElementById('disl');if(!e)return;
  var ids=Object.keys(S.dis).filter(function(i){return RBY[i];});
  e.innerHTML=ids.length?ids.map(function(i){return '<div class="drow"><span>'+RBY[i].name+'</span><button type="button" class="chip" data-a="undis" data-id="'+i+'">Scoate</button></div>';}).join(''):'<p class="hint" style="margin:0">Nicio rețetă exclusă. Rețetele evaluate cu 1 sau 2 stele nu mai apar în planuri.</p>';
}

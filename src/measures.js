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
function rateHtml(id,d,k){
  function b(v,svg,lab,on){return '<button type="button" class="rb" data-a="'+(v==='fav'?'rfav':'rate')+'" data-v="'+v+'" data-id="'+id+'" data-d="'+d+'" data-k="'+k+'" aria-pressed="'+(!!on)+'"><svg viewBox="0 0 24 24" width="18" height="18" fill="'+(v==='fav'&&on?'currentColor':'none')+'" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true">'+svg+'</svg>'+lab+'</button>';}
  return '<div class="rate">'+b('up',THUMB_UP,'Îmi place',S.like[id])+b('down',THUMB_DN,'Nu-mi place',S.dis[id])+b('fav','<path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.8L12 16.8 6.8 19.6l1-5.8L3.5 9.7l5.9-.8L12 3.5z"/>','Favorită',S.fav[id])+'</div>';
}
function renderDis(){
  var e=document.getElementById('disl');if(!e)return;
  var ids=Object.keys(S.dis).filter(function(i){return RBY[i];});
  e.innerHTML=ids.length?ids.map(function(i){return '<div class="drow"><span>'+RBY[i].name+'</span><button type="button" class="chip" data-a="undis" data-id="'+i+'">Scoate</button></div>';}).join(''):'<p class="hint" style="margin:0">Nicio rețetă exclusă. Apasă „Nu-mi place” într-o rețetă ca să nu mai apară.</p>';
}

/* Design nou: antet cu limbă și avatar, meniu utilizator, temă luminoasă/întunecată, pagina „Setări cont”,
   chenarul zilei care pulsează la derulare și bara de jos care se ascunde la derulare. */
var CB_FLAGS={
  ro:'<svg class="flag" viewBox="0 0 3 2" aria-hidden="true"><rect width="1" height="2" fill="#002B7F"/><rect x="1" width="1" height="2" fill="#FCD116"/><rect x="2" width="1" height="2" fill="#CE1126"/></svg>',
  pt:'<svg class="flag" viewBox="0 0 20 14" aria-hidden="true"><rect width="20" height="14" fill="#009C3B"/><path d="M10 1.6 18.4 7 10 12.4 1.6 7z" fill="#FFDF00"/><circle cx="10" cy="7" r="3.4" fill="#002776"/><path d="M6.8 6.2q3.4-.9 6.5 1" stroke="#fff" stroke-width=".6" fill="none"/></svg>',
  en:'<svg class="flag" viewBox="0 0 60 30" aria-hidden="true"><clipPath id="cbuk"><rect width="60" height="30"/></clipPath><g clip-path="url(#cbuk)"><rect width="60" height="30" fill="#012169"/><path d="M0 0l60 30M60 0L0 30" stroke="#fff" stroke-width="6"/><path d="M0 0l60 30M60 0L0 30" stroke="#C8102E" stroke-width="2.4"/><path d="M30 0v30M0 15h60" stroke="#fff" stroke-width="10"/><path d="M30 0v30M0 15h60" stroke="#C8102E" stroke-width="6"/></g></svg>'
};
var CB_LANGS=[['ro','Română','RO'],['pt','Português (Brasil)','PT'],['en','English','EN']];
var CB_IC={
  acc:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/>',
  plan:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  shop:'<path d="M5 9h14l-1.5 11h-11zM9 9l3-5 3 5"/>',
  set:'<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/>',
  scan:'<path d="M4 8V5a1 1 0 011-1h3M16 4h3a1 1 0 011 1v3M20 16v3a1 1 0 01-1 1h-3M8 20H5a1 1 0 01-1-1v-3"/><circle cx="12" cy="12" r="3.5"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M5 19l1.5-1.5M17.5 6.5L19 5"/>',
  moon:'<path d="M20 14A8 8 0 1110 4a6 6 0 0010 10z"/>',
  out:'<path d="M10 4H5v16h5M15 8l4 4-4 4M19 12H9"/>',
  inn:'<path d="M14 4h5v16h-5M9 8l4 4-4 4M13 12H3"/>',
  fam:'<circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.4"/><path d="M3.5 19c.8-3 3-4.6 5.5-4.6s4.7 1.6 5.5 4.6M14.5 14.6c.8-.3 1.6-.4 2.5-.4 2 0 3.6 1.2 4.2 3.6"/>',
  user:'<circle cx="12" cy="9" r="3.5"/><path d="M5.5 19c1.2-3 3.6-4.5 6.5-4.5s5.3 1.5 6.5 4.5"/>',
  back:'<path d="M15 5l-7 7 7 7"/>',
  work:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  share:'<circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="M8.2 10.8l7.6-4.4M8.2 13.2l7.6 4.4"/>'
};
function cbIc(k,cls){return '<svg class="'+(cls||'')+'" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+CB_IC[k]+'</svg>';}
function cbEsc(x){return String(x==null?'':x).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}

/* Temă: „light”, „dark” sau „auto” (după telefon) */
var CB_THEME='auto';
try{CB_THEME=localStorage.getItem('cb-theme')||'auto';}catch(e){}
var CB_MQ=window.matchMedia?matchMedia('(prefers-color-scheme: dark)'):null;
function cbIsDark(){return CB_THEME==='dark'||(CB_THEME==='auto'&&CB_MQ&&CB_MQ.matches);}
function cbApplyTheme(){
  var r=document.documentElement;
  if(CB_THEME==='auto')r.removeAttribute('data-theme');else r.setAttribute('data-theme',CB_THEME);
  var m=document.querySelector('meta[name="theme-color"]');if(m)m.setAttribute('content',cbIsDark()?'#000000':'#F7F5F2');
  [].forEach.call(document.querySelectorAll('[data-cbtheme]'),function(b){b.setAttribute('aria-pressed',String(b.dataset.cbtheme===CB_THEME));});
}
function cbSetTheme(t){CB_THEME=t;try{localStorage.setItem('cb-theme',t);}catch(e){}cbApplyTheme();cbMenuRender();}
if(CB_MQ&&CB_MQ.addEventListener)CB_MQ.addEventListener('change',function(){cbApplyTheme();cbMenuRender();});
cbApplyTheme();

/* Utilizator */
function cbNick(){var u=ACCT.user;if(!u)return '';var md=u.user_metadata||{};return md.nick||md.full_name||md.name||(u.email||'').split('@')[0];}
function cbUserUI(){
  var t=el('cbAvTxt');if(!t)return;
  if(CB_FAMCODE)setTimeout(cbFamPending,400);
  el('cbUserBtn').classList.toggle('dirty',!!(ACCT.user&&acctDirty()));
  if(ACCT.user){t.textContent=(cbNick().charAt(0)||'?').toUpperCase();el('cbUserBtn').classList.add('on');}
  else{t.innerHTML=cbIc('user');el('cbUserBtn').classList.remove('on');}
  cbMenuRender();
}
function cbLangUI(){
  var f=el('cbLangFlag'),c=el('cbLangCode');if(!f)return;
  f.innerHTML=CB_FLAGS[LANG]||CB_FLAGS.ro;
  c.textContent=(CB_LANGS.filter(function(l){return l[0]===LANG;})[0]||CB_LANGS[0])[2];
  var box=el('cbLangList');
  if(box)box.innerHTML=CB_LANGS.map(function(l){return '<button type="button" class="cbopt" data-l="'+l[0]+'" aria-pressed="'+(l[0]===LANG)+'">'+CB_FLAGS[l[0]]+'<span class="pv">'+l[1]+'</span><svg class="ck" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" aria-hidden="true"><path d="M5 12l5 5 9-10"/></svg></button>';}).join('');
}

/* Ferestrele mici: limba și meniul */
function cbPops(){
  if(el('cbLangPop'))return;
  var d=document.createElement('div');
  d.innerHTML='<div class="cbscrim" id="cbScrim" hidden></div>'+
   '<div class="cbpop" id="cbLangPop" role="dialog" aria-label="Limba" hidden><div class="cbph"><span>Limba</span><button type="button" class="x" data-cbclose aria-label="Închide">×</button></div><div id="cbLangList"></div></div>'+
   '<div class="cbpop cbmenu" id="cbUserPop" role="dialog" aria-label="Meniu" hidden><div id="cbMenuBody"></div></div>';
  while(d.firstChild)document.body.appendChild(d.firstChild);
}
function cbOpen(id){cbClose();var p=el(id);if(!p)return;p.hidden=false;el('cbScrim').hidden=false;var f=p.querySelector('button');if(f)try{f.focus({preventScroll:true});}catch(e){}}
function cbClose(){['cbLangPop','cbUserPop','cbScrim'].forEach(function(i){var x=el(i);if(x)x.hidden=true;});}
function cbMenuRender(){
  var b=el('cbMenuBody');if(!b)return;
  var u=ACCT.user,h='';
  if(u)h+='<div class="cbuh"><span class="cbav on">'+cbEsc((cbNick().charAt(0)||'?').toUpperCase())+'</span><div><b>'+cbEsc(cbNick())+'</b><small class="pv">'+cbEsc(u.email||'')+'</small>'+(ACCT.fam?'':'')+'</div><button type="button" class="x" data-cbclose aria-label="Închide">×</button></div>';
  else h+='<div class="cbuh"><span class="cbav">'+cbIc('user')+'</span><div><b>Bine ai venit</b><small>Intră ca să salvezi planul pe orice telefon</small></div><button type="button" class="x" data-cbclose aria-label="Închide">×</button></div>';
  var it=[['acc','acct',u?'Setări cont':'Intră în cont'],['plan','tab:plan','Planul meu'],['fam','fam',ACCT.fam?'Plan de familie · '+cbMem(ACCT.fam.members.length):'Plan de familie'],['shop','tab:cump','Lista de cumpărături'],['set','tab:setari','Setările planului'],[cbIsDark()?'sun':'moon','theme',cbIsDark()?'Mod luminos':'Mod întunecat']];
  if(u&&ACCT.planOwner)it.splice(1,0,['work','planlucru','Plan de lucru']);
  h+=it.map(function(x){return '<button type="button" class="cbmi" data-cbgo="'+x[1]+'"><span class="cbic">'+cbIc(x[0])+'</span><span>'+x[2]+'</span></button>';}).join('');
  var L=CB_LANGS.filter(function(l){return l[0]===LANG;})[0]||CB_LANGS[0];
  h+='<button type="button" class="cbmi" data-cbgo="lang"><span class="cbic">'+CB_FLAGS[L[0]]+'</span><span class="pv">'+L[1]+'</span><span class="chev" aria-hidden="true">›</span></button>';
  if(u)h+='<button type="button" class="cbmi out" data-cbgo="out"><span class="cbic">'+cbIc('out')+'</span><span>Deconectare</span></button>';
  b.innerHTML=h;
}

/* Pagina „Setări cont” (pentru cine e conectat) */
var CB_EDIT=false;
function cbAcctPage(){
  var u=ACCT.user,cr='';
  try{var dt=new Date(u.created_at);if(!isNaN(dt))cr=dt.toLocaleDateString(LANG==='pt'?'pt-BR':LANG==='en'?'en-GB':'ro-RO',{day:'numeric',month:'long',year:'numeric'});}catch(e){}
  var h='<div class="acp"><div class="acp-top"><button type="button" class="acp-back" data-x="acctx" aria-label="Înapoi">'+cbIc('back')+'</button><div><h2>Setări cont</h2><small>'+cbEsc(cbNick())+'</small></div></div>';
  h+='<button type="button" class="acp-out" data-x="acctout">'+cbIc('out')+'<span>Deconectare</span></button>';
  if(ACCT.msg)h+='<p class="hint wn acp-msg">'+cbEsc(ACCT.msg)+'</p>';
  h+='<section class="acp-box"><h3>Informații cont</h3><p class="acp-sub">Detaliile contului tău</p>';
  h+='<div class="acp-f"><div><small>Nume afișat</small>'+(CB_EDIT?'<input id="cbNickIn" type="text" maxlength="40" value="'+cbEsc(cbNick())+'" aria-label="Nume afișat">':'<div class="pv">'+cbEsc(cbNick())+'</div>')+'</div><button type="button" class="acp-ed" data-cbgo="'+(CB_EDIT?'nicksave':'nickedit')+'">'+(CB_EDIT?'Salvează':'Editează')+'</button></div>';
  h+='<div class="acp-f"><div><small>Email</small><div class="pv">'+cbEsc(u.email||'')+'</div></div></div>';
  if(cr)h+='<div class="acp-f"><div><small>Cont creat</small><div class="pv">'+cr+'</div></div></div>';
  h+='</section>';
  var pv=(u.app_metadata&&u.app_metadata.providers)||[];var hasPw=pv.indexOf('email')>=0;
  h+='<section class="acp-box"><h3>Parolă</h3><p class="acp-sub">'+(hasPw?'Schimbă parola cu care intri cu emailul.':'Te conectezi cu Google. Poți seta și o parolă, ca să intri și cu emailul.')+'</p><button type="button" class="acp-btn" data-x="acctpwchange">'+(hasPw?'Schimbă parola':'Setează o parolă')+'</button></section>';
  if(typeof acctSubHtml==='function')h+=acctSubHtml();
  h+='<section class="acp-box"><h3>Salvare în cont</h3><p class="acp-sub">'+(acctDirty()?'Ai modificări nesalvate.':(ACCT.ts?'Salvat în cont la '+ACCT.ts+'.':'Totul e salvat în cont.'))+'</p><button type="button" class="acp-btn" data-x="acctsave">Salvează acum</button></section>';
  h+='<section class="acp-box"><h3>Aspect</h3><p class="acp-sub">Alege tema aplicației</p><div class="acp-seg"><button type="button" data-cbtheme="light" aria-pressed="'+(CB_THEME==='light')+'">Luminos</button><button type="button" data-cbtheme="dark" aria-pressed="'+(CB_THEME==='dark')+'">Întunecat</button><button type="button" data-cbtheme="auto" aria-pressed="'+(CB_THEME==='auto')+'">Automat</button></div></section>';
  h+='<section class="acp-box"><h3>Limba</h3><div class="acp-langs">'+CB_LANGS.map(function(l){return '<button type="button" class="cbopt" data-l="'+l[0]+'" aria-pressed="'+(l[0]===LANG)+'">'+CB_FLAGS[l[0]]+'<span class="pv">'+l[1]+'</span><svg class="ck" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" aria-hidden="true"><path d="M5 12l5 5 9-10"/></svg></button>';}).join('')+'</div></section>';
  var se=(window.NUTRIMED_CONFIG||{}).supportEmail;
  if(se){var me='mailto:'+encodeURIComponent(se);h+='<section class="acp-box"><h3>Suport</h3><p class="acp-sub">Ai o problemă cu un plan? Scrie-ne la <span class="pv">'+cbEsc(se)+'</span>.</p><a class="acp-btn" href="'+me+'?subject='+encodeURIComponent('Suport CosmoBite')+'">Deschide un tichet</a><a class="acp-btn" href="'+me+'?subject='+encodeURIComponent('Sugestie CosmoBite')+'">Sugerează o îmbunătățire</a></section>';}
  h+='<section class="acp-box acp-danger"><h3>Ștergerea datelor</h3><p class="acp-sub">Șterge din cont tot ce ai salvat în aplicație.</p>';
  if(ACCT.askDel)h+='<div class="acp-warn"><b>Atenție! Se șterg definitiv:</b><ul><li>Planul curent și planurile anterioare</li><li>Setările și preferințele alimentare</li><li>Afecțiunile alese</li><li>Lista de cumpărături bifată</li></ul></div><button type="button" class="acp-del" data-x="acctdel">Da, șterge datele</button><button type="button" class="acp-btn" data-x="acctdelno">Renunță</button>';
  else h+='<button type="button" class="acp-del" data-x="acctdelask">Șterge datele din cont</button>';
  h+='<p class="acp-sub">Sau șterge contul de tot, cu adresa de email.</p>';
  if(ACCT.askAcc)h+='<div class="acp-warn"><b>Atenție! Contul se șterge definitiv:</b><ul><li>Adresa de email și parola</li><li>Planurile, setările și afecțiunile alese</li><li>Notele date rețetelor</li><li>Locul tău în planul de familie</li></ul><p>Nu se mai poate recupera.</p></div><button type="button" class="acp-del" data-x="acctaccdel">Da, șterge contul definitiv</button><button type="button" class="acp-btn" data-x="acctaccno">Renunță</button>';
  else h+='<button type="button" class="acp-del" data-x="acctaccask">Șterge contul</button>';
  h+='</section><div class="acp-foot">'+legalLinks()+SOCIAL_HTML+'<p class="salp" style="text-align:center;margin:20px 0 8px">'+salBadge()+'</p></div></div>';
  return h;
}


/* ===== Super Portocala: imagini și animații ===== */
function mascImg(n,cls){
  var src='img/m-'+n+'.webp',im='<img src="'+src+'" alt="" loading="lazy" decoding="async" draggable="false"';
  /* 3D: două copii întunecate în spate dau grosime când se rotește, plus luciu și umbră pe sol */
  return '<span class="masc-img m3d'+(cls?' '+cls:'')+'" style="--src:url('+src+')" aria-hidden="true"><span class="m3d-in">'+im+' class="m3d-b m3d-b2 mi-'+n+'">'+im+' class="m3d-b m3d-b1 mi-'+n+'">'+im.replace(' loading="lazy"','')+' class="m3d-img mi-'+n+'"><i class="m3d-gl"></i></span><i class="m3d-sh"></i></span>';
}
/* înclinare după deget, mouse sau giroscop; atingerea o face să se învârtă */
var CB3={x:0,y:0,raf:0,base:null,asked:false};
function cb3Set(rx,ry){CB3.x=Math.max(-16,Math.min(16,rx));CB3.y=Math.max(-22,Math.min(22,ry));if(!CB3.raf)CB3.raf=requestAnimationFrame(function(){CB3.raf=0;var r=document.documentElement.style;r.setProperty('--m3x',CB3.x.toFixed(1)+'deg');r.setProperty('--m3y',CB3.y.toFixed(1)+'deg');r.setProperty('--m3l',(50+CB3.y*1.6).toFixed(0)+'%');r.setProperty('--m3t',(40-CB3.x*1.6).toFixed(0)+'%');});}
window.addEventListener('pointermove',function(e){if(CB3.gyro)return;cb3Set(-(e.clientY/window.innerHeight-.5)*20,(e.clientX/window.innerWidth-.5)*30);},{passive:true});
function cb3Orient(e){if(e.beta==null||e.gamma==null)return;if(!CB3.base)CB3.base={b:e.beta,g:e.gamma};CB3.gyro=true;cb3Set(-(e.beta-CB3.base.b)*0.6,(e.gamma-CB3.base.g)*0.8);}
function cb3Gyro(){
  if(CB3.asked)return;CB3.asked=true;
  try{
    if(window.DeviceOrientationEvent&&typeof DeviceOrientationEvent.requestPermission==='function'){DeviceOrientationEvent.requestPermission().then(function(st){if(st==='granted')window.addEventListener('deviceorientation',cb3Orient,{passive:true});}).catch(function(){});}
    else if(window.DeviceOrientationEvent)window.addEventListener('deviceorientation',cb3Orient,{passive:true});
  }catch(e){}
}
if(window.DeviceOrientationEvent&&typeof DeviceOrientationEvent.requestPermission!=='function'){CB3.asked=true;window.addEventListener('deviceorientation',cb3Orient,{passive:true});}
document.addEventListener('click',function(e){var m=e.target.closest&&e.target.closest('.m3d');if(!m)return;cb3Gyro();m.classList.remove('spin');void m.offsetWidth;m.classList.add('spin');setTimeout(function(){m.classList.remove('spin');},900);});
document.addEventListener('visibilitychange',function(){if(!document.hidden)CB3.base=null;});
function mascSay(n,txt,btn,mod){return '<div class="masc masc-'+(mod||n)+'" role="status">'+mascImg(n)+'<div class="masc-say"><p>'+txt+'</p>'+(btn||'')+'</div></div>';}
var CB_FLT=0;
function mascFlash(n,txt){
  var f=el('cbFlash');if(!f){f=document.createElement('div');f.id='cbFlash';f.className='cbflash';f.setAttribute('aria-hidden','true');document.body.appendChild(f);}
  f.innerHTML=mascImg(n,'big')+'<p>'+txt+'</p>';f.classList.remove('on');void f.offsetWidth;f.classList.add('on');
  clearTimeout(CB_FLT);CB_FLT=setTimeout(function(){f.classList.remove('on');},1300);
}
function cbNight(){var h=new Date().getHours();return h>=22||h<6;}


/* Distribuie codul familiei: meniul de partajare al telefonului, cu link care completează codul */
function cbFamLink(code){return location.origin+location.pathname+'#fam-'+code;}
function cbFamText(code){
  var u=cbFamLink(code);
  if(LANG==='pt')return 'Entre no nosso plano familiar CosmoBite!\n\nAbra o app *CosmoBite*, vá ao menu em *Plano familiar* (veja a imagem) e digite o código: *'+code+'*\n\nOu acesse o link: '+u;
  if(LANG==='en')return 'Join our CosmoBite family plan!\n\nOpen the *CosmoBite* app, go to the menu, tap *Family plan* (see the picture) and enter the code: *'+code+'*\n\nOr open the link: '+u;
  return 'Intră în planul nostru de familie CosmoBite!\n\nDeschide aplicația *CosmoBite*, intră în meniu la *Plan de familie* (vezi poza) și introdu codul: *'+code+'*\n\nSau accesează linkul: '+u;
}
function cbInviteImg(code){
  var T={ro:['Intră în planul nostru de familie CosmoBite!','Deschide aplicația CosmoBite, intră în meniu la Plan de familie și introdu codul:'],
         pt:['Entre no nosso plano familiar CosmoBite!','Abra o app CosmoBite, vá ao menu em Plano familiar e digite o código:'],
         en:['Join our CosmoBite family plan!','Open the CosmoBite app, go to the menu, tap Family plan and enter the code:']}[LANG]||null;
  T=T||['Intră în planul nostru de familie CosmoBite!','Deschide aplicația CosmoBite, intră în meniu la Plan de familie și introdu codul:'];
  return new Promise(function(res,rej){
    var im=new Image();im.onerror=rej;
    im.onload=function(){
      var W=im.naturalWidth,P=40,c=document.createElement('canvas'),x=c.getContext('2d'),F='Montserrat,system-ui,sans-serif';
      function lines(t,font,max){x.font=font;var w=t.split(' '),out=[],l='';w.forEach(function(q){var t2=l?l+' '+q:q;if(x.measureText(t2).width>max&&l){out.push(l);l=q;}else l=t2;});if(l)out.push(l);return out;}
      var L1=lines(T[0],'800 34px '+F,W-2*P),L2=lines(T[1],'500 26px '+F,W-2*P);
      var H=P+L1.length*42+18+L2.length*36+22+100+P;
      c.width=W;c.height=H+im.naturalHeight;
      x.fillStyle='#000';x.fillRect(0,0,W,c.height);
      var y=P+32;x.fillStyle='#FF8A1F';x.font='800 34px '+F;L1.forEach(function(l){x.fillText(l,P,y);y+=42;});
      y+=10;x.fillStyle='#F5F5F5';x.font='500 26px '+F;L2.forEach(function(l){x.fillText(l,P,y);y+=36;});
      y+=8;x.fillStyle='#2A1608';var bw=W-2*P;if(x.roundRect){x.beginPath();x.roundRect(P,y,bw,92,20);x.fill();}else x.fillRect(P,y,bw,92);
      x.fillStyle='#FF6B0A';x.font='800 54px '+F;x.textAlign='center';x.fillText(code.split('').join('\u200A'),W/2,y+66);x.textAlign='left';
      x.drawImage(im,0,H);
      c.toBlob(function(b){b?res(b):rej();},'image/jpeg',0.88);
    };
    var go=function(){im.src='img/invite-'+(LANG==='pt'||LANG==='en'?LANG:'ro')+'.webp';};
    try{Promise.all([document.fonts.load('800 34px Montserrat'),document.fonts.load('500 26px Montserrat')]).then(go,go);}catch(e){go();}
  });
}
function cbFamShare(){
  var code=ACCT.fam&&ACCT.fam.code;if(!code)return;
  var txt=cbFamText(code);
  if(navigator.share){
    var fail=function(e){if(e&&e.name!=='AbortError')cbFamShareMenu(txt);};
    var plain=function(){return navigator.share({title:'CosmoBite Budget',text:txt}).catch(fail);};
    /* poza: instrucțiunea și codul scrise deasupra capturii meniului */
    cbInviteImg(ACCT.fam.code).then(function(b){
      var f=new File([b],'CosmoBite-plan-de-familie.jpg',{type:'image/jpeg'});
      if(navigator.canShare&&navigator.canShare({files:[f]}))return navigator.share({files:[f],text:txt}).catch(function(e){if(e&&e.name==='AbortError')return;return plain();});
      return plain();
    }).catch(plain);
    return;
  }
  cbFamShareMenu(txt);
}
function cbFamShareMenu(txt){
  var m=el('fam');if(!m)return;var box=m.querySelector('.acp-sharebox');if(box){box.remove();return;}
  var t=encodeURIComponent(txt);
  var h='<div class="acp-sharebox"><a class="acp-btn" href="https://wa.me/?text='+t+'" target="_blank" rel="noopener">WhatsApp</a><a class="acp-btn" href="https://www.facebook.com/sharer/sharer.php?u='+encodeURIComponent(cbFamLink(ACCT.fam.code))+'" target="_blank" rel="noopener">Facebook</a><a class="acp-btn" href="mailto:?subject='+encodeURIComponent('CosmoBite Budget')+'&body='+t+'">Email</a><button type="button" class="acp-btn" data-cbgo="famcopytext">Copiază mesajul</button></div>';
  var b=m.querySelector('.acp-share');if(b)b.insertAdjacentHTML('afterend',h);
}
/* linkul primit: #fam-COD deschide planul de familie cu codul completat */
var CB_FAMCODE='';
(function(){var mm=/^#fam-([A-Za-z0-9]{6,12})$/.exec(location.hash||'');if(mm){CB_FAMCODE=mm[1].toUpperCase();try{history.replaceState(null,'',location.pathname+location.search);}catch(e){}}else{try{CB_FAMCODE=localStorage.getItem('cb-famcode')||'';}catch(e){}}})();
function cbFamPending(){
  if(!CB_FAMCODE)return;
  if(!ACCT.user){try{localStorage.setItem('cb-famcode',CB_FAMCODE);}catch(e){}if(ACCT.ready&&!CB_FAM.asked){CB_FAM.asked=true;ACCT.msg='Intră în cont ca să te alături familiei.';acctOpen();}return;}
  var code=CB_FAMCODE;CB_FAMCODE='';try{localStorage.removeItem('cb-famcode');}catch(e){}
  if(ACCT.fam)return;
  var w=el('wiz');if(w&&!w.hidden)return setTimeout(function(){CB_FAMCODE=code;cbFamPending();},1500);
  cbFamOpen();
  setTimeout(function(){var i=el('cbFamCode');if(i){i.value=code;i.focus();}},300);
}

/* Plan de familie */
var CB_FAM={join:false,leave:false,busy:false};
function cbMem(n){return n===1?'1 membru':n+' membri';}
function cbFamOpen(){
  var m=el('fam');if(!m){m=document.createElement('div');m.id='fam';m.className='sheet full';m.setAttribute('role','dialog');m.setAttribute('aria-modal','true');m.setAttribute('aria-label','Plan de familie');document.body.appendChild(m);}
  m.hidden=false;ACCT.msg='';ACCT.famPerm=false;CB_FAM.leave=false;if(ACCT.famOk===false)ACCT.famOk=null;cbFamRender();
  if(ACCT.user&&ACCT.sb)famLoad().then(cbFamRender);
}
function cbFamClose(){var m=el('fam');if(m)m.hidden=true;CB_FAM.join=false;CB_FAM.leave=false;}
function cbFamRender(){
  var m=el('fam');if(!m||m.hidden)return;
  var f=ACCT.fam,h='<div class="acp"><div class="acp-top"><button type="button" class="acp-back" data-cbgo="famclose" aria-label="Înapoi">'+cbIc('back')+'</button><div><h2>Plan de familie</h2><small>'+(f?cbMem(f.members.length):'Un plan comun pentru toată familia')+'</small></div></div>';
  if(ACCT.msg)h+='<p class="hint wn acp-msg">'+cbEsc(ACCT.msg)+'</p>';
  if(ACCT.famOk===false)h+='<section class="acp-box"><p class="acp-sub">'+(ACCT.famPerm?'Baza de date nu permite încă citirea planului de familie. Administratorul aplicației trebuie să ruleze din nou fișierul family.sql în Supabase.':'Planul de familie nu e pornit încă în baza de date.')+'</p></section>';
  else if(!f){
    h+='<div class="acp-hero">'+mascImg('jump')+'<p>Vedeți și modificați același plan de mese și aceeași listă de cumpărături, fiecare de pe contul lui.</p></div><p class="hint">Afecțiunile și intoleranțele tale ajung în planul comun doar dacă ai bifat „Salvez afecțiunile și intoleranțele și în cont” din Setări → Afecțiuni medicale.</p>';
    h+='<section class="acp-box"><h3>Ai primit un cod?</h3>';
    h+='<label class="acp-lbl" for="cbFamCode">Codul primit de la familie</label><input id="cbFamCode" class="acp-code-in" type="text" maxlength="12" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="ABCD2345">';
    h+='<p class="acp-note">Planul tău de acum va fi înlocuit cu planul familiei.</p><button type="button" class="acp-btn acp-pri" data-cbgo="famjoin">Intră în familie</button></section>';
    h+='<section class="acp-box"><h3>Începi tu?</h3><p class="acp-sub">Planul tău de acum devine planul familiei, iar tu primești un cod de trimis celorlalți.</p>'+(typeof payOn==='function'&&payOn()&&!acctSubActive()?'<p class="acp-note">Inclus în Premium.</p>':'')+'<button type="button" class="acp-btn acp-pri" data-cbgo="famcreate">Creează un plan de familie</button></section>';
  }else{
    var own=f.role==='owner';
    h+='<section class="acp-box"><div class="acp-code"><div><small>Codul familiei</small><b class="pv">'+cbEsc(f.code)+'</b></div><button type="button" class="acp-ed" data-cbgo="famcopy">Copiază</button></div>';
    h+='<button type="button" class="acp-btn acp-pri acp-share" data-cbgo="famshare">'+cbIc('share')+'<span>Distribuie codul</span></button>';
    h+='<p class="acp-note">Trimite codul celui pe care vrei să-l adaugi. El deschide meniul → Plan de familie și scrie codul.</p>';
    if(CB_FAM.leave)h+='<div class="acp-warn"><b>Ieși din planul de familie?</b><br>Păstrezi o copie a planului de acum în contul tău, dar nu mai vezi schimbările celorlalți.</div><div class="acp-two"><button type="button" class="acp-btn" data-cbgo="famleaveno">Rămân</button><button type="button" class="acp-del" data-cbgo="famleave">Da, ies</button></div>';
    else h+='<button type="button" class="acp-btn acp-leave" data-cbgo="famleaveask">'+cbIc('out')+'<span>Ieși din planul de familie</span></button>';
    h+='</section>';
    h+='<section class="acp-box"><h3>Membri</h3><p class="acp-sub">Planul și lista de cumpărături sunt comune. Ce schimbă cineva se salvează singur și apare la ceilalți în câteva secunde.</p><div class="acp-mem">'+f.members.map(function(mm){var me=mm.user_id===ACCT.user.id;return '<div class="acp-m"><span class="cbav on">'+cbEsc(((mm.name||mm.email||'?').charAt(0)).toUpperCase())+'</span><div><b class="pv">'+cbEsc(mm.name||(mm.email||'').split('@')[0])+'</b>'+(me?' <span class="acp-tag">tu</span>':'')+(mm.role==='owner'?' <span class="acp-tag">administrator</span>':'')+'<small class="pv">'+cbEsc(mm.email||'')+'</small></div>'+(own&&!me?'<button type="button" class="acp-ed acp-rm" data-cbgo="famrm" data-uid="'+cbEsc(mm.user_id)+'">Scoate</button>':'')+'</div>';}).join('')+'</div>';
    if(own)h+='<button type="button" class="acp-btn" data-cbgo="famcode">Fă un cod nou</button>';
    h+='</section>';
  }
  m.innerHTML=h+'</div>';
}
function cbFamGo(g,t){
  if(CB_FAM.busy)return;
  var done=function(){CB_FAM.busy=false;};
  var run=function(p){CB_FAM.busy=true;ACCT.msg='';Promise.resolve(p).then(done,function(){done();ACCT.msg='Nu a mers. Încearcă din nou.';cbFamRender();});};
  if(g==='famclose'){cbFamClose();}
  else if(g==='famjoin'){var c=(el('cbFamCode')&&el('cbFamCode').value||'').replace(/[^A-Za-z0-9]/g,'').toUpperCase();if(c.length<6){ACCT.msg='Scrie codul de familie primit.';cbFamRender();return;}CB_FAM.join=false;run(famJoin(c,cbNick()));}
  else if(g==='famcreate'){if(typeof payOn==='function'&&payOn()&&!acctSubActive()){payOpen('fam');return;}run(famCreate(cbNick()));}
  else if(g==='famshare'){cbFamShare();}
  else if(g==='famcopytext'){var tx=cbFamText(ACCT.fam.code);try{navigator.clipboard.writeText(tx).then(function(){toast('Mesajul a fost copiat');},function(){toast(tx);});}catch(e){toast(tx);}}
  else if(g==='famcopy'){var code=ACCT.fam&&ACCT.fam.code;try{navigator.clipboard.writeText(code).then(function(){toast('Codul a fost copiat');},function(){toast('Codul: '+code);});}catch(e){toast('Codul: '+code);}}
  else if(g==='famleaveask'){CB_FAM.leave=true;cbFamRender();}
  else if(g==='famleaveno'){CB_FAM.leave=false;cbFamRender();}
  else if(g==='famleave'){CB_FAM.leave=false;run(famLeave());}
  else if(g==='famrm'){run(famRemove(t.dataset.uid));}
  else if(g==='famcode'){run(famNewCode());}
}

/* Clicuri */
document.addEventListener('click',function(e){
  var t=e.target.closest&&e.target.closest('#cbLangBtn,#cbUserBtn,#cbScrim,[data-cbclose],[data-cbgo],[data-cbtheme],.cbopt');
  if(!t)return;
  if(t.id==='cbLangBtn'){cbLangUI();cbOpen('cbLangPop');return;}
  if(t.id==='cbUserBtn'){cbMenuRender();cbOpen('cbUserPop');return;}
  if(t.id==='cbScrim'||t.hasAttribute('data-cbclose')){cbClose();return;}
  if(t.classList.contains('cbopt')){var inPop=!!t.closest('#cbLangPop');if(inPop)setTimeout(cbClose,160);return;}
  if(t.hasAttribute('data-cbtheme')){cbSetTheme(t.dataset.cbtheme);return;}
  var g=t.dataset.cbgo;
  if(g==='theme'){cbSetTheme(cbIsDark()?'light':'dark');return;}
  if(g==='planlucru'){location.href='/plan.html';return;}
  if(g==='lang'){cbLangUI();cbOpen('cbLangPop');return;}
  if(g==='fam'){cbClose();if(ACCT.user)cbFamOpen();else{ACCT.msg='';acctOpen();}return;}
  if(g&&g.indexOf('fam')===0){cbFamGo(g,t);return;}
  if(g==='nickedit'){CB_EDIT=true;acctRender();var i=el('cbNickIn');if(i)i.focus();return;}
  if(g==='nicksave'){
    var v=(el('cbNickIn')&&el('cbNickIn').value||'').trim();CB_EDIT=false;
    if(!v||!ACCT.sb||v===cbNick()){acctRender();return;}
    ACCT.sb.auth.updateUser({data:{nick:v}}).then(function(r){if(r.error)ACCT.msg='Nu am putut salva numele. Încearcă din nou.';else if(r.data&&r.data.user)ACCT.user=r.data.user;acctRender();cbUserUI();});
    return;
  }
  cbClose();
  if(g==='acct'){ACCT.msg='';acctOpen();}
  else if(g==='scan'){if(typeof scanOpen==='function')scanOpen();}
  else if(g&&g.indexOf('tab:')===0){var v2=g.slice(4);show(v2);if(v2==='setari'&&typeof syncSettings==='function')syncSettings();}
  else if(g==='out'&&ACCT.sb){ACCT.askOut=true;ACCT.askMenu=true;ACCT.msg='';acctOpen();}
});
document.addEventListener('keydown',function(e){if(e.key==='Escape'){cbClose();cbFamClose();}});
/* după schimbarea limbii, actualizăm steagul */
document.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('[data-l]'))setTimeout(function(){cbLangUI();cbMenuRender();var m=el('acct');if(m&&!m.hidden&&ACCT.user)acctRender();cbFamRender();},0);});

/* Bara de jos: dispare la derulare în jos, revine la derulare în sus */
var CB_Y=window.pageYOffset||0,CB_ACC=0;
function cbNav(){
  var n=document.querySelector('.tabs');if(!n)return;
  var y=window.pageYOffset||0,d=y-CB_Y;CB_Y=y;
  if(y<40||document.querySelector('.sheet:not([hidden])')){n.classList.remove('cbhide');CB_ACC=0;return;}
  CB_ACC=(d>0)===(CB_ACC>0)?CB_ACC+d:d;
  if(CB_ACC>12)n.classList.add('cbhide');else if(CB_ACC<-12)n.classList.remove('cbhide');
}
/* Chenarul zilei aflat la mijlocul ecranului pulsează */
var CB_FQ=0;
function cbFocus(){
  CB_FQ=0;var mid=window.innerHeight*0.5,best=null,bd=1e9,list=document.querySelectorAll('#v-plan .cbday');
  [].forEach.call(list,function(c){var r=c.getBoundingClientRect();if(r.bottom<0||r.top>window.innerHeight||!r.height)return;var dd=Math.abs((r.top+r.bottom)/2-mid);if(dd<bd){bd=dd;best=c;}});
  if(best&&bd>best.offsetHeight*0.6)best=null;
  [].forEach.call(list,function(c){c.classList.toggle('focus',c===best);});
}
window.addEventListener('scroll',function(){cbNav();if(!CB_FQ)CB_FQ=requestAnimationFrame(cbFocus);},{passive:true});
window.addEventListener('resize',function(){cbFocus();});

cbPops();
setTimeout(function(){cbLangUI();cbUserUI();cbFocus();},0);
if(window.__CB_DEBUG)window.__CB={ING:ING,srcLabel:srcLabel,setStore:function(k){S.store=k;applyStore();},cbInviteImg:cbInviteImg,ACCT:ACCT,acctOpen:acctOpen,acctBtn:acctBtn,acctRender:acctRender,famLoad:famLoad,famPull:famPull,famSave:famSave,acctSync:acctSync,acctPayload:acctPayload};

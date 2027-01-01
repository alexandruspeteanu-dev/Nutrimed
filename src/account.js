/* Conturi (Supabase). Se activează când config.js conține adresa și cheia publică. */
var ACCT={ready:false,user:null,sb:null,timer:0,pulling:false,tab:'in',msg:'',cloud:null,ts:'',fam:null,famOk:null};
function acctEsc(x){return String(x).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
/* Limba contului (user_metadata.lang), ca emailurile Supabase să vină în limba userului */
function acctLang(){try{var u=ACCT.user;if(!u||!ACCT.sb)return;var md=u.user_metadata||{};if(md.lang===LANG)return;if(!u.user_metadata)u.user_metadata={};u.user_metadata.lang=LANG;ACCT.sb.auth.updateUser({data:{lang:LANG}}).then(function(r){if(r&&r.data&&r.data.user)ACCT.user=r.data.user;}).catch(function(){});}catch(e){}}
/* Acordul pentru date nu e bifat: arătăm clar unde trebuie bifat */
function acctNeedOk(){ACCT.needOk=true;ACCT.msg='Ca să creezi contul, bifează căsuța de acord de mai sus.';var em=el('ac-mail')&&el('ac-mail').value;acctRender();if(em&&el('ac-mail')&&!el('ac-mail').value)el('ac-mail').value=em;var c=document.querySelector('#acct .cons');if(c){try{c.scrollIntoView({block:'center',behavior:'smooth'});}catch(e){}c.classList.remove('shake');void c.offsetWidth;c.classList.add('shake');}}
document.addEventListener('change',function(e){if(e.target&&e.target.id==='ac-ok'){ACCT.okC=e.target.checked;if(e.target.checked&&ACCT.needOk){ACCT.needOk=false;var c=e.target.closest('.cons');if(c)c.classList.remove('need','shake');var w=document.querySelector('#acct .wn, #acct .hint');if(w&&/bifează căsuța|tick the box|marque a caixa/i.test(w.textContent))w.remove();ACCT.msg='';}}});
/* Mesajele din fereastra de cont: casetă vizibilă, cu icon; eroare (roșu) sau informație (verde) */
var ACCT_OK_MSG=/^(Ți-am trimis|Se trimite|Se salvează)/;
function acctMsgHtml(m){if(!m)return '';var ok=ACCT_OK_MSG.test(m),busy=/^Se (trimite|salvează)/.test(m);
  var h='<div class="acmsg '+(busy?'busy':ok?'ok':'err')+'" role="'+(ok||busy?'status':'alert')+'"><span class="acmsg-i" aria-hidden="true">'+(busy?'…':ok?'✓':'!')+'</span><div class="acmsg-t">'+m;
  if(ACCT.exists)h+='<div class="acmsg-a"><button type="button" class="btn ghost" data-x="acctreset">Am uitat parola</button><button type="button" class="btn ghost" data-x="acctgoogle">Continuă cu Google</button></div>';
  return h+'</div></div>';}
function acctCfg(){var c=window.NUTRIMED_CONFIG||{};return c.supabaseUrl&&c.supabaseKey?c:null;}
function acctUrlErr(){
  try{
    var q=(location.hash||'').replace(/^#/,'')+'&'+(location.search||'').replace(/^\?/,''),m=/(?:^|&)error_description=([^&]*)/.exec(q);
    if(/(?:^|&)type=recovery(?:&|$)/.test(q))ACCT.recovery=true;
    if(m){var d=decodeURIComponent(m[1].replace(/\+/g,' '));console.warn('auth-url',d);
      var ec=/(?:^|&)error_code=([^&]*)/.exec(q);ec=ec?ec[1]:'';
      if(/otp_expired/.test(ec)||/expired|invalid/i.test(d)){ACCT.msg='Linkul din email a expirat sau a fost deja folosit. Cere unul nou.';ACCT.tab='reset';ACCT.resetSent='';}
      else ACCT.msg='Conectarea nu a reușit. Încearcă din nou.';
      try{history.replaceState(null,'',location.pathname);}catch(e){}ACCT.openErr=true;}
  }catch(e){}
}
function acctInit(){
  acctUrlErr();
  var c=acctCfg();if(!c){ACCT.ready=true;acctBtn();return;}
  var s=document.createElement('script');s.src='/vendor/supabase-2.45.4/supabase.js';
  s.onload=function(){
    try{ACCT.sb=window.supabase.createClient(c.supabaseUrl,c.supabaseKey);}catch(e){ACCT.ready=true;acctGate();return;}
    ACCT.sb.auth.getSession().then(function(r){ACCT.user=r.data&&r.data.session?r.data.session.user:null;ACCT.ready=true;if(ACCT.user)ACCT.syncing=true;acctBtn();acctGate();if(ACCT.openErr&&!ACCT.user){ACCT.openErr=false;acctOpen();}if(ACCT.recovery&&ACCT.user){ACCT.msg='';acctOpen();}if(ACCT.user){acctSync();acctLang();}acctRatings();});
    ACCT.sb.auth.onAuthStateChange(function(ev,ses){if(ev==='PASSWORD_RECOVERY'){ACCT.recovery=true;ACCT.msg='';setTimeout(acctOpen,0);}var u=ses?ses.user:null;var was=ACCT.user&&ACCT.user.id;ACCT.user=u;ACCT.ready=true;if(u&&u.id!==was)ACCT.syncing=true;acctBtn();acctGate();if(u&&u.id!==was){setTimeout(function(){acctSync();acctLang();},0);}});
  };
  s.onerror=function(){ACCT.ready=true;acctGate();};
  document.head.appendChild(s);acctBtn();
}
/* Limite: fără cont 3 zile și fără listă de cumpărături; cu cont 7 zile și lista. */
function acctGate(){if(ACCT.leaving)return;ACCT.quiet=true;try{if(ACCT.syncing){refresh();}else{if(plan&&plan.length!==DN()){TT=targets();plan=generate(lockedMap());sig=curSig();save();}refresh();}}catch(e){}ACCT.quiet=false;}
function acctBtn(){
  if(typeof cbUserUI==='function')cbUserUI();
  try{var uid=ACCT.user&&ACCT.user.id;if(uid&&ACCT.subFor!==uid&&typeof acctSubLoad==='function'){ACCT.subFor=uid;setTimeout(acctSubLoad,0);}if(!uid){ACCT.subFor=null;ACCT.sub=null;}}catch(e){}
  /* scurtătura „Plan de lucru” din meniu: doar pentru proprietar (verificat în Supabase de plan_owner) */
  try{var pu=ACCT.user&&ACCT.user.id;if(pu&&ACCT.ownFor!==pu&&ACCT.sb){ACCT.ownFor=pu;ACCT.sb.rpc('plan_owner').then(function(r){ACCT.planOwner=!r.error&&r.data===true;},function(){});}if(!pu){ACCT.ownFor=null;ACCT.planOwner=false;}}catch(e){}
  var b=document.querySelector('.acctbtn[data-x="acct"]');if(!b)return;
  b.textContent=ACCT.user?(acctDirty()?'Cont •':'Cont ✓'):'Cont';b.setAttribute('aria-label',ACCT.user?'Contul tău, conectat':'Cont');
}
function acctCanon(o){if(o===null||typeof o!=='object')return JSON.stringify(o);if(Array.isArray(o))return '['+o.map(acctCanon).join(',')+']';return '{'+Object.keys(o).sort().map(function(k){return JSON.stringify(k)+':'+acctCanon(o[k]);}).join(',')+'}';}
function acctSetBase(){try{ACCT.base=acctCanon(acctPayload());localStorage.setItem(KEY+'-base',ACCT.base);}catch(e){}}
function acctDirty(){if(!ACCT.user)return false;if(ACCT.changed)return true;try{return localStorage.getItem(KEY+'-dirty')==='1';}catch(e){return false;}}
function acctClean(){ACCT.changed=false;try{localStorage.removeItem(KEY+'-dirty');}catch(e){}}
/* Afecțiunile și intoleranțele (date despre sănătate, art. 9 GDPR) pleacă în cont / planul de familie doar cu acordul explicit din Setări (S.hcons) */
var HREST=['gluten','lact','nuci','ou'];
function acctFull(){return {S:S,plan:plan,locks:locks,sig:sig,checked:checked,hist:hist,hv:2};}
function acctPayload(){var s=S;if(!S.hcons){s=JSON.parse(JSON.stringify(S));s.health={};s.restr=s.restr||{};HREST.forEach(function(k){delete s.restr[k];});s.hx=1;}return {S:s,plan:plan,locks:locks,sig:sig,checked:checked,hist:hist,hv:2};}
/* la încărcare: dacă datele din cont nu au afecțiunile (fără acord), le păstrăm pe cele de pe telefon; acordul e al fiecăruia, nu se preia de la altcineva */
function acctKeepLocalHealth(d){if(!d||!d.S)return d;if(d.S.hx){d.S.health=JSON.parse(JSON.stringify(S.health||{}));d.S.restr=d.S.restr||{};HREST.forEach(function(k){if(S.restr&&S.restr[k])d.S.restr[k]=true;else delete d.S.restr[k];});}delete d.S.hx;d.S.hcons=!!S.hcons;return d;}
function acctPush(){
  if(ACCT.user&&!ACCT.syncing&&!ACCT.pulling&&!ACCT.quiet){ACCT.changed=true;try{localStorage.setItem(KEY+'-dirty','1');}catch(e){}}
  acctBtn();
  if(ACCT.fam&&ACCT.user&&ACCT.sb&&!ACCT.syncing&&!ACCT.pulling&&!ACCT.quiet){clearTimeout(ACCT.timer);ACCT.timer=setTimeout(function(){acctSave();},1500);}
  return;
  if(!ACCT.user||!ACCT.sb||ACCT.pulling||ACCT.cloud||ACCT.syncing)return;
  clearTimeout(ACCT.timer);
  ACCT.timer=setTimeout(function(){acctSave();},1200);
}
function acctSave(){
  if(!ACCT.user||!ACCT.sb)return Promise.resolve();
  if(ACCT.fam)return famSave();
  return ACCT.sb.from('profiles').upsert({id:ACCT.user.id,data:acctPayload(),updated_at:new Date().toISOString()}).then(function(r){
    ACCT.ok=!r.error;
    if(!r.error){acctMark();acctClean();acctBtn();var d=new Date();ACCT.ts=('0'+d.getHours()).slice(-2)+':'+('0'+d.getMinutes()).slice(-2);}
    else {try{console.warn('save',r.error);}catch(e){}ACCT.msg='Nu am putut salva în cont. Încearcă din nou.';}
    acctRender();
  });
}
function acctDoOut(){
  ACCT.leaving=true;clearTimeout(ACCT.timer);
  ACCT.sb.auth.signOut().then(function(){ACCT.user=null;ACCT.msg='';ACCT.askOut=false;try{localStorage.removeItem(KEY);localStorage.removeItem(KEY+'-tab');localStorage.removeItem(KEY+'-uid');localStorage.removeItem(KEY+'-ts');localStorage.removeItem(KEY+'-base');localStorage.removeItem(KEY+'-dirty');}catch(e){}location.reload();}).catch(function(){ACCT.leaving=false;});
}
function acctSrc(){return ACCT.fam?'fam:'+ACCT.fam.id:ACCT.user.id;}
function acctMark(ts){try{localStorage.setItem(KEY+'-uid',acctSrc());localStorage.setItem(KEY+'-ts',ts||new Date().toISOString());}catch(e){}}
function acctSync(){
  ACCT.syncing=true;clearTimeout(ACCT.timer);
  /* A doua verificare a familiei: imediat după logare cererea poate pleca fără sesiune și nu găsește familia;
     atunci s-ar încărca profilul personal vechi peste planul familiei. */
  famLoad().then(function(){
    if(ACCT.fam)return famPull('first');
    return new Promise(function(ok){setTimeout(ok,700);}).then(famLoad).then(function(){if(ACCT.fam)famPull('first');else acctSyncProfile();});
  });
}
function acctSyncProfile(){
  ACCT.syncing=true;
  ACCT.sb.from('profiles').select('data,updated_at').eq('id',ACCT.user.id).maybeSingle().then(function(r){
    ACCT.syncing=false;
    if(r.error){try{console.warn('read',r.error);}catch(e){}ACCT.msg='Nu am putut citi contul. Încearcă din nou.';acctGate();acctRender();return;}
    if(!r.data||!r.data.data){acctGate();acctSave();return;}
    var same=false,lts='';try{same=localStorage.getItem(KEY+'-uid')===ACCT.user.id;lts=localStorage.getItem(KEY+'-ts')||'';}catch(e){}
    if(same&&!(r.data.updated_at&&lts&&r.data.updated_at>lts)){var hb=false;try{hb=!!localStorage.getItem(KEY+'-base');}catch(e){}acctGate();acctBtn();return;}
    acctApply(r.data.data);
  }).catch(function(){ACCT.syncing=false;acctGate();});
}
function acctApply(d,note){
  ACCT.pulling=true;ACCT.cloud=null;
  try{
    d=acctKeepLocalHealth(d);localStorage.setItem(KEY,JSON.stringify(d));plan=null;locks={};checked={};
    load();applyStore();TT=targets();
    if(!plan){plan=generate(lockedMap());sig=curSig();}
    buildSettings();syncSettings();refresh();
    localStorage.setItem(KEY,JSON.stringify(acctFull()));
  }catch(e){}
  ACCT.pulling=false;acctMark();acctClean();acctBtn();ACCT.msg='';acctRender();toast(note||'Datele din cont au fost încărcate');
}
function acctErr(m){
  var t={'Invalid login credentials':'Email sau parolă greșite.','User already registered':'Există deja un cont cu acest email.','Email not confirmed':'Confirmă mai întâi emailul din mesajul primit.'};
  if(t[m])return t[m];
  if(/different from the old/i.test(m))return 'Parola nouă trebuie să fie diferită de cea veche.';
  if(/weak|pwned|leaked|easy to guess/i.test(m))return 'Parola e prea ușor de ghicit. Alege alta.';
  if(/session missing|session_not_found|jwt expired/i.test(m))return 'Linkul a expirat. Cere un link nou din „Am uitat parola”.';
  if(/password/i.test(m))return 'Parola trebuie să aibă cel puțin 6 caractere.';
  if(/rate limit|too many|seconds/i.test(m))return 'Prea multe încercări. Așteaptă puțin și încearcă din nou.';
  if(/valid email|invalid.*email|email.*invalid/i.test(m))return 'Emailul nu pare corect.';
  if(/network|fetch/i.test(m))return 'Nu am putut contacta serverul. Verifică internetul.';
  try{console.warn('auth',m);}catch(e){}
  return 'Nu a mers. Încearcă din nou.';
}
function acctOpen(){
  if(ACCT.user&&ACCT.sb&&!ACCT.syncing)famLoad().then(function(){var mm=el('acct');if(mm&&!mm.hidden)acctRender();});
  var m=el('acct');if(!m){m=document.createElement('div');m.id='acct';m.className='sheet';m.setAttribute('role','dialog');m.setAttribute('aria-modal','true');m.setAttribute('aria-label','Cont');document.body.appendChild(m);}
  m.hidden=false;acctRender();
}
function acctClose(){var m=el('acct');if(m)m.hidden=true;}
function acctRender(){
  var m=el('acct');if(!m||m.hidden)return;
  var full=false,keepM=el('ac-mail')?el('ac-mail').value:'',keepP=el('ac-pass')?el('ac-pass').value:'';
  var h='<div class="sh-back" data-x="acctx"></div><div class="sh-box acct-box"><div class="sh-head"><h3>Cont</h3><button type="button" class="x" data-x="acctx" aria-label="Închide">×</button></div>';
  if(!acctCfg()){
    h+='<p>Conturile nu sunt active încă. Pentru a le porni, aplicația are nevoie de o bază de date conectată (instrucțiunile sunt în fișierul README din proiect).</p><p class="hint">Până atunci, planul tău rămâne salvat în acest telefon.</p>';
  }else if(ACCT.user&&(ACCT.recovery||ACCT.pwChange)){
    full=true;var rec=!!ACCT.recovery;
    h='<div class="acf"><button type="button" class="x acf-x" data-x="acctpwx" aria-label="Închide">×</button>'+
     '<h2>'+(rec?'Alege o parolă nouă':'Schimbă parola')+'</h2>'+
     '<p class="acf-sub">'+(rec?'Ai deschis linkul din email, așa că ești deja conectat. Alege acum parola cu care vei intra data viitoare.':'Scrie parola nouă de două ori. Data viitoare intri cu ea.')+'</p>'+
     '<p class="acf-who pv">'+acctEsc(ACCT.user.email||'')+'</p>'+
     '<input id="ac-np" type="password" data-pw autocomplete="new-password" minlength="6" placeholder="Parola nouă (minim 6 caractere)" aria-label="Parola nouă">'+
     '<input id="ac-np2" type="password" data-pw autocomplete="new-password" minlength="6" placeholder="Scrie din nou parola nouă" aria-label="Confirmă parola nouă">'+
     '<button type="button" class="lnk acf-show" data-x="acctpwshow">Arată parola</button>'+
     (ACCT.msg?acctMsgHtml(ACCT.msg):'')+
     '<button type="button" class="btn" data-x="acctpwsave">Salvează parola nouă</button>'+
     '<button type="button" class="lnk acf-sw" data-x="acctpwx">'+(rec?'Mai târziu':'Renunță')+'</button></div>';
  }else if(!ACCT.user&&ACCT.tab==='reset'){
    full=true;var sent=ACCT.resetSent;
    h='<div class="acf"><button type="button" class="x acf-x" data-x="acctx" aria-label="Închide">×</button>'+
     (sent?'<h2>Verifică-ți emailul</h2><p class="acf-sub">Dacă există un cont pentru adresa de mai jos, ți-am trimis un link cu care alegi o parolă nouă. Linkul e valabil o oră.</p><p class="acf-who pv">'+acctEsc(sent)+'</p><p class="hint">Nu îl găsești? Uită-te și în Spam sau Promoții.</p>'+(ACCT.msg?acctMsgHtml(ACCT.msg):'')+'<button type="button" class="btn ghost" data-x="acctresetgo">Trimite din nou</button>'
     :'<h2>Ai uitat parola?</h2><p class="acf-sub">Scrie emailul contului. Îți trimitem un link cu care alegi o parolă nouă.</p><input id="ac-mail" type="email" autocomplete="email" inputmode="email" placeholder="Email" aria-label="Email">'+(ACCT.msg?acctMsgHtml(ACCT.msg):'')+'<button type="button" class="btn" data-x="acctresetgo">Trimite linkul</button><p class="hint acf-note">Dacă intri de obicei cu Google, nu ai nevoie de parolă: folosește „Continuă cu Google”.</p>')+
     '<button type="button" class="lnk acf-sw" data-x="accttab" data-v="in">Înapoi la conectare</button></div>';
    keepM=keepM||ACCT.resetMail||'';
  }else if(ACCT.cloud){
    h+='<p>Ai deja date salvate în cont, dar și un plan nou în acest telefon. Pe care îl păstrezi?</p><div class="acts"><button type="button" class="btn" data-x="acctlocal">Păstrez planul nou din telefon</button><button type="button" class="btn ghost" data-x="acctcloud">Folosesc datele din cont</button></div>';
  }else if(ACCT.user&&ACCT.askOut){
    if(!acctDirty()&&!ACCT.msg)h+='<p><b>Sigur vrei să ieși din cont?</b></p><p>Planul tău rămâne salvat în cont. Îl regăsești când te conectezi din nou.</p><div class="acts"><button type="button" class="btn" data-x="acctoutno">Da, ies din cont</button><button type="button" class="btn ghost" data-x="acctoutcancel">Rămân</button></div>';
    else h+='<p><b>Ești sigur că vrei să ieși?</b></p><p>Ai modificări nesalvate. Dacă ieși fără să salvezi, se pierd.</p><div class="acts"><button type="button" class="btn" data-x="acctoutsave">Salvează și ieși</button><button type="button" class="btn ghost" data-x="acctoutno">Ieși fără să salvez</button><button type="button" class="btn ghost" data-x="acctoutcancel">Rămân</button></div>'+(ACCT.msg?acctMsgHtml(ACCT.msg):'');
  }else if(ACCT.user){
    full=true;h=cbAcctPage();
  }else{
    var up=ACCT.tab==='up';var GG='<svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.9 6.1C12.4 13.6 17.7 9.5 24 9.5z"/><path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.3 5.5-4.8 7.2l7.6 5.9c4.4-4.1 7-10.1 7-17.6z"/><path fill="#FBBC05" d="M10.5 28.7c-.5-1.4-.8-3-.8-4.7s.3-3.2.8-4.7l-7.9-6.1C.9 16.5 0 20.1 0 24s.9 7.5 2.6 10.8l7.9-6.1z"/><path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.6-5.9c-2.1 1.4-4.9 2.3-8.3 2.3-6.3 0-11.6-4.1-13.5-9.8l-7.9 6.1C6.5 42.6 14.6 48 24 48z"/></svg>';full=true;
    h='<div class="acf"><button type="button" class="x acf-x" data-x="acctx" aria-label="Închide">×</button>'+
     '<h2>'+(up?'Creează-ți contul':'Bine ai revenit')+'</h2>'+
     '<p class="acf-sub">'+(up?'Cont gratuit: planuri pe 7 zile, lista de cumpărături și salvare pe orice telefon.':'Conectează-te și planurile tale te așteaptă exact unde le-ai lăsat.')+'</p>'+
     '<button type="button" class="gbtn" data-x="acctgoogle">'+GG+'<span>Continuă cu Google</span></button><div class="orsep">sau</div>'+
     '<input id="ac-mail" type="email" autocomplete="email" inputmode="email" placeholder="Email" aria-label="Email"><input id="ac-pass" type="password" data-pw autocomplete="'+(up?'new-password':'current-password')+'" minlength="6" placeholder="Parolă (minim 6 caractere)" aria-label="Parolă">'+
     (up?'<label class="cons'+(ACCT.needOk?' need':'')+'"><input id="ac-ok" type="checkbox"'+(ACCT.okC?' checked':'')+'><span>Sunt de acord să se salveze în cont preferințele mele alimentare, inclusiv afecțiunile pe care le aleg (date despre sănătate), ca să le văd pe orice telefon. <button type="button" class="lnk" data-x="priv">Politica de confidențialitate</button></span></label>':'<button type="button" class="lnk acf-fp" data-x="acctreset">Am uitat parola</button>')+
     (ACCT.msg?acctMsgHtml(ACCT.msg):'')+
     (up?'<p class="hint acf-note">Creând contul, accepți <button type="button" class="lnk" data-x="terms">Termenii și condițiile</button> și <button type="button" class="lnk" data-x="priv">Politica de confidențialitate</button>.</p>':'')+
     '<button type="button" class="btn" data-x="acctgo">'+(up?'Creează cont':'Intră')+'</button>'+
     '<button type="button" class="lnk acf-sw" data-x="accttab" data-v="'+(up?'in':'up')+'">'+(up?'Ai deja cont? Intră':'Prima dată aici? Creează un cont')+'</button>'+
     (up?'':'<p class="hint acf-note">Dacă intri prima dată cu Google, accepți <button type="button" class="lnk" data-x="terms">Termenii și condițiile</button>, <button type="button" class="lnk" data-x="priv">Politica de confidențialitate</button> și salvarea în cont a preferințelor tale, inclusiv a afecțiunilor alese.</p>')+'</div>';
  }
  m.className='sheet'+(full?' full':'');m.innerHTML=full?h:h+'</div>';
  if(full){if(el('ac-mail')&&keepM)el('ac-mail').value=keepM;if(el('ac-pass')&&keepP)el('ac-pass').value=keepP;}
}
document.addEventListener('click',function(e){
  var t=e.target.closest('[data-x]');if(!t)return;var a=t.dataset.x;if(/^acct/.test(a)&&a!=='acctpwshow')ACCT.exists=false;
  if(a==='acct'){ACCT.msg='';acctOpen();}
  else if(a==='acctx'){ACCT.askOut=false;ACCT.askMenu=false;acctClose();}
  else if(a==='accttab'){ACCT.needOk=false;ACCT.tab=t.dataset.v;ACCT.msg='';acctRender();}
  else if(a==='acctgoogle'&&ACCT.sb){
    if(ACCT.tab==='up'&&el('ac-ok')&&!el('ac-ok').checked){acctNeedOk();return;}
    ACCT.sb.auth.signInWithOAuth({provider:'google',options:{redirectTo:location.origin+location.pathname}}).then(function(r){if(r&&r.error){ACCT.msg='Nu am putut porni conectarea cu Google.';acctRender();}});
  }
  else if(a==='acctgo'&&ACCT.sb){
    var em=el('ac-mail').value.trim(),pw=el('ac-pass').value,up=ACCT.tab==='up';
    if(!em||pw.length<6){ACCT.msg='Scrie emailul și o parolă de cel puțin 6 caractere.';acctRender();return;}
    if(up&&!el('ac-ok').checked){acctNeedOk();return;}
    ACCT.msg='Se verifică…';acctRender();
    var pr=up?ACCT.sb.auth.signUp({email:em,password:pw,options:{emailRedirectTo:location.origin+location.pathname,data:{lang:LANG}}}):ACCT.sb.auth.signInWithPassword({email:em,password:pw});
    pr.then(function(r){
      if(r.error){ACCT.msg=acctErr(r.error.message);}
      else if(up&&r.data&&r.data.user&&r.data.user.identities&&r.data.user.identities.length===0){ACCT.exists=true;ACCT.msg='Există deja un cont cu adresa asta. Intră cu parola ta sau alege mai jos.';ACCT.tab='in';}
      else if(up&&!r.data.session){ACCT.msg='Ți-am trimis un email de confirmare. Apasă linkul din el, apoi revino și intră. Nu-l găsești? Uită-te și în Spam sau Promoții.';ACCT.tab='in';ACCT.okC=false;}
      else{ACCT.msg='';acctClose();}
      acctRender();
    });
  }
  else if(a==='acctreset'){ACCT.resetMail=el('ac-mail')?el('ac-mail').value.trim():'';ACCT.resetSent='';ACCT.tab='reset';ACCT.msg='';acctRender();}
  else if(a==='acctresetgo'&&ACCT.sb){
    var em3=ACCT.resetSent||(el('ac-mail')?el('ac-mail').value.trim():'');
    if(!em3||!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em3)){ACCT.msg='Scrie un email corect.';acctRender();return;}
    if(ACCT.resetAt&&Date.now()-ACCT.resetAt<60000){ACCT.msg='Poți cere un link nou peste un minut.';acctRender();return;}
    ACCT.msg='Se trimite…';acctRender();
    ACCT.sb.auth.resetPasswordForEmail(em3,{redirectTo:location.origin+location.pathname}).then(function(r){
      if(r.error){ACCT.msg=acctErr(r.error.message);}else{ACCT.resetAt=Date.now();ACCT.resetSent=em3;ACCT.resetMail=em3;ACCT.msg='';}
      acctRender();
    });
  }
  else if(a==='acctpwshow'){var on=!t.dataset.on;document.querySelectorAll('#acct [data-pw]').forEach(function(i){i.type=on?'text':'password';});if(on)t.dataset.on='1';else delete t.dataset.on;t.textContent=on?'Ascunde parola':'Arată parola';}
  else if(a==='acctpwchange'){ACCT.pwChange=true;ACCT.msg='';acctRender();}
  else if(a==='acctpwx'){var wasRec=ACCT.recovery;ACCT.recovery=false;ACCT.pwChange=false;ACCT.msg='';if(wasRec)acctClose();else acctRender();}
  else if(a==='acctpwsave'&&ACCT.sb&&ACCT.user){
    var n1=el('ac-np').value,n2=el('ac-np2').value;
    if(n1.length<6){ACCT.msg='Parola trebuie să aibă cel puțin 6 caractere.';acctRender();return;}
    if(n1!==n2){ACCT.msg='Cele două parole nu sunt la fel.';acctRender();return;}
    ACCT.msg='Se salvează…';acctRender();
    ACCT.sb.auth.updateUser({password:n1}).then(function(r){
      if(r.error){ACCT.msg=acctErr(r.error.message);acctRender();return;}
      var wasRec=ACCT.recovery;ACCT.recovery=false;ACCT.pwChange=false;ACCT.msg='';
      if(wasRec)acctClose();else acctRender();
      try{toast(typeof T==='function'?T('Parola a fost schimbată.'):'Parola a fost schimbată.');}catch(e){}
    });
  }
  else if(a==='acctresetold'&&ACCT.sb){var em2=el('ac-mail').value.trim();if(!em2){ACCT.msg='Scrie emailul, apoi apasă din nou.';acctRender();return;}ACCT.sb.auth.resetPasswordForEmail(em2).then(function(){ACCT.msg='Dacă există un cont cu acest email, ai primit un mesaj pentru parolă nouă.';acctRender();});}
  else if(a==='acctout'&&ACCT.sb){
    ACCT.askOut=true;ACCT.askMenu=false;ACCT.msg='';acctRender();
  }
  else if(a==='acctoutsave'&&ACCT.sb){
    acctSave().then(function(){if(ACCT.ok===false){ACCT.askOut=true;ACCT.msg='Nu am putut salva. Verifică internetul și încearcă din nou.';acctRender();return;}acctDoOut();});
  }
  else if(a==='acctoutno'&&ACCT.sb){acctDoOut();}
  else if(a==='acctoutcancel'){ACCT.askOut=false;if(ACCT.askMenu){ACCT.askMenu=false;acctClose();}else acctRender();}
  else if(a==='acctsubm'||a==='acctsuby'){acctSubBuy(a==='acctsubm'?SUB_PRICES.m:SUB_PRICES.y);}
  else if(a==='acctportal'){acctSubPortal();}
  else if(a==='acctpay'){if(typeof payOpen==='function')payOpen();}
  else if(a==='acctsave'){acctSave();}
  else if(a==='acctpull'&&ACCT.sb){ACCT.sb.from('profiles').select('data').eq('id',ACCT.user.id).maybeSingle().then(function(r){if(r.data&&r.data.data)acctApply(r.data.data);else{ACCT.msg='Nu există încă date în cont.';acctRender();}});}
  else if(a==='acctcloud'){acctApply(ACCT.cloud);acctMark();}
  else if(a==='acctlocal'){ACCT.cloud=null;acctSave();acctClose();}
  else if(a==='acctaccask'){ACCT.askAcc=true;ACCT.askDel=false;ACCT.msg='';acctRender();}
  else if(a==='acctaccno'){ACCT.askAcc=false;acctRender();}
  else if(a==='acctaccdel'&&ACCT.sb){ACCT.askAcc=false;ACCT.msg='Se șterge contul…';acctRender();
    ACCT.sb.rpc('delete_my_account').then(function(r){
      if(r&&r.error&&/activesub/.test(r.error.message||'')){ACCT.msg='Ai un abonament Premium care se reînnoiește. Anulează-l întâi din „Gestionează abonamentul”, apoi poți șterge contul.';acctRender();return;}
      if(r&&r.error){ACCT.msg='Nu am putut șterge contul. Scrie-ne la contact@cosmobitebudget.ro și îl ștergem noi.';acctRender();return;}
      ACCT.leaving=true;try{localStorage.setItem(KEY+'-bye','1');}catch(e){}acctDoOut();
    });}
  else if(a==='acctdelask'){ACCT.askDel=true;ACCT.msg='';acctRender();}
  else if(a==='acctdelno'){ACCT.askDel=false;acctRender();}
  else if(a==='acctdel'&&ACCT.sb){ACCT.askDel=false;ACCT.sb.from('profiles').delete().eq('id',ACCT.user.id).then(function(r){ACCT.msg=r&&r.error?'Nu am putut șterge datele. Încearcă din nou.':'Datele din cont au fost șterse.';acctRender();});}
});

/* ===== Plan de familie: mai multe conturi văd și modifică același plan ===== */
function famUI(){acctRender();if(typeof cbFamRender==='function')cbFamRender();}
function famMissing(e){return /PGRST20[25]|42P01|42883|does not exist|schema cache|Could not find/i.test(((e&&e.code)||'')+' '+((e&&e.message)||''));}
function famLoad(){
  if(!ACCT.sb||!ACCT.user)return Promise.resolve(null);
  return ACCT.sb.from('family_members').select('family_id,role').eq('user_id',ACCT.user.id).maybeSingle().then(function(r){
    if(r.error){try{console.warn('family',r.error);}catch(e){}if(famMissing(r.error)){ACCT.famOk=false;ACCT.fam=null;}else if(/42501|permission denied/i.test((r.error.code||'')+(r.error.message||''))){ACCT.famOk=false;ACCT.famPerm=true;ACCT.fam=null;}return ACCT.fam;}
    ACCT.famOk=true;
    if(!r.data){ACCT.fam=null;return null;}
    var role=r.data.role;
    return ACCT.sb.from('families').select('id,code,owner,updated_at,updated_by').eq('id',r.data.family_id).maybeSingle().then(function(f){
      if(f.error){if(/42501|permission denied/i.test((f.error.code||'')+(f.error.message||''))){ACCT.famOk=false;ACCT.famPerm=true;}return ACCT.fam;}
      if(!f.data){ACCT.fam=null;return null;}
      ACCT.fam={id:f.data.id,code:f.data.code,owner:f.data.owner,role:role,updated_at:f.data.updated_at,members:[]};
      return ACCT.sb.from('family_members').select('user_id,email,name,role,joined_at').eq('family_id',f.data.id).order('joined_at').then(function(m){if(ACCT.fam)ACCT.fam.members=(m&&m.data)||[];return ACCT.fam;});
    });
  }).catch(function(){return ACCT.fam;});
}
function famT(x){var t=Date.parse(x||'');return isNaN(t)?0:t;}
function famLts(){try{return localStorage.getItem(KEY+'-uid')===acctSrc()?(localStorage.getItem(KEY+'-ts')||''):'';}catch(e){return '';}}
function famWho(id){if(!ACCT.fam||!id)return '';var m=ACCT.fam.members.filter(function(x){return x.user_id===id;})[0];return m?(m.name||(m.email||'').split('@')[0]):'';}
/* mode: 'first' la deschidere, 'poll' verificare automată, 'force' încarcă oricum, 'conflict' după o salvare refuzată */
function famPull(mode){
  if(!ACCT.fam)return Promise.resolve();
  return ACCT.sb.from('families').select('data,updated_at,updated_by').eq('id',ACCT.fam.id).maybeSingle().then(function(r){
    ACCT.syncing=false;
    if(r.error||!r.data){
      if(mode==='poll')return;
      if(!r.error&&!r.data){ACCT.fam=null;acctSyncProfile();return;}
      ACCT.msg='Nu am putut citi planul familiei. Încearcă din nou.';acctGate();famUI();return;
    }
    var lts=famLts(),newer=!lts||famT(r.data.updated_at)>famT(lts);
    if(!r.data.data){acctGate();famSave();return;}
    if(mode!=='force'&&mode!=='conflict'&&!newer){acctGate();acctBtn();return;}
    if((mode==='poll'||mode==='rt')&&acctDirty()){if(mode==='rt')famToast('Cineva din familie a modificat planul. Salvează-ți schimbarea și se încarcă varianta nouă.',famWho(r.data.updated_by));return;}
    var note=mode==='conflict'?'Altcineva din familie a modificat planul între timp. Am încărcat varianta nouă; refă ultima schimbare.':
             mode==='first'||mode==='force'?'Planul familiei a fost încărcat':'Planul familiei a fost actualizat';
    if(mode==='rt'){ACCT.rtNote=r.data.updated_by===(ACCT.user&&ACCT.user.id)?'':famWho(r.data.updated_by);note='Planul familiei a fost actualizat';}
    acctApply(r.data.data,note);acctMark(r.data.updated_at);
    if(mode==='rt'){if(ACCT.rtNote)famToast('Planul familiei a fost modificat',ACCT.rtNote);else famToast('Planul a fost actualizat de pe alt dispozitiv');}
  }).catch(function(){ACCT.syncing=false;if(mode!=='poll')acctGate();});
}
function famSave(){
  if(!ACCT.fam||!ACCT.user)return Promise.resolve();
  clearTimeout(ACCT.timer);
  var lts=famLts(),uid=ACCT.user.id;ACCT.saving=Date.now();
  return ACCT.sb.from('families').select('updated_at,updated_by').eq('id',ACCT.fam.id).maybeSingle().then(function(c){
    if(c.error||!c.data){ACCT.ok=false;ACCT.msg='Nu am putut salva planul familiei. Verifică internetul.';famUI();return;}
    if(lts&&famT(c.data.updated_at)>famT(lts)&&c.data.updated_by!==uid){ACCT.ok=true;return famPull('conflict');}
    return ACCT.sb.from('families').update({data:acctPayload()}).eq('id',ACCT.fam.id).select('updated_at').then(function(r){
      /* fără eroare, dar niciun rând salvat: baza de date a refuzat (familia nu are Premium activ) */
      if(!r.error&&(!r.data||!r.data.length)){ACCT.ok=false;ACCT.saving=0;ACCT.msg='Planul de familie e inclus în Premium. Doar membrii unei familii cu Premium activ pot salva planul.';famUI();return;}
      ACCT.ok=!r.error;
      if(!r.error){var ts=r.data&&r.data[0]?r.data[0].updated_at:'';acctMark(ts);acctClean();acctBtn();var d=new Date();ACCT.ts=('0'+d.getHours()).slice(-2)+':'+('0'+d.getMinutes()).slice(-2);}
      else{try{console.warn('famsave',r.error);}catch(e){}ACCT.msg='Nu am putut salva planul familiei. Încearcă din nou.';}
      ACCT.saving=0;famUI();
    });
  }).catch(function(){ACCT.saving=0;ACCT.ok=false;ACCT.msg='Nu am putut salva planul familiei. Verifică internetul.';famUI();});
}
function famErr(e){
  var m=((e&&e.message)||'')+'';
  if(/nocode/.test(m))return 'Codul nu e corect. Verifică-l și încearcă din nou.';
  if(/already/.test(m))return 'Ești deja într-o familie.';
  if(/full/.test(m))return 'Familia are deja 8 membri.';
  if(/notowner/.test(m))return 'Doar administratorul familiei poate face asta.';
  if(/noprem/.test(m))return 'Familia aceasta nu are Premium activ. Cel care plătește abonamentul trebuie să-l reînnoiască.';
  if(/premium/.test(m))return 'Planul de familie e inclus în Premium.';
  if(famMissing(e))return 'Planul de familie nu e pornit încă în baza de date.';
  return 'Nu a mers. Încearcă din nou.';
}
function famAfter(note){return famLoad().then(function(){if(ACCT.fam)return famPull('force').then(function(){if(note)toast(note);});famUI();});}
function famCreate(name){
  return ACCT.sb.rpc('create_family',{p_data:acctPayload(),p_name:name||null}).then(function(r){
    if(r.error){ACCT.msg=famErr(r.error);famUI();return;}
    ACCT.msg='';return famLoad().then(function(){if(ACCT.fam){acctMark(ACCT.fam.updated_at);acctClean();acctBtn();}famUI();toast('Planul de familie a fost creat');});
  });
}
function famJoin(code,name){
  return ACCT.sb.rpc('join_family',{p_code:code,p_name:name||null}).then(function(r){
    /* „ești deja în familie”: dacă e chiar familia cu codul ăsta (de ex. a doua apăsare), nu e o eroare */
    if(r.error&&/already/.test((r.error.message||'')+'')){return famLoad().then(function(){if(ACCT.fam&&ACCT.fam.code===code){ACCT.msg='';famUI();return;}ACCT.msg=famErr(r.error);famUI();});}
    if(r.error){ACCT.msg=famErr(r.error);famUI();return;}
    ACCT.msg='';return famAfter();
  });
}
function famLeave(){
  return ACCT.sb.rpc('leave_family').then(function(r){
    if(r.error){ACCT.msg=famErr(r.error);famUI();return;}
    ACCT.fam=null;ACCT.msg='';ACCT.changed=true;return acctSave().then(function(){toast('Ai ieșit din familie. Planul curent rămâne în contul tău.');famUI();});
  });
}
function famRemove(uid){return ACCT.sb.rpc('remove_family_member',{p_user:uid}).then(function(r){if(r.error){ACCT.msg=famErr(r.error);famUI();return;}return famLoad().then(famUI);});}
function famNewCode(){return ACCT.sb.rpc('new_family_code').then(function(r){if(r.error){ACCT.msg=famErr(r.error);famUI();return;}if(ACCT.fam)ACCT.fam.code=r.data;famUI();toast('Cod nou creat');});}
/* verifică singur dacă altcineva din familie a schimbat planul */
function famPoll(){
  if(!ACCT.fam||!ACCT.user||ACCT.syncing||ACCT.pulling||document.hidden||acctDirty())return;
  var n0=ACCT.fam.members.length;
  famLoad().then(function(){
    if(!ACCT.fam){acctBtn();return;}
    var m=el('acct');if(m&&!m.hidden&&ACCT.fam.members.length!==n0&&typeof CB_FAM!=='undefined'&&!CB_FAM.join&&!CB_EDIT)famUI();
    return famPull('poll');
  });
}
/* Notificare instant: Supabase Realtime anunță orice schimbare a planului familiei; verificarea la 20 s rămâne ca rezervă */
function famToast(msg,who){
  var t=el('toast');if(!t)return;t.textContent='';
  var a=document.createElement('span');a.textContent=msg;t.appendChild(a);
  if(who){t.appendChild(document.createTextNode(' '));var b=document.createElement('b');b.className='pv';b.textContent='('+who+')';t.appendChild(b);}
  t.hidden=false;clearTimeout(toastT);toastT=setTimeout(function(){t.hidden=true;},3500);
}
function famRtOff(){if(ACCT.rt){try{ACCT.sb.removeChannel(ACCT.rt);}catch(e){}}ACCT.rt=null;ACCT.rtId=null;ACCT.rtOk=false;}
function famRt(){
  if(!ACCT.sb||!ACCT.user||!ACCT.fam||!ACCT.sb.channel){famRtOff();return;}
  if(ACCT.rt&&ACCT.rtId===ACCT.fam.id)return;
  famRtOff();var id=ACCT.fam.id;ACCT.rtId=id;
  try{
    ACCT.rt=ACCT.sb.channel('fam-'+id)
      .on('postgres_changes',{event:'UPDATE',schema:'public',table:'families',filter:'id=eq.'+id},function(p){
        var n=(p&&p.new)||{},me=ACCT.user&&ACCT.user.id;
        if(n.updated_by===me&&ACCT.saving&&Date.now()-ACCT.saving<15000)return;
        if(n.updated_at&&famT(n.updated_at)<=famT(famLts()))return;
        if(ACCT.syncing||ACCT.pulling)return;
        famPull('rt');
      })
      .on('postgres_changes',{event:'INSERT',schema:'public',table:'family_members',filter:'family_id=eq.'+id},function(p){
        var n=(p&&p.new)||{};if(n.user_id===(ACCT.user&&ACCT.user.id))return;
        famLoad().then(function(){famUI();famToast('Un membru nou a intrat în familie.',n.name||(n.email||'').split('@')[0]);});
      })
      .subscribe(function(st){ACCT.rtOk=st==='SUBSCRIBED';});
  }catch(e){ACCT.rt=null;ACCT.rtOk=false;}
}
(function(){var f=famLoad;famLoad=function(){return f.apply(this,arguments).then(function(r){famRt();return r;});};})();
var famTick=0;
setInterval(function(){famTick++;if(!ACCT.rtOk||famTick%3===0)famPoll();},20000);
document.addEventListener('visibilitychange',function(){if(!document.hidden)famPoll();});
if(window.__MPB_TEST)window.__MPB_ACCT={ACCT:ACCT,gate:acctGate,locked:shopLocked,DN:DN,famRt:famRt};



function acctRatings(){
  if(!ACCT.sb)return;
  try{ACCT.sb.from('recipe_ratings').select('recipe_id,avg,n').then(function(r){
    if(!r||r.error||!r.data)return;
    var m={};r.data.forEach(function(x){var a=parseFloat(x.avg),n=parseInt(x.n,10);if(RBY[x.recipe_id]&&n>0&&a>=1)m[x.recipe_id]={avg:a,n:n};});
    RATE_AVG=m;try{refresh();}catch(e){}
  }).catch(function(){});}catch(e){}
}
function acctVote(id,stars){
  if(!ACCT.sb||!ACCT.user)return;
  var q=stars>0?ACCT.sb.from('ratings').upsert({user_id:ACCT.user.id,recipe_id:id,stars:stars}):ACCT.sb.from('ratings').delete().eq('user_id',ACCT.user.id).eq('recipe_id',id);
  try{q.then(function(){setTimeout(acctRatings,500);}).catch(function(){});}catch(e){}
}

/* mesaj după ștergerea contului */
setTimeout(function(){try{if(localStorage.getItem(KEY+'-bye')){localStorage.removeItem(KEY+'-bye');if(typeof toast==='function')toast('Contul tău a fost șters.');}}catch(e){}},1200);
(function(){var en={'Sau șterge contul de tot, cu adresa de email.':'Or delete your account completely, with your email address.','Atenție! Contul se șterge definitiv:':'Warning! Your account will be deleted permanently:','Adresa de email și parola':'Your email address and password','Planurile, setările și afecțiunile alese':'Your plans, settings and chosen conditions','Notele date rețetelor':'Your recipe ratings','Locul tău în planul de familie':'Your place in the family plan','Nu se mai poate recupera.':'It cannot be recovered.','Da, șterge contul definitiv':'Yes, delete my account permanently','Șterge contul':'Delete account','Se șterge contul…':'Deleting your account…','Nu am putut șterge contul. Scrie-ne la contact@cosmobitebudget.ro și îl ștergem noi.':'We could not delete your account. Write to us at contact@cosmobitebudget.ro and we will delete it.','Contul tău a fost șters.':'Your account has been deleted.'};
var pt={'Sau șterge contul de tot, cu adresa de email.':'Ou apague a conta por completo, com o seu e-mail.','Atenție! Contul se șterge definitiv:':'Atenção! A conta será apagada definitivamente:','Adresa de email și parola':'O e-mail e a palavra-passe','Planurile, setările și afecțiunile alese':'Os planos, as definições e as condições escolhidas','Notele date rețetelor':'As notas dadas às receitas','Locul tău în planul de familie':'O seu lugar no plano familiar','Nu se mai poate recupera.':'Não pode ser recuperada.','Da, șterge contul definitiv':'Sim, apagar a conta definitivamente','Șterge contul':'Apagar conta','Se șterge contul…':'A apagar a conta…','Nu am putut șterge contul. Scrie-ne la contact@cosmobitebudget.ro și îl ștergem noi.':'Não conseguimos apagar a conta. Escreva-nos para contact@cosmobitebudget.ro e nós apagamo-la.','Contul tău a fost șters.':'A sua conta foi apagada.'};
function add(){var ch=false;if(typeof EN_UI!=='undefined')Object.keys(en).forEach(function(k){if(!(k in EN_UI)){EN_UI[k]=en[k];ch=true;}});if(typeof PT_UI!=='undefined')Object.keys(pt).forEach(function(k){if(!(k in PT_UI)){PT_UI[k]=pt[k];ch=true;}});if(ch&&typeof _dc!=='undefined')_dc={};}
add();setTimeout(add,0);setTimeout(add,1500);})();

/* ===== Abonament Premium (Stripe). Deocamdată doar în mediul de test (sandbox Stripe). ===== */
/* prețurile de lansare din Stripe (test): 17,99 lei/lună și 119,99 lei/an; SUB_YEARLY recunoaște și anualul vechi */
var SUB_PRICES={m:'price_1Ut5AeRrFdh0MJw3gE9Ae1lM',y:'price_1Ut5DORrFdh0MJw3ocjaXvq0'};
var SUB_YEARLY=[SUB_PRICES.y,'price_1UrkQRRrFdh0MJw3pPmbGhML'];
function acctSubOn(){var c=acctCfg();return !!(c&&c.env==='test');}
function acctSubActive(){var r=ACCT.sub;return !!(r&&(r.status==='active'||r.status==='trialing')&&r.current_period_end&&new Date(r.current_period_end)>new Date());}
function acctSubLoad(){if(!acctSubOn()||!ACCT.sb||!ACCT.user)return;
  ACCT.sb.from('subscriptions').select('status,price_id,current_period_end,cancel_at_period_end').maybeSingle().then(function(r){ACCT.sub=r&&r.data||null;ACCT.subErr=!!(r&&r.error);if(typeof cbAcctRefresh==='function')cbAcctRefresh();else acctRender();});}
function acctSubDate(d){try{return new Date(d).toLocaleDateString(LANG==='en'?'en-GB':LANG==='pt'?'pt-PT':'ro-RO',{day:'numeric',month:'long',year:'numeric'});}catch(e){return '';}}
function acctSubHtml(){if(!acctSubOn()||!ACCT.user)return '';
  var h='<section class="acp-box"><h3>Abonament Premium</h3>';
  if(ACCT.subBusy)h+='<p class="acp-sub">Se deschide pagina de plată…</p>';
  else if(acctSubActive()){var r=ACCT.sub,yr=SUB_YEARLY.indexOf(r.price_id)>=0;
    h+='<p class="acp-sub"><span>'+(yr?'Premium activ (anual).':'Premium activ (lunar).')+'</span> <span>'+(r.cancel_at_period_end?'Se încheie pe:':'Se reînnoiește pe:')+'</span> <b>'+acctSubDate(r.current_period_end)+'</b></p>';
    h+='<button type="button" class="acp-btn" data-x="acctportal">Gestionează abonamentul</button>';}
  else{h+='<p class="acp-sub">Fără reclame și plan de familie.</p>';
    h+='<button type="button" class="acp-btn acp-pri" data-x="acctpay">Vezi Premium</button>';}
  if(ACCT.subMsg)h+='<p class="acp-sub">'+acctEsc(ACCT.subMsg)+'</p>';
  return h+'</section>';}
function acctSubCall(fn,body){return ACCT.sb.functions.invoke(fn,{body:body}).then(function(r){
  if(r.error){var m=r.error.context&&r.error.context.status;throw new Error(m===409?'already':'fail');}
  if(!r.data||!r.data.url)throw new Error('fail');location.href=r.data.url;});}
/* întoarcere cu butonul Înapoi de pe pagina Stripe: scoate mesajul „Se deschide…” și reîncarcă starea */
window.addEventListener('pageshow',function(ev){if(ev.persisted&&ACCT&&ACCT.subBusy){ACCT.subBusy=false;acctSubLoad();}});
function acctSubFail(e){ACCT.subBusy=false;ACCT.subMsg=e&&e.message==='already'?'Ai deja un abonament activ.':'Nu am putut deschide pagina de plată. Încearcă din nou peste câteva minute.';if(typeof cbAcctRefresh==='function')cbAcctRefresh();else acctRender();}
function acctSubBuy(price){if(!ACCT.sb||!ACCT.user)return;ACCT.subBusy=true;ACCT.subMsg='';if(typeof cbAcctRefresh==='function')cbAcctRefresh();else acctRender();
  acctSubCall('stripe-checkout',{price:price,origin:location.origin,lang:LANG}).catch(acctSubFail);}
function acctSubPortal(){if(!ACCT.sb||!ACCT.user)return;ACCT.subBusy=true;ACCT.subMsg='';if(typeof cbAcctRefresh==='function')cbAcctRefresh();else acctRender();
  acctSubCall('stripe-portal',{origin:location.origin}).catch(acctSubFail);}
/* Întoarcerea de la Stripe: ?abonament=ok / anulat */
(function(){try{var m=/[?&]abonament=(ok|anulat)/.exec(location.search);if(!m)return;history.replaceState(null,'',location.pathname);
  setTimeout(function(){if(typeof toast==='function')toast(m[1]==='ok'?'Mulțumim! Abonamentul Premium se activează în câteva secunde.':'Plata a fost anulată. Nu s-a încasat nimic.');},1500);
  if(m[1]==='ok'){var n=0,t=setInterval(function(){n++;acctSubLoad();if(acctSubActive()||n>6)clearInterval(t);},3000);}}catch(e){}})();
(function(){var en={'Abonament Premium':'Premium subscription','Se deschide pagina de plată…':'Opening the payment page…','Gestionează abonamentul':'Manage subscription','Planuri pe 7 zile, plan de familie și toate funcțiile Premium.':'7-day plans, family plan and all Premium features.','15,99 lei / lună':'15.99 lei / month','120 lei / an':'120 lei / year','Plata se face pe pagina securizată Stripe. Poți anula oricând.':'Payment happens on the secure Stripe page. You can cancel anytime.','Ai deja un abonament activ.':'You already have an active subscription.','Nu am putut deschide pagina de plată. Încearcă din nou peste câteva minute.':'We could not open the payment page. Please try again in a few minutes.','Mulțumim! Abonamentul Premium se activează în câteva secunde.':'Thank you! Your Premium subscription will be active in a few seconds.','Plata a fost anulată. Nu s-a încasat nimic.':'Payment was cancelled. You were not charged.','Premium activ (anual).':'Premium active (yearly).','Premium activ (lunar).':'Premium active (monthly).','Se încheie pe:':'Ends on:','Se reînnoiește pe:':'Renews on:'};
var pt={'Abonament Premium':'Assinatura Premium','Se deschide pagina de plată…':'A abrir a página de pagamento…','Gestionează abonamentul':'Gerir assinatura','Planuri pe 7 zile, plan de familie și toate funcțiile Premium.':'Planos de 7 dias, plano familiar e todas as funções Premium.','15,99 lei / lună':'15,99 lei / mês','120 lei / an':'120 lei / ano','Plata se face pe pagina securizată Stripe. Poți anula oricând.':'O pagamento é feito na página segura da Stripe. Pode cancelar a qualquer momento.','Ai deja un abonament activ.':'Já tem uma assinatura ativa.','Nu am putut deschide pagina de plată. Încearcă din nou peste câteva minute.':'Não foi possível abrir a página de pagamento. Tente novamente dentro de alguns minutos.','Mulțumim! Abonamentul Premium se activează în câteva secunde.':'Obrigado! A assinatura Premium fica ativa dentro de segundos.','Plata a fost anulată. Nu s-a încasat nimic.':'O pagamento foi cancelado. Nada foi cobrado.','Premium activ (anual).':'Premium ativo (anual).','Premium activ (lunar).':'Premium ativo (mensal).','Se încheie pe:':'Termina a:','Se reînnoiește pe:':'Renova a:'};
function add(){if(typeof EN_UI!=='undefined')Object.keys(en).forEach(function(k){if(!(k in EN_UI))EN_UI[k]=en[k];});if(typeof PT_UI!=='undefined')Object.keys(pt).forEach(function(k){if(!(k in PT_UI))PT_UI[k]=pt[k];});}
add();setTimeout(add,0);setTimeout(add,1500);})();

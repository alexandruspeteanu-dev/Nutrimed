/* Conturi (Supabase). Se activează când config.js conține adresa și cheia publică. */
var ACCT={ready:false,user:null,sb:null,timer:0,pulling:false,tab:'in',msg:'',cloud:null,ts:''};
function acctCfg(){var c=window.NUTRIMED_CONFIG||{};return c.supabaseUrl&&c.supabaseKey?c:null;}
function acctUrlErr(){
  try{
    var q=(location.hash||'').replace(/^#/,'')+'&'+(location.search||'').replace(/^\?/,''),m=/(?:^|&)error_description=([^&]*)/.exec(q);
    if(m){var d=decodeURIComponent(m[1].replace(/\+/g,' '));console.warn('oauth',d);ACCT.msg='Conectarea cu Google nu a reușit. ('+d+')';try{history.replaceState(null,'',location.pathname);}catch(e){}ACCT.openErr=true;}
  }catch(e){}
}
function acctInit(){
  acctUrlErr();
  var c=acctCfg();if(!c){ACCT.ready=true;acctBtn();return;}
  var s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.min.js';
  s.onload=function(){
    try{ACCT.sb=window.supabase.createClient(c.supabaseUrl,c.supabaseKey);}catch(e){ACCT.ready=true;acctGate();return;}
    ACCT.sb.auth.getSession().then(function(r){ACCT.user=r.data&&r.data.session?r.data.session.user:null;ACCT.ready=true;if(ACCT.user)ACCT.syncing=true;acctBtn();acctGate();if(ACCT.openErr&&!ACCT.user){ACCT.openErr=false;acctOpen();}if(ACCT.user)acctSync();acctRatings();});
    ACCT.sb.auth.onAuthStateChange(function(ev,ses){var u=ses?ses.user:null;var was=ACCT.user&&ACCT.user.id;ACCT.user=u;ACCT.ready=true;if(u&&u.id!==was)ACCT.syncing=true;acctBtn();acctGate();if(u&&u.id!==was)acctSync();});
  };
  s.onerror=function(){ACCT.ready=true;acctGate();};
  document.head.appendChild(s);acctBtn();
}
/* Limite: fără cont 3 zile și fără listă de cumpărături; cu cont 7 zile și lista. */
function acctGate(){ACCT.quiet=true;try{if(ACCT.syncing){refresh();}else{if(plan&&plan.length!==DN()){TT=targets();plan=generate(lockedMap());sig=curSig();save();}refresh();}}catch(e){}ACCT.quiet=false;}
function acctBtn(){
  var b=document.querySelector('[data-x="acct"]');if(!b)return;
  b.textContent=ACCT.user?(acctDirty()?'Cont •':'Cont ✓'):'Cont';b.setAttribute('aria-label',ACCT.user?'Contul tău, conectat':'Cont');
}
function acctCanon(o){if(o===null||typeof o!=='object')return JSON.stringify(o);if(Array.isArray(o))return '['+o.map(acctCanon).join(',')+']';return '{'+Object.keys(o).sort().map(function(k){return JSON.stringify(k)+':'+acctCanon(o[k]);}).join(',')+'}';}
function acctSetBase(){try{ACCT.base=acctCanon(acctPayload());localStorage.setItem(KEY+'-base',ACCT.base);}catch(e){}}
function acctDirty(){if(!ACCT.user)return false;if(ACCT.changed)return true;try{return localStorage.getItem(KEY+'-dirty')==='1';}catch(e){return false;}}
function acctClean(){ACCT.changed=false;try{localStorage.removeItem(KEY+'-dirty');}catch(e){}}
function acctPayload(){return {S:S,plan:plan,locks:locks,sig:sig,checked:checked,hist:hist,hv:2};}
function acctPush(){
  if(ACCT.user&&!ACCT.syncing&&!ACCT.pulling&&!ACCT.quiet){ACCT.changed=true;try{localStorage.setItem(KEY+'-dirty','1');}catch(e){}}
  acctBtn();return;
  if(!ACCT.user||!ACCT.sb||ACCT.pulling||ACCT.cloud||ACCT.syncing)return;
  clearTimeout(ACCT.timer);
  ACCT.timer=setTimeout(function(){acctSave();},1200);
}
function acctSave(){
  if(!ACCT.user||!ACCT.sb)return Promise.resolve();
  return ACCT.sb.from('profiles').upsert({id:ACCT.user.id,data:acctPayload(),updated_at:new Date().toISOString()}).then(function(r){
    ACCT.ok=!r.error;
    if(!r.error){acctMark();acctClean();acctBtn();var d=new Date();ACCT.ts=('0'+d.getHours()).slice(-2)+':'+('0'+d.getMinutes()).slice(-2);}
    else {try{console.warn('save',r.error);}catch(e){}ACCT.msg='Nu am putut salva în cont. Încearcă din nou.';}
    acctRender();
  });
}
function acctDoOut(){
  ACCT.sb.auth.signOut().then(function(){ACCT.user=null;ACCT.msg='';ACCT.askOut=false;try{localStorage.removeItem(KEY);localStorage.removeItem(KEY+'-tab');localStorage.removeItem(KEY+'-uid');localStorage.removeItem(KEY+'-ts');localStorage.removeItem(KEY+'-base');localStorage.removeItem(KEY+'-dirty');}catch(e){}location.reload();}).catch(function(){});
}
function acctMark(){try{localStorage.setItem(KEY+'-uid',ACCT.user.id);localStorage.setItem(KEY+'-ts',new Date().toISOString());}catch(e){}}
function acctSync(){
  ACCT.syncing=true;clearTimeout(ACCT.timer);
  ACCT.sb.from('profiles').select('data,updated_at').eq('id',ACCT.user.id).maybeSingle().then(function(r){
    ACCT.syncing=false;
    if(r.error){try{console.warn('read',r.error);}catch(e){}ACCT.msg='Nu am putut citi contul. Încearcă din nou.';acctGate();acctRender();return;}
    if(!r.data||!r.data.data){acctGate();acctSave();return;}
    var same=false,lts='';try{same=localStorage.getItem(KEY+'-uid')===ACCT.user.id;lts=localStorage.getItem(KEY+'-ts')||'';}catch(e){}
    if(same&&!(r.data.updated_at&&lts&&r.data.updated_at>lts)){var hb=false;try{hb=!!localStorage.getItem(KEY+'-base');}catch(e){}acctGate();acctBtn();return;}
    acctApply(r.data.data);
  }).catch(function(){ACCT.syncing=false;acctGate();});
}
function acctApply(d){
  ACCT.pulling=true;ACCT.cloud=null;
  try{
    localStorage.setItem(KEY,JSON.stringify(d));plan=null;locks={};checked={};
    load();applyStore();TT=targets();
    if(!plan){plan=generate(lockedMap());sig=curSig();}
    buildSettings();syncSettings();refresh();
    localStorage.setItem(KEY,JSON.stringify(acctPayload()));
  }catch(e){}
  ACCT.pulling=false;acctMark();acctClean();acctBtn();ACCT.msg='';acctRender();toast('Datele din cont au fost încărcate');
}
function acctErr(m){
  var t={'Invalid login credentials':'Email sau parolă greșite.','User already registered':'Există deja un cont cu acest email.','Email not confirmed':'Confirmă mai întâi emailul din mesajul primit.'};
  if(t[m])return t[m];
  if(/password/i.test(m))return 'Parola trebuie să aibă cel puțin 6 caractere.';
  if(/rate limit|too many|seconds/i.test(m))return 'Prea multe încercări. Așteaptă puțin și încearcă din nou.';
  if(/valid email|invalid.*email|email.*invalid/i.test(m))return 'Emailul nu pare corect.';
  if(/network|fetch/i.test(m))return 'Nu am putut contacta serverul. Verifică internetul.';
  try{console.warn('auth',m);}catch(e){}
  return 'Nu a mers. Încearcă din nou.';
}
function acctOpen(){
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
  }else if(ACCT.cloud){
    h+='<p>Ai deja date salvate în cont, dar și un plan nou în acest telefon. Pe care îl păstrezi?</p><div class="acts"><button type="button" class="btn" data-x="acctlocal">Păstrez planul nou din telefon</button><button type="button" class="btn ghost" data-x="acctcloud">Folosesc datele din cont</button></div>';
  }else if(ACCT.user&&ACCT.askOut){
    h+='<p><b>Ești sigur că vrei să ieși?</b></p><p>Ai modificări nesalvate. Dacă ieși fără să salvezi, se pierd.</p><div class="acts"><button type="button" class="btn" data-x="acctoutsave">Salvează și ieși</button><button type="button" class="btn ghost" data-x="acctoutno">Ieși fără să salvez</button><button type="button" class="btn ghost" data-x="acctoutcancel">Rămân</button></div>'+(ACCT.msg?'<p class="hint wn">'+ACCT.msg+'</p>':'');
  }else if(ACCT.user){
    h+='<p><b>'+ACCT.user.email+'</b></p>'+(acctDirty()?'<p class="hint wn">Ai modificări nesalvate.</p>':'<p class="hint">'+(ACCT.ts?'Salvat în cont la '+ACCT.ts+'.':'Totul e salvat în cont.')+'</p>')+(ACCT.msg?'<p class="hint wn">'+ACCT.msg+'</p>':'')+'<div class="acts"><button type="button" class="btn" data-x="acctsave">Salvează acum</button><button type="button" class="btn ghost" data-x="acctout">Ieși</button></div><button type="button" class="lnk" data-x="acctdel">Șterge datele din cont</button><button type="button" class="lnk" data-x="priv">Politica de confidențialitate</button>';
  }else{
    var up=ACCT.tab==='up';var GG='<svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.9 6.1C12.4 13.6 17.7 9.5 24 9.5z"/><path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.3 5.5-4.8 7.2l7.6 5.9c4.4-4.1 7-10.1 7-17.6z"/><path fill="#FBBC05" d="M10.5 28.7c-.5-1.4-.8-3-.8-4.7s.3-3.2.8-4.7l-7.9-6.1C.9 16.5 0 20.1 0 24s.9 7.5 2.6 10.8l7.9-6.1z"/><path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.6-5.9c-2.1 1.4-4.9 2.3-8.3 2.3-6.3 0-11.6-4.1-13.5-9.8l-7.9 6.1C6.5 42.6 14.6 48 24 48z"/></svg>';full=true;
    h='<div class="acf"><button type="button" class="x acf-x" data-x="acctx" aria-label="Închide">×</button>'+
     '<h2>'+(up?'Creează-ți contul':'Bine ai revenit')+'</h2>'+
     '<p class="acf-sub">'+(up?'Cont gratuit: planuri pe 7 zile, lista de cumpărături și salvare pe orice telefon.':'Conectează-te și planurile tale te așteaptă exact unde le-ai lăsat.')+'</p>'+
     '<button type="button" class="gbtn" data-x="acctgoogle">'+GG+'<span>Continuă cu Google</span></button><div class="orsep">sau</div>'+
     '<input id="ac-mail" type="email" autocomplete="email" inputmode="email" placeholder="Email" aria-label="Email"><input id="ac-pass" type="password" autocomplete="'+(up?'new-password':'current-password')+'" minlength="6" placeholder="Parolă (minim 6 caractere)" aria-label="Parolă">'+
     (up?'<label class="cons"><input id="ac-ok" type="checkbox"><span>Sunt de acord să se salveze în cont preferințele mele alimentare, inclusiv afecțiunile pe care le aleg (date despre sănătate), ca să le văd pe orice telefon. <button type="button" class="lnk" data-x="priv">Politica de confidențialitate</button></span></label>':'<button type="button" class="lnk acf-fp" data-x="acctreset">Am uitat parola</button>')+
     (ACCT.msg?'<p class="hint wn">'+ACCT.msg+'</p>':'')+
     '<button type="button" class="btn" data-x="acctgo">'+(up?'Creează cont':'Intră')+'</button>'+
     '<button type="button" class="lnk acf-sw" data-x="accttab" data-v="'+(up?'in':'up')+'">'+(up?'Ai deja cont? Intră':'Prima dată aici? Creează un cont')+'</button>'+
     (up?'':'<p class="hint acf-note">Dacă intri prima dată cu Google, ești de acord cu <button type="button" class="lnk" data-x="priv">Politica de confidențialitate</button> și cu salvarea în cont a preferințelor tale, inclusiv a afecțiunilor alese.</p>')+'</div>';
  }
  m.className='sheet'+(full?' full':'');m.innerHTML=full?h:h+'</div>';
  if(full){if(el('ac-mail')&&keepM)el('ac-mail').value=keepM;if(el('ac-pass')&&keepP)el('ac-pass').value=keepP;}
}
document.addEventListener('click',function(e){
  var t=e.target.closest('[data-x]');if(!t)return;var a=t.dataset.x;
  if(a==='acct'){ACCT.msg='';acctOpen();}
  else if(a==='acctx'){acctClose();}
  else if(a==='accttab'){ACCT.tab=t.dataset.v;ACCT.msg='';acctRender();}
  else if(a==='acctgoogle'&&ACCT.sb){
    if(ACCT.tab==='up'&&el('ac-ok')&&!el('ac-ok').checked){ACCT.msg='Bifează acordul ca să creezi contul.';acctRender();return;}
    ACCT.sb.auth.signInWithOAuth({provider:'google',options:{redirectTo:location.origin+location.pathname}}).then(function(r){if(r&&r.error){ACCT.msg='Nu am putut porni conectarea cu Google.';acctRender();}});
  }
  else if(a==='acctgo'&&ACCT.sb){
    var em=el('ac-mail').value.trim(),pw=el('ac-pass').value,up=ACCT.tab==='up';
    if(!em||pw.length<6){ACCT.msg='Scrie emailul și o parolă de cel puțin 6 caractere.';acctRender();return;}
    if(up&&!el('ac-ok').checked){ACCT.msg='Bifează acordul ca să creezi contul.';acctRender();return;}
    ACCT.msg='Se verifică…';acctRender();
    var pr=up?ACCT.sb.auth.signUp({email:em,password:pw,options:{emailRedirectTo:location.origin+location.pathname}}):ACCT.sb.auth.signInWithPassword({email:em,password:pw});
    pr.then(function(r){
      if(r.error){ACCT.msg=acctErr(r.error.message);}
      else if(up&&!r.data.session){ACCT.msg='Ți-am trimis un email de confirmare. După ce apeși linkul din el, revino și intră.';ACCT.tab='in';}
      else{ACCT.msg='';acctClose();}
      acctRender();
    });
  }
  else if(a==='acctreset'&&ACCT.sb){var em2=el('ac-mail').value.trim();if(!em2){ACCT.msg='Scrie emailul, apoi apasă din nou.';acctRender();return;}ACCT.sb.auth.resetPasswordForEmail(em2).then(function(){ACCT.msg='Dacă există un cont cu acest email, ai primit un mesaj pentru parolă nouă.';acctRender();});}
  else if(a==='acctout'&&ACCT.sb){
    if(acctDirty()){ACCT.askOut=true;ACCT.msg='';acctRender();}else acctDoOut();
  }
  else if(a==='acctoutsave'&&ACCT.sb){
    acctSave().then(function(){if(ACCT.ok===false){ACCT.askOut=true;ACCT.msg='Nu am putut salva. Verifică internetul și încearcă din nou.';acctRender();return;}acctDoOut();});
  }
  else if(a==='acctoutno'&&ACCT.sb){acctDoOut();}
  else if(a==='acctoutcancel'){ACCT.askOut=false;acctRender();}
  else if(a==='acctsave'){acctSave();}
  else if(a==='acctpull'&&ACCT.sb){ACCT.sb.from('profiles').select('data').eq('id',ACCT.user.id).maybeSingle().then(function(r){if(r.data&&r.data.data)acctApply(r.data.data);else{ACCT.msg='Nu există încă date în cont.';acctRender();}});}
  else if(a==='acctcloud'){acctApply(ACCT.cloud);acctMark();}
  else if(a==='acctlocal'){ACCT.cloud=null;acctSave();acctClose();}
  else if(a==='acctdel'&&ACCT.sb){ACCT.sb.from('profiles').delete().eq('id',ACCT.user.id).then(function(){ACCT.msg='Datele din cont au fost șterse.';acctRender();});}
});
if(window.__MPB_TEST)window.__MPB_ACCT={ACCT:ACCT,gate:acctGate,locked:shopLocked,DN:DN};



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

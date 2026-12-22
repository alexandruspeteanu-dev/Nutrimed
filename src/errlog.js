/* Jurnal de erori: trimite erorile din aplicație în Supabase (tabelul client_errors), fără date personale.
   Cel mult 5 pe încărcare de pagină, fiecare mesaj o singură dată; adresele de email din text sunt mascate. */
(function(){
  var C=window.NUTRIMED_CONFIG||{},sent={},n=0,V='__VER__';
  if(!C.supabaseUrl||!C.supabaseKey||!window.fetch)return;
  function clean(s,max){s=String(s==null?'':s).replace(/[\w.+-]+@[\w-]+\.[\w.]+/g,'[email]').replace(/(access_token|refresh_token|token)=[^&\s]+/gi,'$1=[x]');return s.slice(0,max);}
  function send(msg,src,line,stack){
    msg=clean(msg,500);var key=msg+'|'+line;
    if(!msg||sent[key]||n>=5)return;sent[key]=1;n++;
    var lang='';try{lang=(localStorage.getItem('spor-lang')||'').slice(0,5);}catch(e){}
    try{fetch(C.supabaseUrl+'/rest/v1/client_errors',{method:'POST',keepalive:true,
      headers:{'apikey':C.supabaseKey,'Authorization':'Bearer '+C.supabaseKey,'Content-Type':'application/json','Prefer':'return=minimal'},
      body:JSON.stringify({msg:msg,src:clean(src,300),line:line|0,stack:clean(stack,2000),page:clean(location.pathname,200),ver:V,ua:clean(navigator.userAgent,300),lang:lang})}).catch(function(){});}catch(e){}
  }
  window.addEventListener('error',function(e){if(!e||!e.message)return;send(e.message,e.filename,e.lineno,e.error&&e.error.stack);});
  window.addEventListener('unhandledrejection',function(e){var r=e&&e.reason;if(!r)return;var m=r.message||String(r);if(/Failed to fetch|NetworkError|Load failed|AbortError/i.test(m))return;send('Promise: '+m,'',0,r.stack);});
})();

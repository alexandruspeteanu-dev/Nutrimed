/* Politica de confidențialitate (doar în română). Completează PRIV_OP și PRIV_MAIL înainte de lansare. */
var PRIV_OP='[numele și prenumele tău]',PRIV_MAIL='contact@cosmobitebudget.ro',PRIV_DATE='18 decembrie 2026';
function privHtml(){
  return '<p class="hint">Ultima actualizare: '+PRIV_DATE+'</p>'+
  '<h4>1. Cine răspunde de datele tale</h4><p>Operatorul datelor este '+PRIV_OP+', persoană fizică, România (denumit mai departe „noi”). Ne poți scrie la '+PRIV_MAIL+'.</p>'+
  '<h4>2. Ce date folosim</h4><ul>'+
  '<li><b>Contul:</b> adresa de email și parola (parola e păstrată de furnizorul de autentificare doar sub formă criptată). Dacă intri cu Google, primim de la Google adresa de email și numele contului.</li>'+
  '<li><b>Preferințele alimentare:</b> numărul de persoane, bugetul, mesele alese, alimentele excluse, ce ai în casă, ținta de calorii și, dacă le completezi, datele personale din chestionar (de exemplu vârstă, înălțime, greutate).</li>'+
  '<li><b>Date despre sănătate:</b> afecțiunile pe care le alegi în aplicație (de exemplu diabet, tensiune, colesterol). Sunt date sensibile și le salvăm în cont doar dacă ești de acord.</li>'+
  '<li><b>Planurile și evaluările:</b> meniurile generate, istoricul lor, rețetele favorite și notele pe care le dai rețetelor (1–5 stele).</li>'+
  '<li><b>În telefonul tău:</b> aplicația păstrează local limba, planul curent și setările, ca să funcționeze și fără cont.</li></ul>'+
  '<h4>3. De ce le folosim și pe ce bază</h4><ul>'+
  '<li>Ca să generăm planul de mese și lista de cumpărături: executarea serviciului cerut de tine.</li>'+
  '<li>Ca să îți salvăm datele în cont și să le vezi pe orice telefon: executarea serviciului (contractul cu tine).</li>'+
  '<li>Ca să salvăm în cont afecțiunile alese de tine: consimțământul tău explicit, pe care îl poți retrage oricând.</li>'+
  '<li>Ca să calculăm media notelor rețetelor: interesul nostru legitim de a îmbunătăți aplicația. În medie apare doar nota, nu și cine a dat-o.</li></ul>'+
  '<h4>4. Cu cine le împărțim</h4><p>Nu vindem datele și nu le folosim pentru reclame. Folosim furnizori care ne ajută să rulăm aplicația: Supabase (autentificare și bază de date), GitHub Pages (găzduirea paginii), iar pentru „Intră cu Google”, Google. Aceștia prelucrează datele doar pentru a-și presta serviciul. Unii pot fi în afara Uniunii Europene; în acest caz transferul se face cu garanțiile prevăzute de lege, de exemplu clauze contractuale standard.</p>'+
  '<h4>5. Cât timp le păstrăm</h4><p>Cât timp ai cont. Dacă apeși „Șterge datele din cont”, ștergem planul, preferințele și afecțiunile salvate. Pentru ștergerea completă a contului (inclusiv emailul), scrie-ne la '+PRIV_MAIL+' și o facem în cel mult 30 de zile.</p>'+
  '<h4>6. Drepturile tale</h4><p>Ai dreptul la acces, rectificare, ștergere, restricționarea prelucrării, portabilitatea datelor și opoziție, precum și dreptul de a-ți retrage consimțământul oricând, fără să afecteze ce s-a întâmplat înainte. Ne poți scrie la '+PRIV_MAIL+'. Ai și dreptul de a face plângere la Autoritatea Națională de Supraveghere a Prelucrării Datelor cu Caracter Personal (ANSPDCP), www.dataprotection.ro.</p>'+
  '<h4>7. Securitate</h4><p>Conexiunea este criptată (HTTPS), iar fiecare cont poate vedea doar propriile date. Niciun sistem nu e însă sută la sută sigur, de aceea îți recomandăm o parolă unică.</p>'+
  '<h4>8. Vârsta</h4><p>Aplicația este pentru persoane de cel puțin 16 ani.</p>'+
  '<h4>9. Nu este sfat medical</h4><p>Meniurile și valorile nutriționale sunt orientative. Aplicația nu înlocuiește medicul sau dieteticianul. Dacă ai o afecțiune sau urmezi un tratament, discută cu medicul tău înainte să schimbi alimentația.</p>'+
  '<h4>10. Modificări</h4><p>Dacă schimbăm această politică, actualizăm data de sus și, la schimbări importante, te anunțăm în aplicație.</p>';
}
function privOpen(){
  var m=el('priv');if(!m){m=document.createElement('div');m.id='priv';m.className='sheet';m.setAttribute('role','dialog');m.setAttribute('aria-modal','true');m.setAttribute('aria-label','Confidențialitate');document.body.appendChild(m);}
  m.innerHTML='<div class="sh-back" data-x="privx"></div><div class="sh-box"><div class="sh-head"><h3>Politica de confidențialitate</h3><button type="button" class="x" data-x="privx" aria-label="Închide">×</button></div><div class="pv" lang="ro">'+privHtml()+'</div></div>';
  m.hidden=false;
}
document.addEventListener('click',function(e){
  var t=e.target.closest('[data-x]');if(!t)return;
  if(t.dataset.x==='priv'){e.preventDefault();privOpen();}
  else if(t.dataset.x==='privx'){var m=el('priv');if(m)m.hidden=true;}
});

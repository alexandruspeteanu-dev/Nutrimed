/* Chestionar de început (CosmoBite Budget) */
var WSTEPS=['i1','i2','i3','goal','body','targ','meals','diet','avoid','taste','equip','who','days','budget','rep','start','final'];
var wi=0,tIdx=0,wTimers=[],kidsOpen=false;
var TASTES=[['asiatic','Asiatic','#B4521E','#F2A33A'],['mexican','Mexican','#B3261E','#F08A3C'],['mediteranean','Mediteranean','#1F6F8B','#7FC4B8'],['acasa','Ca acasă','#7A4A2B','#D9A15B'],['picant','Picant','#A31D3D','#F0644D'],['latino','Latino','#1F7A5C','#E9C34A'],['rapid','Rapid și ușor','#5B3FA8','#E58AB8'],['lot','Gătit în lot','#2A5C9E','#6FB4E8'],['familie','Pentru familie','#8A3A6E','#F0A06B']];
var TGLYPH={
asiatic:'<path d="M40 105h120a60 60 0 0 1-120 0z" fill="#fff"/><path d="M105 38l52 58M122 34l50 54" stroke="#fff" stroke-width="7" stroke-linecap="round"/><circle cx="82" cy="90" r="9" fill="#fff" opacity=".7"/><circle cx="110" cy="84" r="7" fill="#fff" opacity=".7"/>',
mexican:'<path d="M28 138a72 72 0 0 1 144 0z" fill="#fff"/><circle cx="70" cy="106" r="9" fill="currentColor" opacity=".55"/><circle cx="100" cy="96" r="10" fill="currentColor" opacity=".55"/><circle cx="130" cy="108" r="8" fill="currentColor" opacity=".55"/>',
mediteranean:'<ellipse cx="96" cy="108" rx="62" ry="44" fill="#fff"/><path d="M62 108h68M96 78v60" stroke="currentColor" stroke-width="3" opacity=".35"/><path d="M146 52c22-8 34 6 34 6s-12 18-34 10" fill="#fff" opacity=".8"/>',
acasa:'<rect x="44" y="94" width="112" height="66" rx="14" fill="#fff"/><rect x="34" y="88" width="132" height="13" rx="6" fill="#fff"/><path d="M78 74c-8-10 8-14 0-26M102 74c-8-10 8-14 0-26M126 74c-8-10 8-14 0-26" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none" opacity=".8"/>',
picant:'<path d="M52 82c36-34 96-18 108 40-34-14-70-8-108 2z" fill="#fff"/><path d="M52 82c-6-14 2-26 16-30" stroke="#fff" stroke-width="7" stroke-linecap="round" fill="none"/><circle cx="150" cy="150" r="9" fill="#fff" opacity=".6"/>',
latino:'<circle cx="100" cy="100" r="34" fill="#fff"/><path d="M100 36v-14M100 164v14M36 100H22M164 100h14M55 55l-10-10M145 145l10 10M145 55l10-10M55 145l-10 10" stroke="#fff" stroke-width="7" stroke-linecap="round"/>',
rapid:'<path d="M112 26L58 112h42l-12 62 56-90h-42z" fill="#fff"/>',
lot:'<rect x="44" y="132" width="112" height="30" rx="8" fill="#fff"/><rect x="44" y="94" width="112" height="30" rx="8" fill="#fff" opacity=".85"/><rect x="44" y="56" width="112" height="30" rx="8" fill="#fff" opacity=".7"/>',
familie:'<circle cx="58" cy="82" r="18" fill="#fff"/><circle cx="100" cy="64" r="22" fill="#fff"/><circle cx="144" cy="82" r="18" fill="#fff"/><rect x="38" y="106" width="40" height="52" rx="16" fill="#fff"/><rect x="76" y="94" width="48" height="64" rx="18" fill="#fff"/><rect x="122" y="106" width="40" height="52" rx="16" fill="#fff"/>'
};
var EQG={
aragaz:'<circle cx="14" cy="14" r="6"/><circle cx="34" cy="14" r="6"/><circle cx="14" cy="34" r="6"/><circle cx="34" cy="34" r="6"/>',
cuptor:'<rect x="6" y="10" width="36" height="28" rx="4"/><rect x="12" y="18" width="24" height="14" rx="2"/>',
micro:'<rect x="5" y="10" width="38" height="28" rx="4"/><rect x="10" y="15" width="20" height="18" rx="2"/><circle cx="37" cy="20" r="2"/><circle cx="37" cy="28" r="2"/>',
aer:'<rect x="10" y="8" width="28" height="32" rx="9"/><path d="M18 8v-3h12v3M24 22h12"/>',
lenta:'<path d="M8 22h32v6a12 12 0 0 1-12 12H20A12 12 0 0 1 8 28z"/><path d="M14 20h20M24 14v-3"/>',
presiune:'<rect x="9" y="20" width="30" height="20" rx="5"/><path d="M12 20c0-8 24-8 24 0M24 10v-3M4 26h5M39 26h5"/>',
gratar:'<rect x="6" y="20" width="36" height="10" rx="3"/><path d="M12 14v6M20 14v6M28 14v6M36 14v6M12 30v8M36 30v8"/>',
blender:'<path d="M14 6h20l-3 24H17z"/><rect x="15" y="32" width="18" height="10" rx="3"/>'
};
function wiz(){return el('wiz');}
function heroSvg(n){
  if(typeof mascImg==='function')return '<div class="wz-masc">'+mascImg(['fly','think','cart'][n]||'ok','big')+'</div>';
  var a=[['#B4275A','#F2B632','#2F7D4F'],['#2F7D4F','#B4275A','#F2B632'],['#F2B632','#2F7D4F','#B4275A']][n];
  var g='<svg class="hero" viewBox="0 0 240 150" aria-hidden="true"><rect width="240" height="150" rx="24" fill="'+a[0]+'" opacity=".13"/>';
  if(n===0)g+='<circle cx="120" cy="82" r="44" fill="'+a[0]+'"/><circle cx="120" cy="82" r="30" fill="#fff" opacity=".9"/><rect x="58" y="108" width="124" height="10" rx="5" fill="'+a[1]+'"/><circle cx="190" cy="40" r="14" fill="'+a[1]+'"/><circle cx="52" cy="46" r="9" fill="'+a[2]+'"/>';
  else if(n===1)g+='<rect x="46" y="86" width="26" height="40" rx="6" fill="'+a[0]+'" opacity=".5"/><rect x="82" y="64" width="26" height="62" rx="6" fill="'+a[0]+'" opacity=".7"/><rect x="118" y="44" width="26" height="82" rx="6" fill="'+a[0]+'"/><rect x="154" y="58" width="26" height="68" rx="6" fill="'+a[0]+'" opacity=".8"/><path d="M40 70h150" stroke="'+a[1]+'" stroke-width="4" stroke-dasharray="6 6"/>';
  else g+='<rect x="54" y="66" width="132" height="56" rx="14" fill="'+a[2]+'"/><circle cx="92" cy="94" r="16" fill="#fff" opacity=".9"/><circle cx="130" cy="94" r="16" fill="#fff" opacity=".7"/><circle cx="168" cy="94" r="16" fill="#fff" opacity=".5"/><path d="M120 24c8 10 20 12 30 10-2 12-14 22-30 18-6-8-6-20 0-28z" fill="'+a[1]+'"/>';
  return g+'</svg>';
}
function opt(act,attr,on,t,sub){return '<button type="button" class="wz-opt" data-w="'+act+'" '+attr+' aria-pressed="'+(on?'true':'false')+'"><span><b>'+t+'</b>'+(sub?'<i>'+sub+'</i>':'')+'</span><span class="ck" aria-hidden="true"></span></button>';}
function chipw(act,attr,on,t){return '<button type="button" class="chip" data-w="'+act+'" '+attr+' aria-pressed="'+(on?'true':'false')+'">'+t+'</button>';}
function calcT(){
  var p=S.prof,bmr=10*p.w+6.25*p.h-5*p.age+(p.sex==='m'?5:-161),tdee=bmr*p.act;
  var adj=p.goal==='slab'?-0.2:p.goal==='masa'?0.1:0,k=tdee*(1+adj),fl=p.sex==='m'?1500:1200;
  k=Math.max(fl,k);
  return {bmr:Math.round(bmr),tdee:Math.round(tdee),adj:adj,k:Math.round(k/50)*50,p:Math.max(60,Math.round(p.w*1.8/5)*5)};
}
function kidF(){return S.kids[0]*0.5+S.kids[1]*0.7+S.kids[2]*1;}
function wMeals(){return MEALS.filter(function(m){return S.meals[m.k];});}
function stepper2(act,id,v,min,max,unit){return '<div class="wz-st"><button type="button" data-w="'+act+'" data-id="'+id+'" data-d="-1" aria-label="Mai puțin">−</button><span><b>'+v+'</b>'+(unit?'<i>'+unit+'</i>':'')+'</span><button type="button" data-w="'+act+'" data-id="'+id+'" data-d="1" aria-label="Mai mult">+</button></div>';}
var WB={
i1:function(){return '<div class="wz-lang" role="group" aria-label="Limba"><button type="button" data-l="ro" aria-pressed="'+(LANG==='ro')+'">Română</button><button type="button" data-l="pt" aria-pressed="'+(LANG==='pt')+'">Português</button><button type="button" data-l="en" aria-pressed="'+(LANG==='en')+'">English</button></div>'+heroSvg(0)+'<h1 class="wz-h">O săptămână de mâncare, pe bugetul tău</h1><p class="wz-p">Spui câți lei ai. CosmoBite Budget alege mesele și face lista de cumpărături, cu prețuri reale din Lidl, Kaufland, Penny, Mega Image, Carrefour, Auchan, Selgros și Profi.</p><p class="hint wz-lg">Platformă independentă, neafiliată magazinelor. Prețurile sunt orientative. <button type="button" class="lnk" data-x="terms">Termeni</button> · <button type="button" class="lnk" data-x="priv">Confidențialitate</button></p>'+SOCIAL_HTML;},
i2:function(){return heroSvg(1)+'<h1 class="wz-h">Proteine și calorii, zi de zi</h1><p class="wz-p">Fiecare zi se verifică față de ținta ta. Vezi imediat dacă planul acoperă ce ai nevoie.</p>';},
i3:function(){return heroSvg(2)+'<h1 class="wz-h">Lista ta, la magazinul cel mai ieftin de lângă tine</h1><p class="wz-p">Scrii ce vrei să cumperi și vezi unde iese toată lista mai ieftin, cu prețul fiecărui produs. Iar în Frigider afli ce poți găti cu ce ai deja în casă.</p>';},
goal:function(){var g=S.prof.goal;return '<h1 class="wz-h">Ce vrei să obții?</h1><p class="wz-p">Alege ce contează cel mai mult acum.</p>'+
 opt('goal','data-v="buget"',g==='buget','Cheltuiesc mai puțin pe mâncare')+opt('goal','data-v="slab"',g==='slab','Vreau să slăbesc','Țintă de calorii mai mică, cu destule proteine')+opt('goal','data-v="masa"',g==='masa','Vreau masă musculară','Mai multe calorii și proteine')+opt('goal','data-v="sanat"',g==='sanat','Vreau să mănânc mai sănătos')+opt('goal','data-v="familie"',g==='familie','Gătesc pentru familie, fără stres');},
body:function(){var p=S.prof;return '<h1 class="wz-h">Câteva date despre tine</h1><p class="wz-p">Le folosim doar ca să calculăm câte calorii și proteine îți trebuie. Rămân în telefonul tău.</p>'+
 '<div class="wz-seg">'+chipw('sex','data-v="f"',p.sex==='f','Femeie')+chipw('sex','data-v="m"',p.sex==='m','Bărbat')+'</div>'+
 '<div class="wz-grid"><label>Vârstă<input id="wz-age" type="number" inputmode="numeric" min="14" max="90" value="'+p.age+'"></label><label>Înălțime (cm)<input id="wz-h" type="number" inputmode="numeric" min="120" max="220" value="'+p.h+'"></label><label>Greutate (kg)<input id="wz-w" type="number" inputmode="numeric" min="35" max="200" value="'+p.w+'"></label></div>'+
 '<h2 class="wz-h2">Cât de activ ești?</h2>'+opt('act','data-v="1.2"',p.act===1.2,'Sedentar','Muncă de birou, puțină mișcare')+opt('act','data-v="1.375"',p.act===1.375,'Ușor activ','Plimbări sau 1–3 antrenamente pe săptămână')+opt('act','data-v="1.55"',p.act===1.55,'Activ','3–5 antrenamente pe săptămână')+opt('act','data-v="1.725"',p.act===1.725,'Foarte activ','Antrenamente zilnice sau muncă fizică');},
targ:function(){if(S.gym&&S.prof.goal==='masa'){return '<h1 class="wz-h">Țintele tale pentru sală</h1><p class="wz-p">Alegi proteinele, lipidele și carbohidrații. Caloriile se calculează singure.</p><div class="wz-card"><div class="wz-big">Calorii pe zi<span><b id="wz-gk" style="font-size:1.6em">'+S.kcal+'</b> kcal</span></div><label class="wz-big">Proteine pe zi<span><input id="wz-prot" type="number" inputmode="numeric" min="20" max="300" value="'+S.prot+'"> g</span></label><label class="wz-big">Lipide pe zi<span><input id="wz-fat" type="number" inputmode="numeric" min="15" max="300" value="'+S.fat+'"> g</span></label><label class="wz-big" style="display:block">Carbohidrați pe zi<span style="float:right"><b id="wz-cv" style="font-size:1.4em">'+S.carb+'</b> g</span><input id="wz-csl" type="range" min="20" max="700" step="5" value="'+S.carb+'" style="width:100%;margin-top:10px;accent-color:var(--accent)" aria-label="Carbohidrați pe zi"></label></div><p class="wz-p">Calorii = 4 × proteine + 4 × carbohidrați + 9 × lipide. Pornim de la 2,1 g proteine și 1 g lipide pe kilogram, iar carbohidrații completează ținta ta de calorii.</p>';}
 var t=calcT(),p=S.prof,adjT=t.adj?(t.adj>0?' + ':' − ')+Math.abs(Math.round(t.adj*100))+'%':'';return '<h1 class="wz-h">Țintele tale zilnice</h1><p class="wz-p">Le poți schimba oricând. Sunt estimări orientative, nu sfat medical.</p>'+
 '<div class="wz-card"><label class="wz-big">Calorii pe zi<span><input id="wz-kcal" type="number" inputmode="numeric" min="800" max="4500" value="'+S.kcal+'"> kcal</span></label><label class="wz-big">Proteine minime pe zi<span><input id="wz-prot" type="number" inputmode="numeric" min="20" max="300" value="'+S.prot+'"> g</span></label><label class="wz-big">Carbohidrați pe zi (opțional)<span><input id="wz-carb" type="number" inputmode="numeric" min="20" max="800" placeholder="Fără țintă" value="'+(S.carb||'')+'"> g</span></label><label class="wz-big">Lipide pe zi (opțional)<span><input id="wz-fat" type="number" inputmode="numeric" min="15" max="300" placeholder="Fără țintă" value="'+(S.fat||'')+'"> g</span></label></div><p class="wz-p">Meniul se calculează ca să se apropie de aceste valori. Procente poți alege din Setări.</p>'+
 '<details class="wz-how"><summary>Cum calculăm asta</summary><p>Metabolism de bază (formula Mifflin-St Jeor): 10 × '+p.w+' + 6,25 × '+p.h+' − 5 × '+p.age+(p.sex==='m'?' + 5':' − 161')+' = <b>'+t.bmr+' kcal</b>.</p><p>Înmulțit cu activitatea ('+String(p.act).replace('.',',')+') = <b>'+t.tdee+' kcal</b>'+(adjT?', apoi'+adjT+' pentru obiectiv':'')+'.</p><p>Proteine: 1,8 g pentru fiecare kg ('+p.w+' kg) = <b>'+t.p+' g</b>.</p></details>';},
meals:function(){var sel=wMeals(),tot=sel.reduce(function(a,m){return a+KSH[m.k];},0)||1;
 if(gymMode()){var nm=mainsN(),ns=snacksN();return '<h1 class="wz-h">Câte mese mănânci pe zi?</h1><p class="wz-p">Pentru sală: alegi câte mese principale și câte gustări vrei. Caloriile se împart pe toate, așa că porțiile rămân normale.</p>'+
  '<div class="wz-card"><div class="wz-row"><span>Mese principale pe zi</span>'+stepper2('mains','m',nm,2,5,'')+'</div><p class="hint">'+sel.filter(function(m){return MAINS.indexOf(m.k)>-1;}).map(function(m){return '<span>'+m.n+'</span>';}).join(' · ')+'</p>'+
  '<div class="wz-row"><span>Gustări pe zi</span>'+stepper2('snacks','s',ns,0,3,'')+'</div></div>'+
  '<h2 class="wz-h2">Shake de proteine</h2><div class="wz-card"><div class="wz-row"><span>Pudră proteică pe zi</span>'+stepper2('whey','w',S.whey||0,0,120,'g')+'</div><p class="hint">Pune 0 dacă nu iei shake. Intră în proteine, calorii, cost și pe lista de cumpărături.</p></div>'+
  (S.kcal?'<p class="wz-p">≈ '+Math.round(Math.max(S.kcal*0.5,S.kcal-shakeK())/(nm+ns*0.4)/10)*10+' kcal pe masă principală</p>':'');}
 return '<h1 class="wz-h">Ce mese vrei în plan?</h1><p class="wz-p">Dacă nu mănânci dimineața sau îți faci singur ceva, lasă masa nebifată.</p>'+MEALS.filter(function(m){return 'bsltd'.indexOf(m.k)>-1||S.meals[m.k];}).map(function(m){var on=!!S.meals[m.k],sub=(on?'≈ '+Math.round(S.kcal*KSH[m.k]/tot/10)*10+' kcal · '+Math.round(S.prot*KSH[m.k]/tot)+' g proteine':'Nu intră în plan')+(m.k==='s'?' · între mic dejun și prânz':m.k==='t'?' · între prânz și cină':'');return opt('meal','data-k="'+m.k+'"',on,m.n,sub);}).join('');},
diet:function(){function rc(k){return chipw('restr','data-r="'+k+'"',!!S.restr[k],RESTR.filter(function(x){return x[0]===k;})[0][1]);}return '<h1 class="wz-h">Cum mănânci?</h1><p class="wz-p">Aceste alegeri sunt reguli: nicio rețetă nu le încalcă.</p><h2 class="wz-h2">Mod de alimentație</h2><div class="chips">'+rc('veg')+rc('vegan')+rc('porc')+'</div><h2 class="wz-h2">Alergii și intoleranțe</h2><div class="chips">'+rc('gluten')+rc('lact')+rc('ou')+rc('nuci')+rc('peste')+'</div><h2 class="wz-h2">Post</h2>'+opt('fast','',S.fast,'Post ortodox miercuri și vineri','În aceste zile mesele sunt fără carne, pește, ouă și lactate');},
avoid:function(){var ids=Object.keys(ING).filter(function(i){return i!=='ulei';}).sort(function(a,b){return ING[a].n.localeCompare(ING[b].n,'ro');});var n=Object.keys(S.dislike).length;return '<h1 class="wz-h">Ce nu vrei să vezi niciodată?</h1><p class="wz-p">Bifează alimentele care nu-ți plac. <span id="wz-dn">'+(n?n+' excluse':'Nimic exclus încă')+'</span></p><input id="wz-find" class="wz-find" type="search" placeholder="Caută un aliment" autocomplete="off" aria-label="Caută un aliment"><div class="chips" id="wz-chips">'+ids.map(function(i){return '<button type="button" class="chip" data-w="dis" data-i="'+i+'" data-n="'+ING[i].n.toLowerCase()+'" aria-pressed="'+(S.dislike[i]?'true':'false')+'">'+ING[i].n+'</button>';}).join('')+'</div>';},
taste:function(){
  if(tIdx>=TASTES.length){var lk=TASTES.filter(function(t){return S.taste[t[0]]===1;}),sk=TASTES.filter(function(t){return S.taste[t[0]]===-1;});
    return '<h1 class="wz-h">Înclinațiile tale</h1><p class="wz-p">O înclinație, niciodată o regulă. Planul se apropie de ce-ți place, dar nu exclude nimic.</p><div class="wz-card"><div class="chips">'+(lk.length?lk.map(function(t){return '<span class="chip on">✓ '+t[1]+'</span>';}).join(''):'<span class="mut">Niciuna aleasă</span>')+'</div>'+(sk.length?'<p class="hint">Mai rar: '+sk.map(function(t){return t[1];}).join(', ')+'</p>':'')+'</div><div class="acts"><button type="button" class="btn ghost" data-w="tagain">Glisează din nou</button><button type="button" class="btn ghost" data-w="tundo">Anulează ultima</button></div>';}
  var t=TASTES[tIdx];
  return '<h1 class="wz-h">Cum vrei să se simtă săptămâna?</h1><p class="wz-p">Glisează la dreapta ce ai mânca, la stânga ce n-ai mânca.</p><div class="tstack"><div class="tcard" id="tc" style="--c1:'+t[2]+';--c2:'+t[3]+'"><svg viewBox="0 0 200 200" aria-hidden="true" style="color:'+t[2]+'">'+TGLYPH[t[0]]+'</svg><span class="tl">'+t[1]+'</span><span class="tmark yes" id="tc-y">Îmi place</span><span class="tmark no" id="tc-n">Nu</span></div></div><div class="tbtn"><button type="button" data-w="tno" aria-label="Nu">✕</button><button type="button" data-w="tundo" aria-label="Înapoi la cardul de dinainte">↶</button><button type="button" data-w="tyes" aria-label="Îmi place">♥</button></div><p class="hint" style="text-align:center">'+(tIdx+1)+' din '+TASTES.length+'</p>';},
equip:function(){return '<h1 class="wz-h">Ce ai în bucătărie?</h1><p class="wz-p">Atinge ce ai. Rețetele se potrivesc cu asta.</p><div class="eqg">'+EQUIP.map(function(x){var on=!!S.equip[x[0]];return '<button type="button" class="eq" data-w="eq" data-e="'+x[0]+'" aria-pressed="'+(on?'true':'false')+'"><svg viewBox="0 0 48 48" width="44" height="44" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+EQG[x[0]]+'</svg><span>'+x[1]+'</span></button>';}).join('')+'</div><p class="hint">Acum țin cont de cuptor, microunde și blender. Rețetele pentru friteuză, oală lentă, oală sub presiune și grătar le adaug în curând.</p>';},
who:function(){var pf=S.adults+kidF();return '<h1 class="wz-h">Cine mănâncă?</h1><div class="wz-card"><div class="wz-cnt">'+stepper2('ad','a',S.adults,1,6,S.adults===1?'adult':'adulți')+'</div><p class="hint">Țintele tale nutriționale rămân ale tale, indiferent cine mai e la masă.</p></div>'+opt('kids','',kidsOpen||(S.kids[0]+S.kids[1]+S.kids[2])>0,'Am și copii')+(kidsOpen||(S.kids[0]+S.kids[1]+S.kids[2])>0?'<div class="wz-card"><div class="wz-row"><span>Copii 2–5</span>'+stepper2('kid','0',S.kids[0],0,6,'')+'</div><div class="wz-row"><span>Copii 6–12</span>'+stepper2('kid','1',S.kids[1],0,6,'')+'</div><div class="wz-row"><span>Adolescenți 13–17</span>'+stepper2('kid','2',S.kids[2],0,6,'')+'</div></div>':'')+'<p class="hint">Cantitățile se calculează pentru '+trim(pf)+' porții de adult pe masă.</p>';},
days:function(){var n=S.dayset.reduce(function(a,b){return a+b;},0),nm=wMeals().length;var nmz=['luni','marți','miercuri','joi','vineri','sâmbătă','duminică'];return '<h1 class="wz-h">Ce zile planificăm?</h1>'+(shopLocked()?'<p class="hint wn">Fără cont se planifică primele 3 zile alese. Cu un cont gratuit poți planifica 7 zile.</p>':'')+'<p class="wz-p">Sari peste zilele în care mănânci în oraș sau improvizezi.</p><div class="wz-days">'+nmz.map(function(d,i){return '<button type="button" class="wz-opt sm" data-w="day" data-i="'+i+'" aria-pressed="'+(S.dayset[i]?'true':'false')+'"><span><b>'+d+'</b></span><span class="ck" aria-hidden="true"></span></button>';}).join('')+'</div><div class="wz-card"><b>'+n+(n===1?' zi':' zile')+' · '+(n*nm)+' mese</b></div>';},
budget:function(){var pf=S.adults+kidF(),n=DN();return '<h1 class="wz-h">Bugetul pentru cumpărături</h1><p class="wz-p">Pentru toți cei de la masă, pe cele '+n+(n===1?' zi':' zile')+' alese.</p><label class="big"><input id="wz-budget" type="number" inputmode="decimal" min="1" step="any" value="'+S.budget+'" aria-label="Buget în lei"><span>lei</span></label><input id="wz-bsl" class="wz-sl" type="range" min="50" max="2500" step="10" value="'+Math.min(2500,Math.max(50,S.budget))+'" aria-label="Buget, glisor"><p class="hint" id="wz-bh"></p><div class="chips">'+[['Strâns',18],['Obișnuit',30],['Generos',45]].map(function(x){var v=Math.round(x[1]*pf*n/10)*10;return chipw('bpre','data-v="'+v+'"',S.budget===v,x[0]+' · '+v+' lei');}).join('')+'</div><p class="hint">Sumele de mai sus sunt orientative, pe baza prețurilor din Lidl.</p>';},
rep:function(){function strip(c){return '<span class="strip">'+c.map(function(x){return '<i style="background:'+x+'"></i>';}).join('')+'</span>';}var A='#B4275A',B='#F2B632',C='#2F7D4F',D='#2A5C9E',E='#8A3A6E',F='#E8703A',G='#1F7A8C';return '<h1 class="wz-h">Câtă repetiție accepți?</h1><p class="wz-p">Gătit o dată și mâncat de mai multe ori, săptămâna rămâne rapidă și ieftină. Unora le place, altora nu.</p>'+
 opt('rep','data-v="var"',S.rep==='var','Ceva nou aproape în fiecare zi','Cât mai puține repetări. Cel mai mult gătit.')+strip([A,B,C,D,E,F,G])+
 opt('rep','data-v="mix"',S.rep==='mix','Câte puțin din amândouă','Unele mese se repetă de două-trei ori.')+strip([A,A,B,B,C,D,D])+
 opt('rep','data-v="same"',S.rep==='same','Același prânz toată săptămâna','Gătit o singură dată, într-o tranșă mare.')+strip([A,A,A,A,A,A,A]);},
start:function(){var nm=['dum.','lun.','mar.','mie.','joi','vin.','sâm.'];var h='<h1 class="wz-h">Când începe planul?</h1><div class="wz-dates">';for(var i=0;i<8;i++){var d=new Date();d.setDate(d.getDate()+i);h+='<button type="button" class="wz-opt sm" data-w="start" data-i="'+i+'" aria-pressed="'+(S.startOff===i?'true':'false')+'"><span><b>'+(i===0?'Astăzi':i===1?'Mâine':nm[d.getDay()]+' '+d.getDate())+'</b></span><span class="ck" aria-hidden="true"></span></button>';}h+='</div>';var di=dayInfo(0);return h+'<div class="wz-card">Primul plan începe '+(S.startOff===0?'astăzi':S.startOff===1?'mâine':di.name)+', '+di.date+'.</div>';},
final:function(){var g={buget:'Cheltuiești mai puțin pe mâncare',slab:'Slăbești',masa:'Masă musculară',sanat:'Mănânci mai sănătos',familie:'Familie, fără stres'}[S.prof.goal];var eq=EQUIP.filter(function(x){return S.equip[x[0]];}).map(function(x){return x[1];}).join(', ')||'—';var rows=[['Obiectiv',g],['Prag proteine',S.prot+' g'],['Calorii',S.kcal+' kcal'],['Mese',(S.dayset.reduce(function(a,b){return a+b;},0)*wMeals().length)+''],['Bucătărie',eq],['Buget',money(S.budget)+' lei']];return '<div class="wz-fin"><div class="logo-big"><svg viewBox="0 0 24 24" width="44" height="44" aria-hidden="true"><use href="#lg"/></svg></div><h1 class="wz-h">Pregătim săptămâna ta</h1><p class="wz-p">Punem laolaltă obiectivele, preferințele și bugetul.</p><div class="wz-card" id="wz-list">'+rows.map(function(r,i){return '<div class="frow" data-i="'+i+'"><span class="fk"></span><b>'+r[0]+'</b><span>'+r[1]+'</span></div>';}).join('')+'</div><p class="hint" id="wz-fm"></p></div>';}
};
function wzRender(keep){
  var st=WSTEPS[wi],w=wiz(),y=keep?w.scrollTop:0,intro=wi<3,fin=st==='final',segs='';
  wTimers.forEach(clearTimeout);wTimers=[];
  for(var i=3;i<WSTEPS.length-1;i++)segs+='<i class="'+(i<=wi?'on':'')+'"></i>';
  var h='<div class="wz-in"><div class="wz-top">'+(wi>0&&!fin?'<button type="button" class="wz-back" data-w="back" aria-label="Înapoi"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button>':'<span class="wz-sp"></span>')+'<div class="wz-prog" aria-hidden="true">'+(intro?'<i class="on"></i><i class="'+(wi>0?'on':'')+'"></i><i class="'+(wi>1?'on':'')+'"></i>':segs)+'</div>'+(S.onb&&!fin?'<button type="button" class="wz-x" data-w="close" aria-label="Închide chestionarul">×</button>':'<span class="wz-sp"></span>')+'</div>';
  h+='<div class="wz-body" id="wz-body">'+WB[st]()+'</div>';
  if(!fin)h+='<div class="wz-cta"><button type="button" class="btn" data-w="next">'+(wi===0?'Începe':'Continuă')+'</button>'+(wi===0&&!S.onb?'<button type="button" class="lnk" data-w="skip">Sari peste chestionar</button>':'')+'</div>'+(wi===0?'<p class="wz-sal">'+salBadge()+'</p>':'');
  w.innerHTML=h+'</div>';
  w.scrollTop=y;
  if(st==='budget')budHint();
  if(fin)runFinal();
}
function budHint(){var pf=S.adults+kidF(),h=el('wz-bh');if(!h)return;var pd=S.budget/(DN()*Math.max(1,pf)),lab=pd<20?'Strâns':pd<38?'Obișnuit':'Generos';h.textContent='≈ '+money(S.budget/Math.max(1,S.adults))+' lei pe adult · ≈ '+money(pd)+' lei pe porție pe zi · '+lab;}
function openWiz(i){wi=i||0;tIdx=0;wiz().hidden=false;wizBody(true);wzRender();}
function wizBody(on){try{document.body.style.overflow=on?'hidden':'';}catch(e){}}
function wizInit(){
  var w=document.createElement('div');w.id='wiz';w.className='wiz';w.hidden=true;w.setAttribute('role','dialog');w.setAttribute('aria-modal','true');w.setAttribute('aria-label','Chestionar CosmoBite Budget');
  document.body.appendChild(w);
  var sv=document.createElement('div');sv.style.display='none';sv.innerHTML='<svg xmlns="http://www.w3.org/2000/svg"><symbol id="lg" viewBox="0 0 24 24"><rect width="24" height="24" rx="7" fill="var(--accent)"/><path d="M12 19v-7" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/><path d="M12 13c0-3.6 2.6-5.6 6.4-5.6 0 3.6-2.6 5.6-6.4 5.6zM12 15c0-3-2-4.8-5.4-4.8 0 3 2 4.8 5.4 4.8z" fill="#fff"/></symbol></svg>';document.body.appendChild(sv);
  el('v-setari').insertAdjacentHTML('afterbegin','<div class="redo"><button type="button" class="btn ghost" data-w="redo">Refă chestionarul</button><p class="hint">Obiectiv, date personale, gusturi, bucătărie, zile și buget, pas cu pas.</p></div>');
  if(!S.onb)openWiz(0);
}
function closeWiz(){wiz().hidden=true;wizBody(false);window.scrollTo(0,0);try{syncSettings();}catch(e){}}
function gymSync(){gymCalc();var a=el('wz-gk'),b=el('wz-cv');if(a)a.textContent=S.kcal;if(b)b.textContent=S.carb;}
function gymCalc(){S.kcal=Math.max(800,Math.min(4500,Math.round(4*S.prot+4*S.carb+9*S.fat)));}
function applyBody(){
  var t=calcT();S.kcal=t.k;S.prot=t.p;
  if(S.prof.goal==='masa'){
    var pw=S.prof.w;S.gym=true;S.prot=Math.max(20,Math.min(300,Math.round(2.1*pw)));S.fat=Math.max(15,Math.min(300,Math.round(pw)));
    S.carb=Math.max(20,Math.min(700,Math.round((t.k-4*S.prot-9*S.fat)/4/5)*5));gymCalc();
  }else S.gym=false;
}
function nextStep(){
  var st=WSTEPS[wi];
  if(st==='body'){applyBody();}
  if(st==='meals'&&!wMeals().length){toast('Alege cel puțin o masă.');return;}
  if(st==='budget'&&!(S.budget>0)){toast('Scrie o sumă mai mare ca 0.');return;}
  if(st==='who'){S.persons=Math.min(8,S.adults+S.kids[0]+S.kids[1]+S.kids[2]);S.pf=kidF()>0?Math.round((S.adults+kidF())*10)/10:0;}
  if(st==='days'){S.days=Math.max(1,S.dayset.reduce(function(a,b){return a+b;},0));}
  save();wi=Math.min(WSTEPS.length-1,wi+1);wzRender();
}
function runFinal(){
  var rows=document.querySelectorAll('#wz-list .frow'),i;
  Array.prototype.forEach.call(rows,function(r,j){wTimers.push(setTimeout(function(){r.classList.add('ok');},350*(j+1)));});
  wTimers.push(setTimeout(function(){
    var m=el('wz-fm');if(m)m.textContent='Alegem mesele…';
    S.onb=true;
    histSnap();plan=generate(lockedMap());sig=curSig();checked={};keepOpen=null;save();syncSettings();refresh();
    wTimers.push(setTimeout(function(){closeWiz();show('plan');toast('Planul tău e gata');},500));
  },350*(rows.length+1)));
}
function tasteSet(v){
  if(tIdx>=TASTES.length)return;
  S.taste[TASTES[tIdx][0]]=v;tIdx++;save();wzRender();
}
document.addEventListener('click',function(e){
  var t=e.target.closest('[data-w]');if(!t||!wiz()||wiz().hidden&&t.dataset.w!=='redo')return;
  var a=t.dataset.w,v=t.dataset.v;
  if(a==='next')nextStep();
  else if(a==='back'){if(wi>0){wi--;wzRender();}}
  else if(a==='skip'){S.onb=true;save();closeWiz();}
  else if(a==='close'){closeWiz();}
  else if(a==='redo'){S.onb=true;openWiz(3);}
  else if(a==='goal'){S.prof.goal=v;wzRender(true);}
  else if(a==='sex'){S.prof.sex=v;wzRender(true);}
  else if(a==='act'){S.prof.act=parseFloat(v);wzRender(true);}
  else if(a==='meal'){mealToggle(t.dataset.k);wzRender(true);}
  else if(a==='mains'){setMains(Math.min(5,Math.max(2,mainsN()+parseInt(t.dataset.d,10))));wzRender(true);}
  else if(a==='snacks'){setSnacks(Math.min(3,Math.max(0,snacksN()+parseInt(t.dataset.d,10))));wzRender(true);}
  else if(a==='whey'){S.whey=Math.min(120,Math.max(0,(S.whey||0)+5*parseInt(t.dataset.d,10)));shakeSync();wzRender(true);}
  else if(a==='restr'){S.restr[t.dataset.r]=!S.restr[t.dataset.r];wzRender(true);}
  else if(a==='fast'){S.fast=!S.fast;wzRender(true);}
  else if(a==='dis'){var i=t.dataset.i;if(S.dislike[i])delete S.dislike[i];else S.dislike[i]=true;t.setAttribute('aria-pressed',String(!!S.dislike[i]));var n=Object.keys(S.dislike).length,dn=el('wz-dn');if(dn)dn.textContent=n?n+' excluse':'Nimic exclus încă';}
  else if(a==='tyes')tasteSet(1);
  else if(a==='tno')tasteSet(-1);
  else if(a==='tundo'){if(tIdx>0){tIdx--;delete S.taste[TASTES[tIdx][0]];wzRender();}}
  else if(a==='tagain'){tIdx=0;S.taste={};wzRender();}
  else if(a==='eq'){S.equip[t.dataset.e]=S.equip[t.dataset.e]?0:1;wzRender(true);}
  else if(a==='ad'){S.adults=Math.min(6,Math.max(1,S.adults+parseInt(t.dataset.d,10)));wzRender(true);}
  else if(a==='kid'){var q=parseInt(t.dataset.id,10);S.kids[q]=Math.min(6,Math.max(0,S.kids[q]+parseInt(t.dataset.d,10)));wzRender(true);}
  else if(a==='kids'){if(S.kids[0]+S.kids[1]+S.kids[2]>0){S.kids=[0,0,0];kidsOpen=false;}else kidsOpen=!kidsOpen;wzRender(true);}
  else if(a==='day'){var ix=parseInt(t.dataset.i,10),cnt=S.dayset.reduce(function(x,y){return x+y;},0);if(S.dayset[ix]&&cnt<2){toast('Lasă cel puțin o zi.');return;}S.dayset[ix]=S.dayset[ix]?0:1;wzRender(true);}
  else if(a==='bpre'){S.budget=parseFloat(v);wzRender(true);}
  else if(a==='rep'){S.rep=v;wzRender(true);}
  else if(a==='start'){S.startOff=parseInt(t.dataset.i,10);wzRender(true);}
  if(a!=='next'&&a!=='back')save();
});
document.addEventListener('input',function(e){
  var t=e.target,id=t.id,v=parseFloat(t.value);if(!id||id.indexOf('wz-')!==0)return;
  if(id==='wz-age'&&v>=14&&v<=90)S.prof.age=Math.round(v);
  else if(id==='wz-h'&&v>=120&&v<=220)S.prof.h=Math.round(v);
  else if(id==='wz-w'&&v>=35&&v<=200)S.prof.w=Math.round(v);
  else if(id==='wz-kcal'&&v>=800&&v<=4500)S.kcal=Math.round(v);
  else if(id==='wz-prot'&&v>=20&&v<=300){S.prot=Math.round(v);if(S.gym)gymSync();}
  else if(id==='wz-csl'){S.carb=Math.round(v);gymSync();}
  else if(id==='wz-fat'&&S.gym&&v>=15&&v<=300){S.fat=Math.round(v);gymSync();}
  else if(id==='wz-carb'){S.carb=(v>=20&&v<=800)?Math.round(v):(t.value===''?0:S.carb);}
  else if(id==='wz-fat'){S.fat=(v>=15&&v<=300)?Math.round(v):(t.value===''?0:S.fat);}
  else if(id==='wz-budget'&&v>0){S.budget=v;var sl=el('wz-bsl');if(sl)sl.value=Math.min(2500,Math.max(50,v));budHint();}
  else if(id==='wz-bsl'){S.budget=v;var b=el('wz-budget');if(b)b.value=v;budHint();}
  else if(id==='wz-find'){var W=smartWords(t.value);Array.prototype.forEach.call(document.querySelectorAll('#wz-chips .chip'),function(c){c.hidden=W.length>0&&smartScore(c.dataset.n,W)<0;});}
  save();
});
(function(){
  var sx=0,dx=0,drag=false;
  document.addEventListener('pointerdown',function(e){var c=e.target.closest('#tc');if(!c)return;drag=true;sx=e.clientX;dx=0;try{c.setPointerCapture(e.pointerId);}catch(x){}});
  document.addEventListener('pointermove',function(e){if(!drag)return;var c=el('tc');if(!c)return;dx=e.clientX-sx;c.style.transform='translateX('+dx+'px) rotate('+dx/18+'deg)';var y=el('tc-y'),n=el('tc-n');if(y)y.style.opacity=dx>20?Math.min(1,dx/90):0;if(n)n.style.opacity=dx<-20?Math.min(1,-dx/90):0;});
  function end(){if(!drag)return;drag=false;var c=el('tc');if(dx>90)tasteSet(1);else if(dx<-90)tasteSet(-1);else if(c){c.style.transform='';var y=el('tc-y'),n=el('tc-n');if(y)y.style.opacity=0;if(n)n.style.opacity=0;}}
  document.addEventListener('pointerup',end);document.addEventListener('pointercancel',end);
})();

import re
D='/home/claude/work/src/'
p=D+'script_tail.js'; s=open(p,encoding='utf-8').read()
def rep(old,new,cnt=1):
    global s
    assert s.count(old)==cnt,(s.count(old),old[:80])
    s=s.replace(old,new)
# 1 pachete noi
rep('\n/* Stare */','\nfor(var pk_ in PK_MORE)PK[pk_]=PK_MORE[pk_];\n/* Stare */')
# 2 stare
rep("rep:'mix',dayset:[1,1,1,1,1,1,1],startOff:1,fast:false};","rep:'mix',dayset:[1,1,1,1,1,1,1],startOff:1,fast:false,store:'lidl',health:{}};")
rep("S.rep,S.dayset,S.fast]","S.rep,S.dayset,S.fast,S.store,S.health]")
rep("function save(){try{localStorage.setItem(KEY,JSON.stringify({S:S,plan:plan,locks:locks,sig:sig,checked:checked}));}catch(e){}}","function save(){try{localStorage.setItem(KEY,JSON.stringify({S:S,plan:plan,locks:locks,sig:sig,checked:checked}));}catch(e){}if(typeof acctPush==='function')acctPush();}")
rep("S.startOff=clampInt(s.startOff,0,7,1);S.fast=!!s.fast;","S.startOff=clampInt(s.startOff,0,7,1);S.fast=!!s.fast;\n    S.store=STORES.some(function(x){return x[0]===s.store;})?s.store:'lidl';\n    S.health={};HC.forEach(function(c){if(s.health&&s.health[c[0]])S.health[c[0]]=1;});")
rep("Object.keys(s.dislike).forEach(function(id){if(ING[id]&&s.dislike[id])S.dislike[id]=true;});","Object.keys(s.dislike).forEach(function(id){if(ING[id]&&s.dislike[id])S.dislike[id]=true;else if(id.indexOf('f:')===0&&typeof s.dislike[id]==='string'&&s.dislike[id].length<40)S.dislike[id]=s.dislike[id];});")
# 3 nutrienti
rep("  var k=0,p=0,c=0;\n  rec.ing.forEach(function(x){var g=ING[x.id],f=g.u==='buc'?x.q:x.q/100;k+=f*g.k;p+=f*g.pr;c+=f*g.cb;});\n  return (BN[rec.id]={k:k,p:p,c:c});",
"  var k=0,p=0,c=0,na=0,sf=0,fi=0,su=0;\n  rec.ing.forEach(function(x){var g=ING[x.id],f=g.u==='buc'?x.q:x.q/100,nu=NUT[x.id]||[0,0,0,0];k+=f*g.k;p+=f*g.pr;c+=f*g.cb;na+=f*nu[0];sf+=f*nu[1];fi+=f*nu[2];su+=f*nu[3];});\n  return (BN[rec.id]={k:k,p:p,c:c,na:na,sf:sf,fi:fi,su:su});")
rep("return (NC[key]={k:b.k*sc,p:b.p*sc,c:b.c*sc});","return (NC[key]={k:b.k*sc,p:b.p*sc,c:b.c*sc,na:b.na*sc,sf:b.sf*sc,fi:b.fi*sc,su:b.su*sc});")
# 4 filtre
rep("return eqOK(rec)&&rec.ing.every(function(x){return !S.dislike[x.id]&&ING[x.id].f.every(function(f){return !ban[f];});});","return eqOK(rec)&&!dislikeHit(rec)&&rec.ing.every(function(x){return !S.dislike[x.id]&&ING[x.id].f.every(function(f){return !ban[f];});});")
rep("function poolFor(k,d,ff){var f=ff||(d!=null&&isFast(d));return RECIPES.filter(function(x){return x.meals.indexOf(k)>-1&&allowed(x)&&(!f||fastOK(x));});}",
"function poolFor(k,d,ff){var f=ff||(d!=null&&isFast(d));return healthPool(RECIPES.filter(function(x){return x.meals.indexOf(k)>-1&&allowed(x)&&(!f||fastOK(x));}));}")
rep("function tagsOf(rec){var o=rec._t;if(o)return o;o=[];Object.keys(TAGS).forEach(function(t){if(TAGS[t].indexOf(rec.id)>-1)o.push(t);});","function tagsOf(rec){var o=rec._t;if(o)return o;o=[];Object.keys(TAGS).forEach(function(t){if(TAGS[t].indexOf(rec.id)>-1||(TAGS_MORE[t]&&TAGS_MORE[t].split(' ').indexOf(rec.id)>-1))o.push(t);});")
rep("if(day.l&&day.l===day.d)pen+=3*PF();","if(day.l&&day.l===day.d)pen+=3*PF();\n    pen+=healthPen(day);")
# 5 surse de pret
rep("c:g.c,src:g.src,plus:g.plus,thu:g.thu,","c:g.c,src:g.src,lbl:g.lbl,plus:g.plus,thu:g.thu,")
rep("function srcLabel(i){\n  if(i.src==='c')","function srcLabel(i){\n  if(i.src==='x')return 'preț estimat pentru '+storeName()+' (preț Lidl × '+String(storeF()).replace('.',',')+')';\n  if(i.src==='l')return (i.lbl?i.lbl+' · ':'')+'preț Lidl din '+priceDate();\n  if(i.src==='c')")
rep("var pc1=sh('c'),pc2=sh('o')+sh('a'),pc3=Math.max(0,100-pc1-pc2);","var pc1=sh('c')+sh('l'),pc2=sh('o')+sh('a'),pc3=Math.max(0,100-pc1-pc2);")
rep("h+='<p class=\"hint\">Din catalogul Lidl 14–20 decembrie: '+pc1+'% din cost. Alte prețuri de raft Lidl observate: '+pc2+'%. Estimări: '+pc3+'%.</p>';",
    "h+=S.store==='lidl'?'<p class=\"hint\">Prețuri reale Lidl, din lista zilnică de pe '+priceDate()+' și din catalog: '+(pc1+pc2)+'% din cost. Estimări: '+pc3+'%.</p>':'<p class=\"hint\">Prețuri estimate pentru '+storeName()+', calculate din prețurile Lidl. Listele oficiale ale acestui lanț nu sunt încă în aplicație.</p>';")
# 6 timp de gatire
rep("<span class=\"mc\">≈ '+money(pc*PF())+' lei</span>","<span class=\"mc\"><span class=\"tmin\">'+clockSvg()+rec.min+' min</span>≈ '+money(pc*PF())+' lei</span>")
rep("      h+=macros(rec,m.k);h+='<h4>Ingrediente","      h+='<p class=\"tmeta\">'+clockSvg()+'Timp de gătire: <b>'+rec.min+' min</b></p>';h+=macros(rec,m.k);h+='<h4>Ingrediente")
# 7 nutrienti pe zi + banner
rep("dn.k+=nn.k;dn.p+=nn.p;dn.c+=nn.c;}});","dn.k+=nn.k;dn.p+=nn.p;dn.c+=nn.c;dn.na+=nn.na;dn.sf+=nn.sf;dn.fi+=nn.fi;dn.su+=nn.su;}});")
rep("var dc=0,dn={k:0,p:0,c:0};","var dc=0,dn={k:0,p:0,c:0,na:0,sf:0,fi:0,su:0};")
m=re.search(r"\n    h\+='<section class=\"day\">.*?\n",s); assert m
s=s[:m.end()]+"    h+=healthDayHtml(dn,day);\n"+s[m.end():]
rep("  h+='<p class=\"hint\">Atinge o masă ca să vezi ingredientele și pașii.","  h+=healthBanner();\n  h+='<p class=\"hint\">Atinge o masă ca să vezi ingredientele și pașii.")
# 8 poze
rep("function art(rec,cls){","function artSvg(rec,cls){")
rep("return '<span class=\"art '+cls+'\" aria-hidden=\"true\"><svg viewBox=\"0 0 200 200\" preserveAspectRatio=\"xMidYMid meet\" focusable=\"false\">'+svg+'</svg></span>';\n}",
    "return '<span class=\"art '+cls+'\" aria-hidden=\"true\"><svg viewBox=\"0 0 200 200\" preserveAspectRatio=\"xMidYMid meet\" focusable=\"false\">'+svg+'</svg><img class=\"phimg\" src=\"img/'+rec.id+'.jpg\" alt=\"\" loading=\"lazy\" onerror=\"this.remove()\"></span>';\n}\nfunction art(rec,cls){return artSvg(rec,cls);}")
# 9 setari
rep("  h+='<div class=\"grp\"><h2>Alimente pe care nu le vreau</h2>'+","  h+=settingsExtra();\n  h+='<div class=\"grp\"><h2>Alimente pe care nu le vreau</h2>'+foodSearchHtml('set')+")
# 10 init
rep("//WIZARD\nload();","//WIZARD\napplyPrices(PRICES_DEFAULT);load();applyStore();")
rep("buildSettings();syncSettings();refresh();show('plan');save();","buildSettings();syncSettings();refresh();show('plan');save();loadRemotePrices();")
open(p,'w',encoding='utf-8').write(s)
print('patched',len(s))

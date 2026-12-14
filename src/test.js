const fs=require('fs'),vm=require('vm');
const html=fs.readFileSync('masa-pe-buget.html','utf8');
const m=html.match(/<script>([\s\S]*)<\/script>/);
fs.writeFileSync('extracted.js',m[1]);
function mk(id){return new Proxy({id,innerHTML:'',hidden:false,dataset:{},style:{},classList:{toggle(){},contains(){return false;}},value:'',textContent:'',setAttribute(){},removeAttribute(){}},{get:(t,p)=>p in t?t[p]:()=>null,set:(t,p,v)=>{t[p]=v;return true;}});}
const els={};
const doc={getElementById:id=>els[id]||(els[id]=mk(id)),querySelectorAll:()=>[],querySelector:()=>null,addEventListener(){},activeElement:null,body:{style:{}}};
const win={scrollTo(){},__MPB_TEST:true};
const ctx={document:doc,window:win,localStorage:{getItem:()=>null,setItem(){}},setTimeout,clearTimeout,Math,JSON,Object,Array,String,parseInt,parseFloat,isFinite,console};
vm.createContext(ctx);
vm.runInContext(m[1],ctx);
const T=win.__MPB_TEST;
const strip=s=>s.replace(/<[^>]+>/g,' ').replace(/\s+/g,' ');
function names(p){return p.map((d,i)=>'D'+(i+1)+': '+Object.keys(d).map(k=>d[k]).join(' | ')).join('\n');}
function summary(label){
  T.setTT();
  const t0=Date.now();
  const p=T.generate(T.lockedMap());
  const ms=Date.now()-t0;
  T.plan=p;
  const items=T.shopping(p),tot=items.reduce((a,i)=>a+i.cost,0);
  const waste=items.filter(i=>PK[i.id][1]<60).reduce((a,i)=>a+i.leftVal,0);
  let prot=0,kc=0,cb=0,n=0;p.forEach(d=>{let dp=0,dk=0,dc=0;for(const k in d){if(d[k]){const x=T.nutr(T.RBY[d[k]],k);dp+=x.p;dk+=x.k;dc+=x.c;}}prot+=dp;kc+=dk;cb+=dc;n++;});
  console.log(label,'| ms',ms,'| total',tot.toFixed(2),'| perisabil rămas',waste.toFixed(2),'| kcal/zi',Math.round(kc/n),'prot/zi',Math.round(prot/n),'carb/zi',Math.round(cb/n));
  return {p,items,tot};
}
const PK=T.PK;
let r=summary('250 lei, 2 pers, 7 zile');
console.log(names(r.p));
console.log('spoil warnings:',r.items.filter(i=>i.spoil).map(i=>i.n+' ult.zi '+(i.last+1)+' viață '+i.life).join('; ')||'niciunul');
console.log('rămase:',r.items.filter(i=>PK[i.id][1]<60&&i.leftVal>=0.4).map(i=>i.n+' '+Math.round(i.left)+' ('+i.leftVal.toFixed(2)+')').join('; '));
// lock test
const first=Object.keys(T.plan[2])[1];
const lockId=T.RECIPES.find(x=>x.id==='chili').id;
T.locks['2-'+first]=lockId; T.plan[2][first]=lockId;
r=summary('cu rețetă fixată ziua 3');
console.log('fixată păstrată:',T.plan[2][first]===lockId);
// budgets
for(const b of [100,150,500]){T.S.budget=b;summary('buget '+b);}
T.S.budget=250;
// restrictions
for(const rs of [['veg'],['vegan'],['gluten','lact']]){
  for(const k in T.S.restr)delete T.S.restr[k];
  rs.forEach(x=>T.S.restr[x]=true);
  const rr=summary('restricții '+rs.join('+'));
  const bad=rr.p.some(d=>Object.values(d).some(id=>id&&!T.allowed(T.RBY[id])));
  console.log('  recetă interzisă în plan:',bad);
}
for(const k in T.S.restr)delete T.S.restr[k];
// 14 days 4 people
T.S.days=14;T.S.persons=4;T.S.budget=900;summary('14 zile, 4 pers, 900');
console.log('plan render ok:',strip(els['v-plan'].innerHTML).length>100,'shop render ok:',strip(els['v-cump'].innerHTML).length>100);
for(const k in T.S.restr)delete T.S.restr[k];
T.S.days=7;T.S.persons=2;
for(const [kc,bd] of [[0,250],[1800,322],[2000,322],[2000,250],[2500,500]]){T.S.kcal=kc;T.S.budget=bd;summary('kcal '+kc+' buget '+bd);}
T.S.kcal=0;T.S.budget=322;
const rr=summary('linte exclusă (implicit)');
console.log('linte în plan:',rr.p.some(d=>Object.values(d).some(id=>id&&T.RBY[id].ing.some(x=>x.id==='linte'))),'| rețete totale',T.RECIPES.length);
console.log('din catalog %:',Math.round(rr.items.filter(i=>i.src==='c').reduce((a,i)=>a+i.cost,0)/rr.tot*100));

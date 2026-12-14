const catalog = {
  oua: { n: "10 Oua M Sol", p: 10.99, u: 1.10, t: "buc" },
  avo: { n: "Avocado buc (Lidl)", p: 4.99, u: 4.99, t: "buc" },
  paine: { n: "Paine integrala 600g", p: 7.99, u: 0.0133, t: "g" },
  rosii: { n: "Rosii cherry 500g", p: 7.29, u: 0.0145, t: "g" },
  pui: { n: "Piept pui dezosat (kg)", p: 29.90, u: 0.0299, t: "g" },
  orez: { n: "Orez Basmati 1kg", p: 11.99, u: 0.012, t: "g" },
  broc: { n: "Broccoli 500g", p: 9.99, u: 0.020, t: "g" },
  ovaz: { n: "Fulgi ovaz 500g", p: 2.49, u: 0.005, t: "g" },
  iaurt: { n: "Iaurt grecesc 2% 1kg", p: 11.49, u: 0.0115, t: "g" },
  afine: { n: "Afine 250g", p: 22.49, u: 0.090, t: "g" },
  somon: { n: "File somon 250g", p: 21.99, u: 0.088, t: "g" },
  cartof: { n: "Cartofi dulci (kg)", p: 8.99, u: 0.009, t: "g" },
  ton: { n: "File ton conserva 195g", p: 9.69, u: 0.050, t: "g" },
  spanac: { n: "Baby spanac 100g", p: 4.99, u: 0.050, t: "g" }
};

const recipes = [
  { id: 1, s: "Mic Dejun", t: "Toast integral cu avocado, ou și roșii", k: 440, p: 22, d: ["fara","diabet","hipertensiune","colesterol"], img: "https://pexels.com", ings: [{k:"paine",q:80},{k:"avo",q:0.5},{k:"oua",q:2},{k:"rosii",q:80}], steps: ["Prăjește pâinea integrală.", "Pasează avocado fără sare.", "Fierbe ouăle 7 min și servește cu roșii cherry."] },
  { id: 2, s: "Mic Dejun", t: "Terci de ovăz cu iaurt grecesc și afine", k: 410, p: 24, d: ["fara","diabet","gastrita","hipertensiune","colesterol"], img: "https://pexels.com", ings: [{k:"ovaz",q:60},{k:"iaurt",q:150},{k:"afine",q:50}], steps: ["Fierbe ovăzul în apă 4 minute.", "Amestecă iaurtul grecesc și pune afinele deasupra."] },
  { id: 3, s: "Prânz", t: "Piept de pui la grill cu orez și broccoli", k: 560, p: 48, d: ["fara","diabet","gastrita","hipertensiune","colesterol","gluten"], img: "https://pexels.com", ings: [{k:"pui",q:180},{k:"orez",q:70},{k:"broc",q:150}], steps: ["Fierbe orezul și broccoli la abur.", "Gătește pieptul de pui pe grill fără prăjire în ulei.", "Porționează pentru max. 3 zile."] },
  { id: 4, s: "Prânz", t: "Somon la cuptor cu cartofi dulci", k: 590, p: 38, d: ["fara","diabet","gastrita","hipertensiune","colesterol","gluten"], img: "https://pexels.com", ings: [{k:"somon",q:150},{k:"cartof",q:180},{k:"spanac",q:50}], steps: ["Coace cartofii dulci cuburi 20 min la 190°C.", "Adaugă somonul pe hârtie de copt în ultimele 14 min."] },
  { id: 5, s: "Cină", t: "Salată proteică cu ton, avocado și spanac", k: 420, p: 36, d: ["fara","diabet","hipertensiune","colesterol","gluten"], img: "https://pexels.com", ings: [{k:"ton",q:150},{k:"spanac",q:70},{k:"avo",q:0.5},{k:"rosii",q:100}], steps: ["Scurge tonul în suc propriu.", "Amestecă spanacul, avocado și roșiile cherry."] },
  { id: 6, s: "Cină", t: "Piept de pui fraged cu piure cartofi dulci", k: 430, p: 39, d: ["fara","gastrita","hipertensiune","colesterol","gluten"], img: "https://pexels.com", ings: [{k:"pui",q:150},{k:"cartof",q:200}], steps: ["Fierbe cartofii dulci și pasează-i fin.", "Gătește pieptul de pui la abur sau cuptor în folie."] }
];

let S = { screen: "step1", goal: "slabit", med: "fara", age: 35, h: 176, w: 80, store: "Lidl", mult: 1.0, budget: 350, day: 0, tab: "week", week: [], modal: null, batch: 1 };
const medNames = { fara: "Regim Echilibrat", diabet: "🩸 Diabet Zaharat", gastrita: "🌿 Gastrită / Reflux", hipertensiune: "❤️ Hipertensiune", colesterol: "🥑 Colesterol", gluten: "🌾 Fără Gluten" };
const daysShort = ["lun","mar","mie","joi","vin","sâm","dum"];
const daysFull = ["Luni","Marți","Miercuri","Joi","Vineri","Sâmbătă","Duminică"];

function costOf(r) { return r.ings.reduce((a, i) => a + catalog[i.k].u * i.q * S.mult, 0); }

function genWeek() {
  const b = recipes.filter(r => r.s === "Mic Dejun" && r.d.includes(S.med));
  const l = recipes.filter(r => r.s === "Prânz" && r.d.includes(S.med));
  const c = recipes.filter(r => r.s === "Cină" && r.d.includes(S.med));
  S.week = [];
  for (let d = 0; d < 7; d++) {
    const lot = d < 3 ? 0 : (d < 6 ? 1 : 2);
    S.week.push([b[d % b.length], l[lot % l.length], c[lot % c.length]]);
  }
}

function render() {
  const app = document.getElementById("app");
  if (S.screen.startsWith("step")) {
    const stepNum = parseInt(S.screen.replace("step", ""));
    let segs = [1,2,3,4,5].map(i => `<div class="seg ${i <= stepNum ? 'on' : ''}"></div>`).join("");
    let body = "";

    if (stepNum === 1) {
      body = `
        <h1>Care este obiectivul tău?</h1>
        <p class="sub">Adaptăm caloriile, rețetele și bugetul la nevoile tale.</p>
        <div class="g2">
          <button class="card ${S.goal==='slabit'?'on':''}" onclick="S.goal='slabit';render()">🔥 <b>Slăbire</b><div style="font-size:11px;color:#9C9A92;margin-top:3px">Deficit caloric</div></button>
          <button class="card ${S.goal==='masa'?'on':''}" onclick="S.goal='masa';render()">💪 <b>Masă musculară</b><div style="font-size:11px;color:#9C9A92;margin-top:3px">Proteine mari</div></button>
          <button class="card ${S.goal==='definire'?'on':''}" onclick="S.goal='definire';render()">⚡ <b>Definire</b><div style="font-size:11px;color:#9C9A92;margin-top:3px">Tonifiere</div></button>
          <button class="card ${S.goal==='medical'?'on':''}" onclick="S.goal='medical';render()">🩺 <b>Regim Medical</b><div style="font-size:11px;color:#9C9A92;margin-top:3px">Protecție boală</div></button>
        </div>
        <h2 style="margin-top:20px;font-size:16px">Afecțiuni / Regim alimentar:</h2>
        <div class="pills">
          ${Object.keys(medNames).map(k => `<button class="pill ${S.med===k?'on':''}" onclick="S.med='${k}';render()">${medNames[k]}</button>`).join("")}
        </div>
        <button class="cta" style="margin-top:24px" onclick="S.screen='step2';render()">Continuă</button>`;
    } else if (stepNum === 2) {
      const kcal = Math.round(((10 * S.w) + (6.25 * S.h) - (5 * S.age) + 5) * 1.4 + (S.goal === 'slabit' ? -350 : (S.goal === 'masa' ? 350 : 0)));
      const prot = Math.round(S.w * (S.goal === 'masa' ? 2.0 : 1.7));
      body = `
        <h1>Datele tale biometrice</h1>
        <p class="sub">Calculăm necesarul prin formula clinică Mifflin-St Jeor.</p>
        <div class="g3">
          <div class="card"><label style="font-size:11px;color:#9C9A92">Vârstă</label><input class="inp" type="number" value="${S.age}" onchange="S.age=+this.value;render()"></div>
          <div class="card"><label style="font-size:11px;color:#9C9A92">Înălțime (cm)</label><input class="inp" type="number" value="${S.h}" onchange="S.h=+this.value;render()"></div>
          <div class="card"><label style="font-size:11px;color:#9C9A92">Greutate (kg)</label><input class="inp" type="number" value="${S.w}" onchange="S.w=+this.value;render()"></div>
        </div>
        <div class="card" style="margin-top:16px">
          <div style="font-size:12px;color:#9C9A92">Necesar zilnic calculat:</div>
          <div style="display:flex;justify-content:space-between;margin-top:8px">
            <div><b style="font-size:24px;color:#7FB069">${kcal}</b> <span style="font-size:12px;color:#9C9A92">kcal/zi</span></div>
            <div><b style="font-size:24px">${prot}g</b> <span style="font-size:12px;color:#9C9A92">proteine/zi</span></div>
          </div>
          <div style="font-size:11px;color:#9C9A92;margin-top:10px;border-top:1px solid #2B3027;padding-top:8px">🛡️ Regulă prospețime activă: loturi gătite de <b>max. 3 zile</b>.</div>
        </div>
        <button class="cta" style="margin-top:24px" onclick="S.screen='step3';render()">Continuă</button>`;
    } else if (stepNum === 3) {
      const stores = [["Lidl",1.0,"#0050AA"],["Kaufland",1.03,"#E10915"],["Carrefour",1.06,"#004E9E"],["Mega Image",1.14,"#E30613"],["Profi",1.08,"#E30613"],["Auchan",1.05,"#E2001A"],["Penny",1.01,"#CD1719"],["Selgros",0.98,"#D6001C"],["Altul",1.05,"#333"]];
      body = `
        <h1>Unde faci cumpărăturile?</h1>
        <p class="sub">Prețuri sincronizate din catalogul săptămânal.</p>
        <div class="g3">
          ${stores.map(st => `<button class="store ${S.store===st[0]?'on':''}" style="color:${st[2]}" onclick="S.store='${st[0]}';S.mult=${st[1]};render()">${st[0]}${st[0]==='Lidl'?'<span style="font-size:9px;background:#E6F4EA;color:#137333;padding:2px 6px;border-radius:9px;margin-top:4px">PDF Activ</span>':''}</button>`).join("")}
        </div>
        <button class="cta" style="margin-top:24px" onclick="S.screen='step4';render()">Continuă</button>`;
    } else if (stepNum === 4) {
      body = `
        <h1>Care este bugetul tău?</h1>
        <p class="sub">Pentru toate cele 7 zile de meniu (21 de mese).</p>
        <div class="card">
          <div style="display:flex;justify-content:space-between;align-items:baseline">
            <span style="font-size:12px;color:#9C9A92">Buget săptămânal (${S.store})</span>
            <b style="font-size:28px;color:#7FB069">${S.budget} lei</b>
          </div>
          <input type="range" min="180" max="700" step="10" value="${S.budget}" style="width:100%;margin:16px 0;accent-color:#7FB069" oninput="S.budget=+this.value;render()">
          <div style="display:flex;justify-content:space-between;font-size:11px;color:#9C9A92"><span>180 lei</span><span>350 lei</span><span>700 lei</span></div>
        </div>
        <button class="cta" style="margin-top:24px" onclick="genWeek();S.screen='main';render()">Generează Săptămâna Mea ✨</button>`;
    }


const catalog = {
  oua: { n: "10 Oua M Sol", p: 10.99, u: 1.10, t: "buc" },
  avo: { n: "Avocado Hass / buc", p: 4.99, u: 4.99, t: "buc" },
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
  { id: 1, s: "Mic Dejun", t: "Toast integral cu avocado, ou și roșii", k: 440, p: 22, d: ["fara","diabet","hipertensiune","colesterol"], img: "https://unsplash.com", ings: [{k:"paine",q:80},{k:"avo",q:0.5},{k:"oua",q:2},{k:"rosii",q:80}], steps: ["Prăjește pâinea integrală.", "Pasează avocado fără sare.", "Fierbe ouăle 7 min și servește cu roșii cherry."] },
  { id: 2, s: "Mic Dejun", t: "Terci de ovăz cu iaurt grecesc și afine", k: 410, p: 24, d: ["fara","diabet","gastrita","hipertensiune","colesterol"], img: "https://unsplash.com", ings: [{k:"ovaz",q:60},{k:"iaurt",q:150},{k:"afine",q:50}], steps: ["Fierbe ovăzul în apă 4 minute.", "Amestecă iaurtul grecesc și pune afinele deasupra."] },
  { id: 3, s: "Prânz", t: "Piept de pui la grill cu orez și broccoli", k: 560, p: 48, d: ["fara","diabet","gastrita","hipertensiune","colesterol","gluten"], img: "https://unsplash.com", ings: [{k:"pui",q:180},{k:"orez",q:70},{k:"broc",q:150}], steps: ["Fierbe orezul și broccoli la abur.", "Gătește pieptul de pui pe grill fără prăjire.", "Porționează pentru max. 3 zile."] },
  { id: 4, s: "Prânz", t: "Somon la cuptor cu cartofi dulci", k: 590, p: 38, d: ["fara","diabet","gastrita","hipertensiune","colesterol","gluten"], img: "https://unsplash.com", ings: [{k:"somon",q:150},{k:"cartof",q:180},{k:"spanac",q:50}], steps: ["Coace cartofii dulci cuburi 20 min la 190°C.", "Adaugă somonul pe hârtie de copt în ultimele 14 min."] },
  { id: 5, s: "Cină", t: "Salată proteică cu ton, avocado și spanac", k: 420, p: 36, d: ["fara","diabet","hipertensiune","colesterol","gluten"], img: "https://unsplash.com", ings: [{k:"ton",q:150},{k:"spanac",q:70},{k:"avo",q:0.5},{k:"rosii",q:100}], steps: ["Scurge tonul în suc propriu.", "Amestecă spanacul, avocado și roșiile cherry."] },
  { id: 6, s: "Cină", t: "Piept de pui fraged cu piure cartofi dulci", k: 430, p: 39, d: ["fara","gastrita","hipertensiune","colesterol","gluten"], img: "https://unsplash.com", ings: [{k:"pui",q:150},{k:"cartof",q:200}], steps: ["Fierbe cartofii dulci și pasează-i fin.", "Gătește pieptul de pui la abur sau cuptor în folie."] }
];

let S = { step: 1, goal: "slabit", med: "fara", age: 35, h: 176, w: 80, store: "Lidl", mult: 1.0, budget: 350, day: 0, tab: "week", week: [], modal: null, batch: 1, scanDone: false };
const medNames = { fara: "Regim Echilibrat", diabet: "Diabet Zaharat", gastrita: "Gastrită / Reflux", hipertensiune: "Hipertensiune", colesterol: "Colesterol", gluten: "Fără Gluten" };
const daysShort = ["lun","mar","mie","joi","vin","sâm","dum"];
const daysFull = ["Luni","Marți","Miercuri","Joi","Vineri","Sâmbătă","Duminică"];

function el(tag, cls, txt, parent) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (txt !== undefined && txt !== null) e.textContent = txt;
  if (parent) parent.appendChild(e);
  return e;
}

function costOf(r) {
  return r.ings.reduce((a, i) => a + catalog[i.k].u * i.q * S.mult, 0);
}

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
  const root = document.getElementById("app");
  root.innerHTML = "";
  const wrap = el("div", "wrap", null, root);

  if (S.step <= 4) {
    const top = el("div", "top", null, wrap);
    const back = el("button", "back", "←", top);
    back.onclick = () => { if (S.step > 1) { S.step--; render(); } };
    const segs = el("div", "segs", null, top);
    for (let i = 1; i <= 5; i++) el("div", "seg" + (i <= S.step ? " on" : ""), null, segs);

    if (S.step === 1) {
      el("h1", null, "Care este obiectivul tău?", wrap);
      el("p", "sub", "Adaptăm caloriile, rețetele și bugetul la nevoile tale.", wrap);
      const g2 = el("div", "g2", null, wrap);
      const goals = [
        ["slabit", "🔥 Slăbire", "Deficit caloric sigur"],
        ["masa", "💪 Masă musculară", "Proteine ridicate"],
        ["definire", "⚡ Definire", "Tonifiere echilibrată"],
        ["medical", "🩺 Regim Medical", "Protecție terapeutică"]
      ];
      goals.forEach(g => {
        const c = el("button", "card" + (S.goal === g[0] ? " on" : ""), null, g2);
        el("div", null, g[1], c).style.fontWeight = "800";
        el("div", null, g[2], c).style.cssText = "font-size:11px;color:#9C9A92;margin-top:4px";
        c.onclick = () => { S.goal = g[0]; render(); };
      });

      const h2 = el("div", null, "Afecțiuni / Regim alimentar:", wrap);
      h2.style.cssText = "font-size:16px;font-weight:700;margin-top:20px";
      const pills = el("div", "pills", null, wrap);
      Object.keys(medNames).forEach(k => {
        const p = el("button", "pill" + (S.med === k ? " on" : ""), medNames[k], pills);
        p.onclick = () => { S.med = k; render(); };
      });

      const cta = el("button", "cta", "Continuă", wrap);
      cta.style.marginTop = "24px";
      cta.onclick = () => { S.step = 2; render(); };
    } else if (S.step === 2) {
      el("h1", null, "Datele tale biometrice", wrap);
      el("p", "sub", "Calculăm necesarul prin formula clinică Mifflin-St Jeor.", wrap);
      const g3 = el("div", "g3", null, wrap);
      [["Vârstă", "age", S.age], ["Înălțime (cm)", "h", S.h], ["Greutate (kg)", "w", S.w]].forEach(f => {
        const box = el("div", "card", null, g3);
        const lbl = el("label", null, f[0], box);
        lbl.style.cssText = "font-size:11px;color:#9C9A92";
        const inp = el("input", "inp", null, box);
        inp.type = "number"; inp.value = f[2];
        inp.onchange = () => { S[f[1]] = +inp.value || f[2]; render(); };
      });

      const kcal = Math.round(((10 * S.w) + (6.25 * S.h) - (5 * S.age) + 5) * 1.4 + (S.goal === "slabit" ? -350 : (S.goal === "masa" ? 350 : 0)));
      const prot = Math.round(S.w * (S.goal === "masa" ? 2.0 : 1.7));
      const res = el("div", "card", null, wrap);
      res.style.marginTop = "16px";
      el("div", null, "Necesar zilnic calculat:", res).style.cssText = "font-size:12px;color:#9C9A92";
      const row = el("div", null, null, res);
      row.style.cssText = "display:flex;justify-content:space-between;margin-top:8px;font-size:22px;font-weight:800";
      el("div", null, kcal + " kcal/zi", row).style.color = "#7FB069";
      el("div", null, prot + "g prot/zi", row);
      el("div", null, "Regulă prospețime activă: loturi gătite de max. 3 zile.", res).style.cssText = "font-size:11px;color:#9C9A92;margin-top:10px;border-top:1px solid #2B3027;padding-top:8px";

      const cta = el("button", "cta", "Continuă", wrap);
      cta.style.marginTop = "24px";
      cta.onclick = () => { S.step = 3; render(); };
    } else if (S.step === 3) {
      el("h1", null, "Unde faci cumpărăturile?", wrap);
      el("p", "sub", "Prețuri sincronizate din catalogul săptămânal.", wrap);
      const g3 = el("div", "g3", null, wrap);
      const stores = [["Lidl",1.0,"#0050AA"],["Kaufland",1.03,"#E10915"],["Carrefour",1.06,"#004E9E"],["Mega Image",1.14,"#E30613"],["Profi",1.08,"#E30613"],["Auchan",1.05,"#E2001A"],["Penny",1.01,"#CD1719"],["Selgros",0.98,"#D6001C"],["Altul",1.05,"#333"]];
      stores.forEach(st => {
        const b = el("button", "store" + (S.store === st[0] ? " on" : ""), st[0], g3);
        b.style.color = st[2];
        if (st[0] === "Lidl") {
          const tag = el("span", null, "PDF Activ", b);
          tag.style.cssText = "font-size:9px;background:#E6F4EA;color:#137333;padding:2px 6px;border-radius:9px;margin-top:4px";
        }
        b.onclick = () => { S.store = st[0]; S.mult = st[1]; render(); };
      });
      const cta = el("button", "cta", "Continuă", wrap);
      cta.style.marginTop = "24px";
      cta.onclick = () => { S.step = 4; render(); };
    } else if (S.step === 4) {
      el("h1", null, "Care este bugetul tău?", wrap);
      el("p", "sub", "Pentru toate cele 7 zile de meniu (21 de mese).", wrap);
      const box = el("div", "card", null, wrap);
      const topR = el("div", null, null, box);
      topR.style.cssText = "display:flex;justify-content:space-between;align-items:baseline";
      el("span", null, "Buget săptămânal (" + S.store + ")", topR).style.cssText = "font-size:12px;color:#9C9A92";
      const bVal = el("b", null, S.budget + " lei", topR);
      bVal.style.cssText = "font-size:28px;color:#7FB069";

      const rng = el("input", null, null, box);
      rng.type = "range"; rng.min = 180; rng.max = 700; rng.step = 10; rng.value = S.budget;
      rng.style.cssText = "width:100%;margin:16px 0;accent-color:#7FB069";

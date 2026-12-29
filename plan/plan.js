/* Pagina privată „Plan de lucru”. O vede doar contul proprietarului (verificat în Supabase de plan_owner()).
   Planul vine criptat (plan/plan.enc); cheia de decriptare stă în Supabase (owner_keys), citibilă doar de proprietar.
   Pagina verifică la fiecare minut dacă planul s-a schimbat și se actualizează singură. */
(function () {
  'use strict';
  var POLL = 60000;
  var app = document.getElementById('app');
  var S = { sb: null, user: null, priv: null, plan: null, raw: '', tab: 'zi', seen: 0 };
  var DAYMS = 864e5;
  var LUNI = ['ian', 'feb', 'mar', 'apr', 'mai', 'iun', 'iul', 'aug', 'sep', 'oct', 'nov', 'dec'];
  var ZILE = ['Lu', 'Ma', 'Mi', 'Jo', 'Vi', 'Sâ', 'Du'];

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function b64(buf) { var s = '', b = new Uint8Array(buf); for (var i = 0; i < b.length; i++) s += String.fromCharCode(b[i]); return btoa(s); }
  function ub64(s) { var r = atob(s), b = new Uint8Array(r.length); for (var i = 0; i < r.length; i++) b[i] = r.charCodeAt(i); return b; }
  function show(h) { app.innerHTML = h; }
  function state(msg, extra) { show('<p class="state">' + msg + '</p>' + (extra || '')); }

  /* ---------- tema ---------- */
  document.getElementById('themebtn').addEventListener('click', function () {
    var r = document.documentElement, cur = r.getAttribute('data-theme');
    var dark = cur ? cur === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
    var t = dark ? 'light' : 'dark';
    r.setAttribute('data-theme', t);
    try { localStorage.setItem('cb-theme', t); } catch (e) {}
  });

  /* ---------- date și timp ---------- */
  function day0(d) { d = new Date(d); d.setHours(0, 0, 0, 0); return d; }
  function addDays(d, n) { d = new Date(d); d.setDate(d.getDate() + n); return d; }
  function parseDay(s) { var p = String(s).split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); }
  function range(tab, now) {
    var t = day0(now);
    if (tab === 'zi') return { a: t, b: addDays(t, 1) };
    if (tab === 'sapt') { var m = addDays(t, -((t.getDay() + 6) % 7)); return { a: m, b: addDays(m, 7) }; }
    var f = new Date(t.getFullYear(), t.getMonth(), 1);
    return { a: f, b: new Date(t.getFullYear(), t.getMonth() + 1, 1) };
  }
  function fmtDay(d) { return d.getDate() + ' ' + LUNI[d.getMonth()]; }
  function fmtDur(min) {
    min = Math.round(min);
    if (min <= 0) return 'gata';
    if (min < 60) return '~' + min + ' min';
    var h = Math.floor(min / 60), m = min % 60;
    if (h < 10) return '~' + h + ' h' + (m >= 5 ? ' ' + m + ' min' : '');
    return '~' + h + ' h';
  }
  function short(min) { min = Math.round(min); if (min < 60) return min + ' min'; var h = Math.floor(min / 60), m = min % 60; return h + 'h' + (h < 10 && m >= 5 ? String(m).padStart(2, '0') : ''); }
  function ago(iso) {
    var m = Math.round((Date.now() - Date.parse(iso)) / 60000);
    if (m < 1) return 'acum';
    if (m < 60) return 'acum ' + m + ' min';
    var h = Math.round(m / 60);
    if (h < 24) return 'acum ' + h + ' h';
    return fmtDay(new Date(iso));
  }

  /* ---------- calcule ---------- */
  function steps(t) { return t.steps || []; }
  function doneN(t) { return steps(t).filter(function (s) { return !!s[1]; }).length; }
  function pct(t) { var n = steps(t).length; return n ? doneN(t) / n : (t.status === 'done' ? 1 : 0); }
  function stepMin(t) { return t.min || 10; }
  function leftMin(t) { return (steps(t).length - doneN(t)) * stepMin(t); }
  function isDone(t) { return t.status === 'done' || (steps(t).length > 0 && doneN(t) === steps(t).length); }
  function doneAt(t) { var x = 0; steps(t).forEach(function (s) { if (s[1]) x = Math.max(x, Date.parse(s[1])); }); return x; }
  function stepsIn(r) {
    var out = [];
    (S.plan.tasks || []).forEach(function (t) { steps(t).forEach(function (s) { if (s[1]) { var x = Date.parse(s[1]); if (x >= +r.a && x < +r.b) out.push({ t: t, at: x }); } }); });
    return out;
  }
  function scope(r) {
    return (S.plan.tasks || []).filter(function (t) {
      if (isDone(t) && doneAt(t) < +r.a) return false;
      if (t.status === 'doing') return true;
      // începutul planificat: câmpul start sau, implicit, cu 7 zile înainte de termen
      var st = t.start ? parseDay(t.start) : t.due ? addDays(parseDay(t.due), -7) : null;
      if (st && st < r.b) return true;
      return steps(t).some(function (s) { return s[1] && Date.parse(s[1]) >= +r.a && Date.parse(s[1]) < +r.b; });
    });
  }
  function sumPct(list) {
    var all = 0, d = 0;
    list.forEach(function (t) { all += steps(t).length; d += doneN(t); });
    return all ? d / all : 0;
  }

  /* ---------- desene ---------- */
  function ring(p, size, stroke, label, sub) {
    var r = (size - stroke) / 2, c = 2 * Math.PI * r, off = c * (1 - Math.max(0, Math.min(1, p)));
    return '<svg class="ring" width="' + size + '" height="' + size + '" viewBox="0 0 ' + size + ' ' + size + '" role="img" aria-label="' + Math.round(p * 100) + '%">' +
      '<circle cx="' + size / 2 + '" cy="' + size / 2 + '" r="' + r + '" fill="none" stroke="var(--track)" stroke-width="' + stroke + '"/>' +
      '<circle cx="' + size / 2 + '" cy="' + size / 2 + '" r="' + r + '" fill="none" stroke="var(--accent)" stroke-width="' + stroke + '" stroke-linecap="round" stroke-dasharray="' + c.toFixed(1) + '" stroke-dashoffset="' + off.toFixed(1) + '" transform="rotate(-90 ' + size / 2 + ' ' + size / 2 + ')" style="transition:stroke-dashoffset .8s"/>' +
      '<text x="50%" y="' + (sub ? '47%' : '53%') + '" text-anchor="middle" dominant-baseline="middle" fill="var(--ink)" font-size="' + Math.round(size / 4.6) + '" font-weight="800">' + (label != null ? label : Math.round(p * 100) + '%') + '</text>' +
      (sub ? '<text x="50%" y="68%" text-anchor="middle" fill="var(--muted)" font-size="' + Math.round(size / 11) + '" font-weight="600">' + esc(sub) + '</text>' : '') +
      '</svg>';
  }
  function bar(p, cls) { return '<div class="bar ' + (cls || '') + '"><i style="width:' + (Math.round(Math.max(0, Math.min(1, p)) * 1000) / 10) + '%"></i></div>'; }
  function bars(vals, labels, hi) {
    var W = 400, H = 150, top = 18, bot = 22, n = vals.length, max = Math.max.apply(null, vals.concat([1]));
    var bw = W / n, h = H - top - bot, s = '';
    vals.forEach(function (v, i) {
      var bh = v ? Math.max(3, v / max * h) : 2, x = i * bw + bw * 0.18, w = bw * 0.64, y = top + h - bh;
      s += '<rect x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + w.toFixed(1) + '" height="' + bh.toFixed(1) + '" rx="' + Math.min(4, w / 2).toFixed(1) + '" fill="' + (i === hi ? 'var(--accent)' : v ? 'rgba(var(--glow),.45)' : 'var(--track)') + '"><title>' + esc(labels[i]) + ': ' + v + ' pași</title></rect>';
      if (v) s += '<text class="v" x="' + (x + w / 2).toFixed(1) + '" y="' + (y - 5).toFixed(1) + '" text-anchor="middle">' + v + '</text>';
      if (labels[i] && (n <= 8 || i % (n > 24 ? 5 : 3) === 0 || i === hi)) s += '<text class="' + (i === hi ? 'hl' : '') + '" x="' + (x + w / 2).toFixed(1) + '" y="' + (H - 8) + '" text-anchor="middle">' + esc(labels[i]) + '</text>';
    });
    return '<svg class="chart" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Pași terminați">' + s + '</svg>';
  }
  function gantt(now) {
    var ph = S.plan.phases || [], ms = S.plan.milestones || [];
    if (!ph.length) return '';
    var t = function (s) { return +parseDay(s); };
    var lo = Math.min.apply(null, ph.map(function (p) { return t(p.start); }).concat([+day0(now)]));
    var hi = Math.max.apply(null, ph.map(function (p) { return t(p.end); }).concat(ms.map(function (m) { return t(m.date); })));
    var L = 6, R = 394, X = function (v) { return L + (v - lo) / (hi - lo) * (R - L); };
    var rows = ph.concat(ms.map(function (m) { return { name: m.name, start: m.date, end: m.date, ms: 1 }; }));
    var H = 40 + rows.length * 52, s = '';
    for (var d = new Date(lo); +d <= hi; d = new Date(d.getFullYear(), d.getMonth() + 1, 1)) {
      var f = new Date(d.getFullYear(), d.getMonth() + (d.getDate() === 1 ? 0 : 1), 1);
      if (+f < lo || +f > hi) continue;
      s += '<line x1="' + X(+f) + '" x2="' + X(+f) + '" y1="26" y2="' + (H - 6) + '" stroke="var(--line)"/><text x="' + X(+f) + '" y="18" text-anchor="middle">' + LUNI[f.getMonth()] + '</text>';
    }
    var nx = X(+now);
    s += '<line x1="' + nx + '" x2="' + nx + '" y1="26" y2="' + (H - 6) + '" stroke="var(--accent)" stroke-dasharray="3 3"/><text x="' + (nx + 4) + '" y="38" style="fill:var(--accent);font-weight:700">azi</text>';
    rows.forEach(function (r, i) {
      var y = 70 + i * 52, a = X(t(r.start)), b = X(t(r.end) + DAYMS);
      var p = r.ms ? 0 : Math.max(0, Math.min(1, (+now - t(r.start)) / (t(r.end) + DAYMS - t(r.start))));
      s += '<text class="lbl" x="' + L + '" y="' + (y - 12) + '" style="' + (r.ms ? 'font-weight:800' : '') + '">' + esc(r.name) + ' <tspan style="fill:var(--muted);font-weight:500">' + (r.ms ? fmtDay(parseDay(r.start)) : fmtDay(parseDay(r.start)) + ' – ' + fmtDay(parseDay(r.end))) + '</tspan></text>';
      if (r.ms) s += '<path d="M' + a + ' ' + (y - 4) + 'l9 9l-9 9l-9 -9z" fill="var(--accent)"/>';
      else s += '<rect x="' + a + '" y="' + (y - 3) + '" width="' + Math.max(4, b - a) + '" height="14" rx="7" fill="var(--track)"/><rect x="' + a + '" y="' + (y - 3) + '" width="' + Math.max(0, (b - a) * p) + '" height="14" rx="7" fill="rgba(var(--glow),.55)"/>';
    });
    return '<svg class="chart gantt" viewBox="0 0 400 ' + H + '" role="img" aria-label="Calendarul etapelor">' + s + '</svg>';
  }

  /* ---------- secțiuni ---------- */
  function currentTask() {
    var ts = S.plan.tasks || [];
    return ts.filter(function (t) { return t.id === S.plan.current && !isDone(t); })[0] || ts.filter(function (t) { return t.status === 'doing'; })[0];
  }
  function heroHtml() {
    var t = currentTask();
    if (!t) return '<section class="card hero"><p class="kicker">Acum</p><p class="big">Niciun task în lucru</p><p class="meta">Alege următorul din listă și îl pornim.</p></section>';
    var st = steps(t), n = st.length, d = doneN(t), nowI = -1;
    for (var i = 0; i < n; i++) if (!st[i][1]) { nowI = i; break; }
    var li = st.map(function (s, i) {
      return '<li class="' + (s[1] ? 'ok' : i === nowI ? 'now' : '') + '"><b class="chk">' + (s[1] ? '✓' : '') + '</b><span>' + esc(s[0]) + '</span></li>';
    }).join('');
    return '<section class="card hero"><p class="kicker">Acum în lucru · ' + esc((S.plan.areas || {})[t.area] || '') + '</p>' +
      '<div class="row">' + ring(pct(t), 112, 11, null, d + ' / ' + n) +
      '<div><p class="big">' + esc(t.title) + '</p>' +
      '<p class="meta">Pasul <b>' + Math.min(n, d + 1) + '</b> din <b>' + n + '</b> · mai durează <b>' + fmtDur(leftMin(t)) + '</b>' + (t.due ? ' · termen <b>' + fmtDay(parseDay(t.due)) + '</b>' : '') + '</p>' +
      (nowI >= 0 ? '<p class="meta">Acum: <b>' + esc(st[nowI][0]) + '</b></p>' : '') + '</div></div>' +
      '<ul class="steps">' + li + '</ul></section>';
  }
  function periodHtml(now) {
    var r = range(S.tab, now), sc = scope(r), done = stepsIn(r), p = sumPct(sc);
    var left = 0, wait = 0;
    sc.forEach(function (t) { if (t.status === 'waiting') wait++; else left += leftMin(t); });
    var vals = [], labels = [], hi = -1, i;
    if (S.tab === 'zi') {
      for (i = 0; i < 24; i++) { vals.push(0); labels.push(i + ''); }
      done.forEach(function (x) { vals[new Date(x.at).getHours()]++; });
      hi = now.getHours();
    } else {
      var days = Math.round((r.b - r.a) / DAYMS);
      for (i = 0; i < days; i++) { var dd = addDays(r.a, i); vals.push(0); labels.push(S.tab === 'sapt' ? ZILE[i] : dd.getDate() + ''); if (+day0(now) === +dd) hi = i; }
      done.forEach(function (x) { var k = Math.floor((+day0(new Date(x.at)) - +r.a) / DAYMS + 0.01); if (k >= 0 && k < vals.length) vals[k]++; });
    }
    var name = { zi: 'Azi', sapt: 'Săptămâna asta', luna: 'Luna asta' }[S.tab];
    var mins = done.reduce(function (s, x) { return s + stepMin(x.t); }, 0);
    return '<section class="card"><div class="tabs" role="tablist">' +
      [['zi', 'Zi'], ['sapt', 'Săptămână'], ['luna', 'Lună']].map(function (x) { return '<button type="button" role="tab" data-tab="' + x[0] + '" aria-selected="' + (S.tab === x[0]) + '">' + x[1] + '</button>'; }).join('') +
      '</div><div class="row">' + ring(p, 96, 10) + '<div><p class="big">' + name + ': ' + Math.round(p * 100) + '% gata</p>' +
      '<p class="meta">' + (r.b - r.a > DAYMS ? fmtDay(r.a) + ' – ' + fmtDay(addDays(r.b, -1)) : fmtDay(r.a)) + ' · ' + sc.length + ' taskuri' + (wait ? ', ' + wait + ' așteaptă' : '') + '</p></div></div>' +
      '<div class="stats"><div class="stat"><b>' + done.length + '</b><span>pași făcuți</span></div><div class="stat"><b>' + short(mins) + '</b><span>lucrat (estimat)</span></div><div class="stat"><b>' + short(left) + '</b><span>mai rămân</span></div></div>' +
      bars(vals, labels, hi) + '</section>';
  }
  function launchHtml(now) {
    var ts = S.plan.tasks || [], p = sumPct(ts), ms = S.plan.milestones || [];
    var cd = ms.map(function (m) { var n = Math.ceil((+parseDay(m.date) - +day0(now)) / DAYMS); return '<div class="stat"><b>' + (n > 0 ? n + ' zile' : 'azi') + '</b><span>' + esc(m.name) + '</span></div>'; }).join('');
    return '<section class="card"><h2>Spre lansare: ' + Math.round(p * 100) + '% din pași</h2>' + bar(p) +
      '<div class="stats">' + cd + '<div class="stat"><b>' + short(ts.reduce(function (s, t) { return s + (isDone(t) ? 0 : leftMin(t)); }, 0)) + '</b><span>muncă rămasă</span></div></div>' +
      gantt(now) + '</section>';
  }
  function areasHtml() {
    var A = S.plan.areas || {}, ts = S.plan.tasks || [];
    var rows = Object.keys(A).map(function (k) {
      var l = ts.filter(function (t) { return t.area === k; });
      if (!l.length) return '';
      var p = sumPct(l);
      return '<div class="area"><b>' + esc(A[k]) + '</b>' + bar(p, p >= 1 ? 'good' : '') + '<em>' + Math.round(p * 100) + '%</em></div>';
    }).join('');
    return '<section class="card"><h2>Pe domenii</h2><div class="areas">' + rows + '</div></section>';
  }
  function taskHtml(t, today) {
    var late = t.due && !isDone(t) && parseDay(t.due) < today;
    var pill = t.status === 'waiting' ? '<span class="pill wait">așteaptă: ' + esc(t.waiting || '?') + '</span>' :
      t.status === 'doing' ? '<span class="pill doing">în lucru</span>' : isDone(t) ? '<span class="pill done">gata</span>' : '';
    var n = steps(t).length;
    return '<div class="task"><div class="t"><span>' + esc(t.title) + '</span><em>' + Math.round(pct(t) * 100) + '%</em></div>' + bar(pct(t), isDone(t) ? 'good' : '') +
      '<div class="meta">' + pill + (t.due ? '<span class="pill' + (late ? ' late' : '') + '">' + (late ? 'întârziat · ' : 'termen ') + fmtDay(parseDay(t.due)) + '</span>' : '') +
      '<span class="pill">' + esc((S.plan.areas || {})[t.area] || '') + '</span>' + (n ? doneN(t) + '/' + n + ' pași' + (isDone(t) ? '' : ' · ' + fmtDur(leftMin(t))) : '') + '</div>' +
      (t.note ? '<div class="meta">' + esc(t.note) + '</div>' : '') + '</div>';
  }
  function listsHtml(now) {
    var today = day0(now), ts = S.plan.tasks || [];
    var by = function (a, b) { return (a.due || '9999').localeCompare(b.due || '9999'); };
    var doing = ts.filter(function (t) { return t.status === 'doing' && !isDone(t); }).sort(by);
    var wait = ts.filter(function (t) { return t.status === 'waiting' && !isDone(t); }).sort(by);
    var todo = ts.filter(function (t) { return t.status !== 'doing' && t.status !== 'waiting' && !isDone(t); }).sort(by);
    var fin = ts.filter(isDone).sort(function (a, b) { return doneAt(b) - doneAt(a); });
    var g = function (title, l) { return l.length ? '<section class="card group"><h2>' + title + ' (' + l.length + ')</h2>' + l.map(function (t) { return taskHtml(t, today); }).join('') + '</section>' : ''; };
    return g('În lucru', doing) + g('Așteaptă, nu depinde de noi', wait) + g('Urmează', todo) +
      (fin.length ? '<section class="card group"><details><summary>Gata (' + fin.length + ')</summary>' + fin.map(function (t) { return taskHtml(t, today); }).join('') + '</details></section>' : '');
  }
  function render() {
    var now = new Date();
    show('<h1>Plan de lucru</h1><p class="sub">Actualizat ' + ago(S.plan.updated) + ' · se reîmprospătează singur</p>' +
      heroHtml() + periodHtml(now) + launchHtml(now) + areasHtml() + listsHtml(now) +
      '<p class="foot">Vizibil doar pentru contul tău. Datele sunt criptate.</p>');
  }
  app.addEventListener('click', function (e) {
    var b = e.target.closest('[data-tab]');
    if (b) { S.tab = b.getAttribute('data-tab'); render(); }
  });

  /* ---------- criptare ---------- */
  async function decryptEnv(env) {
    var k = await crypto.subtle.decrypt({ name: 'RSA-OAEP' }, S.priv, ub64(env.k));
    var ak = await crypto.subtle.importKey('raw', k, 'AES-GCM', false, ['decrypt']);
    var pt = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: ub64(env.iv) }, ak, ub64(env.ct));
    return JSON.parse(new TextDecoder().decode(pt));
  }
  async function fetchPlan(first) {
    var r = await fetch('/plan/plan.enc', { cache: 'no-store' });
    if (r.status === 404) { if (first) state('Cheia e gata. Planul n-a fost încă publicat: spune-i lui Claude să-l publice.'); return; }
    if (!r.ok) throw new Error('HTTP ' + r.status);
    var txt = await r.text();
    if (txt === S.raw) return;
    S.plan = await decryptEnv(JSON.parse(txt));
    S.raw = txt;
    render();
  }
  function startPolling() {
    document.getElementById('live').hidden = false;
    setInterval(function () { if (!document.hidden) fetchPlan(false).catch(function () {}); }, POLL);
    setInterval(function () { if (!document.hidden && S.plan) render(); }, 30000);
    document.addEventListener('visibilitychange', function () { if (!document.hidden) fetchPlan(false).catch(function () {}); });
  }

  /* ---------- prima configurare: cheia ---------- */
  async function pubFile() { try { var r = await fetch('/plan/pub.json', { cache: 'no-store' }); return r.ok ? (await r.json()).spki : ''; } catch (e) { return ''; } }
  function pubBox(spki) {
    return '<section class="card setup"><p class="kicker">Pasul următor</p><p class="big">Trimite-i lui Claude cheia publică</p>' +
      '<p class="meta">E cheia de <b>închidere</b>: cu ea Claude poate doar cripta planul pentru tine, nu îl poate citi nimeni altcineva. Poți s-o trimiți liniștit în chat.</p>' +
      '<textarea readonly id="pubtxt">' + esc(spki) + '</textarea><p><button class="btn" type="button" id="copypub">Copiază cheia</button></p></section>';
  }
  function wireCopy() {
    var b = document.getElementById('copypub');
    if (b) b.addEventListener('click', function () {
      var t = document.getElementById('pubtxt');
      t.select();
      (navigator.clipboard ? navigator.clipboard.writeText(t.value) : Promise.reject()).then(function () { b.textContent = 'Copiată ✓'; }, function () { document.execCommand('copy'); b.textContent = 'Copiată ✓'; });
    });
  }
  async function setup() {
    show('<section class="card setup"><p class="kicker">Configurare, o singură dată</p><p class="big">Creează cheia pentru planul tău</p>' +
      '<p class="meta">Telefonul generează o pereche de chei. Cheia de deschidere se salvează în contul tău și doar tu o poți citi. Cheia de închidere i-o trimiți lui Claude.</p>' +
      '<p><button class="btn" type="button" id="genkey">Generează cheia</button></p><p class="err" id="generr"></p></section>');
    document.getElementById('genkey').addEventListener('click', async function () {
      this.disabled = true; this.textContent = 'Se generează…';
      try {
        var kp = await crypto.subtle.generateKey({ name: 'RSA-OAEP', modulusLength: 3072, publicExponent: new Uint8Array([1, 0, 1]), hash: 'SHA-256' }, true, ['encrypt', 'decrypt']);
        var jwk = await crypto.subtle.exportKey('jwk', kp.privateKey);
        var spki = b64(await crypto.subtle.exportKey('spki', kp.publicKey));
        var res = await S.sb.from('owner_keys').insert({ user_id: S.user.id, priv: jwk, pub: spki });
        if (res.error) throw res.error;
        show(pubBox(spki)); wireCopy();
      } catch (e) {
        document.getElementById('generr').textContent = 'N-a mers: ' + (e.message || e);
        this.disabled = false; this.textContent = 'Generează cheia';
      }
    });
  }

  /* ---------- pornire ---------- */
  function loadSb() {
    return new Promise(function (ok, bad) {
      if (window.supabase) return ok();
      var s = document.createElement('script');
      s.src = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.min.js';
      s.onload = ok; s.onerror = function () { bad(new Error('Nu s-a încărcat biblioteca de conturi.')); };
      document.head.appendChild(s);
    });
  }
  async function start() {
    if (window.PLAN_DEMO) { S.plan = window.PLAN_DEMO; render(); return; }
    var c = window.NUTRIMED_CONFIG;
    if (!c || !c.supabaseUrl) return state('Lipsește configurarea conturilor.');
    await loadSb();
    S.sb = window.supabase.createClient(c.supabaseUrl, c.supabaseKey);
    var ss = await S.sb.auth.getSession();
    S.user = ss.data && ss.data.session && ss.data.session.user;
    if (!S.user) return state('Intră mai întâi în contul tău CosmoBite.', '<p style="text-align:center"><a class="btn" href="/">Mergi la aplicație</a></p>');
    var own = await S.sb.rpc('plan_owner');
    if (own.error) return state('Pagina nu e încă pregătită: rulează în Supabase fișierul supabase/owner_keys.sql. <br><small>' + esc(own.error.message) + '</small>');
    if (own.data !== true) return state('Pagina asta e privată.', '<p style="text-align:center"><a class="btn ghost" href="/">Înapoi la aplicație</a></p>');
    var k = await S.sb.from('owner_keys').select('priv,pub').maybeSingle();
    if (k.error) return state('Nu pot citi cheia. Rulează în Supabase fișierul supabase/owner_keys.sql. <br><small>' + esc(k.error.message) + '</small>');
    if (!k.data) return setup();
    S.priv = await crypto.subtle.importKey('jwk', k.data.priv, { name: 'RSA-OAEP', hash: 'SHA-256' }, false, ['decrypt']);
    var pub = await pubFile();
    if (pub !== k.data.pub) { show(pubBox(k.data.pub)); wireCopy(); return; }
    await fetchPlan(true);
    startPolling();
  }
  start().catch(function (e) { state('Ceva n-a mers: ' + esc(e.message || e)); });
})();

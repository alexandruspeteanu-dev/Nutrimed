"""Generează paginile publice de rețete (reteta/<slug>.html), pagina /retete, pozele pentru Google și sitemap.xml.
Citește tools/seo/recipes_plan.json (ce e publicat) și tools/seo/recipes_data.json (datele exportate din aplicație).
Rulează automat din tools/build.py. Pentru un lot nou: mută id-urile din 'queue' în 'published' (cu data),
rulează tools/seo/export_recipes.py, apoi tools/build.py."""
import html, json, os, re, sys, unicodedata

HERE = os.path.dirname(os.path.abspath(__file__))
R = os.path.abspath(os.path.join(HERE, '..', '..'))
sys.path.insert(0, os.path.join(R, 'tools'))
import social
SITE = 'https://cosmobitebudget.ro'
plan = json.load(open(os.path.join(HERE, 'recipes_plan.json'), encoding='utf-8'))
data = json.load(open(os.path.join(HERE, 'recipes_data.json'), encoding='utf-8'))
REC = data['recipes']
PDATE = data['prices_date']
MONTHS = ['ianuarie', 'februarie', 'martie', 'aprilie', 'mai', 'iunie', 'iulie', 'august', 'septembrie', 'octombrie', 'noiembrie', 'decembrie']
def ro_date(d): y, m, dd = d.split('-'); return '%d %s %s' % (int(dd), MONTHS[int(m) - 1], y)
MEAL = {'b': 'Mic dejun', 'l': 'Prânz', 'd': 'Cină', 's': 'Gustare'}
E = html.escape

def slug(s):
    s = unicodedata.normalize('NFKD', s.replace('ș', 's').replace('ț', 't').replace('Ș', 's').replace('Ț', 't'))
    s = ''.join(c for c in s if not unicodedata.combining(c)).lower()
    return re.sub(r'[^a-z0-9]+', '-', s).strip('-')

def qty(i):
    q = i['q']; q = int(q) if float(q).is_integer() else q
    if i['u'] == 'buc': return '%s buc.' % ({0.5: '½', 0.25: '¼', 1.5: '1½'}.get(q) or str(q).replace('.', ','))
    return '%s %s' % (q, i['u'])

def images(rid, sl):
    src = os.path.join(R, 'src', 'photos', rid + '.jpg')
    os.makedirs(os.path.join(R, 'img', 'r'), exist_ok=True)
    out = []
    names = ['img/r/%s-%s.webp' % (sl, n) for n in ('1x1', '4x3', '16x9')]
    if not os.path.exists(src): return []  # fără poză cu licență liberă: pagina apare fără imagine
    if all(os.path.exists(os.path.join(R, f)) for f in names): return names
    from PIL import Image  # doar când trebuie create pozele
    im = Image.open(src).convert('RGB'); W, H = im.size
    for name, (aw, ah) in (('1x1', (1, 1)), ('4x3', (4, 3)), ('16x9', (16, 9))):
        if W / H > aw / ah: w, h = int(H * aw / ah), H
        else: w, h = W, int(W * ah / aw)
        x, y = (W - w) // 2, (H - h) // 2
        f = 'img/r/%s-%s.webp' % (sl, name)
        p = os.path.join(R, f)
        if not os.path.exists(p): im.crop((x, y, x + w, y + h)).save(p, 'WEBP', quality=80, method=5)
        out.append(f)
    return out

ICONS = {k: v for k, v in json.load(open(os.path.join(HERE, 'ing_icons.json'), encoding='utf-8')).items() if k != '_'}
def icon_file(n): return 'img/ing/%s.webp' % re.sub(r'[^a-z0-9]+', '-', n.lower()).strip('-')
def strip(r):
    """Banda cu ilustrațiile ingredientelor (Fluent Emoji 3D, licență MIT), cu numele dedesubt."""
    out, seen = [], set()
    for i in r['ing']:
        ic = ICONS.get(i['id'])
        if not ic or i['id'] in seen or not os.path.exists(os.path.join(R, icon_file(ic))): continue
        seen.add(i['id'])
        nm = re.sub(r'\s*\(.*?\)', '', i['name'])
        out.append('<div class="ing" role="listitem"><img src="/%s" alt="" width="56" height="56" loading="lazy"><small>%s</small></div>' % (icon_file(ic), E(nm)))
    return '<aside class="ings" role="list" aria-label="Ingredientele">%s</aside>' % ''.join(out) if out else ''

def og_card(p):
    """Imaginea de previzualizare (WhatsApp, Facebook): 1200×630 JPEG cu poza rețetei și numele ei.
    Prețul stă în titlul linkului (se schimbă zilnic; imaginea se reface doar când se schimbă numele sau poza)."""
    os.makedirs(os.path.join(R, 'img', 'og'), exist_ok=True)
    rel = 'img/og/%s.jpg' % p['sl']; f = os.path.join(R, rel); meta = f + '.txt'
    src = os.path.join(R, 'src', 'photos', p['r']['id'] + '.jpg')
    key = '%s|%d|%s' % (p['r']['name'], p['r']['min'], os.path.getsize(src) if os.path.exists(src) else 0)
    try:
        if os.path.exists(f) and open(meta, encoding='utf-8').read() == key: return rel
    except OSError: pass
    from PIL import Image, ImageDraw, ImageFont
    W, H = 1200, 630
    im = Image.new('RGB', (W, H), (242, 106, 15))
    if os.path.exists(src):
        ph = Image.open(src).convert('RGB'); pw, phh = ph.size; r = max(W / pw, H / phh)
        ph = ph.resize((int(pw * r) + 1, int(phh * r) + 1)); x, y = (ph.width - W) // 2, (ph.height - H) // 2
        im.paste(ph.crop((x, y, x + W, y + H)), (0, 0))
    # bandă întunecată jos, pentru text lizibil
    band = Image.new('L', (1, H)); [band.putpixel((0, yy), int(max(0, (yy - H * 0.38) / (H * 0.62)) ** 1.2 * 225)) for yy in range(H)]
    im.paste(Image.new('RGB', (W, H), (0, 0, 0)), (0, 0), band.resize((W, H)))
    d = ImageDraw.Draw(im); FD = os.path.join(HERE, 'fonts')
    fb = lambda n: ImageFont.truetype(os.path.join(FD, 'Montserrat-800.ttf'), n)
    fs = lambda n: ImageFont.truetype(os.path.join(FD, 'Montserrat-600.ttf'), n)
    name = p['r']['name']; size = 60
    while True:
        font = fb(size); words, lines, cur = name.split(), [], ''
        for w_ in words:
            t = (cur + ' ' + w_).strip()
            if d.textlength(t, font=font) <= W - 120: cur = t
            else: lines.append(cur); cur = w_
        lines.append(cur)
        if len(lines) <= 2 or size <= 40: break
        size -= 4
    lines = lines[:3]
    y = H - 70 - 88 - len(lines) * (size + 10)
    for ln in lines:
        d.text((60, y), ln, font=font, fill=(255, 255, 255)); y += size + 10
    pill = 'Rețetă ieftină'; pf = fb(38); tw = d.textlength(pill, font=pf)
    d.rounded_rectangle((60, y + 14, 60 + tw + 44, y + 14 + 64), radius=32, fill=(242, 106, 15))
    d.text((82, y + 24), pill, font=pf, fill=(255, 255, 255))
    d.text((60 + tw + 70, y + 30), '%d min · CosmoBite Budget' % p['r']['min'], font=fs(30), fill=(255, 255, 255))
    im.save(f, 'JPEG', quality=82, optimize=True, progressive=True)
    open(meta, 'w', encoding='utf-8').write(key)
    return rel

def og(p): return '%s/%s' % (SITE, p['og']) if p.get('og') else ('%s/%s' % (SITE, p['imgs'][1]) if p['imgs'] else SITE + '/img/og-cover.jpg')
def thumb(p): return '<img src="/%s" alt="" loading="lazy" width="400" height="300">' % p['imgs'][1] if p['imgs'] else '<div class="ph"></div>'

CSS = (':root{color-scheme:light dark}body{margin:0;background:#f6f4f1;color:#1d1d1d;font:16px/1.6 Montserrat,system-ui,-apple-system,Segoe UI,Roboto,sans-serif}'
       '@media (prefers-color-scheme:dark){body{background:#0e0e0e;color:#e9e9e9}.card,.nut div{background:#181818!important;border-color:#2a2a2a!important}.muted{color:#9a9a9a!important}}'
       'main{max-width:760px;margin:0 auto;padding:16px 18px 60px}a{color:#e85d0c}header{display:flex;align-items:center;gap:10px}'
       'header img{width:34px;height:34px;border-radius:9px}header a{font-weight:700;color:#ff6a13;text-decoration:none;font-size:18px}'
       '.crumb{font-size:13px;margin:12px 0 4px}.crumb a{color:inherit;opacity:.7}h1{font-size:27px;line-height:1.2;margin:6px 0 8px}'
       '.hero{width:100%;height:auto;aspect-ratio:4/3;object-fit:cover;border-radius:18px;display:block;margin:10px 0}'
       '.meta{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0 4px}.meta span{background:#ff6a131a;color:#c94f08;border-radius:999px;padding:4px 12px;font-size:14px;font-weight:600}'
       '.nut{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin:14px 0}.nut div{background:#fff;border:1px solid #e7e2dc;border-radius:14px;padding:10px;text-align:center}'
       '.nut b{display:block;font-size:20px}.nut small{font-size:12px;opacity:.75}h2{font-size:20px;margin:26px 0 8px}ul,ol{padding-left:22px}li{margin:6px 0}'
       '.card{background:#fff;border:1px solid #e7e2dc;border-radius:16px;padding:16px;margin:24px 0}.cta{display:inline-block;background:#ff6a13;color:#fff;font-weight:700;'
       'text-decoration:none;border-radius:999px;padding:12px 22px;margin-top:8px}.muted{color:#666;font-size:14px}.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:12px}'
       '.grid a{text-decoration:none;color:inherit}.grid img{width:100%;height:auto;aspect-ratio:4/3;object-fit:cover;border-radius:12px;display:block}.grid span{display:block;font-size:14px;font-weight:600;margin-top:6px;line-height:1.3}'
       '.ph{aspect-ratio:4/3;border-radius:12px;background:linear-gradient(135deg,#ffb27a,#ff6a13)}'
       '.rx{display:grid;grid-template-columns:96px 1fr;gap:18px;align-items:start}.rxm{min-width:0}'
       '.ings{display:flex;flex-direction:column;gap:8px;position:sticky;top:12px;margin-top:10px}'
       '.ing{background:#fff;border:1px solid #e7e2dc;border-radius:14px;padding:8px 4px 6px;text-align:center}'
       '.ing img{width:56px;height:56px;display:block;margin:0 auto}.ing small{display:block;font-size:11px;line-height:1.2;margin-top:4px}'
       '@media (prefers-color-scheme:dark){.ing{background:#181818;border-color:#2a2a2a}}'
       '@media (max-width:620px){.rx{display:block}.ings{position:static;flex-direction:row;overflow-x:auto;margin:10px -18px 2px;padding:2px 18px 8px;scroll-snap-type:x mandatory;scroll-padding-left:18px}'
       '.ing{flex:0 0 82px;scroll-snap-align:start}}'
       'footer{margin-top:40px;font-size:13px}footer p{margin:6px 0}.sal img{width:250px;height:50px;max-width:100%;object-fit:contain}' + social.CSS)

DISC = ('<p>CosmoBite Budget este o platformă independentă și nu este afiliată, asociată sau sponsorizată de Lidl, Kaufland, Penny, Mega Image, Carrefour, Auchan, Selgros sau Profi.</p>'
        '<p>Prețurile sunt orientative, preluate din surse publice, și pot diferi de prețul de la raft. Informațiile nutriționale sunt estimative și nu înlocuiesc sfatul unui medic sau nutriționist.</p>'
        '<p><a href="/intrebari">Întrebări frecvente</a> · <a href="/termeni">Termeni și condiții</a> · <a href="/confidentialitate">Confidențialitate</a> · <a href="mailto:contact@cosmobitebudget.ro">contact@cosmobitebudget.ro</a></p>' +
        social.html() +
        '<p class="salp" style="text-align:center;margin:20px 0 8px"><a class="sal" href="https://reclamatiisal.anpc.ro/" target="_blank" rel="noopener"><img src="/img/anpc-sal-v2.png" width="250" height="50" alt="ANPC – Soluționarea alternativă a litigiilor"></a></p>')

FONTS = ''.join(l for l in open(os.path.join(R, 'src', 'fonts.css'), encoding='utf-8').read().splitlines() if l.startswith('@font-face')).replace('url(fonts/', 'url(/fonts/')

import re as _re
_shell = open(os.path.join(R, 'src', 'shell.html'), encoding='utf-8').read()
def _ico(v):
    m = _re.search(r'data-v="%s">(<svg.*?</svg>)' % v, _shell, _re.S); return m.group(1) if m else ''
_rico = _re.search(r'<a class="tlink" href="/retete">(<svg.*?</svg>)', _shell, _re.S).group(1)
NAV = ('<nav class="tabs" aria-label="Secțiuni"><div class="in">'
       '<a href="/#setari">%s<span>Setări</span></a><a href="/#plan">%s<span>Plan</span></a>'
       '<a href="/retete" aria-current="page">%s<span>Rețete</span></a><a href="/#frigider">%s<span>Frigider</span></a><a href="/#cos">%s<span>Listă</span></a><a href="/#cump">%s<span>Cumpărături</span></a></div></nav>'
       % (_ico('setari'), _ico('plan'), _rico, _ico('frigider'), _ico('cos'), _ico('cump')))
CSS += ('body{padding-bottom:84px}.tabs{position:fixed;left:0;right:0;bottom:0;z-index:5;background:#fff;border-top:1px solid #e7e2dc;padding:6px 6px calc(6px + env(safe-area-inset-bottom,0px))}'
        '.tabs .in{max-width:640px;margin:0 auto;display:grid;grid-template-columns:repeat(6,1fr);gap:1px}'
        '.tabs a{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;min-height:54px;border-radius:12px;color:#6b6b6b;text-decoration:none;font-size:10.5px;font-weight:500;white-space:nowrap;letter-spacing:-.25px}'
        '.tabs a[aria-current=page]{background:#ff6a1320;color:#e85d0c;font-weight:700}'
        '@media (prefers-color-scheme:dark){.tabs{background:#141414;border-color:#2a2a2a}.tabs a{color:#9a9a9a}}')

def head(title, desc, canon, img, extra='', ogt=None):
    return ('<!doctype html><html lang="ro"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'
            '<title>%s</title><meta name="description" content="%s"><link rel="canonical" href="%s">'
            '<meta property="og:type" content="article"><meta property="og:title" content="%s"><meta property="og:description" content="%s">'
            '<meta property="og:url" content="%s"><meta property="og:image" content="%s"><meta property="og:locale" content="ro_RO">'
            '<link rel="icon" href="/favicon.ico" sizes="48x48"><link rel="icon" type="image/png" sizes="96x96" href="%s/img/favicon-96.png">'
            '<link rel="preload" href="/fonts/montserrat-latin-700-normal.woff2" as="font" type="font/woff2" crossorigin>'
            '<style>%s%s</style>%s</head><body><main>'
            '<header><img src="/img/favicon-96.png" alt="" width="34" height="34"><a href="/">CosmoBite Budget</a></header>'
            % (E(title), E(desc), canon, E(ogt or title), E(desc), canon, img, SITE, FONTS, CSS, extra))

def ld(obj): return '<script type="application/ld+json">%s</script>' % json.dumps(obj, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/')

pub = []  # (date, id)
for d, ids in sorted(plan['published'].items()):
    for i in ids: pub.append((d, i))
pages = []
for d, rid in pub:
    r = REC[rid]; sl = slug(r['name']); imgs = images(rid, sl)
    pages.append({'r': r, 'sl': sl, 'imgs': imgs, 'date': d})
os.makedirs(os.path.join(R, 'reteta'), exist_ok=True)
keep = {p['sl'] + '.html' for p in pages}
for f in os.listdir(os.path.join(R, 'reteta')):
    if f not in keep: os.remove(os.path.join(R, 'reteta', f))

for idx, p in enumerate(pages):
    r, sl = p['r'], p['sl']; n = r['n']; url = '%s/reteta/%s' % (SITE, sl)
    cat = ', '.join(MEAL[m] for m in r['meals'] if m in MEAL)
    cost = ('%.2f' % r['cost']).replace('.', ',')
    desc = '%s: rețetă simplă în %d minute, cu %d kcal și %d g proteine pe porție. Cost estimat ≈ %s lei pe porție, la prețuri reale din supermarketuri.' % (r['name'], r['min'], n['k'], n['p'], cost)
    title = '%s – rețetă ieftină, %d min | CosmoBite Budget' % (r['name'], r['min'])
    recipe = {'@context': 'https://schema.org', '@type': 'Recipe', 'name': r['name'], 
              'description': desc, 'author': {'@type': 'Organization', 'name': 'CosmoBite Budget', 'url': SITE + '/'},
              'datePublished': p['date'], 'inLanguage': 'ro', 'totalTime': 'PT%dM' % r['min'], 'recipeYield': '1 porție',
              'recipeCategory': cat, 'keywords': ', '.join([r['name'].lower(), 'rețetă ieftină', 'meniu pe buget'] + (['rețetă rapidă'] if r['min'] <= 15 else [])),
              'recipeIngredient': ['%s %s' % (qty(i), i['name'].lower()) for i in r['ing']],
              'recipeInstructions': [{'@type': 'HowToStep', 'text': s} for s in r['steps']],
              'nutrition': {'@type': 'NutritionInformation', 'servingSize': '1 porție', 'calories': '%d kcal' % n['k'], 'proteinContent': '%d g' % n['p'],
                            'carbohydrateContent': '%d g' % n['c'], 'fatContent': '%d g' % n['f']}}
    if p['imgs']: recipe['image'] = ['%s/%s' % (SITE, x) for x in p['imgs']]
    crumbs = {'@context': 'https://schema.org', '@type': 'BreadcrumbList', 'itemListElement': [
        {'@type': 'ListItem', 'position': 1, 'name': 'CosmoBite Budget', 'item': SITE + '/'},
        {'@type': 'ListItem', 'position': 2, 'name': 'Rețete', 'item': SITE + '/retete'},
        {'@type': 'ListItem', 'position': 3, 'name': r['name'], 'item': url}]}
    others = [q for q in pages if q is not p]
    rel = [others[(idx + k) % len(others)] for k in range(4)] if others else []
    p['og'] = og_card(p)
    h = head(title, desc, url, og(p), ld(recipe) + ld(crumbs), ogt='%s · ≈ %s lei pe porție' % (r['name'], cost))
    h += '<div class="crumb"><a href="/">Acasă</a> › <a href="/retete">Rețete</a></div><h1>%s</h1>' % E(r['name'])
    st = strip(r)
    h += '<div class="rx">' + st + '<div class="rxm">' if st else ''
    h += '<div class="meta"><span>%d min</span><span>≈ %s lei / porție</span><span>%s</span></div>' % (r['min'], cost, E(cat))
    if p['imgs']: h += '<img class="hero" src="/%s" alt="%s" width="800" height="600">' % (p['imgs'][1], E(r['name']))
    h += '<div class="nut"><div><b>%d</b><small>kcal</small></div><div><b>%d g</b><small>proteine</small></div><div><b>%d g</b><small>carbohidrați</small></div><div><b>%d g</b><small>grăsimi</small></div></div>' % (n['k'], n['p'], n['c'], n['f'])
    h += '<h2>Ingrediente pentru o porție</h2><ul>%s</ul>' % ''.join('<li>%s %s</li>' % (E(qty(i)), E(i['name'].lower())) for i in r['ing'])
    h += '<p class="muted">Sarea, piperul și condimentele de bază nu sunt incluse în cost.</p>'
    h += '<h2>Mod de preparare</h2><ol>%s</ol>' % ''.join('<li>%s</li>' % E(s) for s in r['steps'])
    if st: h += '</div></div>'
    h += ('<div class="card"><b>Vrei un meniu întreg pe bugetul tău?</b><p>Spui câți lei ai pentru o săptămână, iar CosmoBite Budget alege mesele, inclusiv rețete ca aceasta, și face lista de cumpărături cu prețuri reale din 8 magazine.</p>'
          '<a class="cta" href="/">Fă-ți meniul gratuit</a></div>')
    h += '<p class="muted">Costul e estimat la prețurile din %s, pentru cantitățile din rețetă, nu pe pachete întregi. Valorile nutriționale sunt calculate din baze de date publice și sunt orientative.</p>' % ro_date(PDATE)
    if rel:
        h += '<h2>Alte rețete pe buget</h2><div class="grid">%s</div>' % ''.join(
            '<a href="/reteta/%s">%s<span>%s</span></a>' % (q['sl'], thumb(q), E(q['r']['name'])) for q in rel)
    h += '<footer>%s</footer></main>%s</body></html>\n' % (DISC, NAV)
    open(os.path.join(R, 'reteta', sl + '.html'), 'w', encoding='utf-8').write(h)

# pagina /retete, grupată pe categorii, și câte o pagină /retete/<categorie>
def _nf(x): return unicodedata.normalize('NFKD', x).encode('ascii', 'ignore').decode().lower()
CATS = [('supe-si-ciorbe', 'Supe și ciorbe', 'Supe și ciorbe ieftine', r'\b(supa|ciorba|bors|supe)\b'),
        ('mic-dejun', 'Mic dejun', 'Mic dejun ieftin', None),
        ('peste', 'Pește', 'Rețete ieftine cu pește', r'\b(peste|pastrav|ton|somon|macrou|crevet\w*|biban|hering|sardin\w*|cod|hamsii|calamar\w*|dorada)\b'),
        ('pui-si-curcan', 'Pui și curcan', 'Rețete ieftine cu pui și curcan', r'\b(pui|curcan|frango|piept|pulp\w*|aripioare|ficat)\b'),
        ('porc-si-vita', 'Porc și vită', 'Rețete ieftine cu porc și vită', r'\b(porc|vita|vitel|mici|tocata|chiftel\w*|carnati|ceafa|costit\w*|bolognese|musaca|sarmale|chili con carne|tochitura|sunca|bacon)\b'),
        ('fara-carne', 'Fără carne', 'Rețete ieftine fără carne', None),
        ('gustari-si-deserturi', 'Gustări și deserturi', 'Gustări și deserturi ieftine', None)]
def rcat(r):
    n = _nf(r['name'])
    if re.search(CATS[0][3], n): return CATS[0][0]
    if r.get('meals') == 'b': return 'mic-dejun'
    if r.get('meals') == 's': return 'gustari-si-deserturi'
    for k, _, _, rx in CATS[2:5]:
        if rx and re.search(rx, n): return k
    return 'fara-carne'
BYCAT = {k: [p for p in pages if rcat(p['r']) == k] for k, *_ in CATS}
CAT_CSS = ('.chips{display:flex;gap:8px;overflow-x:auto;padding:4px 0 10px;margin:8px 0 6px;scrollbar-width:none}.chips::-webkit-scrollbar{display:none}'
           '.chips a{flex:0 0 auto;padding:8px 14px;border-radius:999px;border:1px solid #e7e2dc;background:#fff;text-decoration:none;font-size:14px;font-weight:600;color:inherit;white-space:nowrap}'
           '.chips a[aria-current=page]{background:#F26A0F;border-color:#F26A0F;color:#fff}.chips small{opacity:.6;font-weight:500;margin-left:4px}'
           '.more{display:inline-block;margin:4px 0 18px;font-weight:700}'
           '@media (prefers-color-scheme:dark){.chips a{background:#181818;border-color:#2a2a2a}}')
def chips(cur):
    a = '<a href="/retete"%s>Toate<small>%d</small></a>' % (' aria-current="page"' if cur is None else '', len(pages))
    a += ''.join('<a href="/retete/%s"%s>%s<small>%d</small></a>' % (k, ' aria-current="page"' if cur == k else '', E(t), len(BYCAT[k]))
                 for k, t, *_ in sorted(CATS, key=lambda c: c[0] != cur) if BYCAT[k])
    return '<nav class="chips" aria-label="Categorii de rețete">%s</nav>' % a
def cards(L):
    return '<div class="grid">%s</div>' % ''.join(
        '<a href="/reteta/%s">%s<span>%s</span><small class="muted">%d min · ≈ %s lei</small></a>'
        % (p['sl'], thumb(p), E(p['r']['name']), p['r']['min'], ('%.2f' % p['r']['cost']).replace('.', ',')) for p in L)
CTA = ('<div class="card"><b>Toate rețetele, într-un meniu pe bugetul tău</b><p>Aplicația are peste 1.000 de rețete și le potrivește pe gustul, timpul și banii tăi.</p>'
       '<a class="cta" href="/">Fă-ți meniul gratuit</a></div>')
desc = 'Rețete ieftine și sățioase, cu cost pe porție calculat la prețuri reale din supermarketuri, plus calorii și proteine. Alege una sau fă-ți tot meniul săptămânii pe buget.'
lst = {'@context': 'https://schema.org', '@type': 'ItemList', 'itemListElement': [
    {'@type': 'ListItem', 'position': k + 1, 'url': '%s/reteta/%s' % (SITE, p['sl'])} for k, p in enumerate(pages)]}
h = head('Rețete ieftine cu cost pe porție | CosmoBite Budget', desc, SITE + '/retete', og(pages[0]), ld(lst))
h = h.replace('</style>', CAT_CSS + '</style>', 1)
h += '<div class="crumb"><a href="/">Acasă</a> › Rețete</div><h1>Rețete ieftine, cu costul pe porție</h1><p>%s</p><p><a href="/oferte">Vezi și ofertele săptămânii din supermarketuri</a></p>' % E(desc)
h += chips(None)
for k, t, *_ in CATS:
    L = BYCAT[k]
    if not L: continue
    h += '<h2>%s</h2>%s' % (E(t), cards(L[:4]))
    if len(L) > 4: h += '<a class="more" href="/retete/%s">Vezi toate cele %d rețete ›</a>' % (k, len(L))
h += CTA + '<footer>%s</footer></main>%s</body></html>\n' % (DISC, NAV)
open(os.path.join(R, 'retete.html'), 'w', encoding='utf-8').write(h)
os.makedirs(os.path.join(R, 'retete'), exist_ok=True)
for k, t, h1, _ in CATS:
    L = BYCAT[k]
    if not L: continue
    d2 = '%s: %d rețete cu costul pe porție calculat la prețuri reale din supermarketuri, cu timpul de gătit, calorii și proteine.' % (h1, len(L))
    lst2 = {'@context': 'https://schema.org', '@type': 'ItemList', 'itemListElement': [
        {'@type': 'ListItem', 'position': i + 1, 'url': '%s/reteta/%s' % (SITE, p['sl'])} for i, p in enumerate(L)]}
    h = head('%s | CosmoBite Budget' % h1, d2, '%s/retete/%s' % (SITE, k), og(L[0]), ld(lst2))
    h = h.replace('</style>', CAT_CSS + '</style>', 1)
    h += '<div class="crumb"><a href="/">Acasă</a> › <a href="/retete">Rețete</a> › %s</div><h1>%s</h1><p>%s</p>' % (E(t), E(h1), E(d2))
    h += chips(k) + cards(L) + CTA + '<footer>%s</footer></main>%s</body></html>\n' % (DISC, NAV)
    open(os.path.join(R, 'retete', k + '.html'), 'w', encoding='utf-8').write(h)


# pagina /oferte: produsele de bază aflate în ofertă în catalogul magazinelor (catalog.json, actualizat săptămânal)
OF_NAMES = {'lidl': 'Lidl', 'kaufland': 'Kaufland', 'penny': 'Penny', 'mega': 'Mega Image', 'carrefour': 'Carrefour',
            'auchan': 'Auchan', 'selgros': 'Selgros', 'profi': 'Profi', 'supeco': 'Supeco'}
OF_CAT = [('Carne și pește', r'\b(pui|piept|pulp|aripi|porc|vita|vitel|tocat|curcan|peste|somon|macrou|ton|crevet|cod|pastrav|hering|sardin|file|ceafa|cotlet|muschi|costit|carnati)'),
          ('Legume și fructe', r'\b(ardei|rosii|castrav|cartof|ceap|morcov|varz|brocc|broc|conopid|dovlec|vinete|salat|spanac|ciuperc|mere\b|mar\b|banan|portocal|mandarin|clementin|lamai|afine|capsun|strugur|pere\b|kiwi|avocado|ananas|grapefruit|usturoi|praz|telin|sfecl|rodi)'),
          ('Lactate și ouă', r'\b(lapte|iaurt|branz|telemea|cascaval|mozzarella|smantan|unt\b|oua\b|ou\b|chefir|kefir|urda|ricotta|cottage|feta)'),
          ('Cămară', r'\b(orez|paste|spaghet|penne|faina|ovaz|fasole|naut|linte|ulei|malai|zahar|conserv|mazare|porumb|bulion|pasta de rosii|passata)')]
OF_NO = (r'\b(vin|bere|whisk|vodka|lichior|prosecco|spumant|sgr|ciocolat|acadea|bomboan|chips|suc|biscuit|napolitan|deterg|sampon|hartie|'
         r'gel\b|crema de|tort|prajitur|croissant|snack|baton|jeleu|caramel|inghetat|energizant|cola|sirop|pizza|salam|parizer|crenv|pate|cafea|ceai|'
         r'sos\b|ketchup|maionez|sunca|wrap|scoic|trigon|cacao|vanilin|gelifiant|strudel|placint|rulad|cordon|nugget|snitel|pane\b|crochet|shaorma|kebab|sandwich|burger|hot dog|chipsuri|pufuleti|ulei de motor|hrana|pisic|caini|copii|bebe|scutec|servet|pahar|spuma|deodor|pasta de dinti)')
def _nf(x): return unicodedata.normalize('NFKD', x).encode('ascii', 'ignore').decode().lower()
def _per(x):
    if x[3] in ('kg', 'l'): return x[1], x[3]
    if x[3] == 'buc': return (x[1] / x[2], 'buc') if x[2] else (x[1], 'buc')
    if x[2]: return x[1] / x[2] * 1000, 'kg' if x[3] == 'g' else 'l'
    return None, None
try:
    CAT = json.load(open(os.path.join(R, 'catalog.json'), encoding='utf-8'))
except Exception:
    CAT = None
if CAT:
    secs, n_all = [], 0
    for ch, v in CAT.get('chains', {}).items():
        rows = {}
        for x in v.get('items', []):
            if len(x) < 5 or not (x[4] & 1) or not x[1]: continue
            n = _nf(x[0])
            if re.search(OF_NO, n): continue
            for cat, rx in OF_CAT:
                if re.search(rx, n):
                    per, u = _per(x)
                    rows.setdefault(cat, []).append((per if per else 9e9, x, u)); break
        if not rows: continue
        cols = []
        for cat, _ in OF_CAT:
            L = sorted(rows.get(cat, []), key=lambda t: t[0])[:8]
            if not L: continue
            n_all += len(L)
            cols.append('<h3>%s</h3><ul class="of">%s</ul>' % (E(cat), ''.join(
                '<li><span>%s%s</span><b>%s lei</b></li>' % (E(x[0].strip()), ('<small>%s lei/%s</small>' % (('%.2f' % per).replace('.', ','), u)) if per < 9e9 and u != 'buc' else '',
                                                           ('%.2f' % x[1]).replace('.', ',')) for per, x, u in L)))
        secs.append('<details class="ofch"%s><summary>%s</summary>%s</details>' % (' open' if not secs else '', E(OF_NAMES.get(ch, ch.title())), ''.join(cols)))
    od = CAT.get('date', '')
    try: od_ro = '%d %s %s' % (int(od[8:10]), ['ianuarie', 'februarie', 'martie', 'aprilie', 'mai', 'iunie', 'iulie', 'august', 'septembrie', 'octombrie', 'noiembrie', 'decembrie'][int(od[5:7]) - 1], od[:4])
    except Exception: od_ro = od
    desc = 'Ofertele săptămânii la carne, lactate, legume și alimente de bază din Lidl, Kaufland, Penny, Carrefour, Auchan, Profi și alte supermarketuri, cu prețul pe kilogram.'
    h = head('Ofertele săptămânii în supermarketuri | CosmoBite Budget', desc, SITE + '/oferte', SITE + '/img/og-cover.jpg')
    h += ('<div class="crumb"><a href="/">Acasă</a> › Ofertele săptămânii</div><h1>Ofertele săptămânii la alimentele de bază</h1>'
          '<p>Carne, lactate, legume, fructe și cămară aflate acum în ofertă, pe magazine, cu prețul pe kilogram ca să compari ușor. Lista se actualizează în fiecare săptămână.</p>'
          '<p class="muted">Actualizat pe %s.</p>' % E(od_ro))
    h += ''.join(secs)
    h += ('<div class="card"><b>Vrei ca ofertele să intre direct în meniul tău?</b><p>CosmoBite Budget îți face meniul săptămânii pe buget și folosește prețurile și ofertele magazinelor din jur.</p>'
          '<a class="cta" href="/">Fă-ți meniul gratuit</a></div>')
    h += '<p class="muted">Sursa: cataloagele publice ale magazinelor și Monitorul Prețurilor (Consiliul Concurenței). Verifică prețul și perioada ofertei la raft.</p>'
    h += '<footer>%s</footer></main>%s</body></html>\n' % (DISC, NAV.replace(' aria-current="page"', ''))
    h = h.replace('</style>', 'details.ofch{background:#fff;border:1px solid #e7e2dc;border-radius:16px;padding:6px 16px;margin:12px 0}details.ofch summary{font-weight:700;font-size:18px;padding:8px 0;cursor:pointer}'
                  'h3{font-size:15px;margin:14px 0 4px;color:#c94f08}ul.of{list-style:none;padding:0;margin:0}ul.of li{display:flex;justify-content:space-between;gap:10px;padding:7px 0;border-bottom:1px dashed #e7e2dc;margin:0}'
                  'ul.of span{display:flex;flex-direction:column;font-size:14px}ul.of small{font-size:12px;opacity:.7}ul.of b{white-space:nowrap;font-size:14px}'
                  '@media (prefers-color-scheme:dark){details.ofch{background:#181818;border-color:#2a2a2a}ul.of li{border-color:#2a2a2a}}</style>', 1)
    open(os.path.join(R, 'oferte.html'), 'w', encoding='utf-8').write(h)
    print('oferte:', n_all)

# pagina /intrebari: întrebări frecvente (cu FAQPage pentru Google)
FAQ = [
 ('Ce face CosmoBite Budget?', 'Îți face meniul pe o săptămână după bugetul, gusturile și obiectivul tău, cu rețete simple, calorii și proteine pe zi, și lista de cumpărături cu prețuri reale din magazinele din România.'),
 ('Costă ceva?', 'Nu. Planul de mese, rețetele, Frigiderul, Lista și lista de cumpărături sunt gratuite. Contul e gratuit și îți salvează planul pe orice telefon. Premium e opțional.'),
 ('Ce primesc cu Premium?', 'Aplicația fără reclame și planul de familie: până la 8 persoane văd același meniu și aceeași listă de cumpărături, fiecare pe telefonul lui.'),
 ('Cum anulez abonamentul Premium?', 'Din aplicație: Cont → Gestionează abonamentul → Anulează. Premium rămâne activ până la sfârșitul perioadei deja plătite și nu se mai reînnoiește.'),
 ('De unde sunt prețurile?', 'Din Monitorul Prețurilor (Consiliul Concurenței), din lista de prețuri Lidl și din ofertele publicate de magazine. Le actualizăm automat în fiecare zi, iar catalogul complet o dată pe săptămână.'),
 ('Cât de exacte sunt prețurile?', 'Sunt orientative. Prețul de la raft poate diferi după magazin, stoc și ofertă. Unde un magazin nu are încă un preț publicat, aplicația scrie „estimat” lângă produs. Prețul valabil e mereu cel din magazin.'),
 ('Cum găsește aplicația magazinul cel mai ieftin de lângă mine?', 'Dacă apeși „Folosește locația mea”, aplicația compară prețurile magazinelor din jur pentru lista ta și ți-l arată pe cel mai ieftin. Locația rămâne numai pe telefonul tău și nu o trimitem nicăieri.'),
 ('Ce este tab-ul Listă?', 'Scrii ce vrei să cumperi, iar aplicația caută în produsele magazinelor și îți arată unde iese cea mai ieftină toată lista, cu prețul fiecărui produs. În magazin bifezi produsele, iar lista o poți trimite pe WhatsApp.'),
 ('Ce face Frigiderul?', 'Adaugi alimentele pe care le ai deja în casă, iar aplicația îți arată ce poți găti cu ele, fără să mai cumperi nimic.'),
 ('Meniurile sunt potrivite dacă am o afecțiune sau o dietă?', 'Aplicația are filtre pentru câteva afecțiuni și alergii, dar informațiile au scop informativ și nu înlocuiesc sfatul medicului sau al nutriționistului. Dacă ai alergii, verifică mereu eticheta produsului.'),
 ('Ce date păstrați despre mine?', 'Doar ce e nevoie ca aplicația să meargă: emailul contului, preferințele și planurile. Nu vindem datele și nu le folosim pentru reclame. Detaliile sunt în Politica de confidențialitate.'),
 ('Cum vă contactez?', 'Ne scrii la contact@cosmobitebudget.ro sau apeși „Raportează o problemă” în subsolul aplicației.'),
]
faq_ld = {'@context': 'https://schema.org', '@type': 'FAQPage', 'mainEntity': [
    {'@type': 'Question', 'name': q, 'acceptedAnswer': {'@type': 'Answer', 'text': a}} for q, a in FAQ]}
desc = 'Răspunsuri la întrebările frecvente despre CosmoBite Budget: cum funcționează meniul pe buget, de unde sunt prețurile, ce include Premium și cum îl anulezi.'
h = head('Întrebări frecvente | CosmoBite Budget', desc, SITE + '/intrebari', SITE + '/img/og-cover.jpg', ld(faq_ld))
h += '<div class="crumb"><a href="/">Acasă</a> › Întrebări frecvente</div><h1>Întrebări frecvente</h1>'
h += ''.join('<details class="faq"><summary>%s</summary><p>%s</p></details>' % (E(q), E(a).replace('contact@cosmobitebudget.ro', '<a href="mailto:contact@cosmobitebudget.ro">contact@cosmobitebudget.ro</a>')) for q, a in FAQ)
h += '<div class="card"><b>Încearcă acum</b><p>Spui câți lei ai pentru o săptămână și primești meniul și lista de cumpărături.</p><a class="cta" href="/">Fă-ți meniul gratuit</a></div>'
h += '<footer>%s</footer></main>%s</body></html>\n' % (DISC, NAV.replace(' aria-current="page"', ''))
h = h.replace('</style>', 'details.faq{background:#fff;border:1px solid #e7e2dc;border-radius:14px;padding:4px 16px;margin:10px 0}details.faq summary{font-weight:700;padding:10px 0;cursor:pointer}details.faq p{margin:0 0 12px}'
              '@media (prefers-color-scheme:dark){details.faq{background:#181818;border-color:#2a2a2a}}</style>', 1)
open(os.path.join(R, 'intrebari.html'), 'w', encoding='utf-8').write(h)

# sitemap
def u(loc, last, freq, pr): return '  <url>\n    <loc>%s</loc>\n    <lastmod>%s</lastmod>\n    <changefreq>%s</changefreq>\n    <priority>%s</priority>\n  </url>\n' % (loc, last, freq, pr)
last_pub = max(d for d, _ in pub)
sm = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
sm += u(SITE + '/', '2026-12-24', 'weekly', '1.0') + u(SITE + '/retete', last_pub, 'weekly', '0.8')
sm += ''.join(u('%s/reteta/%s' % (SITE, p['sl']), p['date'], 'monthly', '0.7') for p in pages)
sm += ''.join(u('%s/retete/%s' % (SITE, k), last_pub, 'weekly', '0.6') for k, *_ in CATS if BYCAT[k])
sm += (u(SITE + '/oferte', (CAT or {}).get('date', last_pub) or last_pub, 'weekly', '0.6') if CAT else '')
sm += u(SITE + '/intrebari', '2027-01-01', 'monthly', '0.5')
sm += u(SITE + '/termeni', '2026-12-24', 'yearly', '0.3') + u(SITE + '/confidentialitate', '2026-12-24', 'yearly', '0.3') + '</urlset>\n'
open(os.path.join(R, 'sitemap.xml'), 'w', encoding='utf-8').write(sm)
print('rețete publicate:', len(pages))

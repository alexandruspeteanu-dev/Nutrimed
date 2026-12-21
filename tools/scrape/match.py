#!/usr/bin/env python3
"""Potrivește ingredientele aplicației cu produsele unui magazin (din mp_scrape).
Uz: match.py data/kaufland.json /tmp/ingu.json  -> out/match-<retea>.json + raport"""
import json, re, sys, unicodedata, statistics
sys.path.insert(0, __file__.rsplit('/', 1)[0])
from rules import R, X_COMMON, X_PROC, X_PROC_SKIP

def norm(s):
    s = unicodedata.normalize('NFKD', s).encode('ascii', 'ignore').decode().lower()
    return re.sub(r"\s+", " ", s).strip()

NUM = r"(\d+(?:[.,]\d+)?)"
def pack(name):
    """întoarce (cantitate, tip) tip in g/ml/buc, sau None"""
    n = norm(name)
    if re.search(r"\boua\b", n):
        m = re.search(r"\boua (\d+) ?(m|l|xl|s)\b|\b(\d+) ?(buc|oua)\b|\*\s?(\d+)", n)
        if m:
            v = next(g for g in (m.group(1), m.group(3), m.group(5)) if g)
            return (float(v), 'buc')
    m = re.search(NUM + r" ?x ?" + NUM + r" ?(kg|g|gr|ml|l|buc)\b", n)
    if m:
        a, b, u = float(m[1].replace(',', '.')), float(m[2].replace(',', '.')), m[3]
        return conv(a * b, u)
    m = re.findall(NUM + r" ?(kg|gr|g|ml|cl|l|buc|bucati|bc|oua)\b", n)
    if m:
        v, u = m[-1]
        return conv(float(v.replace(',', '.')), u)
    m = re.search(r"\*\s?(\d+)\b", n)  # ex. "oua m*10"
    if m:
        return (float(m[1]), 'buc')
    return None

def conv(v, u):
    if u == 'kg': return (v * 1000, 'g')
    if u in ('g', 'gr'): return (v, 'g')
    if u == 'l': return (v * 1000, 'ml')
    if u == 'cl': return (v * 10, 'ml')
    if u == 'ml': return (v, 'ml')
    return (v, 'buc')

# greutatea medie a unei bucăți (g), pentru produse vândute la bucată / la kg
PIECE_G = {'iceberg': 500, 'grapefruit': 400, 'rodie': 350, 'avocado': 200, 'castraveti': 300, 'ananas': 1200,
           'telina': 600, 'conopida': 900, 'varza': 1800, 'dovleac': 2500, 'kiwi': 90, 'lamaie': 120, 'ardei': 180,
           'vinete': 350, 'dovlecei': 300, 'praz': 300, 'fenicul': 300, 'pastarnac': 200, 'mango': 350, 'pere': 180,
           'mar': 180, 'portocale': 220, 'kaki': 200, 'cartofid': 300, 'ghimbir': 100, 'sfecla': 250, 'ridichi': 150}

FRESH = re.compile(r"banan|citric|fruct|vegetal|legum|rosii|varza|conopid|ardei|castrave|salat|cartof|ceapa|usturoi|ciuperc|morcov|radacin|verdeat|pasare|pui|curcan|porc|vita|vitel|miel|rata|carne|peste|fructe de mare|mezel proaspat|exotic|mere|pere|struguri|kiwi|lamai|dovlec|mango|rodi|prune|visin|afin|capsun|zmeur|fenicul|telina|pastarnac|broccoli|ghimbir|cocos|kaki", re.I)

K_IS_KG = False  # doar la Carrefour unitatea „K” poate însemna kg

def unit_kind(u, name, cat=''):
    u = (u or '').lower()
    if u.startswith('kg') or u.startswith('kilogram'): return 'kg'
    # Carrefour: „K” = vândut la bucată SAU la kg; produsele proaspete fără gramaj în nume sunt la kg
    if u == 'k' and K_IS_KG and cat and FRESH.search(cat) and not re.search(r"uscat|gatit|congel|conserv|salate|semipreparat|mezel", cat, re.I) and not re.search(r"\d", name): return 'kg'
    if u in ('l', 'litru', 'litri'): return 'l'
    if re.search(r"\bkg\b|\bvrac\b", norm(name)) and not re.search(r"\d ?kg", norm(name)): return 'kg'
    return 'buc'

def unit_price(p, kind, ing_id=None):
    """preț pe kg / l / bucată, sau None"""
    uk = unit_kind(p.get('u'), p['n'], (p.get('c') or '') + ' ' + (p.get('rc') or ''))
    pk = pack(p['n'])
    w = PIECE_G.get(ing_id)
    n = norm(p['n'])
    if not pk:
        if uk in ('kg', 'l'):
            if kind == 'buc':
                return (p['p'] * w / 1000, 'buc') if w else None
            return p['p'], uk
        if re.search(r"\bbuc(ata|ati)?\b|/ ?buc|\bbucata\b", n) or uk == 'buc':
            if kind == 'buc': return p['p'], 'buc'
            if w and re.search(r"\bbuc|bucata", n): return p['p'] / w * 1000, 'kg'
        return None
    q, t = pk
    if q <= 0: return None
    if kind == 'buc':
        if t == 'buc': return p['p'] / q, 'buc'
        return (p['p'] / q * w, 'buc') if w else None
    if t == 'buc':
        return (p['p'] / (q * w) * 1000, 'kg') if w else None
    return p['p'] / q * 1000, ('kg' if t == 'g' else 'l')

def main():
    global K_IS_KG
    data = json.load(open(sys.argv[1]))
    K_IS_KG = (data.get('store') or {}).get('network') == '5940475006709'
    try:
        PKD = json.load(open(__file__.rsplit('/', 1)[0] + '/ref/pk.json'))
    except Exception:
        PKD = {}
    ing = json.load(open(sys.argv[2]))
    prods = data['products']
    names = {pid: norm(p['n']) for pid, p in prods.items()}
    xc = re.compile(X_COMMON); xp = re.compile(X_PROC)
    res, miss = {}, []
    for x in ing:
        inc, exc, kind = R[x['id']]
        ri, rx = re.compile(inc), re.compile(exc) if exc else None
        cands = []
        for pid, n in names.items():
            if not ri.search(n) or (rx and rx.search(n)) or xc.search(n) or (x['id'] not in X_PROC_SKIP and xp.search(n)):
                continue
            up = unit_price(prods[pid], kind, x['id'])
            if not up: continue
            v, per = up
            if v <= 0 or (per in ('kg', 'l') and v > 1500): continue
            if x['p'] > 0 and not (x["p"] * 0.3 <= v <= x["p"] * 5): continue  # prea departe de prețul de referință
            cands.append((v, per, pid, prods[pid]))
        if not cands:
            miss.append(x['id']); continue
        cands.sort(key=lambda c: c[0])
        vals = [c[0] for c in cands]
        med = statistics.median(vals)
        # aruncă valorile absurde (sub 35% din mediană: de obicei gramaj citit greșit)
        ok = [c for c in cands if med * 0.35 <= c[0] <= med * 4] or cands
        # prețul ales: cel mai ieftin produs real (aplicație de buget), plus mediana pentru control
        reg = [c for c in ok if not c[3].get('pr')] or ok
        # ambalaj apropiat de cel din aplicație (max. 2,5x), ca lista să nu ceară pachete uriașe
        ref = PKD.get(x['id'])
        def fits(c):
            pk = pack(c[3]['n'])
            if not ref or not pk or kind == 'buc':
                return True
            return ref * 0.4 <= pk[0] <= ref * 2.5
        best = ([c for c in reg if fits(c)] or reg)[0]
        res[x['id']] = {
            'p': round(best[0], 2), 'per': best[1], 'lbl': best[3]['n'], 'pid': best[2],
            'promo': bool(best[3].get('pr')), 'med': round(statistics.median([c[0] for c in ok]), 2),
            'n': len(ok), 'alt': [[round(c[0], 2), c[3]['n']] for c in ok[1:4]],
            'old': x['p']}
    net = data['store']['network'] if data.get('store') else sys.argv[1]
    out = {'store': data.get('store'), 'fetched': data.get('fetched'), 'items': res, 'missing': miss}
    fn = sys.argv[3] if len(sys.argv) > 3 else '/tmp/match.json'
    json.dump(out, open(fn, 'w'), ensure_ascii=False, indent=1)
    print(f"{net}: {len(res)}/{len(ing)} potrivite, lipsă {len(miss)}: {' '.join(miss)}")

if __name__ == '__main__':
    main()

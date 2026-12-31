#!/usr/bin/env python3
"""Catalogul de produse pentru tab-ul „Listă”: toate produsele cu preț din Monitorul Prețurilor, pe lanțuri.
Uz: catalog.py <dir cu mp_*.json> catalog.json
Fiecare produs: [nume, preț, cantitate, tip, semne?] — semne: 1 ofertă, 2 congelat, 4 conservă; tip „g”/„ml”/„buc” cu cantitatea ambalajului, sau „kg”/„l” pentru vrac
(prețul e atunci pe kg / l). Aplicația caută după cuvinte în nume și compară prețul pe kg / l / bucată."""
import json, os, re, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), 'scrape'))
import match
from match import pack, unit_kind

# lanț -> fișierele din Monitorul, în ordinea preferinței (primul e magazinul de referință)
CHAINS = {
    'lidl': ['4055329000008'],
    'kaufland': ['kaufland', 'kaufland-otopeni', 'kaufland-andronache'],
    'penny': ['penny', 'penny-otopeni'],
    'mega': ['mega'],
    'auchan': ['auchan'],
    'selgros': ['selgros', 'selgros-berceni'],
    'carrefour': ['5940475006709', 'carrefour-orhideea', 'carrefour-colosseum', 'carrefour-megamall'],
    'profi': ['profi'],
    'supeco': ['supeco'],
}
# ce nu e mâncare (catalogul Monitorului are și produse de curățenie, cosmetice etc.)
NOT_FOOD = re.compile(r"detergent|sampon|gel de dus|sapun|hartie igienica|servetel|scutec|absorbant|pasta de dinti|"
                      r"deodorant|balsam de rufe|inalbitor|odorizant|baterii|bec |tigari|lichid de vase|solutie de curatat|"
                      r"hrana (pentru )?(caini|pisici)|pentru caini|pentru pisici|nisip|crema de fata|lotiune", re.I)


# congelat: după categorie sau după mărcile de legume congelate (multe produse n-au categoria în Monitorul Prețurilor)
FROZEN = re.compile(r"congel|frozen|surgel|inghetat|\b(hortex|edenia|ardo|gradena|frescoverde|gustona|freshona|iglo|findus|frosta|mirdatod)\b", re.I)
CANNED = re.compile(r"conserv|borcan|\bcutie\b|la doza|in saramura|marinat", re.I)


def items(path, carrefour):
    d = json.load(open(path))
    match.K_IS_KG = carrefour
    out = {}
    for pid, p in (d.get('products') or {}).items():
        n, price = (p.get('n') or '').strip(), p.get('p') or 0
        if not n or price <= 0 or price > 2000: continue
        if NOT_FOOD.search(match.norm(n + ' ' + (p.get('c') or ''))): continue
        pk = pack(n)
        if pk and pk[0] > 0:
            q, t = round(pk[0], 1), pk[1]
        else:
            uk = unit_kind(p.get('u'), n, (p.get('c') or '') + ' ' + (p.get('rc') or ''))
            if uk in ('kg', 'l'): q, t = 1000, uk
            else: q, t = 1, 'buc'
        cat = match.norm(n + ' | ' + (p.get('c') or '') + ' ' + (p.get('rc') or ''))
        fl = (1 if p.get('pr') else 0) | (2 if FROZEN.search(cat) else 0) | (4 if CANNED.search(cat) else 0)
        out[pid] = [n, round(price, 2), q, t] + ([fl] if fl else [])
    return out, (d.get('store') or {}).get('name', ''), (d.get('fetched') or '')[:10]


def main(d, outf):
    res = {'chains': {}}
    for key, tags in CHAINS.items():
        merged, store, date = {}, '', ''
        for i, tag in enumerate(tags):
            f = os.path.join(d, tag + '.json')
            if not os.path.exists(f): continue
            it, st, dt = items(f, key == 'carrefour')
            if not merged: store, date = st, dt
            for pid, v in it.items(): merged.setdefault(pid, v)
        if merged:
            L = sorted(merged.values(), key=lambda x: match.norm(x[0]))
            res['chains'][key] = {'store': store, 'date': date, 'items': L}
            print(key, len(L), 'produse', store, date)
    if not res['chains']:
        print('niciun fișier, catalogul rămâne cum era'); return
    res['date'] = max(c['date'] for c in res['chains'].values())
    json.dump(res, open(outf, 'w'), ensure_ascii=False, separators=(',', ':'))
    print('scris', outf, os.path.getsize(outf), 'octeți')


if __name__ == '__main__':
    main(sys.argv[1], sys.argv[2])

#!/usr/bin/env python3
"""Adaugă prețurile potrivite ale unui magazin în prices.json, la stores.<cheie>.
Uz: to_prices.py prices.json kaufland /tmp/m_kaufland.json"""
import json, sys, re
sys.path.insert(0, __file__.rsplit('/', 1)[0])
from match import pack
pf, key, mf = sys.argv[1:4]
P = json.load(open(pf)); M = json.load(open(mf))
d = (M.get('fetched') or '')[:10]
items = {}
for k, v in M['items'].items():
    it = {'p': v['p'], 'lbl': v['lbl'].strip()}
    pk = pack(v['lbl'])
    if pk and pk[0] > 0 and not (v['per'] in ('kg', 'l') and re.search(r'\b(vrac|kg)\b', v['lbl'].lower())):
        it['pack'] = round(pk[0])
    if v.get('st'):
        it['st'] = v['st']
        if v.get('fd'): it['d'] = v['fd']
    if not v.get('pid'):
        it['cat'] = 1
        it.pop('pack', None)
    items[k] = it
st = M.get('store') or {}
P.setdefault('stores', {})[key] = {'date': d, 'store': st.get('name', ''), 'addr': st.get('addr', ''),
    'source': 'Monitorul Prețurilor (Consiliul Concurenței)', 'items': items}
json.dump(P, open(pf, 'w'), ensure_ascii=False, indent=1)
print(key, len(items), 'prețuri reale', d)

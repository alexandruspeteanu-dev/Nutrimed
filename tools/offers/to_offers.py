#!/usr/bin/env python3
"""Pune ofertele potrivite (ieșirea lui match.py) în prices.json → offers.<magazin>.
Folosire: to_offers.py prices.json <magazin> match.json oferte_brute.json"""
import json, sys
P = json.load(open(sys.argv[1])); key = sys.argv[2]
M = json.load(open(sys.argv[3])); raw = json.load(open(sys.argv[4]))['products']
O = dict((P.get('offers') or {}).get(key, {}))   # ofertele încă valabile din rulările trecute rămân
for k, v in M['items'].items():
    r = raw.get(str(v.get('pid')), {})
    if not r.get('until'): continue
    o = {'p': v['p'], 'lbl': v['lbl'], 'from': r.get('from', ''), 'until': r['until']}
    if v.get('pack'): o['pack'] = v['pack']
    if r.get('plus'): o['plus'] = 1
    O[k] = o
P.setdefault('offers', {})[key] = O
json.dump(P, open(sys.argv[1], 'w'), ensure_ascii=False, indent=1)
print(key, len(O), 'oferte (', len(M['items']), 'noi sau actualizate )')

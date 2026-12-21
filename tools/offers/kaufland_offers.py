#!/usr/bin/env python3
"""Ofertele Kaufland din pagina publică de oferte (JSON-ul window.SSR din HTML).
Folosire: kaufland_offers.py overview.html out.json"""
import json, re, sys, datetime as dt
s = open(sys.argv[1], encoding='utf-8').read()
i = s.find('{"component":"OfferTemplate"')
D, _ = json.JSONDecoder().raw_decode(s[i:])
def f(x): return float(x.replace('.', '').replace(',', '.')) if x else None
prods = {}
for cyc in D['props']['offerData']['cycles']:
    for cat in cyc['categories']:
        for o in cat['offers']:
            price = f(o.get('formattedPrice')); card = f(o.get('loyaltyFormattedPrice'))
            reg = price
            if reg is None and card is not None:
                reg = f(o.get('loyaltyFormattedOldPrice'))   # fără Kaufland Card plătești prețul vechi
            if not reg: continue
            unit = (o.get('unit') or '').strip().lower()
            sub = (o.get('subtitle') or '').replace('\n', ' ')
            n = (o.get('title') or '') + ' ' + sub
            u = ''
            if re.fullmatch(r'kg|1 kg', unit) and not re.search(r'\d\s*(g|kg)\b', sub, re.I): u = 'kg'
            elif unit in ('buc', 'buc.', 'bucata', 'bucată'): u = 'buc'
            elif unit and unit.lower() not in n.lower(): n += ' ' + unit
            prods[o['offerId']] = {'n': n.strip(), 'p': reg, 'u': u, 'pr': '1', 'c': cat.get('displayName', ''), 'rc': cat.get('displayName', ''),
                                   'from': o.get('dateFrom', ''), 'until': o.get('dateTo', ''),
                                   'plus': card if card and card < reg else None}
json.dump({'store': {'name': 'Kaufland (oferte)', 'network': 'KAUFLAND-OFERTE'},
           'fetched': dt.datetime.now(dt.timezone.utc).strftime('%Y-%m-%d %H:%M UTC'), 'products': prods},
          open(sys.argv[2], 'w'), ensure_ascii=False, indent=1)
print(len(prods), 'oferte Kaufland')

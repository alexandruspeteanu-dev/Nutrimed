#!/usr/bin/env python3
"""Citește paginile publice de oferte Lidl (HTML salvat de workflow-ul „offers”) și scoate produsele
în formatul folosit de tools/scrape/match.py.  Folosire: lidl_offers.py <dir_html> <out.json>"""
import glob, html, json, re, sys, datetime as dt
src, out = sys.argv[1], sys.argv[2]
items = {}
for f in glob.glob(src + '/*.html'):
    s = open(f, encoding='utf-8').read()
    for m in re.finditer(r'data-grid-data="([^"]*)"', s):
        try: d = json.loads(html.unescape(m.group(1)))
        except Exception: continue
        for x in (d if isinstance(d, list) else [d]):
            if x.get('productId'): items[x['productId']] = x
def num(t):
    m = re.search(r'(\d+(?:[.,]\d+)?)\s*lei', t or '', re.I)
    return float(m.group(1).replace(',', '.')) if m else None
def day(ts): return dt.datetime.fromtimestamp(ts + 2*3600, dt.timezone.utc).strftime('%Y-%m-%d') if ts else ''
prods = {}
for pid, x in items.items():
    rp = (x.get('regionsPrices') or {}).get('1', {})
    cur, plus = rp.get('currentPrice'), False
    if not cur and rp.get('currentLidlPlusPrice'):
        cur = rp['currentLidlPlusPrice']; cur = cur.get('price') if isinstance(cur.get('price'), dict) else cur; plus = True
    if not cur or not isinstance(cur.get('price'), (int, float)): continue
    price = float(cur['price']); pl_price = None
    bp = (cur.get('basePrice') or {}).get('text', '')
    if plus:
        reg = num(bp) if 'Lidl Plus' in bp else None
        if reg: pl_price, price = price, reg          # prețul fără Lidl Plus e cel pentru toată lumea
    pk = (cur.get('packaging') or {}).get('text', '') or ''
    if re.search(r'\d\s*(kg|g|l|ml)\s*=', pk, re.I) and not re.match(r'^\s*\(?\d', pk): pk = bp  # câmpuri inversate
    pk = re.split(r'\s*/\s*1\s*(kg|l)\b|\s1\s*/\s*l', pk, flags=re.I)[0].strip()
    title = x.get('fullTitle', '').strip()
    u, n, p = '', title, price
    if re.search(r'per\s*kg', pk, re.I): u = 'kg'
    elif re.search(r'per\s*100\s*g', pk, re.I): u, p = 'kg', round(price * 10, 2)
    elif re.search(r'per\s*buc', pk, re.I): u = 'buc'
    else: n = title + ' ' + re.sub(r'^(plasă|pungă|caserolă|sac|borcan)\s+', '', pk, flags=re.I)
    cat = (x.get('keyfacts') or {}).get('wonCategoryPrimary', '') or ''
    prods[str(pid)] = {'n': n, 'p': p, 'u': u, 'pr': '1', 'c': cat, 'rc': cat,
                       'from': day(x.get('storeStartDate')), 'until': day(x.get('storeEndDate')),
                       'plus': pl_price, 'disc': ((cur.get('discount') or {}).get('discountText') or '')}
json.dump({'store': {'name': 'Lidl (oferte)', 'network': 'LIDL-OFERTE'}, 'fetched': dt.datetime.now(dt.timezone.utc).strftime('%Y-%m-%d %H:%M UTC'),
           'products': prods}, open(out, 'w'), ensure_ascii=False, indent=1)
print(len(prods), 'oferte Lidl')

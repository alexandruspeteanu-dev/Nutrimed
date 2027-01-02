#!/usr/bin/env python3
"""Cititoarele de oferte pentru site-urile magazinelor: din paginile salvate de web_fetch.py scot produsele
în formatul lui tools/scrape/match.py ({'products': {id: {n, p, u, pr, c, rc, from, until, old}}}).
Folosire: web_offers.py <magazin> <dir_pagini> <out.json>

Reguli comune:
- prețul „p” e prețul pentru toată lumea; prețul cu cardul magazinului (Penny Card, Connect...) merge în „plus”
- „until” e data până la care e valabilă oferta; unde site-ul nu o spune, punem azi + 2 zile
  (rularea e zilnică, deci o ofertă care dispare de pe site dispare și la noi în cel mult 2 zile)
- prețuri absurde (0 sau peste 2000 lei) se ignoră"""
import datetime as dt, glob, html as H, json, os, re, sys

TODAY = dt.date.today()
SOON = (TODAY + dt.timedelta(days=2)).isoformat()
MONTHS = {m: i + 1 for i, m in enumerate(['ianuarie', 'februarie', 'martie', 'aprilie', 'mai', 'iunie', 'iulie',
                                          'august', 'septembrie', 'octombrie', 'noiembrie', 'decembrie'])}


def txt(s):
    s = re.sub(r'<(script|style|svg|noscript)[\s\S]*?</\1>', ' ', s)
    return re.sub(r'\s+', ' ', H.unescape(re.sub(r'<[^>]+>', ' ', s))).strip()


def num(s):
    s = (s or '').replace('\xa0', ' ')
    m = re.search(r'(\d{1,4}(?:\.\d{3})*)(?:[,.](\d{1,2}))?', s)
    if not m: return None
    v = float(m.group(1).replace('.', '') + '.' + (m.group(2) or '0'))
    return v if 0 < v <= 2000 else None


def dmy(s):
    """„30.12.2026” / „30/12/2026” / „03/01/2027 21:59:00” → ISO"""
    m = re.search(r'(\d{1,2})[./](\d{1,2})[./](\d{4})', s or '')
    return f'{m.group(3)}-{int(m.group(2)):02d}-{int(m.group(1)):02d}' if m else ''


def pages(d, ext):
    return sorted(glob.glob(os.path.join(d, '*.' + ext)))


def jsons(d):
    for f in pages(d, 'json'):
        try:
            x = json.load(open(f)); yield x['url'], json.loads(x['body'])
        except Exception:
            continue


def add(P, pid, n, p, u='', cat='', frm='', until='', old=None, plus=None):
    if not n or not p: return
    if until and until < TODAY.isoformat(): return          # expirată
    P[str(pid)] = {'n': n.strip(), 'p': round(p, 2), 'u': u, 'pr': '1', 'c': cat, 'rc': cat,
                   'from': frm, 'until': until or SOON, 'old': old, 'plus': plus}


# ---------------- Penny: plăci de produs cu nume, gramaj, valabilitate, preț fără / cu PENNY Card
def penny(d):
    P = {}
    for f in pages(d, 'html'):
        s = open(f, encoding='utf-8').read()
        for t in s.split('data-test="product-tile"')[1:]:
            t = t[:9000]
            slug = re.search(r'data-product-slug="([^"]+)"', t)
            title = re.search(r'data-test="product-title"[^>]*>([^<]+)<', t)
            if not (slug and title): continue
            name = H.unescape(title.group(1))
            name = name.split(' • ')[-1] if ' • ' in name and name.split(' • ')[0].strip() == name.split(' • ')[-1].strip() else name.replace(' • ', ' ')
            info = ' '.join(txt(x) for x in re.findall(r'<li[^>]*>([\s\S]*?)</li>', t)[:2])
            val = re.search(r'data-test="product-price-validity"[\s\S]*?</div></div>', t)
            vs = re.findall(r'\d{2}\.\d{2}\.\d{4}', H.unescape(val.group(0)) if val else '')
            prices = {}
            for lab, v in re.findall(r'price-type-price-label">([^<]+)<[\s\S]*?price-value__main"[^>]*>([^<]+)<', t):
                prices[lab.strip().lower()] = num(H.unescape(v))
            reg = prices.get('preț fără penny card') or next((v for k, v in prices.items() if 'card' not in k), None)
            card = prices.get('preț cu penny card')
            p = reg or card
            if not p: continue
            low = re.search(r'product-price-lowest-price"[^>]*>([^<]+)<', t)
            low = num(H.unescape(low.group(1)).split(':')[-1]) if low else None   # prețul minim din ultimele 30 de zile
            n = name + (' ' + info if info and not re.search(r'\d', name) else '')
            u = 'kg' if re.fullmatch(r'1\s*kg', info.strip(), re.I) else ''
            add(P, slug.group(1), n, p, u, frm=dmy(vs[0]) if vs else '', until=dmy(vs[1]) if len(vs) > 1 else '',
                old=low if low and p < low else None, plus=card if reg and card and card < reg else None)
    return P


# ---------------- Carrefour: carduri cu titlu (include gramajul), preț vechi tăiat și preț nou; perioada în titlul paginii
def ro_range(s):
    """„Oferte valabile in perioada 28 Decembrie - 07 Ianuarie” → (from, until) cu anul potrivit"""
    m = re.search(r'(\d{1,2})\s+([A-Za-zăâîșțĂÂÎȘȚ]+)\s*-\s*(\d{1,2})\s+([A-Za-zăâîșțĂÂÎȘȚ]+)', s or '')
    if not m: return '', ''
    d1, m1, d2, m2 = int(m.group(1)), MONTHS.get(m.group(2).lower()), int(m.group(3)), MONTHS.get(m.group(4).lower())
    if not (m1 and m2): return '', ''
    y2 = TODAY.year + (1 if m2 < TODAY.month - 6 else 0) - (1 if m2 > TODAY.month + 6 else 0)
    y1 = y2 - (1 if m1 > m2 else 0)
    try: return dt.date(y1, m1, d1).isoformat(), dt.date(y2, m2, d2).isoformat()
    except ValueError: return '', ''


def carrefour(d):
    P = {}
    for f in pages(d, 'html'):
        s = open(f, encoding='utf-8').read()
        frm, until = ro_range(txt(re.search(r'<h1[\s\S]*?</h1>', s).group(0)) if re.search(r'<h1[\s\S]*?</h1>', s) else '')
        for m in re.finditer(r'<a href="https://carrefour\.ro/produse/[^"]+"[^>]*class="product_card"[^>]*data-sku="(\d+)"[\s\S]*?</a>', s):
            a = m.group(0)
            t = re.search(r'class="product_title"[^>]*><span>([^<]+)</span>', a)
            if not t: continue
            ps = []
            for w in re.findall(r'class="Price_priceWrapper__[^"]*"[\s\S]*?LEI</span></div>', a):
                parts = re.findall(r'>(\d[\d.]*)<|>(\d{2}) LEI<', w)
                ints = [x[0] for x in parts if x[0]]; dec = [x[1] for x in parts if x[1]]
                if ints and dec: ps.append(float(ints[0].replace('.', '') + '.' + dec[0]))
            if not ps: continue
            new = ps[-1]; old = ps[0] if len(ps) > 1 and ps[0] > new else None
            add(P, m.group(1), H.unescape(t.group(1)), new, cat='bacanie', frm=frm, until=until, old=old)
    return P


# ---------------- Selgros: cardurile de pe prima pagină; ofertă = are interval de valabilitate
def selgros(d):
    P = {}
    for f in pages(d, 'html'):
        s = open(f, encoding='utf-8').read()
        app = os.path.basename(f) != 'p0.html'          # p1 = pagina cu ofertele din aplicația Selgros
        for m in re.finditer(r'<a href="/exploreaza-sortimentul-selgros/product/[^"]+"[^>]*data-product-id="(\d+)"[\s\S]*?</a>', s):
            a = m.group(0); t = txt(a)
            dates = re.findall(r'\d{2}/\d{2}/\d{4}', t)
            if len(dates) < 2: continue                       # fără perioadă: preț obișnuit, nu ofertă
            name = re.search(r'line-clamp-4[^>]*>([^<]+)<', a)
            if not name: continue
            body = t.split('%')[-1] if '%' in t else t
            # prețurile apar ca „42 99 ... 38 99”: ultima pereche înainte de perioadă e prețul de acum
            pre = t[:t.find(dates[0])]
            pairs = re.findall(r'(\d{1,4}) (\d{2})\b', pre)
            if not pairs: continue
            new = float(pairs[-1][0] + '.' + pairs[-1][1]); old = float(pairs[0][0] + '.' + pairs[0][1]) if len(pairs) > 1 else None
            nm = H.unescape(name.group(1))
            u = 'kg' if re.search(r'\bper kg\b', pre, re.I) or re.search(r'\bKG$', nm) else ''
            nm2 = re.sub(r'\s+KG$', '', nm) if u else nm
            if app and old and old > new:                # preț doar cu aplicația: la raft rămâne prețul vechi
                add(P, m.group(1), nm2, old, u, frm=dmy(dates[0]), until=dmy(dates[1]), plus=new)
            elif not app:
                add(P, m.group(1), nm2, new, u, frm=dmy(dates[0]), until=dmy(dates[1]), old=old if old and old > new else None)
    return P


# ---------------- Auchan (VTEX): răspunsurile JSON ale căutării, cu preț, preț de listă și „PriceValidUntil”
FOOD_AUCHAN = re.compile(r'^/(Fructe si legume|Lactate|Carne|Peste|Bacanie|Mezeluri|Ready|Brutarie|Produse congelate|Congelate|Alimente)', re.I)


def auchan(d):
    P = {}
    for url, b in jsons(d):
        ps = ((b.get('data') or {}).get('productSearch') or {}).get('products') if isinstance(b, dict) else None
        for x in ps or []:
            cats = x.get('categories') or []
            if not any(FOOD_AUCHAN.search(c) for c in cats): continue
            it = (x.get('items') or [{}])[0]
            off = ((it.get('sellers') or [{}])[0].get('commertialOffer') or {})
            p, lp = off.get('Price'), off.get('ListPrice')
            if not p or not lp or p >= lp: continue            # doar reduceri reale
            until = (off.get('PriceValidUntil') or '')[:10]
            if until and until > (TODAY + dt.timedelta(days=60)).isoformat(): until = SOON   # „valabil până în 2099” = fără dată
            u = 'kg' if (it.get('measurementUnit') or '').lower() == 'kg' else ''
            add(P, x.get('productId'), x.get('productName', ''), float(p), u, cat=cats[-1], until=until, old=float(lp))
    return P


# ---------------- Mega Image: JSON „GetCategoryProductSearch” al categoriei „Mega Promoția Săptămânii”
def mega(d):
    P = {}
    for url, b in jsons(d):
        if 'CategoryProductSearch' not in url: continue
        for x in (((b.get('data') or {}).get('categoryProductSearch') or {}).get('products') or []):
            fc = ((x.get('firstLevelCategory') or {}).get('code') or '')
            if fc not in ('001', '002', '003', '004', '005', '007', '010'): continue   # doar alimente de gătit
            pr = x.get('price') or {}
            reg = pr.get('value')
            disc = num(pr.get('discountedPriceFormatted') or '')
            promos = x.get('potentialPromotions') or []
            mass = [q for q in promos if (q.get('redemptionLevel') or '').upper() == 'MASS']
            card = [q for q in promos if q not in mass]
            if not reg or not disc or disc >= reg:
                continue                                       # „2 la preț de 1”, CONNECT fără preț afișat etc.: fără preț clar
            q = (mass or promos or [{}])[0]
            frm, until = dmy(q.get('startDate')), dmy(q.get('endDate'))
            vrac = (x.get('manufacturerName') or '').lower() == '(vrac)' or (pr.get('unit') or '').lower().startswith('kilo')
            n = x.get('name', '')
            if mass:
                add(P, x.get('code'), n, disc, 'kg' if vrac else '', cat=fc, frm=frm, until=until, old=reg)
            elif card:
                add(P, x.get('code'), n, reg, 'kg' if vrac else '', cat=fc, frm=frm, until=until, plus=disc)
    return P


# ---------------- Kaufland: JSON-ul window.SSR din fiecare pagină salvată (după „Vezi mai multe” și pe fiecare ciclu)
def kaufland(d):
    P = {}
    def f(x): return float(x.replace('.', '').replace(',', '.')) if x else None
    for fn in pages(d, 'html'):
        s = open(fn, encoding='utf-8').read()
        for m in re.finditer(r'\{"component":"OfferTemplate"', s):
            try: D, _ = json.JSONDecoder().raw_decode(s[m.start():])
            except Exception: continue
            for cyc in (D.get('props') or {}).get('offerData', {}).get('cycles', []):
                for cat in cyc.get('categories', []):
                    for o in cat.get('offers', []):
                        price = f(o.get('formattedPrice')); card = f(o.get('loyaltyFormattedPrice'))
                        reg = price if price is not None else (f(o.get('loyaltyFormattedOldPrice')) if card is not None else None)
                        if not reg: continue
                        unit = (o.get('unit') or '').strip().lower(); sub = (o.get('subtitle') or '').replace('\n', ' ')
                        n = ((o.get('title') or '') + ' ' + sub).strip(); u = ''
                        if re.fullmatch(r'kg|1 kg', unit) and not re.search(r'\d\s*(g|kg)\b', sub, re.I): u = 'kg'
                        elif unit and unit not in n.lower() and unit not in ('buc', 'buc.'): n += ' ' + unit
                        old = f(o.get('formattedOldPrice')) if price is not None else None
                        add(P, o.get('offerId'), n, reg, u, cat=cat.get('displayName', ''), frm=o.get('dateFrom', ''), until=o.get('dateTo', ''),
                            old=old if old and old > reg else None, plus=card if card and card < reg else None)
    # și răspunsurile JSON ale paginii, dacă au aceeași structură
    for url, b in jsons(d):
        if isinstance(b, dict) and 'cycles' in json.dumps(b)[:2000]:
            print('kaufland json cu cicluri:', url[:120])
    return P


def profi(d):
    return {}   # site-ul cere verificare anti-bot: ofertele Profi vin doar din Monitorul Prețurilor


def main():
    store, d, out = sys.argv[1:4]
    P = globals()[store](d)
    json.dump({'store': {'name': store.capitalize() + ' (oferte)', 'network': store.upper() + '-OFERTE'},
               'fetched': dt.datetime.now(dt.timezone.utc).strftime('%Y-%m-%d %H:%M UTC'), 'products': P},
              open(out, 'w'), ensure_ascii=False, indent=1)
    print(store, len(P), 'oferte')
    for k, v in list(P.items())[:5]: print('  ', v['n'], v['p'], v.get('old'), v.get('plus'), v['from'], v['until'])


if __name__ == '__main__':
    main()

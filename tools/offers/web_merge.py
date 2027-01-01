#!/usr/bin/env python3
"""Pune ofertele citite de pe site-urile magazinelor (raw_<magazin>.json din web_offers.py):
  1) în prices.json → offers.<magazin> (planul de mese), prin match.py + to_offers.py, ca la Lidl/Kaufland;
  2) în offers_web.json (păstrat în repo) și, din el, în catalog.json (tab-ul „Listă” și pagina /oferte).
Un magazin care n-a dat nimic azi (site căzut, pagină schimbată) își păstrează ofertele încă valabile de ieri.
Folosire: web_merge.py <dir_cu_raw>"""
import datetime as dt, glob, json, os, re, subprocess, sys

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
T = os.path.join(ROOT, 'tools'); S = os.path.join(T, 'scrape'); O = os.path.join(T, 'offers')
sys.path.insert(0, S)
import match  # noqa: E402
sys.path.insert(0, T)
from catalog import NOT_FOOD  # noqa: E402
from match import pack  # noqa: E402

PJ = os.path.join(ROOT, 'prices.json'); CJ = os.path.join(ROOT, 'catalog.json'); WJ = os.path.join(ROOT, 'offers_web.json')
ING = os.path.join(S, 'ref', 'ing.json')
TODAY = dt.date.today().isoformat()
FROZEN = re.compile(r"congel|frozen|surgel|inghetat", re.I)
CANNED = re.compile(r"conserv|borcan|\bcutie\b|la doza|in saramura|marinat", re.I)
WEB = 8   # steguleț în catalog: rând pus/modificat de o ofertă de pe site


def item(v):
    """rândul de catalog [nume, preț, cantitate, tip, stegulețe, până_la]"""
    n, p = v['n'], v['p']
    if v.get('u') == 'kg': q, t = 1000, 'kg'
    else:
        pk = pack(n)
        q, t = (round(pk[0], 1), pk[1]) if pk and pk[0] > 0 else (1, 'buc')
    c = match.norm(n + ' ' + (v.get('c') or ''))
    # ofertă doar cu cardul magazinului: la raft e prețul obișnuit, deci nu o marcăm „ofertă” în listă
    fl = (0 if v.get('plus') and not v.get('old') else 1) | WEB | (2 if FROZEN.search(c) else 0) | (4 if CANNED.search(c) else 0)
    return [n, p, q, t, fl, v['until']]


def apply_catalog(C, W):
    """scoate ofertele de site aplicate data trecută, apoi pune ofertele valabile din W peste catalog"""
    for key, ch in C.get('chains', {}).items():
        L = []
        for x in ch.get('items', []):
            if len(x) > 4 and (x[4] & WEB):
                if len(x) > 7 and x[6] is not None:          # rând din Monitor modificat: îl readucem cum era
                    L.append([x[0], x[6], x[2], x[3]] + ([x[7]] if x[7] else []))
                continue                                      # rând adăugat de ofertă: dispare
            L.append(x)
        idx = {match.norm(x[0]): i for i, x in enumerate(L)}
        for r in (W.get(key) or []):
            if r[5] < TODAY: continue
            i = idx.get(match.norm(r[0]))
            if i is not None:
                x = L[i]
                if r[1] < x[1]:
                    L[i] = [x[0], r[1], x[2], x[3], (x[4] if len(x) > 4 else 0) | (r[4] & 1) | WEB, r[5], x[1], x[4] if len(x) > 4 else 0]
            else:
                L.append(list(r) + [None, 0]); idx[match.norm(r[0])] = len(L) - 1
        L.sort(key=lambda x: match.norm(x[0]))
        ch['items'] = L
    return C


def main(d):
    W = json.load(open(WJ)) if os.path.exists(WJ) else {}
    for f in sorted(glob.glob(os.path.join(d, 'raw_*.json'))):
        key = re.search(r'raw_(\w+)\.json', f).group(1)
        raw = json.load(open(f))
        n = len(raw.get('products') or {})
        print(key, n, 'oferte citite')
        if n < 3:
            print('  prea puține, păstrez ofertele de ieri pentru', key); continue
        # 1) planul de mese: potrivire cu ingredientele și prices.json → offers.<key>
        m = f'/tmp/m_web_{key}.json'
        try:
            subprocess.run([sys.executable, os.path.join(S, 'match.py'), f, ING, m], check=True, capture_output=True)
            if len(json.load(open(m))['items']) >= 1:
                subprocess.run([sys.executable, os.path.join(O, 'to_offers.py'), PJ, key, m, f], check=True)
        except subprocess.CalledProcessError as e:
            print('  EROARE potrivire', key, (e.stderr or b'')[-300:])
        # 2) Lista și /oferte
        W[key] = [item(v) for v in raw['products'].values() if v.get('until', '') >= TODAY and not NOT_FOOD.search(match.norm(v['n'] + ' ' + (v.get('c') or '')))]
    for k in list(W): W[k] = [r for r in W[k] if r[5] >= TODAY]
    json.dump(W, open(WJ, 'w'), ensure_ascii=False, separators=(',', ':'))
    if os.path.exists(CJ):
        C = apply_catalog(json.load(open(CJ)), W)
        json.dump(C, open(CJ, 'w'), ensure_ascii=False, separators=(',', ':'))
    print('oferte de pe site-uri în catalog:', {k: len(v) for k, v in W.items()})


if __name__ == '__main__':
    main(sys.argv[1])

#!/usr/bin/env python3
"""Actualizare automată a prețurilor (rulată de .github/workflows/update-prices.yml).

  update_prices.py daily  <dir>   – lista zilnică Lidl (PDF) + ofertele Lidl și Kaufland din <dir>
  update_prices.py weekly <dir>   – fișierele din Monitorul Prețurilor (<dir>/*.json, de la mp_scrape.py)

Scrie prices.json din rădăcina repo-ului. Ofertele expirate sunt șterse."""
import datetime as dt, glob, json, os, subprocess, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
T = os.path.join(ROOT, 'tools'); S = os.path.join(T, 'scrape'); O = os.path.join(T, 'offers')
ING = os.path.join(S, 'ref', 'ing.json'); PJ = os.path.join(ROOT, 'prices.json')
today = (dt.datetime.now(dt.timezone.utc) + dt.timedelta(hours=2)).strftime('%Y-%m-%d')
def run(*a): print('$', ' '.join(a), flush=True); return subprocess.run([sys.executable, *a], check=True)
def load(): return json.load(open(PJ, encoding='utf-8'))
def save(P): json.dump(P, open(PJ, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)

# magazin din aplicație -> [fișier principal, fișiere de rezervă (eticheta magazinului)]
WEEKLY = {
    'kaufland': ['kaufland', ('kaufland-otopeni', 'Kaufland Otopeni'), ('kaufland-andronache', 'Kaufland Andronache')],
    'penny': ['penny', ('penny-otopeni', 'Penny Otopeni')],
    'mega': ['mega'],
    'auchan': ['auchan'],
    'selgros': ['selgros', ('selgros-berceni', 'Selgros Berceni')],
    'carrefour': ['5940475006709', ('carrefour-orhideea', 'Carrefour Orhideea'), ('carrefour-colosseum', 'Carrefour Colosseum'), ('carrefour-megamall', 'Carrefour Mega Mall')],
    'profi': ['profi'],
    'lidl': ['4055329000008'],
    'supeco': ['supeco'],
    'metro': ['metro'],
}

def daily(d):
    P = load()
    pdf = os.path.join(d, 'lidl', 'preturiZilniceLidl.pdf')
    if os.path.exists(pdf) and os.path.getsize(pdf) > 10000:
        tmp = os.path.join(T, 'prices.json')
        subprocess.run([sys.executable, 'pricegen.py', pdf, today], cwd=T, check=True)
        b = json.load(open(tmp, encoding='utf-8')); os.remove(tmp)
        if len(b['items']) >= 60:                      # protecție: un PDF stricat nu șterge prețurile
            P['items'].update(b['items']); P['date'] = today
            print('Lidl zilnic:', len(b['items']))
    save(P)
    for key, parser, src in (('lidl', 'lidl_offers.py', os.path.join(d, 'lidl')),
                             ('kaufland', 'kaufland_offers.py', os.path.join(d, 'kaufland', 'overview.html'))):
        if not os.path.exists(src): continue
        raw, m = f'/tmp/{key}_off.json', f'/tmp/m_{key}_off.json'
        try:
            run(os.path.join(O, parser), src, raw); run(os.path.join(S, 'match.py'), raw, ING, m)
            n = len(json.load(open(m))['items'])
            if n >= 5: run(os.path.join(O, 'to_offers.py'), PJ, key, m, raw)
            else: print(key, 'prea puține oferte potrivite, păstrez ce era:', n)
        except subprocess.CalledProcessError as e:
            print('EROARE oferte', key, e)

def weekly(d):
    old = load()
    for key, (pri, *fb) in WEEKLY.items():
        f = os.path.join(d, pri + '.json')
        if not os.path.exists(f): print('lipsește', f); continue
        m = f'/tmp/mw_{pri}.json'; run(os.path.join(S, 'match.py'), f, ING, m)
        B = json.load(open(m))
        if len(B['items']) < 0.6 * len(old['stores'].get(key, {}).get('items', {}) or [1]):
            print(key, 'prea puține potriviri, sar peste:', len(B['items'])); continue
        for tag, name in fb:
            ff = os.path.join(d, tag + '.json')
            if not os.path.exists(ff): continue
            mm = f'/tmp/mw_{tag}.json'; run(os.path.join(S, 'match.py'), ff, ING, mm); M = json.load(open(mm))
            for k, v in M['items'].items():
                if k not in B['items']:
                    v = dict(v); v['st'] = name; v['fd'] = (M.get('fetched') or '')[:10]; B['items'][k] = v
        B['missing'] = [x for x in B.get('missing', []) if x not in B['items']]
        json.dump(B, open(m, 'w'), ensure_ascii=False)
        run(os.path.join(S, 'to_prices.py'), PJ, key, m)
        P = load(); n = P['stores'][key]['items']
        od = old['stores'].get(key, {})
        for k, v in od.get('items', {}).items():
            if k in n: continue
            if v.get('cat'): n[k] = v; continue                            # produsele din catalog rămân
            dd = v.get('d') or od.get('date') or ''                         # un produs care lipsește azi
            try: age = (dt.date.fromisoformat(today) - dt.date.fromisoformat(dd[:10])).days
            except ValueError: age = 999
            if age <= 21: v = dict(v); v['d'] = dd[:10]; n[k] = v            # rămâne cu data lui, max. 3 săptămâni
        save(P)

def prune():
    P = load()
    for k, O_ in (P.get('offers') or {}).items():
        for i in [i for i, o in O_.items() if o.get('until', '9') < today]: del O_[i]
    save(P)

if __name__ == '__main__':
    mode, d = sys.argv[1], sys.argv[2]
    (daily if mode == 'daily' else weekly)(d)
    prune()

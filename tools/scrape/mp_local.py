#!/usr/bin/env python3
"""Prețuri după locație: magazinele fiecărui lanț din București, Ilfov și 6 orașe mari (Monitorul Prețurilor).

Uz: mp_local.py <dir-cu-fișierele-de-referință> <ieșire prices_local.json>

Pentru fiecare lanț, ia produsele potrivite ingredientelor în magazinul de referință (match.py) și cere,
pe localitate, prețurile tuturor magazinelor lanțului pentru aceleași produse (o cerere acoperă tot orașul).
Rezultat: {date, chains:{<magazin>:{national, stores:[{id,n,a,lat,lon,c,f:{ingredient:factor}}]}}}
factor = prețul magazinului / prețul magazinului de referință, pentru același produs.
Lanțurile cu prețuri naționale (Lidl, Kaufland, Penny, Supeco) primesc doar lista de magazine, fără factori.
"""
import json, math, os, subprocess, sys, time, urllib.parse
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import unicodedata  # noqa: E402
from mp_scrape import BASE, NS, get, t  # noqa: E402

HERE = os.path.dirname(os.path.abspath(__file__))
ING = os.path.join(HERE, 'ref', 'ing.json')
# magazin din aplicație -> (rețea în Monitorul Prețurilor, fișierul de referință, prețuri naționale)
CHAINS = {
    'carrefour': ('5940475006709', '5940475006709', False),
    'mega': ('5940475870003', 'mega', False),
    'profi': ('PROFI', 'profi', False),
    'auchan': ('AUCHAN', 'auchan', False),
    'selgros': ('SELGROS', 'selgros', False),
    'metro': (None, 'metro', False),
    'lidl': ('4055329000008', '4055329000008', True),
    'kaufland': ('KAUFLAND', 'kaufland', True),
    'penny': ('PENNY', 'penny', True),
    'supeco': (None, 'supeco', True),
}
# București, Ilfov, toate cele 319 orașe și municipii ale României și comune mari lângă orașe
CITIES = ['bucuresti', 'voluntari', 'otopeni', 'popesti-leordeni', 'chiajna', 'pantelimon', 'bragadiru', 'buftea',
          'chitila', 'magurele', 'mogosoaia', 'corbeanca', 'berceni', 'domnesti', 'jilava', 'dobroesti',
          'alba iulia', 'aiud', 'blaj', 'sebes', 'arad', 'pitesti', 'campulung', 'curtea de arges', 'mioveni',
          'bacau', 'moinesti', 'onesti', 'oradea', 'beius', 'marghita', 'salonta', 'bistrita', 'botosani',
          'dorohoi', 'braila', 'brasov', 'codlea', 'fagaras', 'sacele', 'ghimbav', 'buzau', 'ramnicu sarat',
          'resita', 'caransebes', 'calarasi', 'oltenita', 'cluj-napoca', 'campia turzii', 'dej', 'gherla', 'turda',
          'floresti', 'constanta', 'mangalia', 'medgidia', 'navodari', 'sfantu gheorghe', 'targu secuiesc',
          'targoviste', 'moreni', 'craiova', 'bailesti', 'calafat', 'galati', 'tecuci', 'giurgiu', 'targu jiu',
          'motru', 'miercurea ciuc', 'gheorgheni', 'odorheiu secuiesc', 'toplita', 'deva', 'brad', 'hunedoara',
          'lupeni', 'orastie', 'petrosani', 'vulcan', 'slobozia', 'fetesti', 'urziceni', 'iasi', 'pascani',
          'baia mare', 'sighetu marmatiei', 'drobeta-turnu severin', 'orsova', 'targu mures', 'reghin',
          'sighisoara', 'tarnaveni', 'piatra neamt', 'roman', 'slatina', 'caracal', 'ploiesti', 'campina',
          'satu mare', 'carei', 'zalau', 'sibiu', 'medias', 'suceava', 'campulung moldovenesc', 'falticeni',
          'radauti', 'vatra dornei', 'alexandria', 'rosiorii de vede', 'turnu magurele', 'timisoara', 'lugoj',
          'dumbravita', 'giroc', 'tulcea', 'vaslui', 'barlad', 'husi', 'ramnicu valcea', 'dragasani', 'focsani',
          'adjud', 'borsa', 'cisnadie', 'zarnesti', 'comanesti', 'petrila', 'cugir', 'targu neamt', 'baicoi',
          'bals', 'stefanesti', 'rasnov', 'viseu de sus', 'vicovu de sus', 'cernavoda', 'filiasi', 'breaza',
          'ludus', 'negresti-oas', 'baia sprie', 'buhusi', 'ovidiu', 'simleu silvaniei', 'corabia',
          'gura humorului', 'darmanesti', 'mizil', 'pucioasa', 'bocsa', 'bolintin-vale', 'tandarei', 'zimnicea',
          'gaesti', 'avrig', 'ocna mures', 'santana', 'valenii de munte', 'pecica', 'darabani', 'marasesti',
          'simeria', 'beclean', 'targu lapus', 'comarnic', 'dolhasca', 'sangeorz-bai', 'scornicesti', 'sacueni',
          'sannicolau mare', 'flamanzi', 'targu ocna', 'harlau', 'dabuleni', 'boldesti-scaeni', 'rovinari',
          'nasaud', 'jimbolia', 'urlati', 'videle', 'calan', 'lipova', 'draganesti-olt', 'sovata', 'jibou',
          'alesd', 'targu frumos', 'salcea', 'nehoiu', 'costesti', 'odobesti', 'topoloveni', 'oravita', 'titu',
          'moldova noua', 'babadag', 'covasna', 'murfatlar', 'cajvana', 'sinaia', 'strehaia', 'podu iloaiei',
          'ianca', 'valea lui mihai', 'liteni', 'ineu', 'cristuru secuiesc', 'hateg', 'harsova', 'eforie',
          'otelu rosu', 'iernut', 'tautii-magheraus', 'busteni', 'recas', 'intorsura buzaului', 'seini', 'roznov',
          'huedin', 'techirghiol', 'tasnad', 'mihailesti', 'baraolt', 'somcuta mare', 'bumbesti-jiu',
          'targu carbunesti', 'babeni', 'agnita', 'negresti', 'segarcea', 'calimanesti', 'curtici', 'macin',
          'chisineu-cris', 'budesti', 'ulmeni', 'ungheni', 'panciu', 'turceni', 'murgeni', 'buzias', 'amara',
          'pancota', 'fundulea', 'nadlac', 'talmaciu', 'plopeni', 'siret', 'uricani', 'zlatna', 'faget', 'campeni',
          'vlahita', 'horezu', 'saveni', 'victoria', 'pogoanele', 'fieni', 'cehu silvaniei', 'tismana', 'teius',
          'racari', 'patarlagele', 'dumbraveni', 'sarmasu', 'ardud', 'bicaz', 'piatra-olt', 'lehliu gara',
          'targu bujor', 'livada', 'insuratei', 'frasin', 'saliste', 'brezoi', 'deta', 'anina', 'gataia',
          'ciacova', 'balan', 'miercurea nirajului', 'sebis', 'stei', 'novaci', 'potcoava', 'brosteni', 'geoagiu',
          'vanju mare', 'rupea', 'sangeorgiu de padure', 'salistea de sus', 'slanic', 'milisauti',
          'fierbinti-targ', 'negru voda', 'copsa mica', 'baia de arama', 'isaccea', 'abrud', 'bechet', 'cavnic',
          'balcesti', 'berbesti', 'bucecea', 'predeal', 'slanic moldova', 'ticleni', 'azuga', 'baile herculane',
          'baile olanesti', 'miercurea sibiului', 'ocna sibiului', 'aninoasa', 'dragomiresti', 'ocnele mari',
          'sulina', 'baia de aries', 'faurei', 'cazanesti', 'beresti', 'solca', 'borsec', 'baile govora', 'vascau',
          'nucet', 'baile tusnad']
PAUSE = float(os.environ.get('MP_PAUSE', '0.8'))


def _n(x):
    return unicodedata.normalize('NFKD', x).encode('ascii', 'ignore').decode().lower().replace('-', ' ')


def uat_id(name):
    """UAT-ul orașului: preferă municipiul/orașul cu exact acest nume, nu o comună cu nume asemănător."""
    root = get(BASE + "/GetUATByName?uatname=" + urllib.parse.quote(name))
    found = [(t(u, "Id"), t(u, "Name")) for u in root.iter(NS + "UAT")]
    if not found:
        raise SystemExit("UAT negăsit: " + name)
    want = _n(name)
    for pref in ('municipiul ', 'oras ', ''):
        for i, nm in found:
            first = _n(nm).split(',')[0].strip()
            if first == pref + want or (pref == '' and first.endswith(want)):
                return i, nm
    return found[0]


def matched(ref):
    out = '/tmp/mloc_' + os.path.basename(ref)
    subprocess.run([sys.executable, os.path.join(HERE, 'match.py'), ref, ING, out], check=True, stdout=subprocess.DEVNULL)
    return json.load(open(out))['items']


CAP = 50          # Monitorul Prețurilor întoarce cel mult 50 de magazine pe o cerere
UNIT = None       # unitatea parametrului „buffer” (km sau m), aflată la prima rulare


def km(a, b, c, d):
    r = math.pi / 180
    x = math.sin((c - a) * r / 2); y = math.sin((d - b) * r / 2)
    return 2 * 6371 * math.asin(math.sqrt(x * x + math.cos(a * r) * math.cos(c * r) * y * y))


def parse(root, stores, city, national, refp, pid2ing):
    """Adaugă magazinele din răspuns; întoarce câte magazine a avut răspunsul."""
    n = 0
    for s in root.iter(NS + 'RetailStore'):
        n += 1
        sid = t(s, 'Id'); addr = s.find(NS + 'Addr')
        loc = addr.find(NS + 'Location') if addr is not None else None
        st = stores.setdefault(sid, {'id': sid, 'n': t(s, 'Name'), 'a': t(addr, 'Addrstring') if addr is not None else '',
                                     'lat': t(loc, 'Lat') if loc is not None else '', 'lon': t(loc, 'Lon') if loc is not None else '',
                                     'c': city, 'f': {}})
        if national: continue
        for p in s.iter(NS + 'Product'):
            cp = p.find(NS + 'Catprod'); pid = t(cp, 'Id') if cp is not None else ''
            try: pr = float(t(p, 'Price') or 0)
            except ValueError: pr = 0
            if pid in refp and pr > 0 and refp[pid] > 0:
                f = round(pr / refp[pid], 3)
                if 0.5 < f < 2 and abs(f - 1) > 0.005:
                    for ing in pid2ing[pid]: st['f'][ing] = f
    return n


def q_ll(net, part, lat, lon, rkm):
    buf = rkm if UNIT == 'km' else int(rkm * 1000)
    return get(f"{BASE}/GetStoresForProductsByLatLon?lat={lat:.5f}&lon={lon:.5f}&buffer={buf}&OrderBy=price"
               f"&csvnetworkids={urllib.parse.quote(net)}&csvprodids={','.join(part)}")


def find_unit(net, part):
    """Află dacă „buffer” e în km sau în metri: o cerere în centrul Bucureștiului cu valoarea 3."""
    global UNIT
    lat, lon = 44.4268, 26.1025
    for u, val in (('km', 3), ('m', 3000), ('m?', 20000)):
        try:
            root = get(f"{BASE}/GetStoresForProductsByLatLon?lat={lat}&lon={lon}&buffer={val}&OrderBy=price"
                       f"&csvnetworkids={urllib.parse.quote(net)}&csvprodids={','.join(part)}")
        except BaseException as e:
            print('  test buffer', u, e, flush=True); continue
        ds = []
        for s in root.iter(NS + 'RetailStore'):
            addr = s.find(NS + 'Addr'); loc = addr.find(NS + 'Location') if addr is not None else None
            try: ds.append(km(lat, lon, float(t(loc, 'Lat')), float(t(loc, 'Lon'))))
            except (TypeError, ValueError): pass
        print(f'  test buffer={val}: {len(ds)} magazine, cel mai departe la {max(ds) if ds else 0:.1f} km', flush=True)
        if u == 'm?': continue
        if ds and max(ds) <= 6 and UNIT is None:
            UNIT = u; print('  unitatea buffer:', u, flush=True)
    if UNIT is None:
        UNIT = 'm'; print('  unitatea buffer: nu e clară, folosesc metri', flush=True)


LEAF = 2.5  # km: cererile pe coordonate par limitate la câțiva km, așa că mergem pe pătrate mici


def cover(net, part, lat, lon, half, stores, city, national, refp, pid2ing, depth=0):
    """Acoperă un pătrat (latura 2*half km) cu cereri. Pătratele mai mari de LEAF se împart direct în 4
    (o cerere pe o rază mare întoarce doar magazinele din centru); un pătrat mic care atinge plafonul se împarte și el."""
    q = 0
    if half <= LEAF:
        try:
            root = q_ll(net, part, lat, lon, half * 1.42)
        except BaseException as e:
            print('  eroare zonă', city, e, flush=True); return 0
        time.sleep(PAUSE)
        n = parse(root, stores, city, national, refp, pid2ing); q = 1
        if n < CAP or half <= 0.3 or depth >= 8:
            return q
    dl, dg = half / 2 / 111.0, half / 2 / (111.0 * math.cos(math.radians(lat)))
    for sy in (-1, 1):
        for sx in (-1, 1):
            q += cover(net, part, lat + sy * dl, lon + sx * dg, half / 2, stores, city, national, refp, pid2ing, depth + 1)
    return q


def main(d, outf):
    res = {'date': time.strftime('%Y-%m-%d'), 'source': 'Monitorul Prețurilor (Consiliul Concurenței)', 'chains': {}}
    uats = {}
    sh = os.environ.get('SHARD', '0/1').split('/')
    i, n = int(sh[0]), int(sh[1])
    for c in CITIES[i::n]:
        try:
            uats[c] = uat_id(c)
            print('UAT', c, uats[c], flush=True)
        except BaseException as e:
            print('UAT negăsit', c, e, flush=True)
        time.sleep(PAUSE)
    for key, (net, tag, national) in CHAINS.items():
        ref = os.path.join(d, tag + '.json')
        if not os.path.exists(ref):
            print(key, ': lipsește', ref, flush=True); continue
        R = json.load(open(ref))
        net = net or (R.get('store') or {}).get('network')
        if not net:
            print(key, ': rețea necunoscută', flush=True); continue
        items = matched(ref)
        pid2ing = {}
        for ing, v in items.items():
            if v.get('pid'): pid2ing.setdefault(v['pid'], []).append(ing)
        refp = {pid: R['products'][pid]['p'] for pid in pid2ing if pid in R['products']}
        # la lanțurile naționale ne trebuie doar magazinele: produse obișnuite, ca să apară toate magazinele
        pids = sorted(refp) if not national else sorted(refp)[:80]
        if UNIT is None: find_unit(net, pids[:80])
        stores = {}
        for city, (uat, uname) in uats.items():
            for k in range(0, len(pids), 150):
                part = pids[k:k + 150]
                q = (f"{BASE}/GetStoresForProductsByUat?uatId={uat}&OrderBy=price"
                     f"&csvnetworkids={urllib.parse.quote(net)}&csvprodids={','.join(part)}")
                try:
                    root = get(q)
                except BaseException as e:
                    print('  eroare', key, city, e, flush=True); break
                got = parse(root, stores, city, national, refp, pid2ing)
                time.sleep(PAUSE)
                if got >= CAP:
                    # plafonul de 50: acoperim orașul pe zone, după întinderea magazinelor găsite (+5 km)
                    pts = [(float(s['lat']), float(s['lon'])) for s in stores.values() if s['c'] == city and s['lat'] and s['lon']]
                    if pts:
                        la0, la1 = min(p[0] for p in pts), max(p[0] for p in pts)
                        lo0, lo1 = min(p[1] for p in pts), max(p[1] for p in pts)
                        cl, cg = (la0 + la1) / 2, (lo0 + lo1) / 2
                        half = max((la1 - la0) * 111.0, (lo1 - lo0) * 111.0 * math.cos(math.radians(cl))) / 2 + 5
                        nq = cover(net, part, cl, cg, half, stores, city, national, refp, pid2ing)
                        print(f'  {key} {city}: plafon atins, {nq} cereri pe zone', flush=True)
            print(f"  {key} {city}: {sum(1 for s in stores.values() if s['c'] == city)} magazine", flush=True)
        L = [s for s in stores.values() if s['lat'] and s['lon']]
        if L:
            res['chains'][key] = {'national': national, 'stores': L}
        print(key, ':', len(L), 'magazine cu coordonate', flush=True)
    json.dump(res, open(outf, 'w'), ensure_ascii=False, separators=(',', ':'))
    print('scris', outf, os.path.getsize(outf), 'octeți')


def merge(outf, parts):
    """Unește rezultatele rulărilor pe bucăți (SHARD) într-un singur prices_local.json."""
    res = None
    for f in parts:
        try: P = json.load(open(f))
        except Exception as e: print('sar peste', f, e); continue
        if res is None: res = {k: v for k, v in P.items() if k != 'chains'}; res['chains'] = {}
        for key, C in P.get('chains', {}).items():
            R = res['chains'].setdefault(key, {'national': C.get('national'), 'stores': []})
            seen = {s['id'] for s in R['stores']}
            R['stores'] += [s for s in C['stores'] if s['id'] not in seen]
    if res:
        json.dump(res, open(outf, 'w'), ensure_ascii=False, separators=(',', ':'))
        print('unit:', {k: len(v['stores']) for k, v in res['chains'].items()})


if __name__ == '__main__':
    if sys.argv[1] == 'merge': merge(sys.argv[2], sys.argv[3:])
    else: main(sys.argv[1], sys.argv[2])

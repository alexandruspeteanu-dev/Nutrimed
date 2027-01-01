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
          'chitila', 'magurele', 'mogosoaia|ilfov', 'corbeanca|ilfov', 'berceni|ilfov', 'domnesti|ilfov', 'jilava|ilfov', 'dobroesti|ilfov',
          'alba iulia', 'aiud', 'blaj', 'sebes', 'arad', 'pitesti', 'campulung', 'curtea de arges', 'mioveni',
          'bacau', 'moinesti', 'onesti', 'oradea', 'beius', 'marghita', 'salonta', 'bistrita', 'botosani',
          'dorohoi', 'braila', 'brasov', 'codlea', 'fagaras', 'sacele', 'ghimbav', 'buzau', 'ramnicu sarat',
          'resita', 'caransebes', 'calarasi', 'oltenita', 'cluj-napoca', 'campia turzii', 'dej', 'gherla', 'turda',
          'floresti|cluj', 'constanta', 'mangalia', 'medgidia', 'navodari', 'sfantu gheorghe', 'targu secuiesc',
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
# comune din jurul orașelor, unde sunt multe supermarketuri (nume|județ, ca să nu le confundăm cu altele la fel)
COMMUNES = {
    'ilfov': ['afumati', 'balotesti', 'branesti', 'cernica', 'ciolpani', 'ciorogarla', 'clinceni', 'cornetu',
              'dascalu', 'darasti-ilfov', 'dragomiresti-vale', 'ganeasa', 'glina', 'gradistea', 'gruiu',
              'moara vlasiei', 'nuci', 'peris', 'petrachioaia', '1 decembrie', 'snagov', 'stefanestii de jos',
              'tunari', 'vidra'],
    'cluj': ['baciu', 'apahida', 'feleacu', 'gilau', 'chinteni', 'jucu', 'aiton'],
    'timis': ['dumbravita', 'giroc', 'mosnita noua', 'ghiroda', 'sanmihaiu roman', 'sacalaz', 'remetea mare',
              'sanandrei', 'dudestii noi', 'utvin'],
    'iasi': ['miroslava', 'valea lupului', 'tomesti', 'ciurea', 'barnova', 'holboca', 'rediu', 'aroneanu', 'letcani'],
    'brasov': ['sanpetru', 'harman', 'tarlungeni', 'cristian', 'bod', 'halchiu', 'feldioara', 'prejmer'],
    'constanta': ['valu lui traian', 'cumpana', 'agigea', 'mihail kogalniceanu', 'lumina', 'tuzla', 'corbu',
                  '23 august', 'limanu', 'costinesti'],
    'sibiu': ['selimbar', 'sura mica', 'sura mare', 'cristian', 'poplaca', 'rasinari'],
    'bihor': ['sanmartin', 'osorhei', 'paleu', 'nojorid', 'biharia', 'santandrei', 'bors'],
    'arad': ['vladimirescu', 'zimandu nou', 'fantanele', 'livada', 'sagu'],
    'dolj': ['isalnita', 'pielesti', 'malu mare', 'carcea', 'podari', 'simnicu de sus', 'bucovat', 'ghercesti'],
    'arges': ['bradu', 'maracineni', 'bascov', 'albota', 'babana', 'merisani'],
    'prahova': ['blejoi', 'barcanesti', 'paulesti', 'targsoru vechi', 'brazi', 'bucov', 'aricestii rahtivani',
                'berceni', 'valea calugareasca', 'filipestii de padure'],
    'bacau': ['margineni', 'hemeius', 'magura', 'nicolae balcescu', 'letea veche'],
    'suceava': ['ipotesti', 'scheia', 'patrauti', 'moara', 'bosanci'],
    'galati': ['sendreni', 'vanatori', 'smardan', 'schela'],
    'braila': ['chiscani', 'vadeni', 'cazasu', 'baraganul'],
    'mures': ['sancraiu de mures', 'sangeorgiu de mures', 'corunca', 'livezeni', 'cristesti', 'ernei'],
    'maramures': ['recea', 'grosi', 'satulung', 'mocira'],
    'satu mare': ['vetis', 'botiz', 'odoreu'],
    'buzau': ['vernesti', 'maracineni', 'tintesti', 'merei'],
    'alba': ['ciugud', 'santimbru', 'galda de jos'],
    'hunedoara': ['harau', 'santamaria-orlea'],
    'valcea': ['budesti', 'vladesti', 'bujoreni', 'mihaesti'],
    'dambovita': ['razvad', 'ulmi', 'dragomiresti', 'sotanga', 'branesti'],
    'vrancea': ['campineanca', 'golesti', 'carligele'],
    'neamt': ['dumbrava rosie', 'savinesti', 'alexandru cel bun', 'girov'],
    'botosani': ['curtesti', 'rachiti', 'mihai eminescu'],
    'salaj': ['mirsid', 'crasna'],
    'bistrita-nasaud': ['livezile', 'unirea', 'sieu-magherus'],
    'olt': ['slatioara', 'valea mare'],
    'gorj': ['dragutesti', 'balesti'],
    'mehedinti': ['simian', 'breznita-ocol'],
    'teleorman': ['nanov'],
    'giurgiu': ['ghimpati', 'bolintin-deal', 'ogrezeni'],
    'calarasi': ['cuza voda', 'modelu'],
    'ialomita': ['amara', 'grivita'],
    'tulcea': ['mahmudia', 'nufaru'],
    'vaslui': ['lipovat', 'muntenii de jos'],
    'covasna': ['ilieni', 'chichis'],
    'harghita': ['ciumani', 'suseni'],
    'caras-severin': ['valiug', 'goruia'],
}
CITIES += [c + '|' + j for j, L in COMMUNES.items() for c in L]
PAUSE = float(os.environ.get('MP_PAUSE', '0.8'))


def _n(x):
    return unicodedata.normalize('NFKD', x).encode('ascii', 'ignore').decode().lower().replace('-', ' ')


def uat_id(name):
    """UAT-ul localității: preferă municipiul/orașul cu exact acest nume, nu o comună cu nume asemănător.
    „nume|județ” alege comuna (sau orașul) din județul dat, pentru nume care apar în mai multe județe."""
    name, _, county = name.partition('|')
    root = get(BASE + "/GetUATByName?uatname=" + urllib.parse.quote(name))
    found = [(t(u, "Id"), t(u, "Name")) for u in root.iter(NS + "UAT")]
    if not found:
        raise SystemExit("UAT negăsit: " + name)
    want = _n(name)
    if county:
        cw = _n(county)
        for pref in ('municipiul ', 'oras ', 'comuna ', ''):
            for i, nm in found:
                parts = [x.strip() for x in _n(nm).split(',')]
                if parts[0] == pref + want and len(parts) > 1 and cw in parts[-1]:
                    return i, nm
        raise SystemExit("UAT negăsit în județ: " + name + ', ' + county)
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


def fix_ll(lat, lon):
    """Coordonatele din sursă: unele magazine au lat/lon inversate, altele sunt în afara țării.
    Întoarce (lat, lon) ca text, sau ('', '') dacă nu sunt în România."""
    try: la, lo = float(lat), float(lon)
    except (TypeError, ValueError): return '', ''
    if 20 <= la <= 30.5 and 43.5 <= lo <= 48.5: la, lo = lo, la
    if 43.5 <= la <= 48.5 and 20 <= lo <= 30.5: return str(la), str(lo)
    return '', ''


def parse(root, stores, city, national, refp, pid2ing):
    """Adaugă magazinele din răspuns; întoarce câte magazine a avut răspunsul."""
    n = 0
    for s in root.iter(NS + 'RetailStore'):
        n += 1
        sid = t(s, 'Id'); addr = s.find(NS + 'Addr')
        loc = addr.find(NS + 'Location') if addr is not None else None
        la, lo = fix_ll(t(loc, 'Lat'), t(loc, 'Lon')) if loc is not None else ('', '')
        st = stores.setdefault(sid, {'id': sid, 'n': t(s, 'Name'), 'a': t(addr, 'Addrstring') if addr is not None else '',
                                     'lat': la, 'lon': lo, 'c': city, 'f': {}})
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
               f"&csvnetworkids={urllib.parse.quote(net)}&csvprodids={','.join(part)}", tries=2)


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


def zone(pts):
    """Pătratul de acoperit în jurul magazinelor găsite: centrul pe mediană, fără magazinele aflate la peste 40 km
    (coordonate greșite în sursă), latura cel mult 2×30 km. Un singur magazin greșit făcea pătratul de sute de km
    și toate cererile se duceau pe câmp."""
    ml = sorted(p[0] for p in pts)[len(pts) // 2]; mg = sorted(p[1] for p in pts)[len(pts) // 2]
    k = 111.0 * math.cos(math.radians(ml))
    near = [p for p in pts if math.hypot((p[0] - ml) * 111.0, (p[1] - mg) * k) <= 40] or [(ml, mg)]
    la0, la1 = min(p[0] for p in near), max(p[0] for p in near)
    lo0, lo1 = min(p[1] for p in near), max(p[1] for p in near)
    cl, cg = (la0 + la1) / 2, (lo0 + lo1) / 2
    half = max((la1 - la0) * 111.0, (lo1 - lo0) * k) / 2 + 5
    return cl, cg, min(half, 30.0)


def cover(net, part, lat, lon, half, stores, city, national, refp, pid2ing, depth=0, tiles=None):
    """Acoperă un pătrat (latura 2*half km) cu cereri. Pătratele mai mari de LEAF se împart direct în 4
    (o cerere pe o rază mare întoarce doar magazinele din centru); un pătrat mic care atinge plafonul se împarte și el.
    tiles (listă): primește pătratele mici în care au apărut magazine, ca restul produselor să se ceară doar acolo."""
    q = 0
    if late(): return 0
    if half <= LEAF:
        try:
            root = q_ll(net, part, lat, lon, half * 1.42)
        except BaseException as e:
            ERR[0] += 1
            if ERR[0] <= 5: print('  eroare zonă', city, e, flush=True)
            return 1
        time.sleep(PAUSE)
        n = parse(root, stores, city, national, refp, pid2ing); q = 1
        if n < CAP or half <= 0.3 or depth >= 8:
            if n and tiles is not None: tiles.append((lat, lon, half))
            return q
    dl, dg = half / 2 / 111.0, half / 2 / (111.0 * math.cos(math.radians(lat)))
    for sy in (-1, 1):
        for sx in (-1, 1):
            q += cover(net, part, lat + sy * dl, lon + sx * dg, half / 2, stores, city, national, refp, pid2ing, depth + 1, tiles)
    return q


T0 = time.time()
ERR = [0]
MINUTES = float(os.environ.get('MP_MINUTES', '160'))  # după atâtea minute se oprește și scrie ce a găsit


def late():
    return time.time() - T0 > MINUTES * 60


def main(d, outf):
    res = {'date': time.strftime('%Y-%m-%d'), 'source': 'Monitorul Prețurilor (Consiliul Concurenței)', 'chains': {}}
    sh = os.environ.get('SHARD', '0/1').split('/')
    i, n = int(sh[0]), int(sh[1])
    # munca se împarte pe perechi (localitate, lanț): Bucureștiul (cel mai greu) ajunge pe joburi diferite pentru fiecare lanț
    work = [(c, k) for c in CITIES for k in CHAINS]
    mine = work[i::n]
    uats = {}
    for c in dict.fromkeys(c for c, _ in mine):
        try:
            uats[c] = uat_id(c)
            print('UAT', c, uats[c], flush=True)
        except BaseException as e:
            print('UAT negăsit', c, e, flush=True)
        time.sleep(PAUSE)
    for key, (net, tag, national) in CHAINS.items():
        cities = [c for c, k in mine if k == key and c in uats]
        if not cities: continue
        if late(): print('timp expirat, mă opresc la', key, flush=True); break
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
        for city in cities:
            uat, uname = uats[city]
            tiles = None
            for k in range(0, len(pids), 150):
                if late(): break
                part = pids[k:k + 150]
                if tiles is not None:
                    # orașul a fost acoperit pe zone: prețurile se cer doar în pătratele cu magazine
                    for (la, lo, hf) in tiles:
                        if late(): break
                        try: parse(q_ll(net, part, la, lo, hf * 1.42), stores, city, national, refp, pid2ing)
                        except BaseException as e:
                            ERR[0] += 1
                            if ERR[0] <= 5: print('  eroare zonă', city, e, flush=True)
                        time.sleep(PAUSE)
                    continue
                q = (f"{BASE}/GetStoresForProductsByUat?uatId={uat}&OrderBy=price"
                     f"&csvnetworkids={urllib.parse.quote(net)}&csvprodids={','.join(part)}")
                try:
                    root = get(q)
                except BaseException as e:
                    print('  eroare', key, city, e, flush=True); break
                got = parse(root, stores, city, national, refp, pid2ing)
                time.sleep(PAUSE)
                if got >= CAP:
                    # plafonul de 50: întâi găsim magazinele pe zone, cu puține produse (cereri ușoare, mai rapide),
                    # apoi cerem prețurile tuturor produselor doar în zonele cu magazine
                    pts = [(float(s['lat']), float(s['lon'])) for s in stores.values() if s['c'] == city and s['lat'] and s['lon']]
                    if pts:
                        cl, cg, half = zone(pts)
                        tiles, e0 = [], ERR[0]
                        nq = cover(net, pids[:20], cl, cg, half, stores, city, True, refp, pid2ing, tiles=tiles)
                        print(f'  {key} {city}: plafon atins, {nq} cereri pe zone, {len(tiles)} zone cu magazine, {ERR[0] - e0} erori', flush=True)
                        if not national:
                            for (la, lo, hf) in tiles:
                                if late(): break
                                try: parse(q_ll(net, part, la, lo, hf * 1.42), stores, city, national, refp, pid2ing)
                                except BaseException as e: ERR[0] += 1
                                time.sleep(PAUSE)
            print(f"  {key} {city}: {sum(1 for s in stores.values() if s['c'] == city)} magazine", flush=True)
        L = [s for s in stores.values() if s['lat'] and s['lon']]
        if L:
            res['chains'][key] = {'national': national, 'stores': L}
        print(key, ':', len(L), 'magazine cu coordonate', flush=True)
        # scrie după fiecare lanț, ca un job oprit la jumătate să nu piardă tot
        json.dump(res, open(outf, 'w'), ensure_ascii=False, separators=(',', ':'))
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
            for s in C['stores']:
                s['lat'], s['lon'] = fix_ll(s.get('lat'), s.get('lon'))
            R['stores'] += [s for s in C['stores'] if s['id'] not in seen and s['lat']]
    if res:
        json.dump(res, open(outf, 'w'), ensure_ascii=False, separators=(',', ':'))
        print('unit:', {k: len(v['stores']) for k, v in res['chains'].items()})


if __name__ == '__main__':
    if sys.argv[1] == 'merge': merge(sys.argv[2], sys.argv[3:])
    else: main(sys.argv[1], sys.argv[2])

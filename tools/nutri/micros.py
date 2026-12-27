"""Calculează vitaminele și mineralele pe porție pentru rețetele publicate și le scrie în tools/seo/micros.json.
Folosește tabelul Ciqual 2020 (ANSES, Licence Ouverte), aflat pe ramura prices-data la nutri/ciqual_2020_en.csv.
  git show origin/prices-data:nutri/ciqual_2020_en.csv > /tmp/ciqual.csv
  python3 tools/nutri/micros.py /tmp/ciqual.csv omavocaprese [alt_id ...]
Doar rețetele date ca argument sunt (re)calculate; restul din micros.json rămân cum sunt."""
import csv, json, os, sys
R = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
cr = {x['alim_code']: x for x in csv.DictReader(open(sys.argv[1], encoding='utf-8'))}
res = json.load(open(os.path.join(R, 'tools/nutri/rezultat.json'), encoding='utf-8'))
rec = json.load(open(os.path.join(R, 'tools/seo/recipes_data.json'), encoding='utf-8'))['recipes']
out_p = os.path.join(R, 'tools/seo/micros.json')
out = json.load(open(out_p, encoding='utf-8')) if os.path.exists(out_p) else {}
# ingrediente cu macro din USDA: codul Ciqual de folosit pentru vitamine și minerale
CIQ = {'rucola': '20217'}
# grame la bucată, unde unitatea e "buc"
BUC = {'oua': 50, 'avocado': 140}
F = {'ca': 'Calcium (mg/100g)', 'fe': 'Iron (mg/100g)', 'mg': 'Magnesium (mg/100g)', 'k': 'Potassium (mg/100g)', 'zn': 'Zinc (mg/100g)',
     'se': 'Selenium (µg/100g)', 'ret': 'Retinol (µg/100g)', 'bc': 'Beta-carotene (µg/100g)', 'd': 'Vitamin D (µg/100g)', 'e': 'Vitamin E (mg/100g)',
     'k1': 'Vitamin K1 (µg/100g)', 'c': 'Vitamin C (mg/100g)', 'b2': 'Vitamin B2 or Riboflavin (mg/100g)', 'b6': 'Vitamin B6 (mg/100g)',
     'b9': 'Vitamin B9 or Folate (µg/100g)', 'b12': 'Vitamin B12 (µg/100g)', 'na': 'Sodium (mg/100g)', 'sf': 'FA saturated (g/100g)',
     'su': 'Sugars (g/100g)', 'fi': 'Fibres (g/100g)'}
def num(v):
    v = (v or '').strip().replace(',', '.')
    if v in ('', '-'): return None
    if v.startswith('traces'): return 0.0
    if v.startswith('<'): return float(v[1:].strip()) / 2
    return float(v)
for rid in sys.argv[2:]:
    r = rec[rid]; t = {k: 0.0 for k in F}; miss = set()
    for i in r['ing']:
        code = CIQ.get(i['id']) or (res[i['id']]['code'] if res.get(i['id'], {}).get('src') == 'Ciqual' else None)
        if not code: miss.add(i['name']); continue
        g = i['q'] * BUC[i['id']] if i['u'] == 'buc' else i['q'] * (1.05 if i['id'] == 'balsamic' else 0.92 if i['id'] == 'ulei' else 1)
        for k, col in F.items():
            v = num(cr[code][col])
            if v is None:
                if k in ('ret', 'b12', 'd', 'se', 'e') and i['id'] in ('balsamic', 'ulei', 'rucola', 'rosiicherry'): continue
                v = 0.0
            t[k] += v * g / 100
    t['va'] = t.pop('ret') + t.pop('bc') / 6
    out[rid] = {k: round(v, 2) for k, v in t.items()}
    if miss: out[rid]['partial'] = sorted(miss)
    print(rid, out[rid])
json.dump(out, open(out_p, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)

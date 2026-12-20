import csv,json,sys,importlib
sys.path.insert(0,'/tmp/nmap'); import map as mm
cr=list(csv.DictReader(open('/tmp/nu/nutri/ciqual_2020_en.csv')))
ur=list(csv.DictReader(open('/tmp/nu/nutri/usda_sr_legacy.csv')))
def num(v):
    v=(v or '').strip().replace(',','.')
    if v in ('','-','nan'):return None
    if v.startswith('traces'):return 0.0
    if v.startswith('<'):
        try:return float(v[1:].strip())/2
        except:return None
    try:return float(v)
    except:return None
K='Energy, Regulation EU No 1169/2011 (kcal/100g)'
def cand(rows,key,q):
    ql=q.lower()
    c=[x for x in rows if x[key].lower().startswith(ql)]
    if not c: c=[x for x in rows if all(w in x[key].lower() for w in ql.replace(',',' ').split())]
    c.sort(key=lambda x:len(x[key])); return c
def get(src,q):
    if src=='c':
        for x in cand(cr,'alim_nom_eng',q):
            d=dict(src='Ciqual',code=x['alim_code'],name=x['alim_nom_eng'],k=num(x[K]),p=num(x['Protein (g/100g)']),c=num(x['Carbohydrate (g/100g)']),f=num(x['Fat (g/100g)']),
               fi=num(x['Fibres (g/100g)']),su=num(x['Sugars (g/100g)']),na=num(x['Sodium (mg/100g)']),sf=num(x['FA saturated (g/100g)']))
            if None not in (d['k'],d['p'],d['c'],d['f']): return d
    else:
        for x in cand(ur,'description',q):
            fi=num(x['fiber']) or 0.0
            d=dict(src='USDA',code=x['fdc_id'],name=x['description'],k=num(x['kcal']),p=num(x['prot']),c=None if num(x['carb']) is None else round(max(0,num(x['carb'])-fi),2),
               f=num(x['fat']),fi=fi,su=num(x['sugar']),na=num(x['na']),sf=num(x['sfa']))
            if None not in (d['k'],d['p'],d['c'],d['f']): return d
    return None
out={};miss=[]
for k,qs in mm.M.items():
    d=None
    for s,q in qs:
        d=get(s,q)
        if d:break
    if not d: miss.append(k);continue
    out[k]=d
json.dump(out,open('/tmp/nmap/res.json','w'),ensure_ascii=False,indent=0)
print('gasite',len(out),'lipsa',len(miss),miss)

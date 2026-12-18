#!/usr/bin/env python3
"""Generează prices.json din lista zilnică de prețuri Lidl (PDF). Folosire: python3 pricegen.py lista.pdf [DATA]"""
import json,re,subprocess,sys,unicodedata,os
from mapping import M
here=os.path.dirname(os.path.abspath(__file__))
pdf=sys.argv[1]; date=sys.argv[2] if len(sys.argv)>2 else ''
txt=subprocess.run(['pdftotext','-layout',pdf,'-'],capture_output=True,text=True).stdout
rows=[]
for ln in txt.splitlines():
    m=re.match(r'^(.*?)\s{2,}(\S.*?)\s{2,}(.*?)\s{2,}([\d.,]+)\s*$',ln.strip())
    if m: n,g,c,p=m.groups(); rows.append((n.strip(),g.strip(),c.strip(),float(p.replace(',','.'))))
by={}
for r in rows: by.setdefault(r[0],r)
# unitati si preturi din catalog (cele din aplicatie, pentru comparatie): citite din src/new_block.js
sd=os.path.join(here,'src') if os.path.isdir(os.path.join(here,'src')) else os.path.join(here,'..','src')
nb=open(os.path.join(sd,'new_block.js'),encoding='utf-8').read()+open(os.path.join(sd,'ingredients_more.js'),encoding='utf-8').read()+open(os.path.join(sd,'ingredients_cuis.js'),encoding='utf-8').read()
cur={a:(u,float(p),s) for a,u,p,s in re.findall(r"I\('([a-z0-9]+)','[^']+','([a-z]+)',([\d.]+),'[^']*',[A-Z]+,'([a-z]+)'",nb)}
out={'date':date,'source':'Lista zilnică de prețuri Lidl România','items':{}}
for i,(name,pk,app) in M.items():
    r=by.get(name) or next((v for k,v in by.items() if k.startswith(name)),None)
    if not r: print('LIPSĂ',i,name); continue
    u,pc,sc=cur[i]; price=r[3]
    if pk: price=price/(pk/1000.0) if u in('g','ml') else price/pk
    price=round(price,2)
    src='l'
    if sc.startswith('c') and pc<price: price,src=pc,'c'      # oferta din catalog e mai mică
    nm=r[0].lstrip('- ').strip()
    d={'p':price,'src':src,'lbl':nm+(' '+r[1] if r[1] not in('per kg',) and r[1] not in nm else '')}
    if app: d['pack']=app
    out['items'][i]=d
json.dump(out,open(os.path.join(here,'prices.json'),'w',encoding='utf-8'),ensure_ascii=False,indent=1)
print(len(out['items']),'prețuri scrise')

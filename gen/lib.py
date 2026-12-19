# Bibliotecă pentru generarea de ingrediente și rețete în loturi.
import json,os,re,glob,itertools
ROOT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..')
SRC=ROOT+'/src/'
CAT={'LF':'LF','LO':'LO','CP':'CP','CM':'CM'}

def known_ings():
    d={}
    for f in glob.glob(SRC+'*.js'):
        t=open(f,encoding='utf-8').read()
        for m in re.finditer(r"I\('([a-z0-9]+)','([^']*)','(g|ml|buc)',([\d.]+),'([^']*)',(\w+),'(\w+)',([\d.]+),([\d.]+),([\d.]+)\)",t):
            d[m.group(1)]=dict(n=m.group(2),u=m.group(3),p=float(m.group(4)),f=m.group(5).split(),k=float(m.group(8)),pr=float(m.group(9)),cb=float(m.group(10)))
    return d

def known_recipes(skip=None):
    out=[]
    for f in sorted(glob.glob(SRC+'recipes_*.js')):
        if skip and os.path.basename(f)==skip:continue
        t=open(f,encoding='utf-8').read()
        for m in re.finditer(r"\br\('([a-z0-9]+)','([^']*)','([a-z]+)',(\d+),'([^']*)'",t):
            out.append(dict(id=m.group(1),name=m.group(2),meals=m.group(3),ing=[x.split(':')[0] for x in m.group(5).split(',')]))
    return out

def emit_ingredients(batch,NEW):
    """NEW: (id,ro,pt,en,unit,price,flags,cat,kcal,prot,carb,pack,shelf,frz,[na,sf,fi,su])"""
    js=['/* Ingrediente noi (prețuri estimate) — generat de gen/lib.py */']
    PT={};EN={}
    for (i,ro,pt,en,u,p,fl,cat,k,pr,cb,pk,zl,fr,nut) in NEW:
        js.append("I('%s','%s','%s',%s,'%s',%s,'e',%s,%s,%s);"%(i,ro,u,p,fl,cat,k,pr,cb))
        js.append("PK_MORE.%s=[%s,%s%s];NUT.%s=[%s];"%(i,pk,zl,',1' if fr else '',i,','.join(str(x) for x in nut)))
        PT[ro]=pt;EN[ro]=en
    open(SRC+'recipes_gen_%s.js'%batch,'w',encoding='utf-8').write('\n'.join(js)+'\n')
    write_i18n(batch,PT,EN)

def write_i18n(batch,PT,EN):
    out='(function(){\nvar P=%s;\nvar E=%s;\nObject.keys(P).forEach(function(k){if(typeof PT_DATA!==\'undefined\')PT_DATA[k]=P[k];if(typeof EN_DATA!==\'undefined\')EN_DATA[k]=E[k];});\n})();\n'%(json.dumps(PT,ensure_ascii=False,indent=0),json.dumps(EN,ensure_ascii=False,indent=0))
    open(SRC+'i18n_gen_%s.js'%batch,'w',encoding='utf-8').write(out)

def emit_recipes(batch,R,min_k=250,max_k=700,min_p=8,meal='b'):
    """R: (id, (ro,pt,en), minute, cuisină, 'ing:q,...', [(ro,pt,en),...], meals?) """
    ING=known_ings()
    for f in glob.glob(SRC+'recipes_gen_*.js'):
        pass
    ex=known_recipes(skip='recipes_gen_%s.js'%batch)
    exnames={x['name'].lower() for x in ex}
    exids={x['id'] for x in ex}
    problems=[];js=['/* Rețete generate (lot %s) — gen/lib.py */'%batch];PT={};EN={}
    seen_ids=set();seen_names=set();sets=[]
    for rec in R:
        rid,names,mn,cu,ing,steps=rec[:6];meals=rec[6] if len(rec)>6 else meal
        if rid in seen_ids or rid in exids:problems.append('id dublu '+rid)
        seen_ids.add(rid)
        if names[0].lower() in exnames or names[0].lower() in seen_names:problems.append('nume dublu '+names[0])
        seen_names.add(names[0].lower())
        k=p=cb=0;ids=[]
        for part in ing.split(','):
            a,q=part.split(':');q=float(q)
            if a not in ING:problems.append('%s: ingredient necunoscut %s'%(rid,a));continue
            g=ING[a];f=q if g['u']=='buc' else q/100
            k+=f*g['k'];p+=f*g['pr'];cb+=f*g['cb'];ids.append(a)
        if not(min_k<=k<=max_k):problems.append('%s: kcal %d în afara %d-%d'%(rid,k,min_k,max_k))
        if p<min_p:problems.append('%s: proteine %.0f g prea puține'%(rid,p))
        if len(steps)<3:problems.append('%s: sub 3 pași'%rid)
        for s in steps:
            if '|' in s[0] or "'" in s[0] or any(("'" in x) for x in names[:1]):problems.append('%s: caracter interzis'%rid)
        main=set(ids)-{'ulei','usturoi','ceapa','lamaie','paine','paineint'}
        for (oid,oset) in sets:
            if main and len(main&oset)/len(main|oset)>=0.8:problems.append('%s ~ %s: ingrediente aproape identice'%(rid,oid))
        sets.append((rid,main))
        for e in ex:
            if e['meals']==meals or meals in e['meals']:
                es=set(e['ing'])-{'ulei','usturoi','ceapa','lamaie','paine','paineint'}
                if main and es and len(main&es)/len(main|es)>=0.85:problems.append('%s ~ existent %s: aproape identice'%(rid,e['id']));break
        js.append("r('%s','%s','%s',%s,'%s','%s');"%(rid,names[0],meals,mn,ing,'|'.join(s[0] for s in steps)))
        js.append("CU.%s='%s';"%(rid,cu))
        PT[names[0]]=names[1];EN[names[0]]=names[2]
        for s in steps:PT[s[0]]=s[1];EN[s[0]]=s[2]
    open(SRC+'recipes_gen_%s.js'%batch,'w',encoding='utf-8').write('\n'.join(js)+'\n')
    write_i18n(batch,PT,EN)
    print('lot',batch,len(R),'rețete;',len(problems),'probleme')
    for x in problems:print('  !',x)
    return problems

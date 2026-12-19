import sys,os,glob,re;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from lib import *
ING=known_ings();bad=0
src={}
for f in sorted(glob.glob(SRC+'recipes_*.js')):
    t=open(f,encoding='utf-8').read()
    for m in re.finditer(r"\br\('([a-z0-9]+)','([^']*)','([a-z]+)',(\d+),'([^']*)'",t):
        k=p=0;cost=0
        for part in m.group(5).split(','):
            a,q=part.split(':');q=float(q)
            if a not in ING:print('NECUNOSCUT',m.group(1),a);bad+=1;continue
            g=ING[a];f_=q if g['u']=='buc' else q/100
            k+=f_*g['k'];p+=f_*g['pr']
            cost+=q*(g['p'] if g['u']=='buc' else g['p']/1000)
        meals=m.group(3);lim=(150,750) if meals in('b','bs','bd','bl','s') else (250,1300)
        if meals=='s':lim=(50,500)
        if not(lim[0]<=k<=lim[1]) or cost>60:print('ATENȚIE',m.group(1),m.group(2)[:40],'kcal',int(k),'cost',round(cost,1));bad+=1
print('verificare gata, probleme:',bad)

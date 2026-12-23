"""Generarea planurilor, cu funcțiile interne expuse prin window.__MPB_TEST."""
import pytest

JS_RUN = """(cfg)=>{
  const T=window.__MPB_TEST, S=T.S;
  Object.assign(S, cfg.S||{});
  if(cfg.prof) Object.assign(S.prof, cfg.prof);
  for(const k in S.restr) delete S.restr[k]; (cfg.restr||[]).forEach(x=>S.restr[x]=true);
  T.setTT(); const t0=Date.now(); const p=T.generate(T.lockedMap()); const ms=Date.now()-t0; T.plan=p;
  const items=T.shopping(p), tot=items.reduce((a,i)=>a+i.cost,0);
  const days=p.map(d=>{let f=0,k=0,pr=0,bad=false,cap=T.capOver?T.capOver(d).length:0;
    for(const m in d){ if(!d[m]) continue; const r=T.RBY[d[m]]; if(!r){bad=true;continue;}
      const n=T.nutr(r,m); f+=n.f; k+=n.k; pr+=n.p; if(!T.allowed(r)) bad=true; }
    return {f,k,pr,bad,cap:!!cap,n:Object.values(d).filter(Boolean).length};});
  return {ms,tot,budget:S.budget,days,fat:S.fat};
}"""

@pytest.fixture
def hooks(page_factory, base_url):
    pg, w = page_factory('ro', test_hooks=True)
    pg.goto(base_url + '/'); pg.wait_for_function('!!(window.__MPB_TEST && typeof window.__MPB_TEST.generate==="function")')
    yield pg
    w.clean()

@pytest.mark.parametrize('budget,persons', [(250, 2), (360, 2), (500, 3), (180, 1)])
def test_plan_fits_budget(hooks, budget, persons):
    r = hooks.evaluate(JS_RUN, {'S': {'budget': budget, 'persons': persons, 'days': 7}})
    assert len(r['days']) == 7 and all(d['n'] >= 3 for d in r['days'])
    assert r['tot'] <= budget * 1.0 + 0.01, r['tot']
    assert r['ms'] < 15000

@pytest.mark.parametrize('restr', [['veg'], ['vegan'], ['gluten', 'lact']])
def test_restrictions_respected(hooks, restr):
    r = hooks.evaluate(JS_RUN, {'S': {'budget': 400, 'persons': 2, 'days': 7}, 'restr': restr})
    assert not any(d['bad'] for d in r['days'])

def test_gym_fat_never_over_target_and_caps(hooks):
    r = hooks.evaluate(JS_RUN, {'S': {'budget': 600, 'persons': 1, 'days': 7, 'gym': True, 'kcal': 2800, 'prot': 160, 'fat': 70}, 'prof': {'goal': 'masa'}})
    for d in r['days']:
        assert d['f'] <= 70 + 0.5, d
        assert not d['cap'], d

def test_gym_no_duplicate_main_food_per_day(hooks):
    r = hooks.evaluate("""()=>{const T=window.__MPB_TEST,S=T.S;Object.assign(S,{budget:600,persons:1,days:7,gym:true,kcal:2800,prot:160,fat:70});S.prof.goal='masa';
      T.setTT();const p=T.generate(T.lockedMap());const MAIN=['pui','curcan','porc','vita','somon','ton','oua','iaurtg','branzavaci','cottage'];
      return p.map(d=>{const c={};for(const m in d){if(!d[m]||m==='p')continue;const ids=[...new Set(T.RBY[d[m]].ing.map(x=>x.id))];ids.forEach(i=>c[i]=(c[i]||0)+1);}
        return Object.keys(c).filter(i=>c[i]>1&&(i==='oua'||i==='iaurtg'||i==='cottage'||i==='branzavaci'));});}""")
    assert not any(r), r

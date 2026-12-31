"""Lista de cumpărături și planul: ambalaje întregi, totaluri, persoane, zile, magazine."""
import pytest

GEN = """(cfg)=>{
  const T=window.__MPB_TEST, S=T.S;
  Object.assign(S, cfg.S||{}); for(const k in S.restr) delete S.restr[k];
  if(cfg.store){S.store=cfg.store; T.applyStore();}
  T.setTT(); const p=T.generate(T.lockedMap()); T.plan=p;
  const items=T.shopping(p);
  return {days:p.length, slots:p.map(d=>Object.values(d).filter(Boolean).length),
    items:items.map(i=>({id:i.id,need:i.need,packs:i.packs,pack:i.pack,cost:i.cost,left:i.left,days:i.days})),
    total:items.reduce((a,i)=>a+i.cost,0)};
}"""


@pytest.fixture
def hooks(page_factory, base_url):
    pg, w = page_factory('ro', test_hooks=True)
    pg.goto(base_url + '/'); pg.wait_for_function('!!(window.__MPB_TEST && typeof window.__MPB_TEST.generate==="function")')
    yield pg
    w.clean()


def test_whole_packs_cover_what_you_cook(hooks):
    r = hooks.evaluate(GEN, {'S': {'budget': 400, 'persons': 2, 'days': 7}})
    assert r['items'], 'lista nu e goală'
    for i in r['items']:
        assert i['packs'] >= 1 and float(i['packs']).is_integer(), i
        assert i['packs'] * i['pack'] + 1e-6 >= i['need'], ('ambalajele nu ajung', i)
        assert i['cost'] >= 0 and i['cost'] == i['cost'], ('cost invalid', i)  # nu e NaN
        assert abs(i['left'] - (i['packs'] * i['pack'] - i['need'])) < 1e-6
        assert all(0 <= d < 7 for d in i['days'])
    assert abs(r['total'] - sum(i['cost'] for i in r['items'])) < 1e-6


def test_no_duplicate_products(hooks):
    r = hooks.evaluate(GEN, {'S': {'budget': 400, 'persons': 2, 'days': 7}})
    ids = [i['id'] for i in r['items']]
    assert len(ids) == len(set(ids))


@pytest.mark.parametrize('days', [1, 3, 7])
def test_plan_has_requested_days(hooks, days):
    r = hooks.evaluate(GEN, {'S': {'budget': 60 * days, 'persons': 1, 'days': days}})
    assert r['days'] == days and all(n >= 3 for n in r['slots'])


def test_more_people_need_more_food(hooks):
    one = hooks.evaluate(GEN, {'S': {'budget': 900, 'persons': 1, 'days': 7}})
    four = hooks.evaluate(GEN, {'S': {'budget': 900, 'persons': 4, 'days': 7}})
    need1 = sum(i['need'] for i in one['items'])
    need4 = sum(i['need'] for i in four['items'])
    assert need4 > need1 * 2


@pytest.mark.parametrize('store', ['lidl', 'kaufland', 'carrefour', 'mega', 'penny', 'profi'])
def test_every_store_gives_a_priced_list(hooks, store):
    r = hooks.evaluate(GEN, {'S': {'budget': 400, 'persons': 2, 'days': 7}, 'store': store})
    assert r['total'] > 50 and all(i['cost'] > 0 for i in r['items'])

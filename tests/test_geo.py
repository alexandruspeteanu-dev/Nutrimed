"""Prețuri după locație: magazinul cel mai apropiat și lista magazinelor din jur, cu costul planului."""
import json, os, re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
COSMO = {'lat': 44.553, 'lon': 26.163}  # Cosmopolis, Ștefăneștii de Jos (Ilfov)


def has_local():
    try:
        d = json.load(open(os.path.join(ROOT, 'prices_local.json')))
        return any(len(c.get('stores', [])) for c in d.get('chains', {}).values())
    except Exception:
        return False


def open_settings_with_geo(page_factory, base_url):
    pg, w = page_factory('ro', extra="localStorage.setItem('cb-geo','%s');" % json.dumps(COSMO))
    pg.goto(base_url + '/'); pg.wait_for_selector('[data-w=skip]')
    pg.click('[data-w=skip]'); pg.wait_for_timeout(4500)
    pg.evaluate("document.querySelector('nav button[data-v^=setari]').click()"); pg.wait_for_timeout(600)
    pg.wait_for_selector('.geo .geon, .geo .hint', timeout=10000)
    return pg, w


def test_nearest_store_and_list(page_factory, base_url):
    if not has_local():
        import pytest; pytest.skip('fără prices_local.json')
    pg, w = open_settings_with_geo(page_factory, base_url)
    assert 'Prețuri de la' in pg.inner_text('.geo')
    pg.evaluate("document.querySelector('[data-geo=list]').click()"); pg.wait_for_timeout(800)
    rows = pg.locator('.geoit')
    assert rows.count() >= 2
    txt = pg.inner_text('.geolist')
    assert re.search(r'≈ \d+ lei', txt), txt
    assert pg.locator('.geopr em').count() == 1, 'un singur „cel mai ieftin”'
    assert pg.locator('.geoit.on').count() == 1, 'magazinul de acum e marcat'
    # costurile afișate nu schimbă prețurile planului de acum
    # alegem alt lanț din listă: devine magazinul tău
    other = pg.evaluate("""()=>{const b=[...document.querySelectorAll('.geoit')].find(x=>!x.classList.contains('on'));
        b.click(); return b.dataset.c;}""")
    pg.wait_for_timeout(1200)
    on = pg.evaluate("document.querySelector('.chip-store[aria-pressed=true]').dataset.s")
    assert on == other
    g = json.loads(pg.evaluate("localStorage.getItem('cb-geo')"))
    assert g['pin']['c'] == other
    assert 'Prețuri de la' in pg.inner_text('.geo')
    w.clean()


def test_list_does_not_loop(page_factory, base_url):
    """Calculul costurilor nu trebuie să redeseneze lista la nesfârșit."""
    if not has_local():
        import pytest; pytest.skip('fără prices_local.json')
    pg, w = open_settings_with_geo(page_factory, base_url)
    pg.evaluate("document.querySelector('[data-geo=list]').click()"); pg.wait_for_timeout(500)
    pg.evaluate("window.__n=0; new MutationObserver(()=>window.__n++).observe(document.querySelector('#v-setari')||document.body,{childList:true,subtree:true})")
    pg.wait_for_timeout(2500)
    assert pg.evaluate('window.__n') < 5
    w.clean()

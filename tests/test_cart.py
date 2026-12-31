"""Coșul meu: alimentele alese de tine, comparate la magazinele din jur, cu prețul pe produse și totalul."""
import json, re
from test_geo import COSMO, has_local


def open_cart(page_factory, base_url, geo=True):
    extra = "localStorage.setItem('cb-geo','%s');" % json.dumps(COSMO) if geo else ''
    pg, w = page_factory('ro', extra=extra)
    pg.goto(base_url + '/'); pg.wait_for_selector('[data-w=skip]')
    pg.click('[data-w=skip]'); pg.wait_for_timeout(3500)
    pg.evaluate("document.querySelector('nav button[data-v=cos]').click()"); pg.wait_for_timeout(500)
    return pg, w


def add(pg, word):
    pg.fill('#cosQ', word); pg.wait_for_timeout(200)
    pg.evaluate("document.querySelector('#cosSug [data-cos=add]').click()"); pg.wait_for_timeout(300)


def test_basket_cheapest_store_with_breakdown(page_factory, base_url):
    if not has_local():
        import pytest; pytest.skip('fără prices_local.json')
    pg, w = open_cart(page_factory, base_url)
    for word in ['cartofi', 'carne tocata', 'ceapa', 'morcovi', 'ardei']:
        add(pg, word)
    pg.wait_for_timeout(800)
    assert pg.locator('.cosit').count() == 5
    rows = pg.locator('.cosrows li:not(.costr)')
    assert rows.count() == 5
    vals = [float(re.search(r'([\d]+,\d\d) lei', t).group(1).replace(',', '.')) for t in rows.all_inner_texts()]
    tot = float(re.search(r'([\d]+,\d\d) lei', pg.inner_text('.cosrows .costr')).group(1).replace(',', '.'))
    assert abs(sum(vals) - tot) < 0.02
    assert 'Cea mai ieftină listă' in pg.inner_text('#cosRes')
    assert pg.locator('#cosRes .geoit').count() >= 2
    # mai mult dintr-un produs: totalul crește
    pg.evaluate("document.querySelector('[data-cos=plus]').click()"); pg.wait_for_timeout(500)
    tot2 = float(re.search(r'([\d]+,\d\d) lei', pg.inner_text('.cosrows .costr')).group(1).replace(',', '.'))
    assert tot2 > tot
    # alt magazin din listă: arată coșul acolo și diferența
    pg.evaluate("[...document.querySelectorAll('#cosRes .geoit')][1].click()"); pg.wait_for_timeout(500)
    assert 'Lista la magazinul ales' in pg.inner_text('#cosRes')
    # coșul rămâne după reîncărcare
    pg.reload(); pg.wait_for_timeout(2500)
    pg.evaluate("document.querySelector('nav button[data-v=cos]').click()"); pg.wait_for_timeout(500)
    assert pg.locator('.cosit').count() == 5
    w.clean()


def test_basket_without_location_compares_chains(page_factory, base_url):
    pg, w = open_cart(page_factory, base_url, geo=False)
    add(pg, 'cartofi'); add(pg, 'ceapa')
    assert 'Toate lanțurile' in pg.inner_text('#cosRes')
    assert pg.locator('#cosRes [data-geo=ask]').count() == 1
    w.clean()

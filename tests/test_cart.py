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


CATALOG = {'date': '2026-12-31', 'chains': {
    'lidl': {'store': 'Lidl', 'date': '2026-12-31', 'items': [
        ['BROCCOLI', 6.99, 1000, 'kg'], ['BROCCOLI CONGELAT 450G', 5.49, 450, 'g'],
        ['AMESTEC LEGUME MEXICANE CONGELATE 750G', 8.99, 750, 'g'], ['LAPTE 1,5% 1L', 6.5, 1000, 'ml']]},
    'kaufland': {'store': 'Kaufland', 'date': '2026-12-31', 'items': [
        ['BROCOLI VRAC', 9.99, 1000, 'kg'], ['LEGUME MEXICANE 1KG', 12.49, 1000, 'g', 1]]},
}}


def test_free_text_search_in_store_catalogs(page_factory, base_url):
    if not has_local():
        import pytest; pytest.skip('fără prices_local.json')
    pg, w = page_factory('ro', extra="localStorage.setItem('cb-geo','%s');" % json.dumps(COSMO))
    pg.route('**/catalog.json', lambda r: r.fulfill(status=200, content_type='application/json', body=json.dumps(CATALOG)))
    pg.goto(base_url + '/'); pg.wait_for_selector('[data-w=skip]')
    pg.click('[data-w=skip]'); pg.wait_for_timeout(3500)
    pg.evaluate("document.querySelector('nav button[data-v=cos]').click()"); pg.wait_for_timeout(400)
    for q in ['legume mexicane', 'brocoli']:
        pg.fill('#cosQ', q); pg.wait_for_timeout(200)
        assert pg.locator('#cosSug [data-cos=term]').count() == 1
        pg.evaluate("document.querySelector('#cosSug [data-cos=term]').click()"); pg.wait_for_timeout(600)
    pg.wait_for_timeout(800)
    txt = pg.inner_text('#cosRes')
    assert 'AMESTEC LEGUME MEXICANE' in txt and 'BROCCOLI' in txt, txt
    assert 'Lidl' in pg.inner_text('.cosbest')  # Lidl are ambele, cel mai ieftin
    # magazinele fără catalog apar cu „lipsesc”
    assert 'lipsesc 2' in txt
    w.clean()

"""Tab-ul „Listă”: cauți în produsele magazinelor din jur, alegi varianta, vezi magazinul cel mai ieftin și prețul pe produse."""
import json, re
from test_geo import COSMO, has_local

CATALOG = {'date': '2026-12-31', 'chains': {
    'lidl': {'store': 'Lidl', 'date': '2026-12-31', 'items': [
        ['BROCCOLI BUC', 5.99, 1, 'buc'], ['Brocoli Freshona', 4.49, 1, 'buc', 3],
        ['AMESTEC LEGUME MEXICANE 750G', 8.99, 750, 'g', 2], ['Cartofi albi 2kg', 6.99, 2000, 'g']]},
    'kaufland': {'store': 'Kaufland', 'date': '2026-12-31', 'items': [
        ['BROCOLI VRAC', 9.99, 1000, 'kg'], ['BROCCOLI CONGELAT 450G', 5.29, 450, 'g', 2],
        ['LEGUME MEXICANE 1KG', 12.49, 1000, 'g', 2], ['CARTOFI 5KG', 9.99, 5000, 'g']]},
}}


def money(t):
    return float(re.search(r'([\d.]+,\d\d) lei', t).group(1).replace('.', '').replace(',', '.'))


def open_list(page_factory, base_url, geo=True):
    extra = "localStorage.setItem('cb-geo','%s');" % json.dumps(COSMO) if geo else ''
    pg, w = page_factory('ro', extra=extra)
    pg.route('**/catalog.json', lambda r: r.fulfill(status=200, content_type='application/json', body=json.dumps(CATALOG)))
    pg.goto(base_url + '/'); pg.wait_for_selector('[data-w=skip]')
    pg.click('[data-w=skip]'); pg.wait_for_timeout(3000)
    pg.evaluate("document.querySelector('nav button[data-v=cos]').click()"); pg.wait_for_timeout(400)
    return pg, w


def add(pg, q):
    pg.fill('#cosQ', q); pg.wait_for_timeout(700)
    pg.evaluate("document.querySelector('#cosSug [data-cos=term]').click()"); pg.wait_for_timeout(500)


def test_search_shows_store_products_and_cheapest_list(page_factory, base_url):
    if not has_local():
        import pytest; pytest.skip('fără prices_local.json')
    pg, w = open_list(page_factory, base_url)
    pg.fill('#cosQ', 'brocoli'); pg.wait_for_timeout(800)
    prev = pg.inner_text('#cosSug')
    assert 'BROCCOLI BUC' in prev and 'BROCOLI VRAC' in prev, prev  # fără rețetele aplicației, direct din magazine
    pg.evaluate("document.querySelector('#cosSug [data-cos=term]').click()"); pg.wait_for_timeout(500)
    add(pg, 'legume mexicane'); add(pg, 'cartofi')
    assert pg.locator('.cosit').count() == 3
    rows = pg.locator('.cosrows li:not(.costr):not(.cosvars)')
    vals = [money(t) for t in rows.all_inner_texts()]
    tot = money(pg.inner_text('.cosrows .costr'))
    assert abs(sum(vals) - tot) < 0.02
    assert 'Lidl' in pg.inner_text('.cosbest')
    # mai mult dintr-un produs: totalul crește
    pg.evaluate("document.querySelector('[data-cos=plus]').click()"); pg.wait_for_timeout(400)
    assert money(pg.inner_text('.cosrows .costr')) > tot
    w.clean()


def test_fresh_frozen_filter_and_choosing_a_variant(page_factory, base_url):
    if not has_local():
        import pytest; pytest.skip('fără prices_local.json')
    pg, w = open_list(page_factory, base_url)
    add(pg, 'broccoli')
    pg.evaluate("document.querySelector('[data-cos=flt][data-f=fresh]').click()"); pg.wait_for_timeout(500)
    txt = pg.inner_text('.cosrows')
    assert 'BROCCOLI BUC' in txt and 'Freshona' not in txt, txt
    pg.evaluate("document.querySelector('[data-cos=flt][data-f=frozen]').click()"); pg.wait_for_timeout(500)
    assert 'Freshona' in pg.inner_text('.cosrows')
    pg.evaluate("document.querySelector('[data-cos=flt][data-f=all]').click()"); pg.wait_for_timeout(500)
    # alege altă variantă din listă
    pg.evaluate("document.querySelector('[data-cos=vars]').click()"); pg.wait_for_timeout(300)
    assert pg.locator('.cosvar').count() >= 2
    pg.evaluate("[...document.querySelectorAll('.cosvar')].find(b=>b.dataset.n==='BROCCOLI BUC').click()"); pg.wait_for_timeout(400)
    assert 'BROCCOLI BUC' in pg.inner_text('.cosrows')
    # alegerea rămâne după reîncărcare
    pg.reload(); pg.wait_for_timeout(2500)
    pg.evaluate("document.querySelector('nav button[data-v=cos]').click()"); pg.wait_for_timeout(1500)
    assert 'BROCCOLI BUC' in pg.inner_text('#cosRes')
    w.clean()


def test_without_location_compares_chains(page_factory, base_url):
    pg, w = open_list(page_factory, base_url, geo=False)
    add(pg, 'cartofi')
    assert 'Toate lanțurile' in pg.inner_text('#cosRes')
    assert pg.locator('#cosRes [data-geo=ask]').count() == 1
    w.clean()


def test_tap_a_product_in_search_results(page_factory, base_url):
    if not has_local():
        import pytest; pytest.skip('fără prices_local.json')
    pg, w = open_list(page_factory, base_url)
    pg.fill('#cosQ', 'broccoli'); pg.wait_for_timeout(800)
    pg.evaluate("[...document.querySelectorAll('#cosSug [data-cos=addp]')].find(b=>b.dataset.n==='BROCCOLI BUC').click()"); pg.wait_for_timeout(600)
    assert pg.locator('.cosit').count() == 1
    assert pg.locator('[data-cos=flt][data-f=fresh][aria-pressed=true]').count() == 1, 'produs proaspăt: filtrul devine „Proaspăt”'
    assert 'BROCCOLI BUC' in pg.inner_text('.cosrows')
    w.clean()


def test_portuguese_words_and_nothing_found(page_factory, base_url):
    if not has_local():
        import pytest; pytest.skip('fără prices_local.json')
    pg, w = open_list(page_factory, base_url)
    pg.fill('#cosQ', 'batatas'); pg.wait_for_timeout(800)
    assert 'Cartofi' in pg.inner_text('#cosSug') or 'CARTOFI' in pg.inner_text('#cosSug')
    pg.fill('#cosQ', 'xyzabc'); pg.wait_for_timeout(500)
    pg.press('#cosQ', 'Enter'); pg.wait_for_timeout(600)
    assert 'în niciun magazin' in pg.inner_text('#cosRes')
    assert pg.locator('.cosbest').count() == 0
    w.clean()


def test_tick_products_and_share_text(page_factory, base_url):
    if not has_local():
        import pytest; pytest.skip('fără prices_local.json')
    pg, w = open_list(page_factory, base_url)
    add(pg, 'broccoli'); add(pg, 'cartofi')
    assert pg.locator('.costick').count() == 2
    pg.evaluate("document.querySelector('.costick').click()"); pg.wait_for_timeout(300)
    assert pg.locator('.costk.done').count() == 1
    assert 'Ai bifat 1 din 2' in pg.inner_text('.cosact')
    # bifele rămân după reîncărcare
    pg.reload(); pg.wait_for_timeout(2500)
    pg.evaluate("document.querySelector('nav button[data-v=cos]').click()"); pg.wait_for_timeout(800)
    assert pg.locator('.costk.done').count() == 1
    # textul trimis pe WhatsApp: magazinul, produsele cu bifă, totalul și linkul
    pg.evaluate("() => { window.__shared = null; Object.defineProperty(navigator, 'share', {configurable: true, value: (o) => { window.__shared = o.text; return Promise.resolve(); }}); }")
    pg.evaluate("document.querySelector('[data-cos=share]').click()"); pg.wait_for_timeout(300)
    t = pg.evaluate('window.__shared')
    assert t and t.startswith('Lista mea CosmoBite') and '☑ ~' in t and t.count('~') == 2 and '☐' in t and 'Total estimat:' in t and 'cosmobitebudget.ro' in t, t
    pg.evaluate("document.querySelector('[data-cos=untick]').click()"); pg.wait_for_timeout(300)
    assert pg.locator('.costk.done').count() == 0
    w.clean()

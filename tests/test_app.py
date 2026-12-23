"""Aplicația pornită într-un browser real, cu antetele de securitate ale site-ului."""
import re

def start(pg, base):
    pg.goto(base + '/'); pg.wait_for_selector('[data-w=skip]')

def test_skip_quiz_shows_plan(page_factory, base_url):
    pg, w = page_factory('ro')
    start(pg, base_url)
    pg.click('[data-w=skip]'); pg.wait_for_timeout(4500)
    body = pg.inner_text('body')
    assert 'lei' in body and ('mic dejun' in body.lower() or 'prânz' in body.lower())
    for v in ['setari', 'cump', 'plan']:
        b = pg.locator('nav button[data-v^=%s]' % v)
        if b.count(): pg.evaluate("v=>document.querySelector('nav button[data-v^='+v+']').click()", v); pg.wait_for_timeout(500)
    w.clean()

def test_full_wizard(page_factory, base_url):
    pg, w = page_factory('ro')
    start(pg, base_url)
    for _ in range(20):
        nxt = pg.locator('[data-w=next]')
        if not nxt.count(): break
        nxt.first.click(); pg.wait_for_timeout(350)
    pg.wait_for_timeout(4500)
    assert pg.locator('[data-w=next]').count() == 0
    assert 'lei' in pg.inner_text('body')
    w.clean()

def test_injected_script_is_blocked(page_factory, base_url):
    pg, w = page_factory('ro')
    start(pg, base_url)
    pg.evaluate("()=>{var s=document.createElement('script');s.textContent='window.__x=1';document.body.appendChild(s)}")
    assert pg.evaluate('window.__x') != 1

def test_legal_sheet_and_sal(page_factory, base_url):
    pg, w = page_factory('ro')
    start(pg, base_url)
    assert pg.locator('a[href="https://reclamatiisal.anpc.ro/"]').count() >= 1
    pg.locator('#wiz [data-x=terms]').first.click(); pg.wait_for_timeout(500)
    assert 'Termeni' in pg.inner_text('body')
    for p in ['/termeni', '/confidentialitate']:
        r = pg.goto(base_url + p); assert r.status == 200
    w.clean()

def test_english_and_portuguese(page_factory, base_url):
    for lang, word, nav in [('en', 'A week of food', 'Settings'), ('pt', 'Uma semana', None)]:
        pg, w = page_factory(lang)
        start(pg, base_url); pg.wait_for_timeout(1500)
        t = pg.inner_text('body')
        assert word in t, lang
        assert 'O săptămână de mâncare' not in t, lang
        w.clean()

def test_switch_language_at_runtime(page_factory, base_url):
    pg, w = page_factory('ro')
    start(pg, base_url)
    assert 'O săptămână de mâncare' in pg.inner_text('body')
    pg.locator('[data-l=en]:visible').first.click(); pg.wait_for_timeout(2000)
    assert 'A week of food' in pg.inner_text('body')
    pg.locator('[data-l=ro]:visible').first.click(); pg.wait_for_timeout(800)
    assert 'O săptămână de mâncare' in pg.inner_text('body')
    w.clean()

def test_romanian_does_not_download_translations(page_factory, base_url):
    pg, w = page_factory('ro')
    got = []
    pg.on('request', lambda r: got.append(r.url))
    start(pg, base_url); pg.wait_for_timeout(1500)
    assert not [u for u in got if '/i18n-' in u]
    assert not [u for u in got if 'googleapis' in u or 'gstatic' in u]

"""Teste automate CosmoBite Budget. Rulează: pip install pytest playwright && python -m playwright install chromium && pytest -q tests"""
import http.server, os, socket, threading, pytest
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))

def site_headers():
    H, cur = {}, False
    for line in open(os.path.join(ROOT, '_headers'), encoding='utf-8'):
        if line.startswith('/*'): cur = True; continue
        if line.startswith('/'): cur = False; continue
        if cur and line.startswith('  ') and ':' in line:
            k, v = line.strip().split(':', 1); H[k] = v.strip()
    H.pop('Strict-Transport-Security', None)
    H['Content-Security-Policy'] = H['Content-Security-Policy'].replace('; upgrade-insecure-requests', '')
    return H

@pytest.fixture(scope='session')
def base_url():
    H = site_headers()
    class S(http.server.SimpleHTTPRequestHandler):
        def __init__(self, *a, **k): super().__init__(*a, directory=ROOT, **k)
        def end_headers(self):
            for k, v in H.items(): self.send_header(k, v)
            super().end_headers()
        def log_message(self, *a): pass
        def translate_path(self, path):
            p = super().translate_path(path)
            return p + '.html' if not os.path.exists(p) and os.path.exists(p + '.html') else p
    s = socket.socket(); s.bind(('127.0.0.1', 0)); port = s.getsockname()[1]; s.close()
    srv = http.server.ThreadingHTTPServer(('127.0.0.1', port), S)
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    yield 'http://127.0.0.1:%d' % port
    srv.shutdown()

@pytest.fixture(scope='session')
def browser():
    from playwright.sync_api import sync_playwright
    with sync_playwright() as p:
        b = p.chromium.launch(); yield b; b.close()

class Watch:
    """Strânge erorile JS, blocările CSP și răspunsurile 4xx/5xx de pe serverul local."""
    def __init__(self, page, base):
        self.errors, self.csp, self.bad = [], [], []
        page.on('pageerror', lambda e: self.errors.append(str(e)))
        page.on('console', lambda m: self.csp.append(m.text) if 'Content Security Policy' in m.text else None)
        page.on('response', lambda r: self.bad.append('%d %s' % (r.status, r.url)) if r.status >= 400 and r.url.startswith(base) else None)
    def clean(self):
        assert not self.errors, self.errors
        assert not self.csp, self.csp
        assert not self.bad, self.bad

@pytest.fixture
def page_factory(browser, base_url):
    pages = []
    def make(lang='ro', test_hooks=False, extra=''):
        pg = browser.new_page(viewport={'width': 390, 'height': 844})
        w = Watch(pg, base_url)
        pg.add_init_script("localStorage.setItem('cb-ck','1');localStorage.setItem('spor-lang','%s');%s%s" %
                           (lang, 'window.__MPB_TEST={};' if test_hooks else '', extra))
        pages.append(pg); return pg, w
    yield make
    for p in pages: p.close()

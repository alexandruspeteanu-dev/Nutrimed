"""Deschide site-ul live într-un browser real și raportează erorile din consolă (inclusiv blocări CSP)."""
import sys
from playwright.sync_api import sync_playwright
URLS = sys.argv[1:] or ['https://cosmobitebudget.ro/', 'https://cosmobitebudget.ro/termeni']
bad = 0
with sync_playwright() as p:
    b = p.chromium.launch()
    for u in URLS:
        pg = b.new_page(viewport={'width': 390, 'height': 844})
        msgs = []
        pg.on('console', lambda m: msgs.append('%s: %s' % (m.type, m.text)) if m.type in ('error', 'warning') else None)
        pg.on('pageerror', lambda e: msgs.append('pageerror: %s' % e))
        pg.on('response', lambda r: msgs.append('404: %s' % r.url) if r.status == 404 else None)
        pg.on('request', lambda r: msgs.append('info: statistici %s' % r.url[:70]) if 'cloudflareinsights' in r.url else None)
        # nu trimitem vizita testului în statistici (altfel apar ca vizite reale din SUA/Linux)
        pg.route('https://cloudflareinsights.com/**', lambda r: r.abort())
        pg.goto(u, wait_until='networkidle'); pg.wait_for_timeout(3000)
        ok = pg.evaluate("()=>!!(window.supabase&&window.supabase.createClient)")
        print('==', u, '| supabase-js încărcat:', ok)
        for m in msgs: print('  ', m[:400])
        if any('Content Security Policy' in m or 'pageerror' in m for m in msgs) or (u.endswith('/') and not ok): bad = 1
        pg.close()
    b.close()
sys.exit(bad)

#!/usr/bin/env python3
"""Deschide paginile publice de oferte ale unui magazin într-un browser fără ecran (Playwright) și salvează
HTML-ul afișat + răspunsurile JSON primite de pagină, pentru cititoarele din tools/offers/*.py.
Doar pagini permise de robots.txt, cu pauze între ele. Folosire: web_fetch.py <magazin> <dir_iesire> [debug]

Limite: fiecare pagină are 60 s, tot magazinul are un buget de 8 minute (workflow-ul mai are și el 15 min)."""
import json, os, re, sys, time, hashlib

STORES = {
    'penny': ['https://www.penny.ro/oferta-saptamanii'],
    'carrefour': ['https://carrefour.ro/campanii/oferte-saptamanale?l1Category=bacanie-lichide'],
    'selgros': ['https://www.selgros.ro/'],
    'profi': ['https://www.profi.ro/', 'https://www.profi.ro/promotii/'],
    'auchan': ['https://www.auchan.ro/promotii/profita'],
    'mega': ['https://www.mega-image.ro/Mega-Promotia-Saptamanii/c/7_newcateg'],
}
UA = 'Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126 Mobile Safari/537.36 CosmoBiteBudget/1.0 (+https://cosmobitebudget.ro)'
BUDGET = 8 * 60


def main():
    store, out = sys.argv[1], sys.argv[2]
    debug = len(sys.argv) > 3
    os.makedirs(out, exist_ok=True)
    from playwright.sync_api import sync_playwright
    t0 = time.time(); n_json = 0
    with sync_playwright() as pw:
        br = pw.chromium.launch()
        ctx = br.new_context(user_agent=UA, locale='ro-RO', viewport={'width': 1280, 'height': 900})
        page = ctx.new_page()

        def on_resp(r):
            nonlocal n_json
            try:
                ct = r.headers.get('content-type', '')
                if 'json' not in ct or r.request.resource_type not in ('xhr', 'fetch'): return
                body = r.text()
                if len(body) < 200 or len(body) > 8_000_000: return
                n_json += 1
                h = hashlib.md5(r.url.encode()).hexdigest()[:10]
                json.dump({'url': r.url, 'body': body}, open(os.path.join(out, f'x_{h}.json'), 'w'))
            except Exception:
                pass
        page.on('response', on_resp)

        for i, url in enumerate(STORES[store]):
            if time.time() - t0 > BUDGET: print('buget de timp depășit, mă opresc'); break
            try:
                page.goto(url, timeout=60000, wait_until='domcontentloaded')
                page.wait_for_timeout(4000)
                # derulare pentru produsele încărcate pe măsură ce cobori
                for _ in range(25):
                    if time.time() - t0 > BUDGET: break
                    page.mouse.wheel(0, 2500); page.wait_for_timeout(500)
                page.wait_for_timeout(1500)
                html = page.content()
                open(os.path.join(out, f'p{i}.html'), 'w', encoding='utf-8').write(html)
                print(store, url, len(html), 'octeți', f'{time.time() - t0:.0f}s', flush=True)
            except Exception as e:
                print('EROARE', url, str(e)[:200], flush=True)
            time.sleep(2)
        br.close()
    print(store, 'json:', n_json, f'total {time.time() - t0:.0f}s')
    if debug: dump(out)


def dump(out):
    """pentru dezvoltare: pune în log fișierele întregi (comprimate), ca să poată fi citite în afara GitHub"""
    import base64, zlib
    for f in sorted(os.listdir(out)):
        b = base64.b64encode(zlib.compress(open(os.path.join(out, f), 'rb').read(), 9)).decode()
        print('@@BEGIN', f)
        for i in range(0, len(b), 4000): print('@@', b[i:i + 4000])
        print('@@END', f)


def dump_old(out):
    for f in sorted(os.listdir(out)):
        p = os.path.join(out, f)
        s = open(p, encoding='utf-8', errors='ignore').read()
        if f.endswith('.json'):
            d = json.loads(s); print('== JSON', d['url'][:200], len(d['body'])); print(d['body'][:600].replace('\n', ' '))
        else:
            print('== HTML', f, len(s))
            for m in re.finditer(r'lei|LEI|Lei', s):
                pass
            for k in ('__NEXT_DATA__', '__NUXT__', 'application/ld+json', 'window.__', 'data-product', 'product-card', 'productCard'):
                j = s.find(k)
                if j >= 0: print('  ', k, '@', j, s[max(0, j - 80):j + 300].replace('\n', ' '))
            # fragmente în jurul primelor prețuri
            for m in list(re.finditer(r'\d+[.,]\d{2}\s*(?:lei|LEI|Lei)', s))[:3]:
                print('  PRET', s[max(0, m.start() - 700):m.end() + 100].replace('\n', ' '))


if __name__ == '__main__':
    main()

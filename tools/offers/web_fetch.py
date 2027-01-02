#!/usr/bin/env python3
"""Deschide paginile publice de oferte ale unui magazin într-un browser fără ecran (Playwright) și salvează
HTML-ul afișat + răspunsurile JSON primite de pagină, pentru cititoarele din tools/offers/*.py.
Doar pagini permise de robots.txt, cu pauze între ele. Folosire: web_fetch.py <magazin> <dir_iesire> [debug]

Limite: fiecare pagină are 60 s, tot magazinul are un buget de 8 minute (workflow-ul mai are și el 15 min)."""
import json, os, re, sys, time, hashlib

STORES = {
    'penny': ['https://www.penny.ro/oferta-saptamanii'],
    'carrefour': ['https://carrefour.ro/campanii/oferte-saptamanale?l1Category=bacanie-lichide'],
    'selgros': ['https://www.selgros.ro/', 'https://www.selgros.ro/exploreaza-sortimentul-selgros?lf_labels=isApp'],   # a doua: ofertele cu aplicația Selgros
    'profi': ['https://www.profi.ro/'],   # are verificare anti-bot (Cloudflare): nu o ocolim, doar încercăm o dată
    'auchan': ['https://www.auchan.ro/promotii/profita'],
    'mega': ['https://www.mega-image.ro/Mega-Promotia-Saptamanii/c/7_newcateg'],
    'kaufland': ['https://www.kaufland.ro/oferte/prezentare-generala-oferte.html'],
}
# link-uri de urmat de pe prima pagină (Penny: lista completă a săptămânii)
FOLLOW = {'penny': r'href="(/categorie/oferte-site-kw-\d+)"'}
# paginare: cum arată adresa paginii n (robots.txt permite ?page= la Auchan; la Mega Image /c/ e permis)
PAGES = {'auchan': ('https://www.auchan.ro/promotii/profita?page={n}', 2, 60),
         'mega': ('https://www.mega-image.ro/Mega-Promotia-Saptamanii/c/7_newcateg?pageNumber={n}', 1, 34),
         'penny_follow': ('{u}?page={n}', 2, 15)}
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

        urls = list(STORES[store]); seen = set(); k = 0
        def visit(url, scrolls=25, keep=True):
            nonlocal k
            page.goto(url, timeout=60000, wait_until='domcontentloaded')
            page.wait_for_timeout(3500)
            for _ in range(scrolls):   # derulare pentru produsele încărcate pe măsură ce cobori
                if time.time() - t0 > BUDGET: break
                page.mouse.wheel(0, 2500); page.wait_for_timeout(400)
            page.wait_for_timeout(1200)
            html = page.content()
            if keep: open(os.path.join(out, f'p{k}.html'), 'w', encoding='utf-8').write(html); k += 1
            print(store, url, len(html), 'octeți', f'{time.time() - t0:.0f}s', flush=True)
            if len(html) < 2000: print('  pagină aproape goală (posibil blocată):', html[:300].replace('\n', ' '))
            if 'Doar un moment' in html[:3000] or 'challenges.cloudflare.com' in html[:5000]:
                print(store, 'pagina cere verificare anti-bot: nu o ocolim, mă opresc'); return None
            return html
        while urls:
            url = urls.pop(0)
            if url in seen: continue
            seen.add(url)
            if time.time() - t0 > BUDGET: print('buget de timp depășit, mă opresc'); break
            try:
                html = visit(url)
                if html is None: break
                if store == 'kaufland': kaufland_clicks(page, out, t0)
                if store in FOLLOW:
                    for m in re.finditer(FOLLOW[store], html):
                        u = 'https://www.penny.ro' + m.group(1)
                        if u not in seen:
                            urls.append(u)
                            tpl, a, b = PAGES['penny_follow']
                            for n in range(a, b): urls.append(tpl.format(u=u, n=n))
                if store in PAGES and url == STORES[store][0]:
                    tpl, a, b = PAGES[store]
                    for n in range(a, b):
                        if time.time() - t0 > BUDGET: print('buget de timp depășit la pagina', n); break
                        before = n_json
                        h2 = visit(tpl.format(n=n), scrolls=3, keep=False)
                        if h2 is None: break
                        if n_json == before: print('nicio pagină nouă, gata'); break
                        time.sleep(1)
            except Exception as e:
                print('EROARE', url, str(e)[:200], flush=True)
            time.sleep(1.5)
        br.close()
    print(store, 'json:', n_json, f'total {time.time() - t0:.0f}s')
    if debug: (dump if sys.argv[3] == 'full' else brief)(out)


def dump(out):
    """pentru dezvoltare: pune în log fișierele întregi (comprimate), ca să poată fi citite în afara GitHub"""
    import base64, zlib
    for f in sorted(os.listdir(out)):
        b = base64.b64encode(zlib.compress(open(os.path.join(out, f), 'rb').read(), 9)).decode()
        print('@@BEGIN', f)
        for i in range(0, len(b), 4000): print('@@', b[i:i + 4000])
        print('@@END', f)


def kaufland_clicks(page, out, t0):
    """Kaufland arată câteva produse pe categorie; restul apar la „Vezi mai multe” și pe celelalte cicluri (zile) de oferte"""
    def more():
        for _ in range(60):
            if time.time() - t0 > BUDGET: return
            b = page.locator('text="Vezi mai multe"')
            if b.count() == 0: return
            try: b.first.scroll_into_view_if_needed(timeout=3000); b.first.click(timeout=3000); page.wait_for_timeout(700)
            except Exception: return
    more()
    open(os.path.join(out, 'k_0.html'), 'w', encoding='utf-8').write(page.content())
    # ciclurile: butoanele din lista de sub „Oferte Actuale” și cele cu perioade
    labels = []
    for sel in ['nav[aria-label="Prezentare Generala Oferte"] button']:
        try: labels += [x.strip() for x in page.locator(sel).all_inner_texts() if x.strip()]
        except Exception: pass
    print('kaufland butoane:', labels[:30], flush=True)
    seen = set()
    for i, lab in enumerate(labels):
        if lab in seen or time.time() - t0 > BUDGET: continue
        seen.add(lab)
        try:
            page.locator('nav[aria-label="Prezentare Generala Oferte"] button').nth(i).click(timeout=4000)
            page.wait_for_timeout(2500); more()
            open(os.path.join(out, f'k_{i + 1}.html'), 'w', encoding='utf-8').write(page.content())
        except Exception as e:
            print('  nu merge', lab, str(e)[:80])


def brief(out):
    for f in sorted(os.listdir(out)):
        p = os.path.join(out, f); s = open(p, encoding='utf-8', errors='ignore').read()
        if f.endswith('.json'):
            d = json.loads(s); b = d['body']
            m = re.findall(r'"(?:totalResults|recordsFiltered|currentPage|totalPages|pageNumber)":\s*\d+', b)
            if m or 'product' in b[:3000].lower(): print('== JSON', f, len(b), d['url'][:140], m[:4])
        else:
            print('== HTML', f, len(s), s.count('product-tile'), s.count('product_card'), s.count('product-item'))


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

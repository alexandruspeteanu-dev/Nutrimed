#!/usr/bin/env python3
"""Generează textele legale: src/legal_text.js (pentru aplicație) și paginile publice
termeni.html și confidentialitate.html. Rulat automat de tools/build.py."""
import json, os, sys
sys.path.insert(0, os.path.dirname(__file__))
from legal_content import T, OP, MAIL, DATE, DATE_T, STORES
import social

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

def fill(s, lang):
    return (s.replace('{OP}', OP['name']).replace('{OPID}', OP['id_' + lang])
             .replace('{MAIL}', MAIL).replace('{DATE_T}', DATE_T[lang]).replace('{DATE}', DATE[lang]).replace('{STORES}', STORES)).strip()

def data():
    return {l: {k: fill(v, l) for k, v in d.items()} for l, d in T.items()}

def write_js():
    js = '/* Generat de tools/legal_build.py din tools/legal_content.py. Nu edita de mână. */\nvar LEGAL=' + \
         json.dumps(data(), ensure_ascii=False, separators=(',', ':')) + ';\n'
    open(os.path.join(ROOT, 'src', 'legal_text.js'), 'w').write(js)

CSS = ('body{margin:0;background:#0b0b0b;color:#e8e8e8;font:16px/1.6 system-ui,-apple-system,Segoe UI,Roboto,sans-serif}'
       'main{max-width:720px;margin:0 auto;padding:20px 18px 60px}a{color:#ff8a3d}header{display:flex;align-items:center;gap:10px;margin-bottom:8px}'
       'header img{width:36px;height:36px;border-radius:9px}header b{color:#ff6a13;font-size:19px}nav{margin:14px 0 6px;display:flex;gap:8px;flex-wrap:wrap}'
       'nav a{border:1px solid #333;border-radius:999px;padding:6px 14px;text-decoration:none;color:#ddd}nav a.on{background:#ff6a13;border-color:#ff6a13;color:#fff}'
       'h1{font-size:26px;line-height:1.25;margin:18px 0 4px}h4{font-size:17px;margin:22px 0 6px;color:#fff}ul{padding-left:20px}li{margin:4px 0}'
       '.lg-d{color:#999;font-size:14px}.lg-t{width:100%;border-collapse:collapse;font-size:13px;margin:8px 0;display:block;overflow-x:auto}.lg-t th,.lg-t td{border:1px solid #333;padding:6px 8px;text-align:left;vertical-align:top;line-height:1.45}.lg-t th{background:#1d1d1d}.box{background:#161616;border:1px solid #2a2a2a;border-radius:14px;padding:12px 14px;margin:14px 0;font-size:14px;color:#bbb}'
       'section[hidden]{display:none}footer{margin-top:40px;font-size:14px;color:#888}' + social.CSS)

def page(kind, slug, other_slug):
    d = data()
    titles = {l: d[l]['title_' + kind] for l in d}
    other = {l: d[l]['title_' + ('terms' if kind == 'priv' else 'priv')] for l in d}
    back = {'ro': 'Înapoi la aplicație', 'pt': 'Voltar à aplicação', 'en': 'Back to the app'}
    secs = ''
    for l in ('ro', 'pt', 'en'):
        secs += ('<section id="%s" lang="%s"%s><h1>%s</h1>%s<div class="box">%s %s %s</div>'
                 '<footer><a href="/">%s</a> · <a href="/%s">%s</a>%s<p class="salp" style="text-align:center;margin:20px 0 8px"><a class="sal" href="https://reclamatiisal.anpc.ro/" target="_blank" rel="noopener"><img src="img/anpc-sal-v2.png" width="250" height="50" alt="ANPC – Soluționarea alternativă a litigiilor"></a></p></footer></section>') % (
            l, 'pt-BR' if l == 'pt' else l, '' if l == 'ro' else ' data-alt', titles[l], d[l][kind],
            d[l]['brand'], d[l]['price'], d[l]['med'], back[l], other_slug, other[l], social.html({'ro': 'Urmărește-ne', 'pt': 'Siga-nos', 'en': 'Follow us'}[l]))
    js = ("<script>(function(){var l='ro';try{var s=localStorage.getItem('spor-lang');var q=(location.hash||'').slice(1);"
          "l=/^(ro|pt|en)$/.test(q)?q:(/^(ro|pt|en)$/.test(s)?s:(/^ro/i.test(navigator.language)?'ro':/^pt/i.test(navigator.language)?'pt':'en'));}catch(e){}"
          "function sh(x){['ro','pt','en'].forEach(function(k){document.getElementById(k).hidden=k!==x;var a=document.querySelector('nav a[href=\"#'+k+'\"]');if(a)a.className=k===x?'on':'';});"
          "document.documentElement.lang=x==='pt'?'pt-BR':x;document.title=document.getElementById(x).querySelector('h1').textContent+' – CosmoBite Budget';}"
          "sh(l);window.addEventListener('hashchange',function(){var q=location.hash.slice(1);if(/^(ro|pt|en)$/.test(q))sh(q);});})();</script>")
    html = ('<!doctype html><html lang="ro"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'
            '<title>%s – CosmoBite Budget</title><meta name="description" content="%s – CosmoBite Budget.">'
            '<link rel="canonical" href="https://cosmobitebudget.ro/%s"><link rel="icon" href="/favicon.ico" sizes="48x48"><link rel="icon" type="image/png" sizes="96x96" href="https://cosmobitebudget.ro/img/favicon-96.png">'
            '<meta name="theme-color" content="#000000"><style>%s</style></head><body><main>'
            '<header><img src="img/favicon.png" alt=""><b>CosmoBite Budget</b></header>'
            '<nav><a href="#ro">Română</a><a href="#pt">Português</a><a href="#en">English</a></nav>%s</main>%s</body></html>') % (
        titles['ro'], titles['ro'], slug, CSS, secs, js)
    open(os.path.join(ROOT, slug + '.html'), 'w').write(html)

def main():
    write_js()
    page('terms', 'termeni', 'confidentialitate')
    page('priv', 'confidentialitate', 'termeni')

if __name__ == '__main__':
    main()

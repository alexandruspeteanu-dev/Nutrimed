"""Exportă din aplicație datele rețetelor publicate (nume, ingrediente, pași, nutriție, cost) în tools/seo/recipes_data.json.
Rulează-l când adaugi un lot nou în recipes_plan.json: python3 tools/seo/export_recipes.py
Are nevoie de Playwright (pip install playwright && python -m playwright install chromium)."""
import http.server, json, os, socket, threading, datetime
from playwright.sync_api import sync_playwright
R = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
plan = json.load(open(os.path.join(os.path.dirname(__file__), 'recipes_plan.json'), encoding='utf-8'))
ids = [i for lot in plan['published'].values() for i in lot]
class H(http.server.SimpleHTTPRequestHandler):
    def __init__(s, *a, **k): super().__init__(*a, directory=R, **k)
    def log_message(s, *a): pass
so = socket.socket(); so.bind(('127.0.0.1', 0)); port = so.getsockname()[1]; so.close()
srv = http.server.ThreadingHTTPServer(('127.0.0.1', port), H); threading.Thread(target=srv.serve_forever, daemon=True).start()
JS = """(ids)=>{const T=window.__MPB_TEST;const out={};
 for(const id of ids){const r=T.RBY[id];if(!r)continue;const m=(r.meals||'l').charAt(0);const n=T.nutr(r,m);let cost=0;
  const ing=r.ing.map(x=>{const g=T.ING[x.id]||{};const c=g.u==='buc'?x.q*g.p:x.q/1000*g.p;cost+=c||0;return {id:x.id,name:g.n,u:g.u,q:x.q}});
  out[id]={id,name:r.name,meals:r.meals,min:r.min,steps:r.steps,ing,tags:r._t||[],n:{k:Math.round(n.k),p:Math.round(n.p),c:Math.round(n.c),f:Math.round(n.f),fi:Math.round(n.fi||0)},cost:Math.round(cost*100)/100};}
 return out;}"""
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page()
    pg.add_init_script("window.__MPB_TEST={};localStorage.setItem('cb-ck','1')")
    pg.goto('http://127.0.0.1:%d/' % port); pg.wait_for_function('!!(window.__MPB_TEST&&window.__MPB_TEST.RBY)')
    data = pg.evaluate(JS, ids); b.close()
srv.shutdown()
prices = json.load(open(os.path.join(R, 'prices.json'), encoding='utf-8'))
out = {'prices_date': prices.get('date'), 'recipes': data}
json.dump(out, open(os.path.join(os.path.dirname(__file__), 'recipes_data.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1, sort_keys=True)
print(len(data), 'rețete exportate; prețuri din', out['prices_date'])

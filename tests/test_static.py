"""Verificări fără browser: build-ul e la zi, CSP-ul se potrivește cu scripturile, pozele există."""
import base64, glob, hashlib, json, os, re, subprocess, sys
from conftest import ROOT

def rd(p): return open(os.path.join(ROOT, p), encoding='utf-8').read()

def test_build_is_up_to_date():
    """index.html, _headers și pachetul i18n din depozit sunt exact ce produce tools/build.py din src/."""
    before = {p: rd(p) for p in ['index.html', '_headers', 'termeni.html', 'confidentialitate.html']}
    bundles = sorted(os.path.basename(x) for x in glob.glob(os.path.join(ROOT, 'i18n-*.js')))
    subprocess.run([sys.executable, os.path.join(ROOT, 'tools', 'build.py')], check=True, capture_output=True)
    for p, s in before.items():
        assert rd(p) == s, '%s nu e reconstruit: rulează python3 tools/build.py și urcă rezultatul' % p
    assert sorted(os.path.basename(x) for x in glob.glob(os.path.join(ROOT, 'i18n-*.js'))) == bundles

def sha(s): return "'sha256-" + base64.b64encode(hashlib.sha256(s.encode()).digest()).decode() + "'"

def test_csp_matches_inline_scripts():
    csp = re.search(r'Content-Security-Policy: (.*)', rd('_headers')).group(1)
    for p in ['index.html', 'termeni.html', 'confidentialitate.html']:
        for attrs, body in re.findall(r'<script([^>]*)>(.*?)</script>', rd(p), re.S):
            if 'src=' in attrs or 'ld+json' in attrs or not body.strip(): continue
            assert sha(body) in csp, 'CSP nu conține amprenta unui script din ' + p
    assert "'unsafe-inline'" not in csp.split('script-src')[1].split(';')[0]
    assert "frame-ancestors 'none'" in csp and "object-src 'none'" in csp

def test_no_inline_event_handlers():
    for f in glob.glob(os.path.join(ROOT, 'src', '*.js')) + [os.path.join(ROOT, 'src', 'shell.html')]:
        assert not re.search(r'\son(?:click|error|load|change|input|submit)="', open(f, encoding='utf-8').read()), f

def test_html_scripts_parse():
    for p in ['index.html'] + [os.path.basename(x) for x in glob.glob(os.path.join(ROOT, 'i18n-*.js'))]:
        s = rd(p)
        code = [s] if p.endswith('.js') else [b for a, b in re.findall(r'<script([^>]*)>(.*?)</script>', s, re.S) if 'src=' not in a and 'ld+json' not in a and b.strip()]
        for c in code:
            r = subprocess.run(['node', '-e', 'new Function(require("fs").readFileSync(0,"utf8"))'], input=c, text=True, capture_output=True)
            assert r.returncode == 0, p + ': ' + r.stderr[:500]

def test_structured_data_is_valid_json():
    for b in re.findall(r'<script type="application/ld\+json">(.*?)</script>', rd('index.html'), re.S): json.loads(b)

def test_recipe_photos_exist():
    photos = json.loads(re.search(r'var PHOTOS=(\{.*?\})[,;]', rd('index.html')).group(1))
    assert len(photos) > 15
    for k in photos:
        assert os.path.exists(os.path.join(ROOT, 'img', k + '.webp')), k
        assert os.path.exists(os.path.join(ROOT, 'img', 't', k + '.webp')), k

def test_referenced_images_exist():
    html = rd('index.html')
    for m in set(re.findall(r'img/([a-z0-9\-]+\.(?:webp|png|jpg|svg))', html)):
        assert os.path.exists(os.path.join(ROOT, 'img', m)), m
    cu = re.findall(r"\['(as|fus|it|lat|med|om|pt|ro|us)'", rd('src/cuisines.js'))
    for c in set(cu): assert os.path.exists(os.path.join(ROOT, 'img', 'cuis-%s.webp' % c)), c
    for e in ['aer', 'aragaz', 'blender', 'cuptor', 'gratar', 'lenta', 'micro', 'presiune']:
        for suf in ('', '-bw'): assert os.path.exists(os.path.join(ROOT, 'img', 'eq-%s%s.webp' % (e, suf)))

def test_fonts_self_hosted():
    html = rd('index.html')
    assert 'fonts.googleapis.com' not in html
    for f in re.findall(r'url\(fonts/([^)]+)\)', html): assert os.path.exists(os.path.join(ROOT, 'fonts', f)), f

def test_legal_pages():
    for p in ['termeni.html', 'confidentialitate.html']:
        s = rd(p); assert 'contact@cosmobitebudget.ro' in s and 'reclamatiisal.anpc.ro' in s
    assert 'reclamatiisal.anpc.ro' in rd('index.html')

def test_recipe_pages():
    plan = json.loads(rd('tools/seo/recipes_plan.json'))
    n = sum(len(v) for v in plan['published'].values())
    pages = glob.glob(os.path.join(ROOT, 'reteta', '*.html'))
    assert len(pages) == n
    sm = rd('sitemap.xml')
    for f in pages:
        s = open(f, encoding='utf-8').read()
        slug = os.path.basename(f)[:-5]
        assert 'https://cosmobitebudget.ro/reteta/%s<' % slug in sm
        recs = [json.loads(b) for b in re.findall(r'<script type="application/ld\+json">(.*?)</script>', s, re.S)]
        r = [x for x in recs if x.get('@type') == 'Recipe'][0]
        assert r['name'] and len(r.get('image', [1,2,3])) == 3 and r['recipeIngredient'] and r['recipeInstructions']
        for u in r.get('image', []): assert os.path.exists(os.path.join(ROOT, u.replace('https://cosmobitebudget.ro/', ''))), u
        assert '<script>' not in s  # fără scripturi: CSP-ul site-ului nu are nevoie de amprente noi
    assert '/retete' in sm and os.path.exists(os.path.join(ROOT, 'retete.html'))

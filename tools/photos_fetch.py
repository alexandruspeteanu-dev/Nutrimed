"""Descarcă poze cu licență gratuită (Unsplash License) pentru rețete, din lista tools/photos_unsplash.json.
Rulează în GitHub Actions (are acces la internet): .github/workflows/photos.yml.
Salvează src/photos/<id_rețetă>.jpg (max. 1200 px), doar pentru pozele care încă nu există."""
import io, json, os, sys, urllib.request
from PIL import Image
R = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
L = json.load(open(os.path.join(R, 'tools', 'photos_unsplash.json'), encoding='utf-8'))
bad = 0
for rid, x in L.items():
    out = os.path.join(R, 'src', 'photos', rid + '.jpg')
    if os.path.exists(out): continue
    url = 'https://unsplash.com/photos/%s/download?force=true' % x['unsplash']
    try:
        data = urllib.request.urlopen(urllib.request.Request(url, headers={'User-Agent': 'CosmoBite/1.0'}), timeout=60).read()
        im = Image.open(io.BytesIO(data)).convert('RGB'); im.thumbnail((1200, 1200), Image.LANCZOS)
        im.save(out, 'JPEG', quality=86, optimize=True); print('ok', rid, im.size)
    except Exception as e:
        bad += 1; print('EROARE', rid, x['unsplash'], e)
sys.exit(1 if bad else 0)

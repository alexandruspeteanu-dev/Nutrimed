"""Transformă pozele sursă din src/photos/*.jpg în WebP pentru site:
- rețete: img/<id>.webp (640x480) și img/t/<id>.webp (miniatură 240x180)
- bucătării și echipamente (cuis-*, eq-*): img/<nume>.webp (360x270)
- invitație familie (invite-*): img/<nume>.webp la mărimea originală
Rulează după ce adaugi o poză nouă: python3 tools/photos_build.py"""
import glob, os
from PIL import Image
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
os.makedirs(os.path.join(R, 'img', 't'), exist_ok=True)
for f in sorted(glob.glob(os.path.join(R, 'src', 'photos', '*.jpg'))):
    b = os.path.basename(f)[:-4]; im = Image.open(f).convert('RGB')
    if b.startswith('invite-'):
        im.save(os.path.join(R, 'img', b + '.webp'), 'WEBP', quality=80, method=5); continue
    if b.startswith(('cuis-', 'eq-')):
        x = im.copy(); x.thumbnail((360, 270), Image.LANCZOS); x.save(os.path.join(R, 'img', b + '.webp'), 'WEBP', quality=76, method=5); continue
    x = im.copy(); x.thumbnail((640, 480), Image.LANCZOS); x.save(os.path.join(R, 'img', b + '.webp'), 'WEBP', quality=74, method=5)
    t = im.copy(); t.thumbnail((240, 180), Image.LANCZOS); t.save(os.path.join(R, 'img', 't', b + '.webp'), 'WEBP', quality=74, method=5)
print('gata')

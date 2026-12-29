#!/usr/bin/env python3
"""Criptează planul de lucru pentru pagina privată /plan.html.

Folosire: python3 tools/plan_publish.py /cale/spre/plan.json

- plan.json (textul clar) NU intră niciodată în depozit: depozitul e public.
- Cheia publică e în plan/pub.json; cheia privată stă doar în Supabase (tabela owner_keys),
  citibilă doar de contul proprietarului. Pagina descarcă plan/plan.enc și îl decriptează în browser.
- Schema: RSA-OAEP (SHA-256) învelește o cheie AES-256-GCM nouă la fiecare publicare.
"""
import base64, json, os, sys
from cryptography.hazmat.primitives import hashes, serialization
from cryptography.hazmat.primitives.asymmetric import padding
from cryptography.hazmat.primitives.ciphers.aead import AESGCM

R = os.path.realpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
b64 = lambda b: base64.b64encode(b).decode()


def main(src):
    src = os.path.realpath(src)
    if src.startswith(R + os.sep):
        sys.exit('plan.json nu are voie să stea în depozit (e public). Ține-l în afara lui.')
    plan = json.load(open(src, encoding='utf-8'))
    pubf = os.path.join(R, 'plan', 'pub.json')
    if not os.path.exists(pubf):
        sys.exit('Lipsește plan/pub.json: cheia publică se generează o dată din pagina /plan.html.')
    pub = serialization.load_der_public_key(base64.b64decode(json.load(open(pubf))['spki']))
    key, iv = AESGCM.generate_key(256), os.urandom(12)
    data = json.dumps(plan, ensure_ascii=False, separators=(',', ':')).encode('utf-8')
    ct = AESGCM(key).encrypt(iv, data, None)
    k = pub.encrypt(key, padding.OAEP(mgf=padding.MGF1(hashes.SHA256()), algorithm=hashes.SHA256(), label=None))
    out = {'v': 1, 'k': b64(k), 'iv': b64(iv), 'ct': b64(ct)}
    json.dump(out, open(os.path.join(R, 'plan', 'plan.enc'), 'w'), separators=(',', ':'))
    print('plan/plan.enc: %d octeți criptați' % len(ct))


if __name__ == '__main__':
    main(sys.argv[1] if len(sys.argv) > 1 else os.path.join(R, '..', 'plan_src', 'plan.json'))

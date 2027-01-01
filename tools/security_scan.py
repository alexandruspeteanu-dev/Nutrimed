#!/usr/bin/env python3
"""Verificare de securitate din exterior. Uz: security_scan.py https://cosmobitebudget.ro
Iese cu cod 1 dacă găsește o problemă gravă (PROBLEMĂ); AVERTISMENT nu oprește."""
import re
import ssl
import socket
import sys
import urllib.error
import urllib.request
from datetime import datetime, timezone
from urllib.parse import urlparse

SITE = (sys.argv[1] if len(sys.argv) > 1 else 'https://cosmobitebudget.ro').rstrip('/')
HOST = urlparse(SITE).hostname
UA = {'User-Agent': 'CosmoBite-security-scan'}
bad, warn = [], []


class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, *a, **k): return None


def get(url, follow=True, method='GET'):
    op = urllib.request.build_opener() if follow else urllib.request.build_opener(NoRedirect)
    req = urllib.request.Request(url, headers=UA, method=method)
    try:
        r = op.open(req, timeout=20)
        return r.status, dict((k.lower(), v) for k, v in r.headers.items()), r.read(3_000_000) if method == 'GET' else b''
    except urllib.error.HTTPError as e:
        return e.code, dict((k.lower(), v) for k, v in e.headers.items()), e.read(200_000)


def ok(msg): print('  ok  ', msg)
def problem(msg): bad.append(msg); print('  PROBLEMĂ', msg)
def warning(msg): warn.append(msg); print('  AVERTISMENT', msg)


print('1. Antete de securitate pe', SITE)
st, H, body = get(SITE + '/')
need = {
    'strict-transport-security': lambda v: 'max-age=' in v and int(re.search(r'max-age=(\d+)', v).group(1)) >= 15552000,
    'content-security-policy': lambda v: "object-src 'none'" in v and 'frame-ancestors' in v and "'unsafe-eval'" not in v,
    'x-content-type-options': lambda v: v.lower() == 'nosniff',
    'referrer-policy': lambda v: bool(v),
    'permissions-policy': lambda v: bool(v),
}
for h, test in need.items():
    v = H.get(h)
    if not v: problem(f'lipsește antetul {h}')
    elif not test(v): problem(f'antetul {h} e prea slab: {v[:120]}')
    else: ok(h)
csp = H.get('content-security-policy', '')
if "script-src" in csp and "'unsafe-inline'" in csp.split('script-src', 1)[1].split(';', 1)[0]:
    problem("CSP permite scripturi inline oarecare ('unsafe-inline' la script-src)")
if 'server' in H and re.search(r'\d', H['server']): warning(f"antetul Server arată versiunea: {H['server']}")
if 'x-powered-by' in H: warning(f"antetul X-Powered-By: {H['x-powered-by']}")

print('2. http:// trece la https://')
st2, H2, _ = get('http://' + HOST + '/', follow=False)
loc = H2.get('location', '')
if st2 in (301, 302, 307, 308) and loc.startswith('https://'): ok(f'{st2} → {loc}')
else: problem(f'http nu trimite la https (cod {st2}, location {loc!r})')

print('3. Certificatul')
try:
    ctx = ssl.create_default_context()
    with socket.create_connection((HOST, 443), timeout=15) as s, ctx.wrap_socket(s, server_hostname=HOST) as t:
        cert = t.getpeercert(); ver = t.version()
    end = datetime.strptime(cert['notAfter'], '%b %d %H:%M:%S %Y %Z').replace(tzinfo=timezone.utc)
    days = (end - datetime.now(timezone.utc)).days
    (ok if days > 14 else problem)(f'expiră peste {days} zile')
    (ok if ver in ('TLSv1.3', 'TLSv1.2') else problem)(f'protocol {ver}')
except Exception as e:
    problem(f'certificatul nu poate fi verificat: {e}')

print('4. Fișiere care nu trebuie să fie publice')
private = ['/.git/HEAD', '/.git/config', '/.env', '/.github/workflows/update-prices.yml', '/src/account.js',
           '/tools/build.py', '/tools/plan_publish.py', '/supabase/schema_full.sql', '/tests/test_db.py', '/wrangler.jsonc',
           '/README.md', '/plan/plan.json', '/plan_src/plan.json', '/.assetsignore', '/gen/', '/node_modules/',
           '/index.html.map', '/backup.zip', '/.DS_Store']
home = body
for p in private:
    s, h, b = get(SITE + p)
    # un site static poate întoarce pagina principală pentru orice adresă (SPA): nu e o scurgere
    same = b[:2000] == home[:2000]
    if s == 200 and not same and len(b) > 0: problem(f'{p} e public ({len(b)} octeți)')
    else: ok(f'{p} → {s}{" (pagina principală)" if s == 200 and same else ""}')

print('5. Chei secrete în fișierele publice')
pat = {
    'cheie Stripe secretă': rb'sk_(live|test)_[0-9A-Za-z]{10,}',
    'secret webhook Stripe': rb'whsec_[0-9A-Za-z]{10,}',
    'cheie secretă Supabase': rb'sb_secret_[0-9A-Za-z_\-]{10,}|InJvbGUiOiJzZXJ2aWNlX3JvbGUi|cm9sZSI6InNlcnZpY2Vfcm9sZS',
    'cheie Resend': rb're_[0-9A-Za-z]{8,}_[0-9A-Za-z]{8,}',
    'cheie privată': rb'-----BEGIN (RSA |EC )?PRIVATE KEY-----',
    'token GitHub': rb'gh[pousr]_[0-9A-Za-z]{30,}',
    'cheie Google': rb'AIza[0-9A-Za-z_\-]{30,}',
}
files = {'/'} | {m.decode() for m in re.findall(rb'(?:src|href)="(/[^"#?]+\.(?:js|json|html))', home)}
files |= {'/config.js', '/plan/plan.js', '/manifest.webmanifest', '/retete.html', '/plan.html'}
for f in sorted(files):
    s, h, b = get(SITE + f)
    if s != 200: continue
    found = [n for n, rx in pat.items() if re.search(rx, b)]
    if found:
        problem(f'{f}: {", ".join(found)}')
    else: ok(f'{f} fără chei secrete')

print('6. Metode HTTP')
for m in ('TRACE', 'PUT', 'DELETE'):
    s, h, _ = get(SITE + '/', method=m)
    (ok if s >= 400 else warning)(f'{m} → {s}')

print('7. Cookie-uri')
sc = H.get('set-cookie', '')
if not sc: ok('pagina principală nu pune cookie-uri')
else:
    for c in sc.split(','):
        if 'secure' not in c.lower(): warning(f'cookie fără Secure: {c.strip()[:60]}')

print()
print(f'Rezultat: {len(bad)} probleme, {len(warn)} avertismente')
for b in bad: print(' - PROBLEMĂ:', b)
for w in warn: print(' - AVERTISMENT:', w)
sys.exit(1 if bad else 0)

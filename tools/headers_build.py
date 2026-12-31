"""Generează _headers (antete de securitate pentru Cloudflare) cu Content-Security-Policy strictă.
Scripturile inline sunt permise doar prin amprenta lor (sha256), calculată din fișierele construite,
deci rulează după build. Orice script injectat de altcineva e blocat de browser."""
import base64, hashlib, os, re
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
PAGES = ['index.html', 'termeni.html', 'confidentialitate.html']
def h(s): return "'sha256-" + base64.b64encode(hashlib.sha256(s.encode('utf-8')).digest()).decode() + "'"
hashes, handlers = [], set()
for p in PAGES:
    f = os.path.join(R, p)
    if not os.path.exists(f): continue
    s = open(f, encoding='utf-8').read()
    for attrs, body in re.findall(r'<script([^>]*)>(.*?)</script>', s, re.S):
        if 'src=' in attrs or 'ld+json' in attrs or not body.strip(): continue
        x = h(body)
        if x not in hashes: hashes.append(x)
# atributele onerror="..." din șabloanele JS (imagini care se ascund dacă lipsesc)
src = os.path.join(R, 'src')
for n in os.listdir(src):
    if n.endswith('.js'):
        for m in re.findall(r'\bon(?:error|load)="([^"]+)"', open(os.path.join(src, n), encoding='utf-8').read()):
            handlers.add(m)
SB = ['https://ogxcuxvbpkxcmuavckri.supabase.co', 'https://dgbbucuborzpwxjugdkm.supabase.co']
csp = '; '.join([
    "default-src 'self'",
    "script-src 'self' " + ' '.join(hashes) + (" 'unsafe-hashes' " + ' '.join(h(x) for x in sorted(handlers)) if handlers else '') +
    " https://static.cloudflareinsights.com",
    "style-src 'self' 'unsafe-inline'",
    "font-src 'self' data:",
    "img-src 'self' https://cosmobitebudget.ro data: blob:",
    "connect-src 'self' " + ' '.join(SB + [u.replace('https', 'wss') for u in SB]) + " https://cloudflareinsights.com",
    "manifest-src 'self'", "worker-src 'self'", "media-src 'self' blob:",
    "object-src 'none'", "base-uri 'self'", "form-action 'self'", "frame-ancestors 'none'",
    "upgrade-insecure-requests",
])
out = """# Generat de tools/headers_build.py la fiecare build. Nu edita de mână.
/*
  Content-Security-Policy: %s
  Strict-Transport-Security: max-age=31536000; includeSubDomains
  X-Content-Type-Options: nosniff
  X-Frame-Options: DENY
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(self), microphone=(), geolocation=(self), payment=(), usb=()
  Cross-Origin-Opener-Policy: same-origin-allow-popups

/index.html
  Cache-Control: no-cache

/prices.json
  Cache-Control: no-cache

/prices_local.json
  Cache-Control: no-cache

/catalog.json
  Cache-Control: no-cache

/img/*
  Cache-Control: public, max-age=604800

/fonts/*
  Cache-Control: public, max-age=31536000, immutable

/vendor/*
  Cache-Control: public, max-age=31536000, immutable

/i18n-*
  Cache-Control: public, max-age=31536000, immutable

/plan.html
  Cache-Control: no-cache
  X-Robots-Tag: noindex, nofollow

/plan/*
  Cache-Control: no-cache
  X-Robots-Tag: noindex, nofollow
""" % csp
open(os.path.join(R, '_headers'), 'w', encoding='utf-8').write(out)
print('_headers: %d scripturi, %d handlere' % (len(hashes), len(handlers)))

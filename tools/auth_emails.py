#!/usr/bin/env python3
"""Emailurile de cont (Supabase Auth) în română, cu sigla CosmoBite.
Uz: auth_emails.py copy <ref_destinație> <ref_sursă> – copiază șabloanele existente (RO/PT/EN)
    auth_emails.py show <ref>   – arată subiectele de acum și dacă șabloanele sunt deja în română
    auth_emails.py apply <ref>  – pune subiectele și șabloanele de mai jos
Are nevoie de SUPABASE_ACCESS_TOKEN (secret GitHub). Nu afișează nimic altceva din configurare."""
import json
import os
import sys
import urllib.error
import urllib.request

SITE = 'https://cosmobitebudget.ro'
LOGO = SITE + '/img/icon-192.png'


def page(title, text, button, note):
    return f'''<!doctype html><html lang="ro"><body style="margin:0;background:#f7f4ef;font-family:Arial,Helvetica,sans-serif;color:#1d1d1d">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f7f4ef;padding:24px 12px"><tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:480px;background:#ffffff;border-radius:16px;padding:28px 24px">
<tr><td align="center" style="padding-bottom:8px"><img src="{LOGO}" width="56" height="56" alt="CosmoBite" style="border-radius:12px;display:block"></td></tr>
<tr><td align="center" style="font-size:20px;font-weight:bold;padding-bottom:4px">CosmoBite Budget</td></tr>
<tr><td style="font-size:18px;font-weight:bold;padding:18px 0 8px">{title}</td></tr>
<tr><td style="font-size:15px;line-height:1.5;padding-bottom:20px">{text}</td></tr>
<tr><td align="center" style="padding-bottom:20px"><a href="{{{{ .ConfirmationURL }}}}" style="display:inline-block;background:#F26A0F;color:#ffffff;text-decoration:none;font-weight:bold;font-size:16px;padding:14px 26px;border-radius:12px">{button}</a></td></tr>
<tr><td style="font-size:13px;line-height:1.5;color:#6b6b6b">{note}</td></tr>
<tr><td style="font-size:12px;color:#9a9a9a;padding-top:22px;border-top:1px solid #eee">Primești acest email pentru că cineva a folosit adresa ta pe <a href="{SITE}" style="color:#9a9a9a">cosmobitebudget.ro</a>. Dacă nu ai fost tu, îl poți ignora.</td></tr>
</table></td></tr></table></body></html>'''


NOTE = 'Dacă butonul nu merge, copiază acest link în browser:<br><span style="word-break:break-all">{{ .ConfirmationURL }}</span>'
T = {
    'confirmation': ('Confirmă-ți contul CosmoBite',
                     page('Bun venit!', 'Mai e un pas: confirmă adresa de email și contul tău CosmoBite e gata. Planul și lista de cumpărături vor fi salvate în cont, pe orice telefon.',
                          'Confirmă contul', NOTE)),
    'recovery': ('Resetează parola CosmoBite',
                 page('Resetează parola', 'Ai cerut o parolă nouă pentru contul CosmoBite. Apasă butonul și alege parola nouă. Linkul e valabil o oră.',
                      'Alege parola nouă', NOTE + '<br><br>Dacă nu ai cerut tu resetarea, parola de acum rămâne neschimbată.')),
    'magic_link': ('Linkul tău de intrare în CosmoBite',
                   page('Intră în cont', 'Apasă butonul ca să intri în contul CosmoBite, fără parolă. Linkul e valabil o oră și merge o singură dată.',
                        'Intră în cont', NOTE)),
    'email_change': ('Confirmă adresa nouă de email',
                     page('Schimbi adresa de email', 'Ai cerut ca emailul contului CosmoBite să devină {{ .NewEmail }}. Confirmă schimbarea apăsând butonul.',
                          'Confirmă adresa nouă', NOTE)),
    'invite': ('Ai o invitație în CosmoBite',
               page('Ai fost invitat în CosmoBite', 'Cineva te-a invitat să folosești CosmoBite Budget, aplicația care îți face meniul pe bugetul tău, cu lista de cumpărături și prețuri reale.',
                    'Acceptă invitația', NOTE)),
}
REAUTH = ('Codul tău de confirmare CosmoBite',
          page('Codul de confirmare', 'Folosește codul de mai jos ca să confirmi operațiunea în contul CosmoBite:<br><br><b style="font-size:26px;letter-spacing:4px">{{ .Token }}</b>',
               'Deschide CosmoBite', 'Dacă nu ai cerut tu codul, ignoră acest email.').replace('{{ .ConfirmationURL }}', SITE))


def api(ref, method='GET', body=None):
    req = urllib.request.Request(f'https://api.supabase.com/v1/projects/{ref}/config/auth', method=method,
                                 data=json.dumps(body).encode() if body else None,
                                 headers={'Authorization': 'Bearer ' + os.environ['SUPABASE_ACCESS_TOKEN'],
                                          'Content-Type': 'application/json', 'User-Agent': 'cosmobite-auth-emails'})
    try:
        with urllib.request.urlopen(req, timeout=30) as r:
            return json.load(r)
    except urllib.error.HTTPError as e:
        print('eroare', e.code, e.read(300).decode('utf-8', 'replace')); sys.exit(1)


def show(ref):
    c = api(ref)
    for k in list(T) + ['reauthentication']:
        subj = c.get(f'mailer_subjects_{k}') or ''
        tpl = c.get(f'mailer_templates_{k}_content') or ''
        ro = any(w in tpl for w in ('ă', 'ș', 'ț', 'î', 'â'))
        print(f'{k:16} subiect: {subj[:60]!r:64} șablon: {"în română" if ro else "standard/engleză" if tpl else "gol"}'
              f'{" cu sigla" if "icon-192" in tpl else ""}')
    print('SMTP propriu:', 'da' if c.get('smtp_host') else 'nu', '| expeditor:', c.get('smtp_sender_name') or '-')


def apply(ref):
    body = {}
    for k, (subj, html) in T.items():
        body[f'mailer_subjects_{k}'] = subj
        body[f'mailer_templates_{k}_content'] = html
    body['mailer_subjects_reauthentication'] = REAUTH[0]
    body['mailer_templates_reauthentication_content'] = REAUTH[1]
    api(ref, 'PATCH', body)
    print('șabloanele au fost actualizate')
    show(ref)


def copy(src, dst):
    """Copiază subiectele și șabloanele (toate limbile) de pe un proiect pe altul, fără să atingă restul setărilor."""
    c = api(src)
    body = {k: v for k, v in c.items() if k.startswith(('mailer_subjects_', 'mailer_templates_')) and v}
    api(dst, 'PATCH', body)
    print('copiate', len(body), 'câmpuri')
    show(dst)


if __name__ == '__main__':
    mode, ref = sys.argv[1], sys.argv[2]
    if mode == 'copy': copy(sys.argv[3], ref)
    else: (apply if mode == 'apply' else show)(ref)

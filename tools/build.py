#!/usr/bin/env python3
"""Asamblează index.html din src/. Rulează: python3 build.py"""
import os
D=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','src')+'/'
rd=lambda n:open(D+n,encoding='utf-8').read()
shell=rd('shell.html')
tail=rd('script_tail.js')
assert tail.count('//WIZARD')==1
tail=tail.replace('//WIZARD',rd('i18n.js')+'\n'+rd('i18n_more.js')+'\n'+(rd('i18n_ui.js') if os.path.exists(D+'i18n_ui.js') else '')+'\n'+''.join(rd(n)+'\n' for n in ('i18n_cuis_a.js','i18n_cuis_b.js','i18n_cuis_c.js','i18n_cuis_d.js','i18n_cuis_e.js','i18n_cuis_f.js','i18n_cuis_g.js','i18n_cuis_h.js','i18n_cuis_i.js','i18n_en.js','i18n_fix.js','i18n_prem.js')+tuple(sorted(os.path.basename(x) for x in __import__('glob').glob(D+'i18n_gen_*.js'))) if os.path.exists(D+n))+'\n'+rd('wizard.js')+'\n'+rd('wizard_ext.js'))
import json
P=open(os.path.join(D,'..','prices.json'),encoding='utf-8').read()
extra=rd('ingredients_more.js')+'\n'+rd('ingredients_cuis.js')+'\n'+rd('cuisines.js')+'\n'+rd('measures.js')+'\n'+rd('recipes_more.js')+'\n'+''.join(rd(n)+'\n' for n in ('recipes_cuis.js','recipes_cuis_a.js','recipes_cuis_b.js','recipes_cuis_c.js','recipes_cuis_d.js','recipes_cuis_e.js','recipes_cuis_f.js','recipes_cuis_g.js','recipes_cuis_h.js','recipes_cuis_i.js','recipes_prem.js')+tuple(sorted(os.path.basename(x) for x in __import__('glob').glob(D+'recipes_gen_*.js'))) if os.path.exists(os.path.join(D,n)) )+'\nRECIPES.forEach(function(x){RBY[x.id]=x;});\nvar PRICES_DEFAULT='+json.dumps(json.loads(P),ensure_ascii=False,separators=(',',':'))+';\n'+''.join(rd(n)+'\n' for n in ('stores.js','health.js','foods.js','account.js','privacy.js','scan.js','cosmo_ui.js') if os.path.exists(D+n))
app=rd('head.js')+rd('new_block.js')+extra+tail
if os.path.exists(D+'recipes_more.js'): app=app.replace('/*RECIPES_MORE*/',rd('recipes_more.js'))
shell=shell.replace('/*APP*/',app)
if os.path.exists(D+'extra.css'):
    j=shell.rindex('</style>'); shell=shell[:j]+rd('extra.css')+(rd('cosmo_ui.css') if os.path.exists(D+'cosmo_ui.css') else '')+shell[j:]
i=shell.rindex('</style>')+len('</style>')
pre='<!doctype html><html lang="ro"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="theme-color" content="#000000"><link rel="icon" href="data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 24 24%27%3E%3Crect width=%2724%27 height=%2724%27 rx=%276%27 fill=%27%23B4275A%27/%3E%3C/svg%3E"><script src="config.js"></script><style>:root{color-scheme:light;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}html{-webkit-text-size-adjust:100%}body{margin:0}img{max-width:100%}[hidden]{display:none!important}</style>'
shell=shell.replace('<span class="hdr-r">','<span class="hdr-r"><button type="button" class="acctbtn" data-x="scan">Scanează</button><button type="button" class="acctbtn" data-x="acct">Cont</button>',1)
out=pre+shell[:i]+'</head><body>'+shell[i:]+'</body></html>'
open(os.path.join(D,'..','index.html'),'w',encoding='utf-8').write(out)
print('index.html',len(out))

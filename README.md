# Nutrimed

Planificator de meniu pe buget, în română (cu portugheză pentru testare). Alegi suma, persoanele, mesele și restricțiile, iar aplicația propune un plan pe zile cu rețete, cost și lista de cumpărături. Prețuri din catalogul Lidl România.

`index.html` este aplicația completă, într-un singur fișier. Folderul `src/` păstrează modulele din care a fost asamblată (rețete și ingrediente, chestionar, traduceri, stiluri).

Orientările alimentare din aplicație sunt generale și nu înlocuiesc sfatul medicului sau al dieteticianului.

## Actualizare prețuri (săptămânal)
Descarcă lista de la lidl.ro („Prețurile la zi”), apoi: `python3 tools/pricegen.py lista.pdf AAAA-LL-ZZ` → se rescrie `prices.json`.

## Poze rețete
Pune fișiere `img/<id-rețetă>.jpg` (~800 px). Dacă lipsesc, apare desenul implicit.

## Conturi (Supabase, gratuit)
1. Creează proiect pe supabase.com. 2. În SQL Editor rulează:
`create table profiles(id uuid primary key references auth.users on delete cascade, data jsonb, updated_at timestamptz default now()); alter table profiles enable row level security; create policy "own row" on profiles for all using (auth.uid()=id) with check (auth.uid()=id);`
3. Pune în `config.js` URL-ul și cheia „anon” (niciodată „service_role”).
Datele de sănătate sunt categorie specială (GDPR): înainte de utilizatori reali e nevoie de politică de confidențialitate.
Notă: numele „Nutrimed” sugerează un produs medical; verifică marca înainte de lansare.

## Poze pentru bucătării și aparatură
- Bucătării: `img/cuis-<cod>.jpg` cu codurile ro, med, it, fr, br, mx, cn, as, kr, in, hj, jf.
- Aparatură: `img/eq-<cod>.jpg` cu codurile aragaz, cuptor, micro, aer, lenta, presiune, gratar, blender.
- Formă pătrată, ~600 px. Aplicația le aprinde sau le stinge singură (alb-negru când sunt oprite).

## Bucătării (coduri pentru poze `img/cuis-<cod>.jpg`)
ro, it, as, med, om, us, lat, fus, pt

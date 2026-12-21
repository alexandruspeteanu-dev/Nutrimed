# Prețuri reale din Monitorul Prețurilor

1. `.github/workflows/prices.yml` (ramura `scraper`) rulează `mp_scrape.py` pe GitHub Actions
   și salvează catalogul și prețurile câte unui magazin per lanț pe ramura `prices-data`.
2. `match.py data/<retea>.json ingrediente.json out.json` potrivește cele 180 de ingrediente
   (reguli în `rules.py`), alegând cel mai ieftin produs obișnuit cu ambalaj apropiat de cel din aplicație.
3. `to_prices.py prices.json <cheie-magazin> out.json` scrie prețurile în `prices.json` la `stores.<cheie>`.

Kaufland, Lidl, Penny și Supeco au aceleași prețuri în toată țara, deci un magazin ajunge.

## Actualizare automată (din 22.12.2026)

`.github/workflows/update-prices.yml` rulează singur:
- **zilnic, luni–vineri, 13:40**: lista zilnică Lidl (PDF) + ofertele săptămânii Lidl și Kaufland
  (`tools/offers/*_offers.py` → `match.py` → `to_offers.py`, în `prices.json` la `offers.<magazin>`, cu `from`/`until`);
- **joi, 05:15**: în plus, Monitorul Prețurilor pentru toate cele 7 lanțuri (`mp_scrape.py` → `tools/update_prices.py weekly`).

Ofertele expirate se șterg; aplicația folosește o ofertă doar cât e valabilă și doar dacă e mai ieftină.
Penny, Mega Image și Profi blochează accesul automat la paginile lor de oferte (403 / verificare anti-bot),
așa că pentru ele ofertele vin doar din Monitorul Prețurilor, care include și prețurile promoționale.
Pornire manuală: GitHub → Actions → update-prices → Run workflow.

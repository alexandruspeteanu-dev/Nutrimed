# Prețuri reale din Monitorul Prețurilor

1. `.github/workflows/prices.yml` (ramura `scraper`) rulează `mp_scrape.py` pe GitHub Actions
   și salvează catalogul și prețurile câte unui magazin per lanț pe ramura `prices-data`.
2. `match.py data/<retea>.json ingrediente.json out.json` potrivește cele 180 de ingrediente
   (reguli în `rules.py`), alegând cel mai ieftin produs obișnuit cu ambalaj apropiat de cel din aplicație.
3. `to_prices.py prices.json <cheie-magazin> out.json` scrie prețurile în `prices.json` la `stores.<cheie>`.

Kaufland, Lidl, Penny și Supeco au aceleași prețuri în toată țara, deci un magazin ajunge.

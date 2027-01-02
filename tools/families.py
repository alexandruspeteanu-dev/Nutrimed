"""Grupează rețetele pe "familii" de preparat, ca o singură poză (cu licență liberă)
să poată ilustra toate rețetele asemănătoare care nu au poză proprie."""
import re
RULES = [
 ('smoothiebowl', r'smoothie bowl|bowl de acai|acai'),
 ('smoothie', r'smoothie|shake|lapte bătut|milkshake|kefir cu'),
 ('chia', r'chia'),
 ('platou', r'^telemea cu'),
 ('porumb', r'^porumb'),
 ('orezlegume', r'^mazăre cu morcovi și orez'),
 ('cozonac', r'cozonac|pască'),
 ('inghetata', r'înghețat'),
 ('prato', r'frango|feijão'),
 ('desert', r'brioș|fursec|biscuiț|batoane|baton|tart[ăa]'),
 ('clatite', r'clătit|pancake|gofr|waffl'),
 ('shakshuka', r'shakshuka|menemen|ouă în sos'),
 ('omleta', r'omlet|frittat|tortilla spaniol|quiche'),
 ('jumari', r'jumări|scrambl'),
 ('oua', r'\bou[ăa]\b|\bou\b|ochiuri|poșat|benedict'),
 ('terci', r'terci|ovăz|fulgi|porridge|overnight|musli|muesli|granola|orz perlat|hrișcă cu lapte|tărâțe'),
 ('orezlapte', r'orez cu lapte|griș cu lapte|budinc[ăa] de griș|griș'),
 ('branzavaci', r'brânză de vaci|cottage|ricotta|urd[ăa]|skyr|quark'),
 ('iaurt', r'iaurt|parfait|chefir'),
 ('sandvis', r'sandviș|sandwich|toast|tartin|bagel|bruschet|pâine|panini|croque'),
 ('mamaliga', r'mămălig|polent'),
 ('fructe', r'banane la tigaie|mere coapte|măr copt|pere coapte|salată de fructe'),
 ('supacrema', r'supă[- ]cremă|cremă de (legume|broccoli|dovle|linte|ciuperc|cartof|mazăre|morcov|conopid)|velout'),
 ('supa', r'supă|ciorb|bor[șs]|zeam[ăa]|minestrone|gazpacho'),
 ('curry', r'curry|tikka|masala|korma|dal\b'),
 ('chili', r'chili'),
 ('wrap', r'wrap|tortilla|quesadill|taco|burrito|fajit|enchilad|shaorm'),
 ('burger', r'burger'),
 ('pizza', r'pizza|focaccia|lipie la cuptor'),
 ('taitei', r'tăiței asiatici|tăiței chow|noodles|pad thai|ramen|udon|soba|wok|stir[- ]fry|tăiței de orez|chow mein|lo mein'),
 ('paste', r'paste|spaghet|penne|tagliatell|fusilli|lasagn|macaroan|gnocchi|tăiței|farfalle|ravioli|orzo|carbonara|linguine'),
 ('naut', r'năut|hummus|humus|falafel'),
 ('fasole', r'ciolan|fasole scăzut|fasole bătut|iahnie|fasole cu|fasole albă|fasole roșie|fasolea'),
 ('linte', r'linte'),
 ('somon', r'somon'),
 ('creveti', r'creve[țţt]|moqueca de creve'),
 ('peste', r'\bcod\b|doradă|păstrăv|macrou|șalău|hering|pește|biban|sardin|merluciu|lup de mare|tilapia|crap|pangasius'),
 ('salata', r'salat[ăa]|tabbouleh|fattoush|coleslaw'),
 ('sarmale', r'sarmal'),
 ('ciupercium', r'ciuperci umplute'),
 ('umplute', r'(ardei|dovlec\w*|vinete) umplu\w*'),
 ('gustare', r'\bnuci\b|migdale|clementin|ciocolat|semințe de dovleac cu'),
 ('musaca', r'musaca|gratin|caserol|moussaka'),
 ('risotto', r'risotto|pilaf|paella|orez cu|orez prăjit|biryani|jambalaya'),
 ('quinoa', r'quinoa|bulgur|cușcuș|cuscus|hrișc|mei\b|orz\b|bowl'),
 ('chiftele', r'polpette|chiftel|perișoar|mici\b|pârjoal|chifteluț|köfte|meatball'),
 ('tocana', r'tocan|tocăni|ghiveci|gulaș|ostropel|stufat|ratatouille|ragu|tochitur|varz[ăa] călit|mâncare de'),
 ('vita', r'rață|miel|vit[ăa]|antricot|mușchi|vițel|steak|friptur[ăa] de vit'),
 ('porc', r'porc|ceaf[ăa]|cotlet|cârna|șuncă|pastram|costi|bacon'),
 ('curcan', r'curcan'),
 ('puicuptor', r'pulp|aripi|pui la cuptor|pui întreg|pui copt|pui la ceaun'),
 ('piept', r'piept de pui|șnițel|pui la grătar|pui pane|frigăru'),
 ('pui', r'pui'),
 ('ciuperci', r'ciuperc'),
 ('cartofi', r'cartof'),
 ('legume', r'tofu|legum|vinete|dovlec|conopid|broccoli|ardei|spanac|praz|varz'),
]
_C = [(k, re.compile(p, re.I)) for k, p in RULES]
def family(name):
    name = re.sub(r'^(budinc[ăa]( mini)?( de)?|bol cu|tavă cu)\s+', '', name, flags=re.I)
    # câștigă cuvântul care apare primul în nume (felul principal), la egalitate ordinea regulilor
    best = None
    for i, (k, rx) in enumerate(_C):
        m = rx.search(name)
        if m and (best is None or m.start() < best[0]): best = (m.start(), k)
    f = best[1] if best else None
    if f == 'quinoa' and re.search(r'cu lapte|cu chefir', name, re.I): f = 'orezlapte'
    return f

# Poza folosită pentru fiecare familie: fie poza unei rețete (cu licență Unsplash),
# fie o poză dedicată src/photos/f-<familie>.jpg. Familiile fără poză rămân pe desenul generat.
FAM_PHOTO = {
 'shakshuka': 'shakshuka', 'omleta': 'frittata', 'clatite': 'clatite', 'smoothie': 'snsmoothiebanana',
 'smoothiebowl': 'snsmoothiebanana', 'burger': 'jfburgervita', 'curry': 'gascurrypui', 'risotto': 'itrisottociuperci',
 'taitei': 'gaspadthai', 'supa': 'supapui', 'supacrema': 'cremabroc', 'somon': 'gasteriyakisomon',
 'salata': 'medsalatagreceasca', 'wrap': 'mxquesadilla', 'chili': 'uschilicarne', 'paste': 'fitpastebolognese',
 'chiftele': 'chiftele', 'puicuptor': 'pulpe', 'tocana': 'rotocanitapui', 'naut': 'nutspanac', 'terci': 'ovazbv',
 'iaurt': 'overnight', 'peste': 'peste', 'mamaliga': 'hroficatmamaliga', 'musaca': 'fitlasagna', 'piept': 'puilegume',
}

def aliases(recipes, have):
    """recipes: [(id, name)], have: set de poze existente -> {id rețetă: nume poză} pentru rețetele fără poză proprie."""
    out = {}
    for rid, name in recipes:
        if rid in have: continue
        f = family(name)
        if not f: continue
        ph = 'f-' + f if ('f-' + f) in have else FAM_PHOTO.get(f)
        # poze prea specifice: bolognese doar la paste cu sos de roșii / carne tocată; sandvișul sărat nu ilustrează tartine dulci
        if f == 'paste' and not re.search(r'bolognese|carne tocată|ragu', name, re.I): ph = None
        if f == 'sandvis' and re.search(r'banan|arahide|miere|gem|ciocolat|nutella|dulce', name, re.I): ph = None
        if f == 'omleta' and re.search(r'curcan|șunc|bacon|cârna', name, re.I) and ph == 'frittata': ph = None
        if ph and ph in have: out[rid] = ph
    return out

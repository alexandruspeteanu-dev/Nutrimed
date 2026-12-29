#!/usr/bin/env python3
"""Colectează prețurile unui magazin din Monitorul Prețurilor (date publice).

Pași:
  1. descarcă lista completă de produse din catalog (id + nume)
  2. găsește un magazin al rețelei cerute în localitatea dată
  3. cere prețurile magazinului pentru tot catalogul, în loturi
Rezultat: out/<retea>.json  {store:{...}, products:{id:{n,p,u,pr,d,b,c}}}
"""
import json, os, sys, time, gzip, re, urllib.request, urllib.parse, ssl
import xml.etree.ElementTree as ET

BASE = "https://monitorulpreturilor.info/pmonsvc/Retail"
NS = "{http://schemas.datacontract.org/2004/07/pmonsvc.Models.Protos}"
UA = "CosmoBite-price-research/1.0 (+https://alexandruspeteanu-dev.github.io/Nutrimed/)"
CTX = ssl.create_default_context(cafile=os.environ.get("MP_CA"))
BAD = re.compile(r"&#x?([0-9a-fA-F]+);")


def get(url, tries=4):
    for a in range(tries):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": UA})
            with urllib.request.urlopen(req, timeout=60, context=CTX) as r:
                raw = r.read()
                if r.headers.get("Content-Encoding") == "gzip":
                    raw = gzip.decompress(raw)
            txt = raw.decode("utf-8", "replace")
            # scoate referințe la caractere de control invalide în XML
            def fix(m):
                v = m.group(0)
                try:
                    n = int(m.group(1), 16) if v.startswith("&#x") else int(m.group(1))
                except ValueError:
                    return ""
                return v if n in (9, 10, 13) or n >= 32 else ""
            return ET.fromstring(BAD.sub(fix, txt).encode("utf-8"))
        except Exception as e:
            if a == tries - 1:
                raise
            time.sleep(3 * (a + 1))
            print("  retry", a + 1, e, file=sys.stderr)


def t(el, tag):
    x = el.find(NS + tag)
    return (x.text or "").strip() if x is not None and x.text else ""


def catalog():
    root = get(BASE + "/GetCatalogProductsByNameNetwork")
    out = {}
    for p in root.iter(NS + "CatalogProduct"):
        i = t(p, "Id")
        if i:
            out[i] = t(p, "Name")
    return out


def uat_id(name):
    root = get(BASE + "/GetUATByName?uatname=" + urllib.parse.quote(name))
    for u in root.iter(NS + "UAT"):
        return t(u, "Id"), t(u, "Name")
    raise SystemExit("UAT negăsit: " + name)


def stores_in(uat, net, ids):
    q = f"{BASE}/GetStoresForProductsByUat?uatId={uat}&OrderBy=price&csvnetworkids={urllib.parse.quote(net)}&csvprodids={','.join(ids)}"
    return get(q)


def find_net(word, uat, ids):
    """Găsește id-ul rețelei după nume (ex. „?SUPECO”): întâi lista rețelelor, apoi magazinele din oraș."""
    word = word.lower()
    for path in ("/GetRetailNetworks", "/GetNetworks"):
        try:
            root = get(BASE + path, tries=1)
            names = sorted({(c.text or "").strip() for el in root.iter() for c in el if c.tag == NS + "Name"})
            print("rețele în Monitorul Prețurilor:", ", ".join(n for n in names if n), flush=True)
            for el in root.iter():
                kids = {c.tag.replace(NS, ""): (c.text or "").strip() for c in el}
                if kids.get("Id") and word in kids.get("Name", "").lower():
                    print("rețea găsită:", kids.get("Id"), kids.get("Name"), flush=True)
                    return kids["Id"]
        except BaseException as e:
            print("  ", path, "indisponibil:", e, flush=True)
    for k in range(0, min(len(ids), 1800), 180):
        root = get(f"{BASE}/GetStoresForProductsByUat?uatId={uat}&OrderBy=price&csvnetworkids=&csvprodids={','.join(ids[k:k + 180])}")
        for el in root.iter():
            kids = {c.tag.replace(NS, ""): (c.text or "").strip() for c in el}
            if kids.get("Id") and word in kids.get("Name", "").lower() and el.tag != NS + "RetailStore":
                print("rețea găsită:", kids.get("Id"), kids.get("Name"), flush=True)
                return kids["Id"]
        for s in root.iter(NS + "RetailStore"):
            if word in t(s, "Name").lower():
                for c in s:
                    tg = c.tag.replace(NS, "").lower()
                    if "network" in tg:
                        v = (c.text or "").strip() or t(c, "Id")
                        if v:
                            print("rețea găsită în magazin:", v, t(s, "Name"), flush=True)
                            return v
    raise SystemExit("rețea negăsită: " + word)


def main():
    net, loc = sys.argv[1], sys.argv[2]
    want_store = sys.argv[3] if len(sys.argv) > 3 else ""
    chunk = int(os.environ.get("MP_CHUNK", "180"))
    pause = float(os.environ.get("MP_PAUSE", "0.6"))
    os.makedirs("out", exist_ok=True)

    cat_path = "out/catalog.json"
    if os.path.exists(cat_path):
        cat = json.load(open(cat_path))
    else:
        cat = catalog()
        json.dump(cat, open(cat_path, "w"), ensure_ascii=False)
    ids = sorted(cat, key=int)
    print(f"catalog: {len(ids)} produse", flush=True)

    uat, uatname = uat_id(loc)
    print("UAT", uat, uatname, flush=True)
    if net.startswith("?"):
        net = find_net(net[1:], uat, ids)

    store = None
    prods = {}
    t0 = time.time()
    for k in range(0, len(ids), chunk):
        part = ids[k:k + chunk]
        if store and store.get("lat"):
            q = (f"{BASE}/GetStoresForProductsByLatLon?lat={store['lat']}&lon={store['lon']}"
                 f"&buffer=150&OrderBy=price&csvnetworkids={urllib.parse.quote(net)}&csvprodids={','.join(part)}")
            root = get(q)
        else:
            root = stores_in(uat, net, part)
        for s in root.iter(NS + "RetailStore"):
            sid = t(s, "Id")
            name = t(s, "Name")
            if store is None:
                addr = s.find(NS + "Addr")
                # magazinul dorit se caută în nume și în adresă (ex. „Andronache” e în adresă la unele lanțuri)
                hay = (name + " " + (t(addr, "Addrstring") if addr is not None else "")).lower()
                if want_store and want_store.lower() not in hay:
                    continue
                loc_el = addr.find(NS + "Location") if addr is not None else None
                store = {"id": sid, "name": name, "network": net,
                         "uat": uatname, "addr": t(addr, "Addrstring") if addr is not None else "",
                         "lat": t(loc_el, "Lat") if loc_el is not None else "",
                         "lon": t(loc_el, "Lon") if loc_el is not None else "",
                         "lastupdate": t(s, "Lastupdate")}
                print("magazin:", store, flush=True)
            if sid != store["id"]:
                continue
            for p in s.iter(NS + "Product"):
                price = t(p, "Price")
                if not price or price == "0" or not t(p, "Pricedate"):
                    continue
                cp = p.find(NS + "Catprod")
                pid = t(cp, "Id")
                pc = cp.find(NS + "Prodcateg") if cp is not None else None
                prods[pid] = {"n": t(cp, "Name"), "p": float(price), "u": t(p, "Unit"),
                              "pr": t(p, "Promo"), "d": t(p, "Pricedate"), "b": t(p, "Brand"),
                              "c": t(pc, "Name") if pc is not None else "",
                              "rc": t(p, "Retailcategname")}
        if (k // chunk) % 20 == 0:
            el = time.time() - t0
            print(f"  {k + len(part)}/{len(ids)}  cu preț: {len(prods)}  {el:.0f}s", flush=True)
        time.sleep(pause)

    res = {"store": store, "fetched": time.strftime("%Y-%m-%d %H:%M UTC", time.gmtime()),
           "seconds": round(time.time() - t0), "products": prods}
    tag = sys.argv[4] if len(sys.argv) > 4 and sys.argv[4] else net
    fn = "out/" + re.sub(r"[^a-z0-9]+", "-", tag.lower()).strip("-") + ".json"
    json.dump(res, open(fn, "w"), ensure_ascii=False)
    print(f"gata: {len(prods)} produse cu preț în {res['seconds']}s -> {fn}")


if __name__ == "__main__":
    main()

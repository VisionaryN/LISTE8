"""Collect pre-renovation photos of Larvotto (Monaco) from Wikimedia Commons."""
import json, os, re, sys, time, urllib.parse, urllib.request

API = "https://commons.wikimedia.org/w/api.php"
UA = "LarvottoReferenceCollector/1.0 (personal reference script)"
OUT = sys.argv[1]
CUTOFF = 2019  # works started autumn 2019; keep photos taken up to 2019 summer
STATE = os.path.join(os.path.dirname(os.path.abspath(__file__)), "state.json")


def get(params, tries=12):
    params = dict(params, format="json", formatversion="2")
    url = API + "?" + urllib.parse.urlencode(params)
    for i in range(tries):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": UA})
            with urllib.request.urlopen(req, timeout=40) as r:
                return json.load(r)
        except Exception as e:
            wait = min(60, 5 * (i + 1))
            print(f"  retry {i+1} ({e}) in {wait}s", flush=True)
            time.sleep(wait)
    raise RuntimeError("API failed: " + url)


def fetch_bin(url, path, tries=10):
    for i in range(tries):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": UA})
            with urllib.request.urlopen(req, timeout=90) as r, open(path, "wb") as f:
                f.write(r.read())
            return True
        except Exception as e:
            wait = min(60, 5 * (i + 1))
            print(f"  dl retry {i+1} ({e}) in {wait}s", flush=True)
            time.sleep(wait)
    return False


state = json.load(open(STATE)) if os.path.exists(STATE) else {}

# 1) categories: search + recursive subcats
if "cats" not in state:
    cats = set()
    for q in ["Larvotto", "Plage du Larvotto", "Larvotto beach", "Avenue Princesse Grace Monaco"]:
        d = get({"action": "query", "list": "search", "srsearch": q, "srnamespace": 14, "srlimit": 50})
        for r in d["query"]["search"]:
            if re.search(r"larvotto|princesse grace|grimaldi forum|monte.carlo beach|sporting", r["title"], re.I):
                cats.add(r["title"])
        time.sleep(1)
    todo, seen = list(cats), set()
    while todo:
        c = todo.pop()
        if c in seen:
            continue
        seen.add(c)
        d = get({"action": "query", "list": "categorymembers", "cmtitle": c, "cmtype": "subcat", "cmlimit": 500})
        for m in d["query"]["categorymembers"]:
            todo.append(m["title"])
        time.sleep(1)
    state["cats"] = sorted(seen)
    json.dump(state, open(STATE, "w"), indent=1)
print("categories:", len(state["cats"]))
for c in state["cats"]:
    print("  ", c)

# 2) files
if "files" not in state:
    files = set()
    for c in state["cats"]:
        cont = {}
        while True:
            d = get(dict({"action": "query", "list": "categorymembers", "cmtitle": c, "cmtype": "file", "cmlimit": 500}, **cont))
            files.update(m["title"] for m in d["query"]["categorymembers"])
            if "continue" not in d:
                break
            cont = d["continue"]
        time.sleep(1)
    for q in ["Larvotto", "Larvotto Monaco plage", "Larvotto beach Monaco"]:
        cont = {}
        for _ in range(4):
            d = get(dict({"action": "query", "list": "search", "srsearch": q, "srnamespace": 6, "srlimit": 500}, **cont))
            files.update(r["title"] for r in d["query"]["search"])
            if "continue" not in d:
                break
            cont = d["continue"]
        time.sleep(1)
    state["files"] = sorted(files)
    json.dump(state, open(STATE, "w"), indent=1)
print("files:", len(state["files"]))

# 3) metadata
if "meta" not in state:
    meta = {}
    fl = state["files"]
    for i in range(0, len(fl), 40):
        d = get({"action": "query", "titles": "|".join(fl[i:i + 40]), "prop": "imageinfo|categories",
                 "iiprop": "url|extmetadata|mime|size|timestamp", "iiurlwidth": 2560, "cllimit": 500})
        for p in d["query"]["pages"]:
            if "imageinfo" not in p:
                continue
            ii = p["imageinfo"][0]
            em = ii.get("extmetadata", {})
            val = lambda k: re.sub("<[^>]+>", "", em.get(k, {}).get("value", "")).strip()
            meta[p["title"]] = {
                "date": val("DateTimeOriginal"), "upload": ii.get("timestamp", ""),
                "artist": val("Artist"), "license": val("LicenseShortName"),
                "desc": val("ImageDescription")[:300], "mime": ii.get("mime"),
                "w": ii.get("width"), "h": ii.get("height"),
                "url": ii.get("thumburl") or ii["url"], "page": ii.get("descriptionurl"),
                "cats": [c["title"] for c in p.get("categories", [])],
            }
        print("  meta", i, flush=True)
        time.sleep(1)
    state["meta"] = meta
    json.dump(state, open(STATE, "w"), indent=1)
print("meta:", len(state["meta"]))

"""Filter collected metadata to pre-renovation photos and download them, sorted by zone."""
import json, os, re, sys, time, urllib.request, urllib.error

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = sys.argv[1]
UA = "LarvottoReferenceCollector/1.0 (personal reference script)"
s = json.load(open(os.path.join(HERE, "state.json")))

ZONES = [
    ("01_plage", r"beach of larvotto|plage|beach(?! plaza)"),
    ("02_promenade", r"promenade|boulevard du larvotto|night in larvotto"),
    ("03_jardin_japonais", r"japanese|tea house|zen garden"),
    ("04_sculptures_fontaines", r"sculpture|statue|fountain|fontaine|hexa grace|present continuous|coulthard"),
    ("05_avenue_princesse_grace", r"avenue princesse grace|maison ancienne"),
    ("06_batiments_alentours", r"grimaldi|meridien|monte-carlo bay|portier"),
]


def year_month(m):
    for k in ("date", "upload"):
        g = re.search(r"(19\d\d|20[0-2]\d)[-:/](\d\d)", m.get(k, ""))
        if g:
            return int(g.group(1)), int(g.group(2)), k
        g = re.search(r"\b(19\d\d|20[0-2]\d)\b", m.get(k, ""))
        if g:
            return int(g.group(1)), 0, k
    return None


def zone(title, m):
    text = " ".join(m["cats"]) + " " + title + " " + m["desc"]
    for z, rx in ZONES:
        if re.search(rx, text, re.I):
            return z
    return "07_divers"


keep, rows = [], []
for title, m in s["meta"].items():
    if not (m["mime"] or "").startswith("image/") or m["mime"] == "image/svg+xml":
        continue
    text = " ".join(m["cats"]) + title + m["desc"]
    if not re.search(r"larvotto|princesse grace|grimaldi|meridien|japanese garden|jardin japonais|portier|monte-carlo bay", text, re.I):
        continue
    if re.search(r"television festival|top marques|hong kong|portrait of|\bvessel\b|ship", text, re.I):
        continue
    ym = year_month(m)
    if not ym:
        continue
    y, mo, src = ym
    # chantier de la plage: fin 2019 -> 2021. On garde jusqu'a aout 2019.
    if y > 2019 or (y == 2019 and mo > 8) or (y == 2019 and mo == 0):
        continue
    keep.append((title, m, y, mo, src))

print("photos retenues:", len(keep))
os.makedirs(OUT, exist_ok=True)
for i, (title, m, y, mo, src) in enumerate(sorted(keep, key=lambda k: (k[2], k[3]))):
    z = zone(title, m)
    d = os.path.join(OUT, z)
    os.makedirs(d, exist_ok=True)
    base = re.sub(r"[^\w.-]+", "_", title.replace("File:", ""))[:90]
    ext = os.path.splitext(m["url"].split("?")[0])[1].lower() or ".jpg"
    fname = f"{y}-{mo:02d}_{os.path.splitext(base)[0]}{ext}"
    path = os.path.join(d, fname)
    if not os.path.exists(path):
        for t in range(10):
            try:
                req = urllib.request.Request(m["url"].split("?")[0].replace("/2560px-", "/1920px-"), headers={"User-Agent": UA})
                with urllib.request.urlopen(req, timeout=90) as r:
                    data = r.read()
                open(path, "wb").write(data)
                break
            except urllib.error.HTTPError as e:
                ra = e.headers.get("Retry-After")
                time.sleep(int(ra) if ra and ra.isdigit() else min(120, 15 * (t + 1)))
            except Exception:
                time.sleep(15)
        time.sleep(4)
    ok = os.path.exists(path)
    rows.append((z, fname, y, mo, src, m, ok))
    print(i, z, fname, "OK" if ok else "FAIL", flush=True)

# credits / index
with open(os.path.join(OUT, "CREDITS_ET_LICENCES.md"), "w") as f:
    f.write("# Larvotto (Monaco) avant renovation - sources et licences\n\n")
    f.write("Toutes les photos viennent de Wikimedia Commons (licences libres). ")
    f.write("Pour les utiliser dans le jeu, respecter la licence de chaque image (attribution, CC BY-SA, etc.).\n\n")
    f.write("Date = date de prise de vue (EXIF) ; si absente, date de mise en ligne (marquee *).\n\n")
    f.write("| Dossier | Fichier | Date | Auteur | Licence | Source |\n|---|---|---|---|---|---|\n")
    for z, fname, y, mo, src, m, ok in sorted(rows):
        if not ok:
            continue
        a = re.sub(r"\s+", " ", m["artist"])[:60].replace("|", "/")
        star = "" if src == "date" else " *"
        f.write(f"| {z} | {fname} | {y}-{mo:02d}{star} | {a} | {m['license']} | {m['page']} |\n")
print("done", sum(r[-1] for r in rows), "/", len(rows))

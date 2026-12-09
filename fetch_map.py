import urllib.request, urllib.parse, json, sys, os, time, ssl

SSL_CTX = ssl._create_unverified_context()

PRESETS = {
    "enggram_parung_bingung": (-6.4018, 106.7745, 950),
    "margonda_ramanda": (-6.3862, 106.8275, 1100),
    "margonda_juanda": (-6.3735, 106.8325, 1100),
    "depok_jaya": (-6.3945, 106.8130, 900),
    "simpang_sengon": (-6.3990, 106.8015, 900),
}

SERVERS = [
    "https://maps.mail.ru/osm/tools/overpass/api/interpreter",
    "https://overpass.kumi.systems/api/interpreter",
    "https://overpass-api.de/api/interpreter",
]

def fetch_depok_map(name, lat, lon, radius=950):
    print(f"Menarik data jalan untuk '{name}' ({lat}, {lon}, radius {radius}m)...")
    query = f"[out:json][timeout:45];way['highway'~'motorway|trunk|primary|secondary|tertiary|residential|unclassified'](around:{radius},{lat},{lon});out body;>;out skel qt;"
    data = urllib.parse.urlencode({"data": query}).encode("utf-8")
    raw = None
    for server in SERVERS:
        try:
            print(f"Mencoba server: {server} ...")
            req = urllib.request.Request(server, data=data, headers={"User-Agent": "PPID-Dishub-Depok/1.0"})
            with urllib.request.urlopen(req, timeout=50, context=SSL_CTX) as response:
                raw = json.loads(response.read().decode("utf-8"))
                print("Berhasil terhubung!")
                break
        except Exception as e:
            print(f"Server sibuk ({e}), pindah ke cadangan...")
            time.sleep(1)
    if not raw:
        print("Semua server sibuk. Coba lagi sebentar lagi.")
        return
    nodes = {}
    ways = []
    for el in raw.get("elements", []):
        if el["type"] == "node":
            nodes[el["id"]] = (el["lat"], el["lon"])
        elif el["type"] == "way" and "nodes" in el:
            ways.append(el)
    if not nodes:
        print("Data jalan kosong.")
        return
    lats = [c[0] for c in nodes.values()]
    lons = [c[1] for c in nodes.values()]
    min_lat, max_lat = min(lats), max(lats)
    min_lon, max_lon = min(lons), max(lons)
    def project(la, lo):
        x = 20 + ((lo - min_lon) / max(max_lon - min_lon, 1e-6)) * 920
        y = 560 - ((la - min_lat) / max(max_lat - min_lat, 1e-6)) * 540
        return round(x, 1), round(y, 1)
    roads = []
    for w in ways:
        pts = [project(*nodes[nid]) for nid in w["nodes"] if nid in nodes]
        if len(pts) < 2:
            continue
        tags = w.get("tags", {})
        roads.append({"id": w["id"], "name": tags.get("name", ""), "type": tags.get("highway", "residential"), "d": "M " + " L ".join(f"{x} {y}" for x, y in pts)})
    os.makedirs("public/maps", exist_ok=True)
    out_file = f"public/maps/{name}.json"
    with open(out_file, "w", encoding="utf-8") as f:
        json.dump({"name": name, "center": [lat, lon], "roadCount": len(roads), "roads": roads}, f, indent=2, ensure_ascii=False)
    print(f"Selesai! {len(roads)} ruas jalan tersimpan di {out_file}")

if __name__ == "__main__":
    arg = sys.argv[1] if len(sys.argv) > 1 else "enggram_parung_bingung"
    if arg in PRESETS:
        fetch_depok_map(arg, *PRESETS[arg])
    elif len(sys.argv) >= 4:
        fetch_depok_map(arg, float(sys.argv[2]), float(sys.argv[3]), int(sys.argv[4]) if len(sys.argv) > 4 else 950)
    else:
        print("Preset:", ", ".join(PRESETS.keys()))

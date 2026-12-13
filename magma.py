"""Penarik data MAGMA untuk SiagaBumi (dipakai oleh duel_server.py).

Kunci TIDAK PERNAH dikirim ke browser. Urutan sumber kunci:
  1. Environment variable (dipakai saat online, misalnya di Render):
       MAGMA_TOKEN       token akses (bearer). Kalau ada, server tidak perlu login sama sekali.
       MAGMA_APP_ID      App ID      (cadangan, hanya untuk login kalau token ditolak)
       MAGMA_SECRET_KEY  Secret Key  (cadangan)
  2. File magma.env di folder ini (dipakai di laptop). Isinya APP_ID=... dan SECRET_KEY=...
     (boleh juga MAGMA_TOKEN=...). Lihat .env.example.

Aturan MAGMA yang dijaga di sini:
  - login paling banyak 1 kali per jam, token disimpan dan dipakai ulang;
  - data disimpan di cache (magma_cache.json) dan diperbarui tiap 10 menit, bukan polling terus-menerus;
  - cache selalu ditampilkan bersama waktu pembaruannya (WIB), dan ditandai kalau sudah lama.
"""
import json
import os
import threading
import time
import urllib.error
import urllib.parse
import urllib.request

BASE = os.environ.get("MAGMA_BASE", "https://vsi.esdm.go.id/data/api")
DIR = os.path.dirname(os.path.abspath(__file__))
ENV_FILE = os.path.join(DIR, "magma.env")
TOKEN_FILE = os.path.join(DIR, "magma_token.txt")
CACHE_FILE = os.path.join(DIR, "magma_cache.json")
REFRESH = 600          # detik antar pengambilan data (aturan: jangan polling < 3 detik)
LOGIN_GAP = 3600       # detik. Aturan MAGMA: login maksimal 1x per jam
STALE_AFTER = 3 * 3600 # detik. Cache lebih tua dari ini ditandai "mungkin tidak terkini"
WIB = 7 * 3600
STATE = {"msg": "belum dicoba", "ok": False}
_lock = threading.Lock()
_last_login = [0.0]


def _read(path):
    with open(path, encoding="utf-8-sig") as f:
        return f.read()


def _write(path, text):
    with open(path, "w", encoding="utf-8") as f:
        f.write(text)


def wib(ts):
    """Waktu epoch -> teks jam WIB, tidak bergantung zona waktu server (Render memakai UTC)."""
    return time.strftime("%d-%m-%Y %H:%M WIB", time.gmtime(ts + WIB))


def _config():
    """Gabungan magma.env (kalau ada) dan environment variable. Environment variable menang."""
    env = {}
    if os.path.exists(ENV_FILE):
        for line in _read(ENV_FILE).splitlines():
            if "=" in line and not line.strip().startswith("#"):
                k, v = line.split("=", 1)
                env[k.strip()] = v.strip().strip("\"'")
    cfg = {
        "app_id": env.get("MAGMA_APP_ID") or env.get("APP_ID"),
        "secret": env.get("MAGMA_SECRET_KEY") or env.get("SECRET_KEY"),
        "token": env.get("MAGMA_TOKEN"),
    }
    for key, name in (("app_id", "MAGMA_APP_ID"), ("secret", "MAGMA_SECRET_KEY"), ("token", "MAGMA_TOKEN")):
        if os.environ.get(name, "").strip():
            cfg[key] = os.environ[name].strip()
    return cfg


def _call(url, method="GET", token=None):
    head = {"Accept": "application/json", "User-Agent": "SiagaBumi/1.0"}
    if token:
        head["Authorization"] = "Bearer " + token
    req = urllib.request.Request(url, method=method, headers=head, data=b"" if method == "POST" else None)
    with urllib.request.urlopen(req, timeout=20) as r:
        return json.load(r)


def _login(cfg):
    if not (cfg["app_id"] and cfg["secret"]):
        raise RuntimeError("token ditolak dan App ID/Secret Key tidak tersedia")
    if time.time() - _last_login[0] < LOGIN_GAP:
        raise RuntimeError("menunggu 1 jam sebelum boleh login lagi")
    _last_login[0] = time.time()
    q = urllib.parse.urlencode({"app_id": cfg["app_id"], "secret_key": cfg["secret"]})
    res = _call(BASE + "/login/stakeholder?" + q, "POST")
    try:
        _write(TOKEN_FILE, res["token"])  # disimpan agar dipakai ulang
    except OSError:
        pass  # folder tidak bisa ditulisi: token tetap dipakai dari memori
    cfg["token"] = res["token"]
    print("[MAGMA] login berhasil, berlaku sampai", res.get("expired_at"))
    return res["token"]


def _token(cfg):
    if cfg["token"]:
        return cfg["token"]
    if os.path.exists(TOKEN_FILE):
        t = _read(TOKEN_FILE).strip()
        if t:
            return t
    return _login(cfg)


def _fetch(cfg):
    try:
        return _call(BASE + "/v2/volcano/list", token=_token(cfg))
    except urllib.error.HTTPError as e:
        if e.code != 401:
            raise
        if os.path.exists(TOKEN_FILE):
            os.remove(TOKEN_FILE)
        cfg["token"] = None
        return _call(BASE + "/v2/volcano/list", token=_login(cfg))  # login ulang sekali, maks 1x/jam


def refresh():
    """Ambil data baru dan simpan ke cache. Mengembalikan detik tunggu sebelum boleh coba lagi."""
    cfg = _config()
    if not (cfg["token"] or (cfg["app_id"] and cfg["secret"]) or os.path.exists(TOKEN_FILE)):
        STATE.update(ok=False, msg="kunci MAGMA tidak ada (magma.env / environment variable), memakai cache")
        return REFRESH
    try:
        rows = []
        for g in _fetch(cfg):
            if g.get("ga_status") is None or g.get("ga_lat_gapi") is None:
                continue
            rows.append([g["ga_code"], g["ga_nama_gapi"], int(g["ga_status"]),
                         float(g["ga_lat_gapi"]), float(g["ga_lon_gapi"]),
                         ((g.get("since") or {}).get("date") or "-")[:10]])
        if not rows:
            raise ValueError("data kosong")
        now = time.time()
        with _lock:
            _write(CACHE_FILE, json.dumps({"ts": int(now), "at": wib(now), "rows": rows}))
        STATE.update(ok=True, msg="data MAGMA terbaru: %d gunung, %s" % (len(rows), wib(now)))
        print("[MAGMA] data diperbarui:", len(rows), "gunung")
        return REFRESH
    except urllib.error.HTTPError as e:
        wait = int(e.headers.get("Retry-After") or REFRESH)
        STATE.update(ok=False, msg="MAGMA menolak (HTTP %d), memakai cache" % e.code)
        print("[MAGMA] ditolak:", e.code, e.read().decode("utf-8", "replace")[:200])
        return max(wait, 60)
    except Exception as e:  # tanpa internet, kunci salah, dsb: server game tetap jalan
        STATE.update(ok=False, msg="gagal ambil data (%s), memakai cache" % type(e).__name__)
        print("[MAGMA] gagal:", type(e).__name__, e)
        return REFRESH


def _loop():
    while True:
        time.sleep(refresh())


def start():
    threading.Thread(target=_loop, daemon=True).start()


def _cache_time(live):
    """Waktu cache (epoch). Cache lama hanya punya teks 'at' (jam laptop, WIB)."""
    if "ts" in live:
        return live["ts"]
    try:
        return int(time.mktime(time.strptime(live["at"][:16], "%d-%m-%Y %H:%M")) - time.timezone - WIB)
    except (KeyError, ValueError):
        return 0


def data_js():
    """Isi js/data.js dari cache. None kalau belum ada cache (pakai file data contoh)."""
    with _lock:
        if not os.path.exists(CACHE_FILE):
            return None
        try:
            live = json.loads(_read(CACHE_FILE))
        except ValueError:
            return None
    ts = _cache_time(live)
    at = wib(ts) if ts else live.get("at", "-")
    stale = time.time() - ts > STALE_AFTER
    note = ("Sumber data gunung api: MAGMA Indonesia, PVMBG. Terakhir diperbarui %s.%s "
            "Aplikasi ini adalah prototipe edukasi dan bukan kanal peringatan resmi PVMBG. "
            "Informasi resmi dan terkini: magma.esdm.go.id, BMKG, BNPB. Darurat: 112."
            % (at, " Data ini mungkin sudah tidak terkini, cek status resmi di MAGMA." if stale else ""))
    return ("window.LIVE=true;window.MAGMA_AT=" + json.dumps(at) + ";window.MAGMA_STALE=" + json.dumps(stale) +
            ";var V=" + json.dumps(live["rows"]) + ";\n"
            "(function(){var n=document.querySelector('.w>p.note');if(n)n.textContent=" + json.dumps(note) + ";})();")

"""Server SiagaBumi: web, Duel Siaga (multiplayer), dan penarik data MAGMA. Tidak perlu install library apa pun.

Jalankan:   python duel_server.py          (port lain: python duel_server.py 8080)
Lalu buka alamat yang muncul di terminal. HP lain harus di WiFi/hotspot yang sama.
Server ini juga menampilkan seluruh web SiagaBumi, jadi tidak perlu Live Server.
"""
import json
import os
import random
import socket
import sys
import threading
import time
import urllib.parse
import uuid

import magma
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

DIR = os.path.dirname(os.path.abspath(__file__))
PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 8000
N, QT, RV, ST = 7, 10.0, 3.2, 4.5   # jumlah soal, detik per soal, detik pembahasan, detik layar VS
GONE = 8.0                           # detik tanpa kabar = dianggap keluar
AVS = ["a1", "a2", "a3", "a4", "a5", "a6", "a7", "a8"]  # kode avatar, gambarnya di js/icons.js
LETTERS = "ABCDEFGHJKLMNPQRSTUVWXYZ"
TYPES = {".html": "text/html", ".css": "text/css", ".js": "text/javascript", ".png": "image/png",
         ".jpg": "image/jpeg", ".svg": "image/svg+xml", ".ico": "image/x-icon", ".webp": "image/webp"}

with open(os.path.join(DIR, "js", "duel-soal.js"), encoding="utf-8-sig") as f:
    _t = f.read()
Q = json.loads(_t[_t.index("["):_t.rindex("]") + 1])

LOCK = threading.Lock()
ROOMS = {}     # kode -> room
PLAYERS = {}   # pid -> kode room


def lan_ips():
    ips = set()
    try:
        s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
        s.connect(("10.255.255.255", 1))  # tidak mengirim apa pun, hanya memilih kartu jaringan
        ips.add(s.getsockname()[0])
        s.close()
    except OSError:
        pass
    try:
        for info in socket.getaddrinfo(socket.gethostname(), None, socket.AF_INET):
            ips.add(info[4][0])
    except OSError:
        pass
    return sorted(ip for ip in ips if not ip.startswith("127.") and not ip.startswith("169.254."))


def new_player(body):
    name = "".join(ch for ch in str(body.get("name", "")) if ch.isprintable()).strip()[:14] or "Pemain"
    av = body.get("av") if body.get("av") in AVS else AVS[0]
    pid = uuid.uuid4().hex
    return {"pid": pid, "name": name, "av": av, "ans": {}, "rm": False, "left": False, "seen": time.time()}


def new_room(pub):
    while True:
        code = "".join(random.choice(LETTERS) for _ in range(4))
        if code not in ROOMS:
            break
    r = {"code": code, "pub": pub, "p": [], "st": "wait", "round": 0, "qi": 0, "t": 0, "qs": [], "abort": False}
    ROOMS[code] = r
    return r


def add(r, p):
    r["p"].append(p)
    PLAYERS[p["pid"]] = r["code"]
    tick(r)
    return {"pid": p["pid"], "code": r["code"]}


def start(r):
    r["round"] += 1
    r.update(st="start", t=time.time() + ST, qi=0, abort=False, qs=random.sample(range(len(Q)), N))
    for p in r["p"]:
        p["ans"], p["rm"] = {}, False


def tick(r):
    now = time.time()
    for p in r["p"]:
        if not p["left"] and now - p["seen"] > GONE:
            p["left"] = True
    if r["st"] == "wait":
        r["p"] = [p for p in r["p"] if not p["left"]]
        if len(r["p"]) == 2:
            start(r)
        return
    if r["st"] in ("start", "q", "rev") and any(p["left"] for p in r["p"]):
        r["st"], r["abort"] = "end", True
        return
    changed = True
    while changed:
        changed = False
        if r["st"] == "start" and now >= r["t"]:
            r["st"], r["t"] = "q", r["t"] + QT
            changed = True
        elif r["st"] == "q" and (now >= r["t"] or all(r["qi"] in p["ans"] for p in r["p"])):
            r["st"], r["t"] = "rev", min(now, r["t"]) + RV
            changed = True
        elif r["st"] == "rev" and now >= r["t"]:
            r["qi"] += 1
            if r["qi"] >= N:
                r["st"] = "end"
            else:
                r["st"], r["t"] = "q", r["t"] + QT
            changed = True


def view(r, i):
    now, st, qi, me = time.time(), r["st"], r["qi"], r["p"][i]
    up = qi if st == "q" else qi + 1 if st == "rev" else N if st == "end" else 0
    v = {"st": st, "qi": qi, "n": N, "round": r["round"], "me": i, "code": r["code"], "pub": r["pub"],
         "tLeft": max(0, int((r["t"] - now) * 1000)) if st in ("start", "q", "rev") else 0,
         "x2": qi == N - 1, "abort": r["abort"], "hist": [], "players": [
             {"name": p["name"], "av": p["av"], "left": p["left"], "rm": p["rm"], "bot": False,
              "score": sum(p["ans"][k]["g"] for k in range(up) if k in p["ans"]),
              "answered": st == "q" and qi in p["ans"]} for p in r["p"]]}
    if st not in ("wait", "start"):
        v["hist"] = [bool(me["ans"].get(k, {}).get("ok")) for k in range(up)]
    if st in ("q", "rev"):
        q, a = Q[r["qs"][qi]], me["ans"].get(qi)
        v["q"] = {"k": q["k"], "q": q["q"], "o": q["o"]}
        v["myPick"] = a["c"] if a else None
        if a:
            v["my"] = {"a": q["a"], "ok": a["ok"], "gain": a["g"]}
        if st == "rev":
            v["rev"] = {"a": q["a"], "e": q["e"],
                        "picks": [p["ans"][qi]["c"] if qi in p["ans"] else None for p in r["p"]],
                        "gains": [p["ans"][qi]["g"] if qi in p["ans"] else 0 for p in r["p"]]}
    if st == "end":
        v["review"] = []
        for k, qx in enumerate(r["qs"]):
            q, a = Q[qx], me["ans"].get(k)
            v["review"].append({"q": q["q"], "ans": q["o"][q["a"]], "mine": q["o"][a["c"]] if a else None,
                                "ok": bool(a and a["ok"]), "e": q["e"]})
    return v


def find(pid):
    r = ROOMS.get(PLAYERS.get(pid or ""))
    if not r:
        return None, None
    for i, p in enumerate(r["p"]):
        if p["pid"] == pid:
            p["seen"] = time.time() if not p["left"] else p["seen"]
            return r, i
    return None, None


def cleanup():
    now = time.time()
    for code in list(ROOMS):
        r = ROOMS[code]
        if not r["p"] or all(now - p["seen"] > 120 for p in r["p"]):
            for p in r["p"]:
                PLAYERS.pop(p["pid"], None)
            del ROOMS[code]


def handle(action, body, query):
    cleanup()
    if action == "ping":
        return {"ok": True, "urls": ["http://%s:%d" % (ip, PORT) for ip in lan_ips()]}
    if action == "queue":
        for r in ROOMS.values():
            if r["pub"] and r["st"] == "wait":
                tick(r)
                if len(r["p"]) == 1 and time.time() - r["p"][0]["seen"] < 4:
                    return add(r, new_player(body))
        return add(new_room(True), new_player(body))
    if action == "create":
        return add(new_room(False), new_player(body))
    if action == "join":
        r = ROOMS.get(str(body.get("code", "")).upper().strip())
        if not r or r["pub"]:
            return {"err": "Kode room tidak ditemukan. Cek lagi hurufnya."}
        tick(r)
        if r["st"] != "wait" or len(r["p"]) != 1:
            return {"err": "Room sudah penuh atau permainan sudah berjalan."}
        return add(r, new_player(body))
    pid = query.get("pid", [None])[0] if action == "state" else body.get("pid")
    r, i = find(pid)
    if not r:
        return {"err": "Sesi duel sudah berakhir."}
    if action == "state":
        tick(r)
        return view(r, i)
    if action == "answer":
        tick(r)
        p, qi, c = r["p"][i], body.get("qi"), body.get("c")
        if r["st"] != "q" or qi != r["qi"] or qi in p["ans"] or c not in (0, 1, 2, 3):
            return {"err": "Waktu menjawab sudah lewat."}
        q = Q[r["qs"][qi]]
        ok = c == q["a"]
        rem = max(0.0, r["t"] - time.time())
        g = int(100 + 100 * rem / QT + 0.5) * (2 if qi == N - 1 else 1) if ok else 0
        p["ans"][qi] = {"c": c, "ok": ok, "g": g}
        tick(r)
        return {"a": q["a"], "ok": ok, "gain": g}
    if action == "rematch":
        tick(r)
        if r["st"] != "end" or any(p["left"] for p in r["p"]):
            return {"err": "Lawan sudah keluar."}
        r["p"][i]["rm"] = True
        if all(p["rm"] for p in r["p"]):
            start(r)
        return {"ok": True}
    if action == "leave":
        r["p"][i]["left"] = True
        PLAYERS.pop(pid, None)
        tick(r)
        return {"ok": True}
    return {"err": "Perintah tidak dikenal."}


class Handler(BaseHTTPRequestHandler):
    def log_message(self, *args):
        pass  # polling terjadi beberapa kali per detik, jadi log dimatikan

    def send(self, code, body, kind):
        self.send_response(code)
        self.send_header("Content-Type", kind + "; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(body)

    def api(self, body):
        url = urllib.parse.urlparse(self.path)
        action = url.path[len("/api/duel/"):]
        with LOCK:
            out = handle(action, body, urllib.parse.parse_qs(url.query))
        self.send(200, json.dumps(out).encode("utf-8"), "application/json")

    def do_POST(self):
        if not self.path.startswith("/api/duel/"):
            return self.send_error(404)
        n = min(int(self.headers.get("Content-Length") or 0), 4096)
        try:
            body = json.loads(self.rfile.read(n) or b"{}")
            body = body if isinstance(body, dict) else {}
        except ValueError:
            body = {}
        self.api(body)

    def do_GET(self):
        if self.path.startswith("/api/duel/"):
            return self.api({})
        if self.path.startswith("/api/magma/status"):
            return self.send(200, json.dumps(magma.STATE).encode("utf-8"), "application/json")
        if urllib.parse.urlparse(self.path).path == "/js/data.js":
            live = magma.data_js()  # data MAGMA asli kalau ada, kalau tidak pakai file data contoh
            if live:
                return self.send(200, live.encode("utf-8"), "text/javascript")
        rel = urllib.parse.unquote(urllib.parse.urlparse(self.path).path).lstrip("/") or "index.html"
        full = os.path.realpath(os.path.join(DIR, rel))
        ext = os.path.splitext(full)[1].lower()
        if (not full.startswith(DIR + os.sep) or ext not in TYPES or not os.path.isfile(full)
                or any(part.startswith(".") for part in rel.split("/"))):
            return self.send_error(404)
        with open(full, "rb") as f:
            self.send(200, f.read(), TYPES[ext])


if __name__ == "__main__":
    try:
        server = ThreadingHTTPServer(("0.0.0.0", PORT), Handler)
    except OSError:
        sys.exit("Port %d sedang dipakai. Tutup server lain, atau jalankan: python duel_server.py 8080" % PORT)
    magma.start()  # ambil data MAGMA di latar belakang (butuh magma.env, kalau tidak ada dilewati)
    print("=" * 52)
    print("  SIAGABUMI siap (web + Duel Siaga + data MAGMA)")
    print("  Laptop ini : http://localhost:%d" % PORT)
    for ip in lan_ips():
        print("  HP lain    : http://%s:%d" % (ip, PORT))
    print("  (HP lain harus di WiFi/hotspot yang sama)")
    print("  Kalau Windows minta izin firewall, pilih Allow.")
    print("  Tekan Ctrl+C untuk berhenti.")
    print("=" * 52)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nServer berhenti.")

# SiagaBumi (prototipe)

Prototipe web edukasi kesiapsiagaan bencana dengan dua fitur: **Kenali Risikomu** dan **Disaster Academy**.

## Cara menjalankan
Buka `index.html` di browser (klik dua kali). Tidak perlu instalasi atau server.
Untuk uji GPS dengan benar, jalankan lewat server lokal (GPS butuh HTTPS atau localhost):

    python3 -m http.server 8000
    # buka http://localhost:8000

## Duel Siaga (multiplayer)
Kuis duel 1 lawan 1 ala Hago: 7 soal acak dari 26 soal, 10 detik per soal, bonus kecepatan, soal terakhir poin ganda, lalu pembahasan.
Tanpa login, cukup nama panggilan dan avatar. Cara cari lawan:
- **Cari Lawan**: dipasangkan otomatis dengan pemain lain yang sedang menunggu. Kalau 45 detik tidak ada, dialihkan ke Bot.
- **Main dengan Teman**: buat room, bagikan kode 4 huruf, teman memasukkan kodenya.
- **Lawan Bot**: jalan tanpa server, juga saat dibuka lewat Live Server atau klik dua kali.

Menjalankan mode online (semua perangkat di WiFi atau hotspot yang sama):

    python duel_server.py
    # atau klik dua kali "Jalankan SiagaBumi.bat" (Windows)

Buka alamat yang muncul di terminal. Laptop: `http://localhost:8000`, HP lain: `http://IP-laptop:8000`.
Kalau Windows minta izin firewall, pilih Allow. Untuk demo, pakai hotspot HP karena WiFi kampus sering memblokir sambungan antarperangkat.
Port lain: `python duel_server.py 8080`.

File duel: `duel_server.py`, `js/duel.js`, `js/duel-soal.js` (bank soal, JSON murni), `css/duel.css`.
Server ini hanya untuk duel dan menampilkan halaman web; tidak memegang kredensial MAGMA.

## 72 Jam Siaga (simulasi keputusan)
Status gunung naik dari Siaga ke Awas dalam 72 jam (4 babak). Tiap babak pemain memilih 2 dari 6 aksi dalam 25 detik,
lalu melihat dampaknya pada Keselamatan, Kesiapan, dan Info. Akhir permainan: skor, keputusan tepat dan berisiko, serta langkah yang terlewat.
Gunung di cerita diambil dari data `V`. Kalau pemain sudah cek lokasi di Kenali Risikomu, gunung terdekat dan anggota keluarganya terpilih otomatis.
File: `js/siaga72.js`, `css/siaga72.css`. Tidak butuh server.

## Untuk tim API: format data gunung api
Semua fitur (Kenali Risikomu, 72 Jam Siaga) membaca variabel global `V` dari `js/data.js`:

    var V=[["MER","Merapi",3,-7.54,110.44,"2026-12-05"], ...];
    // [kode, nama, level 1-4, lintang, bujur, tanggal laporan]

Dari MAGMA Open API v2, `GET /v2/volcano/list` sudah berisi semuanya:
`ga_code`, `ga_nama_gapi`, `ga_status`, `ga_lat_gapi`, `ga_lon_gapi`, `since.date`.
Cukup buat backend yang menghasilkan `js/data.js` dalam format di atas (key MAGMA tetap di server, simpan hasil terakhir di cache
agar demo tetap jalan setelah key habis). Frontend tidak perlu diubah.

## Fitur interaktif
- Pop-up “Tahukah kamu?” (muncul saat dibuka, setelah cek lokasi, dan lewat tombol 💡) dengan ajakan ke fitur terkait.
- Game aksi: Tas Siaga Kilat (berpacu waktu), Lari dari Lahar (simulasi grid), Fakta atau Hoaks; ditambah tiga simulasi keputusan.

## Struktur
- `index.html` kerangka halaman
- `css/style.css` tampilan (mode terang dan gelap, mobile-first)
- `js/data.js` cuplikan data gunung api (contoh, bukan data langsung)
- `js/content.js` konten statis: provinsi, panduan, materi, fakta, kuis, game
- `js/app.js` logika aplikasi dan penyimpanan progres (localStorage)
- `js/duel.js`, `js/duel-soal.js`, `css/duel.css`, `duel_server.py` fitur Duel Siaga
- `js/siaga72.js`, `css/siaga72.css` fitur 72 Jam Siaga

## Catatan data
- Data gunung api diambil dari MAGMA Open API v2 (`GET /v2/volcano/list`) oleh backend (`magma.py`), disimpan di `magma_cache.json`, dan diperbarui tiap 10 menit.
- Setiap tampilan data menyebut sumber "MAGMA Indonesia, PVMBG", waktu pembaruan (WIB), dan keterangan bahwa aplikasi ini bukan kanal peringatan resmi PVMBG. Cache yang lebih tua dari 3 jam ditandai "mungkin sudah tidak terkini".
- Kalau belum ada cache sama sekali, web memakai `js/data.js` (contoh dari dokumentasi MAGMA, 4–5 Des 2026) dan menandainya sebagai data contoh.
- Titik provinsi adalah perkiraan titik tengah. Data kerawanan gempa, banjir, tsunami, longsor, dan titik evakuasi belum tersedia; sumber resmi: InaRISK BNPB, Portal MBG PVMBG, BMKG.
- Prototipe ini bukan sistem peringatan resmi.

## Menjalankan di laptop (web + Duel + data MAGMA)
1. Klik dua kali `Jalankan SiagaBumi.bat` (atau `python duel_server.py`), lalu buka http://localhost:8000.
2. Data asli MAGMA: salin `.env.example` menjadi `magma.env`, isi `MAGMA_TOKEN` (atau `MAGMA_APP_ID` dan `MAGMA_SECRET_KEY`), jalankan ulang server.
   - Tanpa kunci, web memakai cache terakhir (`magma_cache.json`), atau data contoh kalau cache tidak ada.
   - Login ke MAGMA paling banyak 1x per jam; token disimpan di `magma_token.txt` dan dipakai ulang.
   - Cek status: http://localhost:8000/api/magma/status
3. Kunci tidak pernah dikirim ke browser. File `.env`, `.json`, `.txt`, `.py` tidak bisa diakses lewat web.
4. `magma.env` dan `magma_token.txt` tidak boleh di-upload (sudah ada di `.gitignore`).

## Deploy online (Hugging Face Spaces, Docker)
Server ini harus jalan terus (room Duel disimpan di memori, data MAGMA diambil berkala), jadi dipasang sebagai
container Docker, bukan di hosting serverless. Frontend ikut disajikan oleh server yang sama.
- Buat Space baru dengan SDK **Docker** (Blank), hardware CPU basic (gratis), visibility Public.
- Upload kode beserta `Dockerfile` (tanpa `README.md`, karena README milik Space berisi konfigurasi Space).
- Isi kunci di Settings > Variables and secrets sebagai **Secret**: `MAGMA_TOKEN` (wajib), `MAGMA_APP_ID` dan
  `MAGMA_SECRET_KEY` (cadangan). Lihat `.env.example`.
- Server berjalan di port 7860 (diatur di `Dockerfile`), HTTPS disediakan otomatis oleh Hugging Face.
- `Dockerfile` hanya memakai image resmi `python:3.12-slim`, sehingga aplikasi yang sama juga bisa dijalankan di
  server mana pun yang mendukung Docker (misalnya server milik PVMBG): `docker build -t siagabumi .` lalu
  `docker run -p 8000:7860 -e MAGMA_TOKEN=... siagabumi`.

## Komponen dan dependensi
- Python 3.12 (pustaka standar saja), lisensi PSF. Image Docker: `python:3.12-slim` (Docker Official Image, open source). Tidak ada library, framework, atau paket npm/pip pihak ketiga.
- Frontend: HTML, CSS, JavaScript murni, tanpa library.
- API eksternal: MAGMA Open API v2, PVMBG (data status gunung api).
- Video edukasi diputar lewat YouTube embed (youtube-nocookie.com). Layanan ini proprietary; alternatif open source pengganti: video di-host sendiri dengan tag HTML5 `<video>`.
- Pemindaian kerentanan dependensi: tidak ada dependensi pihak ketiga yang perlu dipindai (`requirements.txt` kosong).

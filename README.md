# SiagaBumi (prototipe)

Web edukasi kesiapsiagaan bencana geologi (gunung api, gempa bumi, tsunami) yang memakai data status gunung api dari MAGMA Open API v2 (PVMBG).

Fitur utama: **Kenali Risikomu**, **Disaster Academy** (video edukasi dan kuis), **Duel Siaga**, **72 Jam Siaga**, dan **Agais** (pemandu).

## Cara menjalankan (ringkas)
    python duel_server.py
    # buka http://localhost:8000

Butuh Python 3 saja, tanpa instalasi library. Kalau hanya membuka `index.html` (klik dua kali), web tetap tampil,
tetapi data MAGMA asli dan Duel online tidak jalan. Langkah lengkap ada di bagian "Menjalankan di laptop".

## Disaster Academy: Video dan Kuis
- Tab **Video**: 3 bencana (gempa bumi, gunung api, tsunami) × 4 tema (tanda-tanda sebelum bencana, mitigasi pra bencana,
  saat terjadi bencana, penanganan pasca bencana). Link YouTube diisi di `js/video.js`; kalau link kosong, kartu menampilkan "Video belum tersedia".
- Tab **Kuis**: kuis dasar ditambah 6 kuis video (60 soal, tema 1 dan 3 tiap bencana) dari `js/kuis-soal.js`. Nilai terbaik tersimpan di browser (localStorage).

## Agais (pemandu)
Rusa pemandu di sisi kanan layar (di HP: kepala di pojok kanan bawah). Tanpa AI: semua jawabannya diambil dari materi web ini
(status gunung, panduan, level, fakta) dan glosarium di `js/agais.js`.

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
Server yang sama juga menampilkan halaman web dan mengambil data MAGMA (lihat `magma.py`); kunci MAGMA hanya ada di server, tidak pernah dikirim ke browser.

## 72 Jam Siaga (simulasi keputusan)
Status gunung naik dari Siaga ke Awas dalam 72 jam (4 babak). Tiap babak pemain memilih 2 dari 6 aksi dalam 25 detik,
lalu melihat dampaknya pada Keselamatan, Kesiapan, dan Info. Akhir permainan: skor, keputusan tepat dan berisiko, serta langkah yang terlewat.
Gunung di cerita diambil dari data `V`. Kalau pemain sudah cek lokasi di Kenali Risikomu, gunung terdekat dan anggota keluarganya terpilih otomatis.
File: `js/siaga72.js`, `css/siaga72.css`. Tidak butuh server.

## Alur data gunung api
`magma.py` mengambil `GET /v2/volcano/list` dari MAGMA Open API v2 (`ga_code`, `ga_nama_gapi`, `ga_status`, `ga_lat_gapi`, `ga_lon_gapi`, `since.date`),
lalu server mengirimkannya ke browser sebagai variabel global `V` di `js/data.js`:

    var V=[["MER","Merapi",3,-7.54,110.44,"2026-12-05"], ...];
    // [kode, nama, level 1-4, lintang, bujur, tanggal laporan]

Hasil terakhir disimpan di `magma_cache.json` agar web tetap jalan kalau MAGMA tidak bisa diakses.

## Fitur interaktif
- Pop-up “Tahukah kamu?” (muncul saat dibuka, setelah cek lokasi, dan lewat tombol 💡) dengan ajakan ke fitur terkait.
- Game aksi: Tas Siaga Kilat (berpacu waktu), Lari dari Lahar (simulasi grid), Fakta atau Hoaks; ditambah tiga simulasi keputusan.

## Struktur
- `index.html` kerangka halaman
- `duel_server.py` server web (halaman, Duel online, data MAGMA); `magma.py` pengambil data MAGMA + cache
- `js/video.js` daftar video, `js/kuis-soal.js` bank soal kuis video
- `js/agais.js`, `css/agais.css`, `img/` pemandu Agais; `js/icons.js` ikon; `js/side.js` kolom samping
- `css/style.css` tampilan (mode terang dan gelap, mobile-first)
- `js/data.js` cuplikan data gunung api (contoh, bukan data langsung)
- `js/content.js` konten statis: provinsi, panduan, materi, fakta, kuis, game
- `js/app.js` logika aplikasi dan penyimpanan progres (localStorage)
- `js/duel.js`, `js/duel-soal.js`, `css/duel.css` fitur Duel Siaga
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

## Deploy online (Render)
Aplikasi butuh server yang terus menyala (Duel online menyimpan room di memori), jadi dideploy sebagai Web Service di Render, bukan hosting statis/serverless.

1. Render → **New → Web Service** → sambungkan repository ini (bisa lewat **Public Git Repository**).
2. Pengaturan:
   - Language: **Python 3**, Branch: `main`, Region: Singapore, Root Directory: kosong
   - Build Command: `pip install -r requirements.txt`
   - Start Command: `python duel_server.py $PORT`
   - Instance Type: **Free**
3. Environment Variables (diisi di Render, **bukan** di file repository):
   `MAGMA_TOKEN`, `MAGMA_APP_ID`, `MAGMA_SECRET_KEY` (contoh nama ada di `.env.example`), dan `PYTHONUNBUFFERED=1`.
4. Setelah status **Live**, cek `https://<nama-service>.onrender.com/api/magma/status` harus berisi `"ok": true`.
5. Render memberi HTTPS otomatis. Versi gratis "tidur" setelah 15 menit tanpa pengunjung; kunjungan pertama butuh sekitar 1 menit.

`Dockerfile` juga disediakan untuk host berbasis Docker (opsional, tidak dipakai di Render dengan Language Python 3).

## Komponen dan dependensi
- Python 3.12 (pustaka standar saja), lisensi PSF. Image Docker: `python:3.12-slim` (Docker Official Image, open source). Tidak ada library, framework, atau paket npm/pip pihak ketiga.
- Frontend: HTML, CSS, JavaScript murni, tanpa library.
- API eksternal: MAGMA Open API v2, PVMBG (data status gunung api).
- Video edukasi diputar lewat YouTube embed (youtube-nocookie.com). Layanan ini proprietary; alternatif open source pengganti: video di-host sendiri dengan tag HTML5 `<video>`.
- Pemindaian kerentanan dependensi: tidak ada dependensi pihak ketiga yang perlu dipindai (`requirements.txt` kosong).

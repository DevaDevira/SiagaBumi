// ===================== BANK SOAL KUIS VIDEO =====================
// Sumber: dokumen "Bank Soal Quiz – Seri Edukasi Kebencanaan" (10 soal per video).
// Tampil di Disaster Academy > tab Kuis, dan tombol kuis di kartu video yang sama.
// Format tiap soal:
//   q = pertanyaan, o = 4 pilihan jawaban, a = nomor jawaban benar (0 = A, 1 = B, 2 = C, 3 = D)
//   e = penjelasan (boleh dikosongkan; kalau diisi, muncul setelah pengguna menjawab)
// bencana + tema menghubungkan kuis ke video di js/video.js (tema 1 = tanda-tanda, tema 3 = saat bencana).
// ================================================================

var KUIS = [
  {
    id: "gunung1", bencana: "gunung", tema: 1, ikon: "🌋",
    judul: "Kenali Tanda Gunung Api Akan Meletus",
    soal: [
      {"q": "Apa yang dimaksud dengan peningkatan aktivitas gunung api?", "o": ["Gunung api sudah pasti meletus dalam waktu dekat", "Magma dan gas di dalam gunung mulai bergerak naik, sehingga kondisi gunung berubah dari normalnya", "Gunung api berhenti mengeluarkan asap", "Suhu udara di sekitar gunung turun drastis"], "a": 1, "e": ""},
      {"q": "Apa yang menyebabkan gempa vulkanik makin sering?", "o": ["Angin kencang di puncak gunung", "Hujan deras di lereng gunung", "Desakan magma dan gas", "Banyaknya pendaki di jalur pendakian"], "a": 2, "e": ""},
      {"q": "Apa yang dimaksud dengan gempa guguran?", "o": ["Gempa akibat pergeseran lempeng di dasar laut", "Getaran akibat kendaraan berat yang melintas", "Gempa susulan yang terjadi setelah letusan", "Getaran saat batuan atau lava di puncak runtuh"], "a": 3, "e": ""},
      {"q": "Mengapa penggembungan tubuh gunung sulit dilihat langsung oleh masyarakat?", "o": ["Perubahannya sangat kecil, sehingga diukur dengan alat seperti GPS dan tiltmeter", "Penggembungan hanya terjadi pada malam hari", "Gunung selalu tertutup kabut tebal", "Penggembungan hanya terjadi di bawah laut"], "a": 0, "e": ""},
      {"q": "Perubahan kondisi kawah seperti apa yang bisa menjadi tanda peningkatan aktivitas?", "o": ["Kawah membeku dan tertutup es", "Suhu naik, asap makin tebal, makin tinggi, atau berubah warna", "Kawah terisi penuh oleh air hujan", "Asap kawah hilang sama sekali untuk selamanya"], "a": 1, "e": ""},
      {"q": "Mengapa satu gejala saja tidak bisa dijadikan patokan bahwa gunung akan meletus?", "o": ["Karena semua gejala gunung api selalu palsu", "Karena gunung api tidak pernah menunjukkan tanda apa pun", "Karena satu gejala belum tentu berarti meletus, dan tidak semua tanda bisa dilihat sendiri", "Karena hanya hewan yang bisa merasakan tanda letusan"], "a": 2, "e": ""},
      {"q": "Lembaga apa yang memantau gunung api terus-menerus dan menetapkan statusnya?", "o": ["BMKG", "Kantor kepala desa", "PVMBG", "Kelompok pendaki gunung"], "a": 2, "e": ""},
      {"q": "Apa arti status Level II (Waspada)?", "o": ["Letusan sudah dimulai", "Aktivitas mulai meningkat; jangan beraktivitas di sekitar kawah sesuai radius yang ditetapkan", "Tidak ada peningkatan aktivitas sama sekali", "Semua warga wajib langsung mengungsi"], "a": 1, "e": ""},
      {"q": "Apa arti status Level IV (Awas)?", "o": ["Gunung sudah tidak aktif lagi", "Aktivitas gunung kembali normal", "Masyarakat boleh mendekati kawah untuk melihat", "Letusan sudah dimulai atau sangat mungkin segera terjadi; segera mengungsi dari zona bahaya sesuai arahan petugas"], "a": 3, "e": ""},
      {"q": "Di mana masyarakat bisa mengecek status gunung api terbaru?", "o": ["Situs dan aplikasi MAGMA Indonesia dari PVMBG, Pos Pengamatan Gunung Api, atau arahan BPBD setempat", "Pesan berantai di grup percakapan", "Ramalan cuaca di televisi", "Perkiraan dari para pendaki"], "a": 0, "e": ""}
    ]
  },
  {
    id: "gunung3", bencana: "gunung", tema: 3, ikon: "🌋",
    judul: "Menyelamatkan Diri Saat Gunung Api Meletus",
    soal: [
      {"q": "Apa langkah pertama ketika menerima informasi erupsi atau perintah evakuasi?", "o": ["Menunggu sampai melihat letusan dengan mata sendiri", "Pulang dulu untuk mengambil barang berharga", "Tetap tenang, pantau info resmi PVMBG dan BPBD, lalu ikuti arahan petugas", "Mendekati kawah untuk memastikan kondisi gunung"], "a": 2, "e": ""},
      {"q": "Apa saja isi tas siaga yang disebutkan dalam video?", "o": ["Dokumen penting, obat, makanan, air, senter, masker, dan kacamata", "Perhiasan, televisi, dan peralatan dapur", "Tenda besar, kompor gas, dan kursi lipat", "Mainan, buku cerita, dan bantal"], "a": 0, "e": ""},
      {"q": "Jalur evakuasi gunung api dibuat untuk menghindari wilayah apa?", "o": ["Jalan raya utama", "Lembah dan aliran sungai", "Lapangan terbuka", "Kantor pemerintah"], "a": 1, "e": ""},
      {"q": "Sampai kapan masyarakat harus tetap berada di tempat pengungsian?", "o": ["Sampai letusan pertama selesai", "Sampai merasa bosan menunggu", "Sampai keesokan harinya", "Sampai petugas menyatakan kondisi aman"], "a": 3, "e": ""},
      {"q": "Masker seperti apa yang disarankan untuk melindungi pernapasan dari abu vulkanik?", "o": ["Kain tipis yang dibasahi", "Masker yang rapat, sebaiknya jenis N95", "Masker selam (scuba)", "Tidak perlu masker jika abu sedikit"], "a": 1, "e": ""},
      {"q": "Benda apa yang tidak boleh dipakai saat melindungi mata dari abu vulkanik?", "o": ["Kacamata pelindung", "Baju tertutup", "Masker yang rapat", "Lensa kontak"], "a": 3, "e": ""},
      {"q": "Apa yang sebaiknya dilakukan saat terjadi hujan abu?", "o": ["Tetap di dalam rumah serta menutup pintu, jendela, dan ventilasi", "Membuka jendela agar udara tetap mengalir", "Berkendara secepatnya ke luar kota", "Menjemur pakaian di luar rumah"], "a": 0, "e": ""},
      {"q": "Apa kunci keselamatan dari bahaya awan panas?", "o": ["Berlari sekencang mungkin saat awan panas terlihat", "Berlindung di lembah sungai", "Sudah berada di luar zona bahaya sebelum awan panas terjadi", "Menyiram rumah dengan air"], "a": 2, "e": ""},
      {"q": "Kapan lahar dapat terjadi?", "o": ["Saat endapan material vulkanik di sungai bercampur air hujan, bahkan setelah erupsi reda", "Hanya saat lava pertama kali keluar dari kawah", "Saat angin membawa abu ke kota", "Saat terjadi gempa di bawah laut"], "a": 0, "e": ""},
      {"q": "Manakah yang tidak boleh dilakukan saat erupsi berlangsung?", "o": ["Mengikuti jalur evakuasi", "Mendekati zona bahaya demi foto atau wisata", "Memakai masker dan kacamata pelindung", "Mengikuti arahan petugas"], "a": 1, "e": ""}
    ]
  },
  {
    id: "gempa1", bencana: "gempa", tema: 1, ikon: "🫨",
    judul: "Bisakah Gempa Bumi Diketahui Sebelumnya?",
    soal: [
      {"q": "Apa penyebab terjadinya gempa bumi tektonik?", "o": ["Perubahan cuaca yang sangat panas", "Gelombang laut yang menghantam pantai", "Lempeng bumi yang terus bergerak membuat tekanan menumpuk, lalu energinya dilepaskan tiba-tiba", "Getaran dari kendaraan dan bangunan tinggi"], "a": 2, "e": ""},
      {"q": "Indonesia berada di pertemuan tiga lempeng. Lempeng apa saja?", "o": ["Indo-Australia, Eurasia, dan Pasifik", "Afrika, Amerika, dan Antartika", "Pasifik, Antartika, dan Afrika", "Eurasia, Amerika, dan Afrika"], "a": 0, "e": ""},
      {"q": "Lewat jalur apa energi gempa dilepaskan ketika batuan tak lagi kuat menahan tekanan?", "o": ["Lewat aliran sungai bawah tanah", "Lewat kawah gunung api", "Lewat lapisan awan", "Lewat patahan atau sesar"], "a": 3, "e": ""},
      {"q": "Menurut BMKG, bisakah gempa bumi diprediksi saat ini?", "o": ["Bisa, dengan melihat perilaku hewan", "Belum ada yang bisa memastikan kapan, di mana, dan berapa kekuatan gempa", "Bisa, asalkan cuaca sedang panas", "Bisa, satu minggu sebelum gempa terjadi"], "a": 1, "e": ""},
      {"q": "Apa syarat sebuah prediksi gempa dianggap sah?", "o": ["Disebarkan oleh banyak orang", "Menyebut nama daerahnya saja", "Menyebut waktu, lokasi, dan kekuatannya sekaligus", "Dikirim lewat pesan berantai"], "a": 2, "e": ""},
      {"q": "Bagaimana status kabar berantai yang meramal waktu dan kekuatan gempa?", "o": ["Dipastikan hoaks", "Sudah pasti benar", "Harus segera disebarkan ke keluarga", "Berasal dari hasil pengukuran alat"], "a": 0, "e": ""},
      {"q": "Apakah perilaku hewan atau cuaca panas merupakan tanda pasti akan terjadi gempa?", "o": ["Ya, hewan selalu tahu sebelum gempa terjadi", "Ya, gempa hanya terjadi saat cuaca panas", "Ya, jika keduanya terjadi bersamaan", "Tidak; penelitian belum membuktikannya, dan gempa terjadi jauh di dalam bumi dalam cuaca apa pun"], "a": 3, "e": ""},
      {"q": "Manakah urutan dan pengertian yang benar dari ketiga istilah gempa?", "o": ["Gempa susulan terjadi sebelum gempa utama, dan gempa pendahuluan paling besar", "Gempa pendahuluan adalah gempa kecil sebelum gempa utama; gempa utama melepaskan energi terbesar; gempa susulan lebih kecil dan terjadi setelahnya", "Ketiganya selalu memiliki kekuatan yang sama", "Gempa utama selalu terjadi paling akhir"], "a": 1, "e": ""},
      {"q": "Mengapa gempa pendahuluan tidak bisa dijadikan patokan pasti?", "o": ["Karena gempa pendahuluan tidak pernah terasa", "Karena gempa pendahuluan selalu lebih besar dari gempa utama", "Karena gempa kecil belum tentu diikuti gempa besar", "Karena gempa pendahuluan hanya terjadi di laut"], "a": 2, "e": ""},
      {"q": "Dari mana masyarakat bisa mendapatkan informasi gempa yang resmi?", "o": ["Aplikasi InfoBMKG, situs bmkg.go.id, atau media sosial resmi infoBMKG", "Pesan berantai yang diteruskan berkali-kali", "Ramalan dari orang pintar", "Perilaku hewan peliharaan di rumah"], "a": 0, "e": ""}
    ]
  },
  {
    id: "gempa3", bencana: "gempa", tema: 3, ikon: "🫨",
    judul: "Menyelamatkan Diri Saat Gempa Bumi",
    soal: [
      {"q": "Apa yang harus dilakukan di dalam ruangan ketika guncangan gempa masih terjadi?", "o": ["Tetap tenang dan jangan langsung berlari keluar", "Berlari keluar secepat mungkin", "Naik lift untuk turun ke lantai dasar", "Berdiri di dekat jendela agar bisa melihat keadaan luar"], "a": 0, "e": ""},
      {"q": "Apa arti langkah Drop?", "o": ["Lari menuju pintu keluar", "Merunduk, menurunkan badan ke lantai supaya tidak terjatuh", "Berpegangan pada lemari", "Melompat ke tempat yang lebih tinggi"], "a": 1, "e": ""},
      {"q": "Apa arti langkah Cover?", "o": ["Berlindung di dekat jendela kaca", "Berlindung di samping lemari tinggi", "Berdiri di ambang pintu", "Berlindung di bawah meja yang kokoh"], "a": 3, "e": ""},
      {"q": "Jika tidak ada meja, apa yang harus dilakukan?", "o": ["Bersembunyi di dalam lemari", "Berdiri tegak di tengah ruangan", "Melindungi kepala dan leher dengan kedua lengan", "Berlari mencari meja di ruangan lain"], "a": 2, "e": ""},
      {"q": "Apa arti langkah Hold On?", "o": ["Melepaskan meja ketika meja mulai bergeser", "Berpegangan erat pada kaki meja sampai guncangan berhenti, dan ikut bergerak jika meja bergeser", "Memegang gagang pintu agar pintu tidak tertutup", "Menahan napas sampai gempa selesai"], "a": 1, "e": ""},
      {"q": "Benda apa saja yang harus dijauhi saat gempa di dalam ruangan?", "o": ["Lantai dan karpet", "Meja yang kokoh", "Dinding bagian dalam yang kosong", "Jendela, kaca, lemari, dan benda yang bisa jatuh"], "a": 3, "e": ""},
      {"q": "Setelah guncangan berhenti, bagaimana cara keluar dari gedung?", "o": ["Menggunakan lift agar cepat", "Berlari dan saling mendorong", "Keluar dengan tenang lewat tangga", "Melompat dari jendela"], "a": 2, "e": ""},
      {"q": "Apa yang harus dilakukan jika gempa terjadi saat berada di luar ruangan?", "o": ["Menuju area terbuka serta menjauhi gedung, tiang listrik, pohon, dan papan reklame", "Berlindung di bawah pohon besar", "Bersandar pada dinding gedung tinggi", "Berdiri di bawah papan reklame"], "a": 0, "e": ""},
      {"q": "Apa yang harus dilakukan jika gempa terjadi saat sedang berkendara?", "o": ["Berhenti di atas jembatan", "Pelan-pelan menepi di tempat aman, menjauhi jembatan, terowongan, dan bangunan, lalu tetap di sana sampai guncangan berhenti", "Mempercepat laju kendaraan", "Masuk ke terowongan untuk berlindung"], "a": 1, "e": ""},
      {"q": "Manakah yang termasuk kesalahan umum saat gempa berlangsung?", "o": ["Merunduk ke lantai", "Berpegangan pada kaki meja", "Berdiri di ambang pintu", "Melindungi kepala dan leher"], "a": 2, "e": ""}
    ]
  },
  {
    id: "tsunami1", bencana: "tsunami", tema: 1, ikon: "🌊",
    judul: "Kenali Tanda-tanda Tsunami",
    soal: [
      {"q": "Apa yang dimaksud dengan tsunami?", "o": ["Ombak besar yang selalu muncul saat angin kencang", "Rangkaian gelombang laut besar yang terjadi saat dasar laut berubah tiba-tiba", "Banjir yang terjadi karena hujan deras di kota", "Pasang air laut yang terjadi setiap malam"], "a": 1, "e": ""},
      {"q": "Selain gempa bawah laut, apa lagi yang bisa memicu tsunami?", "o": ["Cuaca yang sangat panas", "Angin musim kemarau", "Hujan deras di pegunungan", "Longsor atau letusan gunung api di laut"], "a": 3, "e": ""},
      {"q": "Bagaimana perilaku gelombang tsunami saat bergerak dari laut dalam ke pantai?", "o": ["Melaju cepat di laut dalam, lalu makin tinggi saat mendekati pantai yang dangkal", "Makin kecil saat mendekati pantai", "Berhenti di tengah laut", "Bergerak lambat di laut dalam, lalu menghilang di pantai"], "a": 0, "e": ""},
      {"q": "Gempa seperti apa yang menjadi tanda alam tsunami bagi warga pesisir?", "o": ["Hanya gempa yang meruntuhkan rumah", "Gempa yang terjadi pada malam hari saja", "Gempa yang terasa kuat, atau berlangsung lama walau terasa lemah", "Gempa yang hanya tercatat oleh alat"], "a": 2, "e": ""},
      {"q": "Dalam video, berapa lama contoh gempa yang dianggap “lama”?", "o": ["Sekitar 2 detik", "Sekitar 20 detik atau lebih", "Tepat 1 detik", "Sekitar 5 detik"], "a": 1, "e": ""},
      {"q": "Apa yang harus dilakukan jika air laut surut tidak biasa sampai dasar laut terlihat?", "o": ["Mendekat untuk melihat atau mengambil ikan", "Memotret dari bibir pantai", "Menunggu sampai air kembali naik", "Jangan mendekat; ingat juga bahwa tidak semua tsunami didahului surutnya air laut"], "a": 3, "e": ""},
      {"q": "Seperti apa suara gemuruh yang bisa menjadi tanda tsunami?", "o": ["Suara gemuruh keras dari arah laut, seperti suara kereta atau pesawat", "Suara burung yang berkicau ramai", "Suara hujan di atap rumah", "Suara sirene dari kantor desa"], "a": 0, "e": ""},
      {"q": "Perubahan laut seperti apa yang termasuk tanda alam tsunami?", "o": ["Air laut berubah warna menjadi hijau", "Ombak kecil yang tenang seperti biasa", "Permukaan laut naik atau turun tiba-tiba, atau gelombang terlihat tidak normal", "Banyak perahu nelayan berlabuh"], "a": 2, "e": ""},
      {"q": "Status peringatan dini tsunami apa saja yang dikeluarkan BMKG?", "o": ["Normal, Waspada, Siaga, dan Awas", "Waspada, Siaga, dan Awas", "Hijau, Kuning, dan Merah", "Ringan, Sedang, dan Berat"], "a": 1, "e": ""},
      {"q": "Apa perbedaan tanda alam dan peringatan resmi, dan apa yang harus dilakukan?", "o": ["Peringatan resmi selalu datang lebih dulu, jadi cukup menunggunya", "Tanda alam tidak penting karena sudah ada sirene", "Keduanya sama saja, jadi tunggu air laut surut dulu", "Tanda alam dirasakan langsung, sedangkan peringatan resmi butuh beberapa menit; jika gempa kuat atau lama di pesisir, segera ke tempat tinggi tanpa menunggu"], "a": 3, "e": ""}
    ]
  },
  {
    id: "tsunami3", bencana: "tsunami", tema: 3, ikon: "🌊",
    judul: "Menyelamatkan Diri dari Tsunami",
    soal: [
      {"q": "Kapan masyarakat pesisir harus segera evakuasi setelah merasakan gempa?", "o": ["Setelah mendengar sirene dari petugas", "Begitu guncangan berhenti, jika gempanya kuat, atau lemah tapi lama", "Setelah melihat air laut surut", "Keesokan harinya, setelah keadaan jelas"], "a": 1, "e": ""},
      {"q": "Mengapa masyarakat harus evakuasi mandiri tanpa menunggu peringatan resmi?", "o": ["Karena peringatan resmi tidak pernah ada", "Karena sirene selalu rusak", "Karena di beberapa wilayah tsunami bisa tiba sekitar 20 menit setelah gempa, sehingga waktu sangat berharga", "Karena tsunami selalu datang beberapa hari setelah gempa"], "a": 2, "e": ""},
      {"q": "Ke arah mana panah rambu jalur evakuasi tsunami menunjuk?", "o": ["Ke arah pantai", "Ke arah pelabuhan", "Ke arah pasar terdekat", "Ke tempat yang lebih tinggi, menjauh dari pantai"], "a": 3, "e": ""},
      {"q": "Mengapa evakuasi sebaiknya dilakukan dengan berjalan kaki?", "o": ["Karena kendaraan bisa terjebak macet", "Karena berjalan kaki lebih menyehatkan", "Karena kendaraan dilarang keluar rumah", "Karena jalur evakuasi tidak bisa dilalui kendaraan sama sekali"], "a": 0, "e": ""},
      {"q": "Ke mana tujuan menyelamatkan diri dari tsunami?", "o": ["Dermaga atau pelabuhan", "Bukit atau dataran tinggi, atau Tempat Evakuasi Sementara", "Muara sungai", "Rumah di dataran rendah dekat pantai"], "a": 1, "e": ""},
      {"q": "Apa yang dimaksud dengan Tempat Evakuasi Sementara (TES)?", "o": ["Tenda darurat di tepi pantai", "Kapal yang berlabuh di laut", "Lapangan di dekat muara sungai", "Gedung tinggi yang sudah ditetapkan sebagai tempat evakuasi"], "a": 3, "e": ""},
      {"q": "Mengapa masyarakat harus menjauhi pantai, muara, dan tepian sungai?", "o": ["Karena air tsunami bisa masuk jauh ke dataran rendah dan merambat lewat aliran sungai", "Karena wilayah itu selalu tertutup kabut", "Karena di sana tidak ada sinyal telepon", "Karena air sungai berubah menjadi asin"], "a": 0, "e": ""},
      {"q": "Bagaimana cara membantu orang yang membutuhkan bantuan saat evakuasi?", "o": ["Meninggalkan mereka agar evakuasi lebih cepat", "Menunggu petugas datang menjemput mereka", "Membantu anak-anak, lansia, ibu hamil, dan penyandang disabilitas, serta bergerak berkelompok", "Menyuruh mereka berangkat paling akhir"], "a": 2, "e": ""},
      {"q": "Manakah yang tidak boleh dilakukan saat evakuasi tsunami?", "o": ["Mengikuti rambu jalur evakuasi", "Mendekati pantai untuk melihat air surut", "Berjalan kaki menuju tempat tinggi", "Bergerak berkelompok bersama tetangga"], "a": 1, "e": ""},
      {"q": "Mengapa masyarakat tidak boleh kembali ke pantai sebelum ada pengumuman resmi bahwa kondisi aman?", "o": ["Karena pantai akan ditutup selamanya", "Karena air laut berubah warna", "Karena petugas sedang membersihkan pantai", "Karena gelombang bisa datang berulang, dan gelombang pertama belum tentu yang terbesar"], "a": 3, "e": ""}
    ]
  }
];

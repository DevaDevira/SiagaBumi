// ===================== DAFTAR VIDEO EDUKASI =====================
// Cara mengisi: tempel link YouTube di antara tanda kutip "".
//   Contoh:  link: "https://www.youtube.com/watch?v=abc123XYZ00",
// Semua bentuk link YouTube bisa dipakai (youtube.com/watch?v=..., youtu.be/..., youtube.com/shorts/...).
// Kalau videonya BELUM ADA, biarkan kosong:  link: "",
//   -> di web otomatis muncul kartu "Video belum tersedia".
// Judul boleh diganti sesuai isi video. Jangan hapus tanda koma dan kurung.
// ================================================================

var VIDEO = {
  gempa: {
    nama: "{{quake}} Gempa Bumi",
    video: [
      { tema: 1, judul: "Tanda-tanda sebelum gempa",     link: "https://www.youtube.com/shorts/ivtcAhEvu2U?si=kUr0hekf9Dk-0-U-" },
      { tema: 2, judul: "Mitigasi sebelum gempa",        link: "" },
      { tema: 3, judul: "Yang dilakukan saat gempa",     link: "https://www.youtube.com/shorts/51yxJrCiwuk?si=TVI5Cb80IoTXoI2X" },
      { tema: 4, judul: "Penanganan setelah gempa",      link: "" }
    ]
  },
  gunung: {
    nama: "{{volcano}} Gunung Api",
    video: [
      { tema: 1, judul: "Tanda-tanda sebelum erupsi",    link: "https://www.youtube.com/shorts/2vg97A7tdn8?si=4WbdjTKWyOUR_1q-" },
      { tema: 2, judul: "Mitigasi sebelum erupsi",       link: "" },
      { tema: 3, judul: "Yang dilakukan saat erupsi",    link: "https://www.youtube.com/shorts/gO3sr8QUgi4?si=DjNYgCGT0xfjFHbr" },
      { tema: 4, judul: "Penanganan setelah erupsi",     link: "" }
    ]
  },
  tsunami: {
    nama: "{{wave}} Tsunami",
    video: [
      { tema: 1, judul: "Tanda-tanda sebelum tsunami",   link: "https://www.youtube.com/shorts/Mnx1Pkx2PHo?si=1y1aiF2HsYydX2zI" },
      { tema: 2, judul: "Mitigasi sebelum tsunami",      link: "" },
      { tema: 3, judul: "Yang dilakukan saat tsunami",   link: "https://www.youtube.com/shorts/xdmC0TdWFMc?si=ODSw9Bu1v92XWRBQ" },
      { tema: 4, judul: "Penanganan setelah tsunami",    link: "" }
    ]
  }
};

// Nama 4 tema (tampil sebagai label di atas tiap video).
var VIDEO_TEMA = {
  1: "1 · Tanda-tanda sebelum bencana",
  2: "2 · Mitigasi pra-bencana",
  3: "3 · Saat terjadi bencana",
  4: "4 · Penanganan pasca-bencana"
};

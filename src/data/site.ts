export const site = {
  name: 'Nimexx',
  title: 'Nimexx — Aplikasi Nonton Anime Sub Indo Tanpa Iklan (Android & iOS)',
  description:
    'Unduh Nimexx v1.0.0 untuk Android & iOS: streaming anime Sub Indo 1080p tanpa iklan, skip intro otomatis, nobar bareng teman, cast ke smart TV via QR, dan mode offline.',
  apkUrl: 'https://github.com/Renohidayat/landing-page-nimexx/releases/download/v1.0.0/Nimexx-v1.0.0-arm64.apk',
  apk: {
    version: '1.0.0',
    size: '40 MB',
    minAndroid: 'Android 7.0+',
    arch: 'ARM64 (arm64-v8a)',
    sha256: 'e4446785bb8b555b2682405008a9c6c854fbf7e84bea2ec8debe914a1a723506',
  },
  ipaUrl: 'https://github.com/Renohidayat/landing-page-nimexx/releases/download/v1.0.0/Nimexx-v1.0.0-unsigned.ipa',
  ios: {
    version: '1.0.0',
    size: '25 MB',
    minIos: 'iOS 14+',
    scarletUrl: 'https://usescarlet.com',
    sha256: '8bdd563d69be01e60d1def0d669d0a82c95e5854983eec0d96c8e1bc251a04f8',
  },
  githubUrl: 'https://github.com/Renohidayat/landing-page-nimexx',
  releaseUrl: 'https://github.com/Renohidayat/landing-page-nimexx/releases/tag/v1.0.0',
  contactUrl: 'https://github.com/Renohidayat/landing-page-nimexx/issues',
  contactEmail: 'nimexx45@gmail.com',
  updatedAt: '2026-12-23',
};

export type Poster = { src: string; title: string; genre: string; eps: string };

export const posters: Poster[] = [
  { src: '/img/poster-neon-ronin.webp', title: 'Neon Ronin', genre: 'Aksi · Sci-Fi', eps: '12 Eps' },
  { src: '/img/poster-kurogane.webp', title: 'Kurogane Academy', genre: 'Mecha · Sekolah', eps: '24 Eps' },
  { src: '/img/poster-sakura.webp', title: 'Sakura di Stasiun Terakhir', genre: 'Romansa · Drama', eps: '13 Eps' },
  { src: '/img/poster-kereta-malam.webp', title: 'Kereta Malam Arwah', genre: 'Horor · Supernatural', eps: '11 Eps' },
  { src: '/img/poster-langit.webp', title: 'Pilot Langit Biru', genre: 'Petualangan · Fantasi', eps: '12 Eps' },
  { src: '/img/poster-raja-iblis.webp', title: 'Raja Iblis Pensiun', genre: 'Isekai · Komedi', eps: '25 Eps' },
  { src: '/img/poster-dapur.webp', title: 'Dapur Kucing Miko', genre: 'Slice of Life', eps: '10 Eps' },
];

export const shots = {
  hero: '/shots/hero.webp',
  player: '/shots/player.webp',
  katalog: '/shots/katalog.webp',
  nobar: '/shots/nobar.webp',
  rank: '/shots/rank.webp',
  cast: '/shots/cast.webp',
  detail: '/shots/detail.webp',
  offline: '/shots/offline.webp',
  feature: '/shots/feature.webp',
};

export const features = [
  { icon: 'play', title: 'Streaming HD, anti buffering', text: 'Kualitas sampai 1080p dengan multi-server. Intro dilewati otomatis, langsung ke cerita.', src: '/banner/card-1.jpg' },
  { icon: 'users', title: 'Nonton bareng teman', text: 'Buat room, bagikan kode, dan tonton sinkron sambil ngobrol di chat langsung.', src: '/banner/card-6.jpg' },
  { icon: 'cast', title: 'Layar lebar TV & PC', text: 'Scan QR, Chromecast, atau Miracast — lanjutkan episode di layar yang lebih besar.', src: '/banner/card-7.jpg' },
  { icon: 'trophy', title: 'Rank & koleksi trophy', text: 'Setiap episode yang kamu tonton menambah EXP. Naikkan level dan buka lencana eksklusif.', src: '/banner/card-8.jpg' },
  { icon: 'grid', title: 'Sinopsis & daftar episode', text: 'Informasi lengkap tiap judul, urutan episode rapi, dan status tayang yang jelas.', src: '/banner/card-2.jpg' },
  { icon: 'download', title: 'Offline tanpa kuota', text: 'Unduh episode favorit, simpan di Koleksi, dan tonton di mana saja tanpa sinyal.', src: '/banner/card-9.jpg' },
] as const;

export const genres = [
  'Aksi', 'Romansa', 'Isekai', 'Mecha', 'Horor', 'Komedi', 'Slice of Life', 'Shounen',
  'Fantasi', 'Olahraga', 'Misteri', 'Psikologis', 'Musik', 'Sci-Fi', 'Supernatural', 'Seinen',
];

export const faqs = [
  {
    q: 'Apa itu Nimexx dan tersedia di perangkat apa saja?',
    a: 'Nimexx v1.0.0 adalah aplikasi streaming dan unduhan anime subtitle Indonesia (37+ genre) untuk Android 7.0+ (file APK ARM64, 40 MB) dan iOS 14+ (file unsigned IPA 25 MB yang dipasang lewat Scarlet).',
  },
  {
    q: 'Apakah Nimexx gratis dan tanpa iklan?',
    a: 'Ya. Nimexx gratis tanpa biaya langganan dan bebas iklan di dalam aplikasi — streaming 360p–1080p, skip intro otomatis, download offline, nonton bareng (Watch Party), dan cast ke TV bisa langsung dipakai.',
  },
  {
    q: 'Bagaimana cara install APK Nimexx?',
    a: 'Unduh file Nimexx v1.0.0 APK (40 MB) dari halaman resmi nimexx.biz.id, buka file tersebut, izinkan “Instal dari sumber ini” saat Android meminta, lalu ketuk Instal. Untuk iPhone, ikuti panduan pemasangan IPA lewat Scarlet di nimexx.biz.id/ios.',
  },
  {
    q: 'Bisa nonton anime offline tanpa kuota?',
    a: 'Bisa. Ketuk ikon unduh di daftar episode, lalu tonton dari menu Koleksi kapan saja tanpa koneksi internet.',
  },
  {
    q: 'Kualitas video apa saja yang tersedia?',
    a: 'Tersedia pilihan 360p hingga 1080p dengan multi-server cadangan, jadi kamu bisa menyesuaikan dengan kecepatan jaringan.',
  },
  {
    q: 'Apakah Nimexx bisa dipakai di TV?',
    a: 'Bisa. Sambungkan lewat Chromecast, Miracast/Smart View, atau scan kode QR di browser Smart TV maupun PC/laptop dalam jaringan Wi-Fi yang sama.',
  },
];

export const iosSteps = [
  {
    img: '/ios/step-01.jpg',
    title: 'Buka web Scarlet, lalu geser ke bawah',
    desc: 'Tekan tombol Buka usescarlet.com di atas. Kalau sudah kebuka di Safari, geser layar pelan-pelan ke bawah sampai ketemu tombol merah.',
    tip: 'Kalau tiba-tiba kebuka tab iklan, tutup saja tab iklannya dan balik lagi ke tab Scarlet.',
  },
  {
    img: '/ios/step-02.jpg',
    title: 'Pencet tombol Install',
    desc: 'Kalau sudah lihat kotak merah bertuliskan Install (Signed), pencet tombol itu sekali.',
    tip: 'Di sini iklan sering muncul. Kalau pindah ke halaman aneh, tutup tab itu lalu balik dan pencet Install lagi.',
  },
  {
    img: '/ios/step-03.jpg',
    title: 'Pilih Direct Install',
    desc: 'Bakal muncul daftar tombol merah. Pencet yang paling atas: Direct Install.',
    tip: 'Cukup pilih yang paling atas, yang lain tidak usah disentuh.',
  },
  {
    img: '/ios/step-04.jpg',
    title: 'Tunggu hitungan mundur sampai 0',
    desc: 'Diamkan saja layarnya sampai angka di tengah turun ke 0. Jangan ditutup atau di-refresh dulu.',
    tip: 'Gambar iklan yang muncul di bawah angka boleh diabaikan.',
  },
  {
    img: '/ios/step-05.jpg',
    title: 'Pencet Open',
    desc: 'Begitu muncul kotak bertuliskan Open this page in “iTunes”?, pencet tulisan Open.',
  },
  {
    img: '/ios/step-06.jpg',
    title: 'Tunggu proses pasang di layar utama',
    desc: 'Keluar ke layar utama iPhone kamu. Lihat ikon Loading... — tunggu sampai lingkarannya penuh.',
    tip: 'Pastikan Wi-Fi atau data internet tetap nyala selama menunggu.',
  },
  {
    img: '/ios/step-07.jpg',
    title: 'Scarlet sudah terpasang',
    desc: 'Kalau ikon S warna merah bertuliskan Scarlet sudah muncul, artinya aplikasinya sudah masuk.',
  },
  {
    img: '/ios/step-08.jpg',
    title: 'Muncul Unable to Verify App? Tenang',
    desc: 'Saat pertama kali dibuka, iPhone memang bakal menolak. Pencet saja Cancel — kita izinkan lewat Pengaturan di langkah berikutnya.',
  },
  {
    img: '/ios/step-09.jpg',
    title: 'Buka Pengaturan → Umum → VPN & Manajemen Perangkat',
    desc: 'Masuk ke aplikasi Settings (Pengaturan), pilih General (Umum), lalu VPN & Device Management. Di bawah tulisan ENTERPRISE APP, pencet nama perusahaan yang muncul.',
    tip: 'Nama perusahaannya bisa beda dari gambar (tidak harus Henan Provincial...). Yang penting pencet nama di bawah tulisan Enterprise App.',
  },
  {
    img: '/ios/step-10.jpg',
    title: 'Pencet Trust',
    desc: 'Di layar berikutnya, pencet tulisan merah Trust pada kotak konfirmasi. Selesai — sekarang Scarlet sudah bisa dibuka.',
  },
] as const;

export const iosImportSteps = [
  {
    title: 'Pastikan file Nimexx.ipa sudah ada',
    desc: 'Setelah file Nimexx.ipa tersedia dan kamu unduh lewat Safari, cek di aplikasi Files (File) → folder Downloads (Unduhan).',
  },
  {
    title: 'Buka aplikasi Scarlet',
    desc: 'Pencet ikon Scarlet di layar utama iPhone kamu.',
  },
  {
    title: 'Pencet ikon tengah di bagian bawah',
    desc: 'Di bar paling bawah Scarlet, pencet ikon panah ke bawah (menu untuk memasukkan aplikasi).',
  },
  {
    title: 'Pencet ikon tambah di pojok kanan atas',
    desc: 'Pilih ikon tambah / import di kanan atas layar untuk mencari file dari iPhone.',
  },
  {
    title: 'Pilih file Nimexx.ipa',
    desc: 'Cari file Nimexx.ipa di folder Downloads, lalu pencet. Tunggu prosesnya berjalan sampai 100%.',
  },
  {
    title: 'Pencet Install & mulai nonton',
    desc: 'Kalau muncul kotak konfirmasi pemasangan, pencet Install. Tunggu ikon Nimexx muncul di layar utama, lalu buka.',
  },
] as const;

export const iosFaqs = [
  {
    q: 'Setiap pencet tombol di Scarlet malah kebuka halaman iklan?',
    a: 'Itu memang sering terjadi di usescarlet.com. Jangan pencet apa-apa di halaman iklan itu. Langsung tutup tab iklannya, balik lagi ke tab Scarlet, lalu pencet tombol yang sama sekali lagi. Kadang perlu 2–3 kali.',
  },
  {
    q: 'Nama perusahaan di Pengaturan beda dengan yang ada di gambar?',
    a: 'Normal. Scarlet kadang mengganti sertifikat dari waktu ke waktu sehingga nama perusahaannya ikut berubah. Cukup pilih nama apa pun yang muncul di bawah tulisan ENTERPRISE APP.',
  },
  {
    q: 'Sudah pencet Trust, tapi masih muncul Unable to Verify App?',
    a: 'Biasanya itu tanda sertifikat gratis Scarlet lagi dicabut (revoked) oleh Apple. Ini bukan karena aplikasi Nimexx rusak — kamu cukup tunggu sampai pihak Scarlet memperbarui sertifikatnya, lalu coba pasang ulang nanti.',
  },
  {
    q: 'Kenapa file Nimexx.ipa tertulis unsigned?',
    a: 'File iOS memang dibuat dalam format unsigned supaya bisa dipasang lewat Scarlet tanpa harus lewat App Store. Ikuti langkah pasang Scarlet dan Trust di atas sebelum memasukkan file .ipa-nya.',
  },
  {
    q: 'Kalau file .ipa sudah diunduh, tersimpannya di mana?',
    a: 'Kalau mengunduh lewat Safari, filenya otomatis masuk ke aplikasi Files (File) → Browse → On My iPhone atau iCloud Drive → folder Downloads (Unduhan).',
  },
] as const;

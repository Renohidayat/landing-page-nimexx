export const site = {
  name: 'NimeXx',
  title: 'NimeXx — Nonton & Download Anime Sub Indo 1080p di Android',
  description:
    'NimeXx adalah aplikasi anime Sub Indo untuk Android: streaming 1080p anti buffering, skip intro otomatis, nonton bareng, cast ke TV, dan download episode untuk ditonton offline.',
  apkUrl: '/download/nimexx-latest.apk',
  apk: { version: '2.4.0', size: '28 MB', minAndroid: 'Android 7.0+' },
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
    q: 'Apakah NimeXx gratis?',
    a: 'Ya. Semua fitur inti — streaming, download episode, nonton bareng, dan cast ke TV — bisa dipakai tanpa biaya langganan.',
  },
  {
    q: 'Bagaimana cara install APK NimeXx?',
    a: 'Unduh file APK, buka file tersebut, izinkan “Instal dari sumber ini” saat diminta, lalu ketuk Instal. Setelah selesai, buka NimeXx dan mulai menonton.',
  },
  {
    q: 'Bisa nonton anime offline tanpa kuota?',
    a: 'Bisa. Ketuk ikon unduh di daftar episode, lalu tonton dari menu Koleksi kapan saja tanpa koneksi internet.',
  },
  {
    q: 'Kualitas video apa saja yang tersedia?',
    a: 'Tersedia pilihan 360p hingga 1080p dengan multi-server, jadi kamu bisa menyesuaikan dengan kecepatan jaringan.',
  },
  {
    q: 'Apakah NimeXx bisa dipakai di TV?',
    a: 'Bisa. Sambungkan lewat Chromecast, Miracast, atau scan kode QR untuk lanjut menonton di layar TV maupun PC.',
  },
];

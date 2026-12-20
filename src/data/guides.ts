export type GuideSection = {
  heading: string;
  body: string[];
  steps?: string[];
};

export type Guide = {
  slug: string;
  title: string;
  seoTitle: string;
  description: string;
  category: string;
  readTime: string;
  datePublished: string;
  dateModified: string;
  lead: string;
  sections: GuideSection[];
  cta: {
    label: string;
    href: string;
    track: string;
  };
};

export const guides: Guide[] = [
  {
    slug: 'cara-nobar-anime-di-hp',
    title: 'Cara nobar anime jarak jauh bareng teman di HP',
    seoTitle: 'Cara Nobar Anime Jarak Jauh di HP (Sinkron & Live Chat) — Nimexx',
    description:
      'Panduan mudah membuat room nonton bareng anime di Nimexx: bagikan kode room ke teman, putar episode bareng secara sinkron, dan ngobrol langsung lewat chat.',
    category: 'Fitur',
    readTime: '2 menit',
    datePublished: '2026-12-20',
    dateModified: '2026-12-20',
    lead: 'Kalau biasanya nobar harus hitung mundur “1, 2, 3, play” bareng di grup chat, di Nimexx cukup bikin satu room dan videonya otomatis jalan bareng.',
    sections: [
      {
        heading: 'Langkah membuat room nobar',
        body: ['Pastikan kamu dan temanmu sudah memasang aplikasi Nimexx dan terhubung ke internet yang stabil.'],
        steps: [
          'Buka judul anime dan episode yang mau ditonton bareng.',
          'Di bawah pemutar video, ketuk tombol Nobar (Watch Party).',
          'Pilih Buat Room, lalu salin kode room yang muncul di layar.',
          'Kirim kode tersebut ke teman lewat WhatsApp, Discord, atau Telegram.',
          'Teman cukup masuk ke menu Nobar lalu tempel kode room untuk bergabung.',
        ],
      },
      {
        heading: 'Biar nobar tidak putus-putus',
        body: [
          'Gunakan kualitas video yang sama-sama nyaman dengan kecepatan jaringan masing-masing (misal 720p kalau sinyal lagi padat).',
          'Kalau ada yang tertinggal beberapa detik, tunggu host menekan jeda sebentar supaya posisi menit kembali sejajar.',
        ],
      },
      {
        heading: 'Ngobrol tanpa tutup layar',
        body: [
          'Saat room aktif, kolom chat langsung tersedia di dalam halaman pemutar. Kamu bisa tetap mengirim reaksi tanpa harus bolak-balik pindah aplikasi.',
        ],
      },
    ],
    cta: {
      label: 'Download APK Android',
      href: '/#download',
      track: 'download_apk_click',
    },
  },
  {
    slug: 'cara-cast-anime-ke-smart-tv',
    title: 'Cara nonton anime dari HP di Smart TV atau laptop',
    seoTitle: 'Cara Cast Anime dari HP ke Smart TV & Laptop (Scan QR) — Nimexx',
    description:
      'Cara menyambungkan tayangan anime dari HP Android ke layar Smart TV atau browser laptop pakai scan QR, Chromecast, dan Miracast lewat Wi-Fi yang sama.',
    category: 'Fitur',
    readTime: '2 menit',
    datePublished: '2026-12-20',
    dateModified: '2026-12-20',
    lead: 'Nonton episode baru di layar besar tidak perlu kabel HDMI. Selama HP dan TV atau laptop terhubung ke Wi-Fi yang sama, tayangan bisa langsung dipindah.',
    sections: [
      {
        heading: 'Cara 1: Scan QR lewat browser TV atau laptop',
        body: ['Ini cara paling praktis karena tidak perlu instal aplikasi tambahan di laptop maupun Smart TV yang sudah punya browser.'],
        steps: [
          'Hubungkan HP dan TV/laptop ke jaringan Wi-Fi atau hotspot yang sama.',
          'Buka episode anime di Nimexx, lalu ketuk ikon Cast di pemutar video.',
          'Layar HP akan menampilkan kode QR dan tautan lokal.',
          'Buka tautan tersebut di browser TV atau laptop (atau scan QR-nya).',
          'Video langsung diputar di layar besar dan kontrol tetap nyaman.',
        ],
      },
      {
        heading: 'Cara 2: Chromecast, DLNA, atau Miracast',
        body: [
          'Kalau memakai Google TV atau Chromecast, pilih menu perangkat TV Wi-Fi lalu tunggu nama TV muncul.',
          'Untuk TV lama yang tidak punya browser, aktifkan opsi Mirror Layar OS Android (Miracast / Smart View) dari menu yang sama.',
        ],
      },
      {
        heading: 'Kalau TV tidak terdeteksi',
        body: [
          'Cek ulang apakah kedua perangkat benar-benar berada di Wi-Fi yang sama (bukan 2.4 GHz vs jaringan tamu yang terisolasi). Kalau masih gagal, coba matikan lalu nyalakan lagi Wi-Fi di HP.',
        ],
      },
    ],
    cta: {
      label: 'Lihat fitur lengkap',
      href: '/#fitur',
      track: 'open_features_from_guide',
    },
  },
  {
    slug: 'cara-mengatasi-scarlet-unable-to-verify',
    title: 'Kenapa Scarlet muncul Unable to Verify App di iPhone',
    seoTitle: 'Cara Mengatasi Scarlet Unable to Verify App di iPhone (iOS) — Nimexx',
    description:
      'Penyebab dan cara mengatasi error Unable to Verify App saat membuka Scarlet di iPhone: langkah Trust Enterprise App, beda nama perusahaan, dan kondisi sertifikat revoked.',
    category: 'iOS',
    readTime: '3 menit',
    datePublished: '2026-12-20',
    dateModified: '2026-12-20',
    lead: 'Kalau Scarlet menolak dibuka dan muncul tulisan “Unable to Verify App”, tenang — ada dua penyebab paling umum dan biasanya bisa langsung ketahuan dalam satu menit.',
    sections: [
      {
        heading: 'Penyebab 1: Sertifikat belum di-Trust',
        body: ['iPhone selalu memblokir aplikasi pihak ketiga yang baru pertama kali dipasang sebelum kamu mengizinkannya lewat Pengaturan.'],
        steps: [
          'Tekan Cancel pada peringatan Unable to Verify App.',
          'Buka aplikasi Settings (Pengaturan) di iPhone.',
          'Masuk ke General (Umum) → VPN & Device Management.',
          'Di bagian bawah tulisan ENTERPRISE APP, ketuk nama perusahaan yang muncul (namanya bisa berubah-ubah).',
          'Ketuk Trust, lalu konfirmasi sekali lagi.',
        ],
      },
      {
        heading: 'Penyebab 2: Sertifikat lagi dicabut (revoked) Apple',
        body: [
          'Kalau setelah di-Trust tetap muncul Unable to Verify App, atau tidak ada tombol Verifikasi yang berfungsi, itu tanda sertifikat gratis Scarlet sedang dicabut oleh Apple.',
          'Masalah ini bukan dari aplikasi Nimexx maupun iPhone kamu. Kamu cukup menunggu pihak Scarlet memperbarui sertifikat di usescarlet.com lalu pasang ulang nanti.',
        ],
      },
      {
        heading: 'Soal iklan yang muncul saat membuka Scarlet',
        body: [
          'Situs usescarlet.com memang sering membuka tab iklan ketika tombol diklik. Tutup saja tab iklannya, kembali ke tab Scarlet, lalu tekan tombol yang sama sekali lagi.',
        ],
      },
    ],
    cta: {
      label: 'Buka panduan iOS lengkap',
      href: '/ios',
      track: 'open_ios_guide',
    },
  },
];

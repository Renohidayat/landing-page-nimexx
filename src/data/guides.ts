export type GuideTable = {
  caption: string;
  headers: string[];
  rows: string[][];
};

export type GuideSection = {
  heading: string;
  body: string[];
  steps?: string[];
  table?: GuideTable;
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
      href: '/android/',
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
      href: '/ios/',
      track: 'open_ios_guide',
    },
  },
  {
    slug: 'cara-download-anime-offline-tanpa-kuota',
    title: 'Cara download anime Sub Indo untuk ditonton offline tanpa kuota',
    seoTitle: 'Cara Download Anime Sub Indo Offline Tanpa Kuota di HP — Nimexx',
    description:
      'Langkah mengunduh episode anime Sub Indo di Nimexx agar bisa ditonton tanpa sinyal saat di perjalanan, plus tips memilih resolusi supaya penyimpanan tetap hemat.',
    category: 'Fitur',
    readTime: '2 menit',
    datePublished: '2026-12-22',
    dateModified: '2026-12-22',
    lead: 'Kalau sering kena sinyal jelek di jalan atau mau menghemat kuota harian, unduh saja beberapa episode saat masih terhubung Wi-Fi lalu putar kapan pun tanpa internet.',
    sections: [
      {
        heading: 'Langkah menyimpan episode ke mode offline',
        body: ['Fitur unduh langsung tersedia di dalam aplikasi Nimexx tanpa perlu aplikasi pengunduh tambahan.'],
        steps: [
          'Sambungkan HP ke Wi-Fi agar kuota utama tetap aman.',
          'Buka judul anime dan pilih episode yang ingin disimpan.',
          'Ketuk tombol Unduh di bawah pemutar video atau pada daftar episode.',
          'Pilih kualitas video yang sesuai dengan sisa ruang penyimpanan HP.',
          'Setelah selesai, buka menu Koleksi → Unduhan untuk menonton tanpa koneksi internet.',
        ],
      },
      {
        heading: 'Tips memilih resolusi agar memori tidak cepat penuh',
        body: [
          'Untuk layar HP 6 inci, resolusi 720p sudah tajam dan ukuran filenya jauh lebih hemat dibanding 1080p. Kalau sedang menyimpan satu musim penuh untuk perjalanan jauh, 480p atau 720p biasanya paling pas.',
          'Hapus episode yang sudah selesai ditonton dari menu Koleksi agar ruang penyimpanan tetap lega.',
        ],
      },
    ],
    cta: {
      label: 'Download APK Android',
      href: '/android/',
      track: 'download_apk_click',
    },
  },
  {
    slug: 'cara-install-apk-anime-aman-android',
    title: 'Cara install APK anime yang aman di Android',
    seoTitle: 'Cara Install APK Anime yang Aman di Android (Cek Sumber & SHA-256) — Nimexx',
    description:
      'Panduan praktis memasang file APK di Android dengan aman: cara cek sumber resmi, izin instalasi per-aplikasi, verifikasi checksum SHA-256, dan mengatasi gagal install.',
    category: 'Android',
    readTime: '3 menit',
    datePublished: '2026-12-22',
    dateModified: '2026-12-22',
    lead: 'Memasang file APK dari luar Play Store itu aman asalkan kamu tahu dari mana filenya berasal dan izin apa saja yang perlu dinyalakan.',
    sections: [
      {
        heading: 'Checklist sebelum mengetuk Instal',
        body: ['Luangkan sepuluh detik untuk mengecek tiga hal dasar ini sebelum memasang file APK apa pun.'],
        steps: [
          'Unduh hanya dari situs resmi (nimexx.biz.id) atau GitHub Releases resmi, bukan link repost di kolom komentar.',
          'Periksa ukuran file sesuai dengan yang tertera (untuk Nimexx v1.0.0 ARM64: 40 MB).',
          'Kalau ingin ekstra yakin, cocokkan hash SHA-256 yang tercantum di halaman /android.',
        ],
      },
      {
        heading: 'Cara mengaktifkan izin pemasangan di Android',
        body: [
          'Di Android versi baru, izin tidak lagi dibuka untuk seluruh sistem, melainkan hanya untuk satu aplikasi seperti Chrome. Saat muncul kotak “Instal aplikasi tidak dikenal”, ketuk Pengaturan lalu aktifkan hanya untuk browser tempat kamu mengunduh.',
          'Setelah Nimexx selesai terpasang, kamu bisa langsung mematikan lagi izin tersebut kapan saja.',
        ],
      },
      {
        heading: 'Solusi jika muncul “Aplikasi tidak terpasang”',
        body: [
          'Pastikan sisa penyimpanan HP minimal 300–500 MB agar sistem bisa mengekstrak paket dengan lancar. Jika masih gagal, unduh ulang filenya karena kemungkinan terputus di tengah jalan.',
        ],
      },
    ],
    cta: {
      label: 'Buka halaman download Android',
      href: '/android/',
      track: 'download_apk_click',
    },
  },
  {
    slug: 'perbandingan-aplikasi-anime-tanpa-iklan',
    title: 'Perbandingan fitur aplikasi nonton anime di Android & iPhone',
    seoTitle: 'Perbandingan Aplikasi Nonton Anime Sub Indo Tanpa Iklan (Android & iOS) — Nimexx',
    description:
      'Perbandingan jujur fitur Nimexx dengan platform streaming anime resmi (Bstation, Crunchyroll, iQIYI, Netflix) soal iklan, nobar, cast ke TV, download offline, dan harga.',
    category: 'Perbandingan',
    readTime: '3 menit',
    datePublished: '2026-12-22',
    dateModified: '2026-12-22',
    lead: 'Setiap aplikasi anime punya kelebihan masing-masing. Kalau kamu sedang mencari yang cocok dengan kebutuhan harian — terutama soal iklan, nobar, atau tonton offline — ringkasan di bawah ini membantu membandingkannya secara singkat.',
    sections: [
      {
        heading: 'Ringkasan fitur utama',
        body: ['Tabel berikut merangkum fitur umum yang paling sering dicari pengguna di Indonesia berdasarkan dukungan di masing-masing platform.'],
        table: {
          caption: 'Perbandingan fitur aplikasi nonton anime Sub Indo',
          headers: ['Aplikasi', 'Platform', 'Iklan', 'Offline', 'Nobar (Room)', 'Cast TV', 'Biaya'],
          rows: [
            ['Nimexx v1.0.0', 'Android APK & iOS IPA', 'Tidak ada di app', 'Ya', 'Ya + live chat', 'QR, Chromecast, Miracast', 'Gratis'],
            ['Bstation (Bilibili)', 'Android, iOS, Web', 'Ada (gratis) / Bebas (VIP)', 'Ya', 'Terbatas/Event', 'Ya', 'Gratis / VIP'],
            ['Crunchyroll', 'Android, iOS, TV, Web', 'Ada (gratis) / Bebas (Fan)', 'Paket tertentu', 'Tidak', 'Ya', 'Gratis / Langganan'],
            ['iQIYI', 'Android, iOS, TV, Web', 'Ada (gratis) / Bebas (VIP)', 'Ya', 'Tidak', 'Ya', 'Gratis / VIP'],
            ['Netflix', 'Android, iOS, TV, Web', 'Bebas iklan (berbayar)', 'Ya', 'Tidak', 'Ya', 'Langganan bulanan'],
          ],
        },
      },
      {
        heading: 'Kapan sebaiknya memilih platform resmi vs Nimexx?',
        body: [
          'Kalau kamu mengutamakan pemasangan 1-klik dari Play Store / App Store dan tidak keberatan berlangganan bulanan, platform resmi seperti Bstation, Crunchyroll, iQIYI, atau Netflix adalah pilihan paling praktis.',
          'Kalau kamu mencari aplikasi ringan (40 MB di Android) yang fokus pada pengalaman tanpa iklan di dalam aplikasi, fitur nobar sinkron pakai kode room, cast ke browser TV/laptop via scan QR, dan unduhan offline tanpa biaya langganan, Nimexx dirancang khusus untuk kebutuhan tersebut.',
        ],
      },
    ],
    cta: {
      label: 'Lihat spesifikasi Nimexx',
      href: '/android/',
      track: 'download_apk_click',
    },
  },
  {
    slug: 'cara-skip-intro-otomatis-maraton-anime',
    title: 'Cara skip intro otomatis saat maraton anime di HP',
    seoTitle: 'Cara Skip Intro Anime Otomatis & Lanjut Menit Terakhir — Nimexx',
    description:
      'Cara memanfaatkan fitur lewati intro (+85 detik), kontrol episode cepat, dan riwayat tonton otomatis di Nimexx biar maraton anime satu musim terasa lebih mulus.',
    category: 'Fitur',
    readTime: '2 menit',
    datePublished: '2026-12-22',
    dateModified: '2026-12-22',
    lead: 'Saat maraton belasan episode berturut-turut, menggeser timeline secara manual buat melewati opening 1 menit 25 detik cukup bikin ribet. Di Nimexx tersedia pintasan sekali ketuk.',
    sections: [
      {
        heading: 'Langkah menggunakan tombol lewati intro',
        body: ['Fitur ini bekerja langsung di pemutar video bawaan Nimexx tanpa pengaturan tambahan.'],
        steps: [
          'Putar episode anime seperti biasa.',
          'Saat lagu opening dimulai, ketuk tombol Intro +85s tepat di bawah layar video.',
          'Video langsung melompat melewati bagian pembuka menuju adegan utama.',
          'Jika episode selesai, tekan tombol Berikutnya untuk langsung lanjut tanpa kembali ke halaman daftar episode.',
        ],
      },
      {
        heading: 'Riwayat menit terakhir otomatis tersimpan',
        body: [
          'Kalau kamu harus menutup aplikasi di tengah episode, menit terakhirmu otomatis dicatat di menu Koleksi → Riwayat. Saat dibuka kembali, kamu langsung bisa melanjutkan tepat dari posisi sebelumnya.',
        ],
      },
    ],
    cta: {
      label: 'Download APK Android',
      href: '/android/',
      track: 'download_apk_click',
    },
  },
];

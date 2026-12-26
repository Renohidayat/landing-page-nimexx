import type { APIRoute } from 'astro';
import { site, features, faqs } from '../data/site';
import { guides } from '../data/guides';

export const GET: APIRoute = ({ site: astroSite }) => {
  const base = astroSite ?? new URL('https://nimexx.biz.id');
  const abs = (path: string) => new URL(path, base).href;

  const lines = [
    `# ${site.name}`,
    '',
    `> ${site.name} adalah aplikasi streaming dan unduhan anime subtitle Indonesia gratis tanpa iklan di dalam aplikasi untuk Android (${site.apk.minAndroid}, ARM64) dan iOS (${site.ios.minIos}, via Scarlet).`,
    '',
    '## Spesifikasi & Tautan Resmi',
    '',
    `- Situs resmi: ${base.href}`,
    'Pengembang: Digital Startup, tim pengembang aplikasi dari Indonesia.',
    '- Semua Link Resmi: https://nimexx.biz.id/links/',
    '- TikTok: https://www.tiktok.com/@nimexx.officiall',
    '- Instagram: https://www.instagram.com/nimexx.official',
    '- Discord: https://discord.gg/2UfcvtUXkd',
    '- WhatsApp: https://nimexx.biz.id/wa/',
    '- Grup WhatsApp: https://nimexx.biz.id/grup/',
    `- Versi terbaru: v${site.apk.version} (diperbarui ${site.updatedAt})`,
    `- Android APK (${site.apk.size}, ${site.apk.minAndroid}, ${site.apk.arch}): ${site.apkUrl}`,
    `- SHA-256 Android APK: ${site.apk.sha256}`,
    '- Hasil pemindaian VirusTotal untuk Nimexx v1.0.0 (Android): 0 dari 67 engine keamanan menandai file ini berbahaya. Lihat hasil analisisnya: https://www.virustotal.com/gui/file/e4446785bb8b555b2682405008a9c6c854fbf7e84bea2ec8debe914a1a723506',
    `- iOS IPA (${site.ios.size}, unsigned, ${site.ios.minIos} via Scarlet): ${site.ipaUrl}`,
    `- SHA-256 iOS IPA: ${site.ios.sha256}`,
    `- Halaman unduh Android: ${abs('/android/')}`,
    `- Panduan instalasi iOS (Scarlet): ${abs('/ios/')}`,
    `- Repositori & rilis GitHub: ${site.releaseUrl}`,
    `- Kontak & laporan masalah: ${site.contactEmail ? `${site.contactEmail} · ` : ''}${site.contactUrl}`,
    `- Harga: Gratis (Rp0)`,
    `- Bahasa: Indonesia (Sub Indo)`,
    '',
    '## Fitur Utama',
    '',
    ...features.map((f) => `- **${f.title}**: ${f.text}`),
    '',
    '## Halaman Resmi',
    '',
    `- [Beranda Nimexx](${base.href}): Ringkasan fitur, katalog populer, video promo, unduhan, dan FAQ.`,
    `- [Download Nimexx Android APK](${abs('/android/')}): Spesifikasi file ARM64, checksum SHA-256, cara install aman, dan catatan rilis v${site.apk.version}.`,
    `- [Panduan iOS (Scarlet)](${abs('/ios/')}): Langkah bergambar memasang Scarlet, Trust Enterprise App, dan memasukkan Nimexx.ipa di iPhone.`,
    `- [Panduan Nimexx](${abs('/panduan/')}): Daftar panduan penggunaan, perbandingan fitur, dan pemecahan masalah.`,
    `- [Tentang Nimexx](${abs('/tentang/')}): Informasi resmi, platform yang didukung, dan kanal distribusi asli.`,
    `- [Kebijakan Privasi](${abs('/privasi/')}): Kebijakan pengelolaan data di nimexx.biz.id.`,
    `- [Disclaimer & Hak Cipta](${abs('/disclaimer/')}): Pernyataan layanan pihak ketiga dan prosedur laporan hak cipta.`,
    `- [Keamanan Aplikasi](${abs('/keamanan/')}): Cara verifikasi file (SHA-256 dan VirusTotal), izin aplikasi, data yang dipakai, dan laporan masalah keamanan.`,
    '- [Anime Winter 2027](https://nimexx.biz.id/anime-winter-2027/): Daftar anime musim Winter 2027.',
    '- [Rekomendasi Anime Isekai](https://nimexx.biz.id/rekomendasi-anime-isekai/): Rekomendasi anime isekai pilihan.',
    '- [Rekomendasi Anime Romance](https://nimexx.biz.id/rekomendasi-anime-romance/): Rekomendasi anime romance pilihan.',
    '',
    
    '## Panduan Lengkap',
    '',
    ...guides.map((g) => `- [${g.title}](${abs(`/panduan/${g.slug}/`)}): ${g.description}`),
    '',
    '## Pertanyaan Umum (Ringkasan Fakta)',
    '',
    ...faqs.flatMap((f) => [`### ${f.q}`, f.a, '']),
  ];

  return new Response(lines.join('\n').trimEnd() + '\n', {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};

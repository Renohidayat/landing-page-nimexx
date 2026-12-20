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
    `- Versi terbaru: v${site.apk.version}`,
    `- Android APK (${site.apk.size}, ${site.apk.minAndroid}, ARM64): ${site.apkUrl}`,
    `- iOS IPA (${site.ios.size}, unsigned, ${site.ios.minIos} via Scarlet): ${site.ipaUrl}`,
    `- Panduan instalasi iOS (Scarlet): ${abs('/ios/')}`,
    `- Repositori & rilis GitHub: ${site.releaseUrl}`,
    `- Harga: Gratis (Rp0)`,
    `- Bahasa: Indonesia (Sub Indo)`,
    '',
    '## Fitur Utama',
    '',
    ...features.map((f) => `- **${f.title}**: ${f.text}`),
    '',
    '## Halaman',
    '',
    `- [Beranda Nimexx](${base.href}): Ringkasan fitur, katalog populer, video promo, unduhan Android, dan FAQ.`,
    `- [Panduan iOS (Scarlet)](${abs('/ios/')}): Langkah bergambar memasang Scarlet, Trust Enterprise App, dan memasukkan Nimexx.ipa di iPhone.`,
    `- [Panduan Nimexx](${abs('/panduan/')}): Daftar panduan penggunaan dan pemecahan masalah.`,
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

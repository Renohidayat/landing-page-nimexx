import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

const LASTMOD_MAP = {
  '/': '2026-12-22',
  '/android/': '2026-12-22',
  '/ios/': '2026-12-22',
  '/tentang/': '2026-12-22',
  '/privasi/': '2026-12-22',
  '/disclaimer/': '2026-12-22',
  '/panduan/': '2026-12-22',
  '/panduan/cara-nobar-anime-di-hp/': '2026-12-20',
  '/panduan/cara-cast-anime-ke-smart-tv/': '2026-12-20',
  '/panduan/cara-mengatasi-scarlet-unable-to-verify/': '2026-12-20',
  '/panduan/cara-download-anime-offline-tanpa-kuota/': '2026-12-22',
  '/panduan/cara-install-apk-anime-aman-android/': '2026-12-22',
  '/panduan/perbandingan-aplikasi-anime-tanpa-iklan/': '2026-12-22',
  '/panduan/cara-skip-intro-otomatis-maraton-anime/': '2026-12-22',
};

export default defineConfig({
  site: process.env.SITE_URL || 'https://nimexx.biz.id',
  integrations: [
    sitemap({
      serialize(item) {
        const pathname = new URL(item.url).pathname;
        const lastmod = LASTMOD_MAP[pathname];
        return lastmod ? { ...item, lastmod } : item;
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});

import fs from 'node:fs';
import path from 'node:path';

const HOST = 'nimexx.biz.id';
const KEY = 'd84c92a7e1f34b608c5a29d7f04e6b13';
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const sitemapPath = path.resolve('dist/sitemap-0.xml');

let urlList = [
  `https://${HOST}/`,
  `https://${HOST}/ios/`,
  `https://${HOST}/panduan/`,
];

if (fs.existsSync(sitemapPath)) {
  const xml = fs.readFileSync(sitemapPath, 'utf8');
  const matches = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
  if (matches.length > 0) urlList = matches;
}

const payload = { host: HOST, key: KEY, keyLocation: KEY_LOCATION, urlList };

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify(payload),
});

console.log(`IndexNow status: ${res.status} (${res.statusText})`);
console.log(`Submitted ${urlList.length} URLs for ${HOST}`);
if (!res.ok) {
  console.log(await res.text());
  process.exit(1);
}

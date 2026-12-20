import type { APIRoute } from 'astro';

export const GET: APIRoute = ({ site }) => {
  const base = site ?? new URL('https://nimexx.biz.id');
  const sitemapUrl = new URL('/sitemap-index.xml', base).href;
  const llmsUrl = new URL('/llms.txt', base).href;
  const body = `User-agent: *
Allow: /

# Search & AI answer/citation crawlers
User-agent: Googlebot
Allow: /

User-agent: Google-Extended
Allow: /

User-agent: Bingbot
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: Claude-SearchBot
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: GPTBot
Allow: /

Sitemap: ${sitemapUrl}
# AI summary: ${llmsUrl}
`;
  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};

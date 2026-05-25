import type { APIRoute } from 'astro';
import { site } from '../config/site';

const pages = [
  { loc: '/', priority: '1.0' },
  { loc: '/about', priority: '0.8' },
  { loc: '/services', priority: '0.9' },
  { loc: '/services/senior-living-home', priority: '0.8' },
  { loc: '/services/meals-daily-support', priority: '0.7' },
  { loc: '/services/transportation-companionship', priority: '0.7' },
  { loc: '/pricing', priority: '0.9' },
  { loc: '/reviews', priority: '0.7' },
  { loc: '/faq', priority: '0.7' },
  { loc: '/location', priority: '0.8' },
  { loc: '/contact', priority: '0.9' },
  { loc: '/privacy-policy', priority: '0.3' },
];

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map((p) => `  <url><loc>${site.url}${p.loc}</loc><priority>${p.priority}</priority></url>`).join('\n')}
</urlset>`;

export const GET: APIRoute = () =>
  new Response(sitemap, {
    headers: { 'Content-Type': 'application/xml' },
  });

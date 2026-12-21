import type { APIRoute } from 'astro';
import { isDemo } from '../data/profile';

export const GET: APIRoute = ({ site }) => {
  const sitemap = new URL(import.meta.env.BASE_URL + 'sitemap-index.xml', site);
  const rules = isDemo ? 'Disallow: /' : `Allow: /\nSitemap: ${sitemap.href}`;
  return new Response('User-agent: *\n' + rules + '\n', { headers: { 'Content-Type': 'text/plain' } });
};

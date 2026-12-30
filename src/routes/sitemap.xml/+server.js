// The list of pages given to search engines. It follows src/lib/apps.js.
import { apps } from '#lib/apps.js';
import { site } from '#lib/site.js';

export const prerender = true;

export function GET() {
  const paths = [
    '/',
    '/ads',
    '/privacy',
    '/terms',
    ...apps.filter((app) => app.screenshots).map((app) => `/games/${app.slug}`),
    ...apps.flatMap((app) => [app.privacyUrl, app.termsUrl]).filter(Boolean)
  ];
  const urls = paths.map((path) => `  <url><loc>${site.url}${path}</loc></url>`).join('\n');

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    { headers: { 'content-type': 'application/xml' } }
  );
}

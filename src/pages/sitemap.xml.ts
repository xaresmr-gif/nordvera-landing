import { SITE, SERVICES, OBRAS } from '../data/site';

export function GET() {
  const paths = ['/', ...OBRAS.map((o) => `/obras/${o.slug}`), ...SERVICES.map((s) => `/servicios/${s.slug}`)];
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map((p) => `  <url><loc>${new URL(p, SITE.url)}</loc></url>`).join('\n')}
</urlset>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml' } });
}

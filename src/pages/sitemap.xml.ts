import type { APIRoute } from 'astro';
import { langs, type Lang } from '../data/i18n';
import { alternates, directoryPath, landingPath, specPath, specs } from '../data/specs';

const fallback = new URL('https://passportphotofit.lixul.com/');

/** One `<url>` per language of a page, each listing every language as an alternate. */
function localized(pathFor: (lang: Lang) => string, site: URL, priority: string, lastmod?: string) {
  const links = alternates(pathFor, site)
    .map((item) => `<xhtml:link rel="alternate" hreflang="${item.hreflang}" href="${item.href}"/>`)
    .join('');
  return langs
    .map((lang) => {
      const loc = new URL(pathFor(lang), site).href;
      const modified = lastmod ? `<lastmod>${lastmod}</lastmod>` : '';
      return `<url><loc>${loc}</loc>${modified}<changefreq>monthly</changefreq><priority>${priority}</priority>${links}</url>`;
    })
    .join('');
}

export const GET: APIRoute = ({ site }) => {
  const base = site ?? fallback;
  const plain = ['privacy/', 'terms/', 'support/']
    .map((path) => `<url><loc>${new URL(path, base).href}</loc><changefreq>monthly</changefreq><priority>0.5</priority></url>`)
    .join('');
  const pages = [
    localized(landingPath, base, '1.0'),
    localized(directoryPath, base, '0.9'),
    ...specs.map((spec) => localized((lang) => specPath(spec, lang), base, '0.8', spec.source?.checked)),
  ].join('');

  const body = `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${pages}${plain}</urlset>`;

  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};

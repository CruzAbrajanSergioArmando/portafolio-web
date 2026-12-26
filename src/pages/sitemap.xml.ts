import { site } from '../config/site';
import { getProjects } from '../data/projects';
import { homePath, projectPath, type Lang } from '../i18n';

const langs: Lang[] = ['es', 'en'];
const absolute = (path: string) => new URL(path, site.url).href;

export function GET() {
  const pages = [
    homePath,
    ...getProjects('es').map(({ slug }) => (lang: Lang) => projectPath(lang, slug)),
  ];
  const urls = pages.flatMap((path) =>
    langs.map((lang) => {
      const alternates = langs
        .map((l) => `<xhtml:link rel="alternate" hreflang="${l}" href="${absolute(path(l))}"/>`)
        .join('');
      return `<url><loc>${absolute(path(lang))}</loc>${alternates}</url>`;
    }),
  );
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml' } });
}

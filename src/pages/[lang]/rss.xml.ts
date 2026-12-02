import type { APIContext } from 'astro';
import { langs, t, url, type Lang } from '../../i18n';
import { getArticles, slugOf } from '../../lib';
export const getStaticPaths = () => langs.map((lang) => ({ params: { lang } }));
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
export async function GET({ params, site }: APIContext) {
  const lang = params.lang as Lang;
  const items = (await getArticles(lang)).map((e) => {
    const link = new URL(url(`/${lang}/articles/${slugOf(e.id)}/`), site).href;
    return `<item><title>${esc(e.data.title)}</title><link>${link}</link><guid>${link}</guid><pubDate>${e.data.date.toUTCString()}</pubDate><description>${esc(e.data.description)}</description></item>`;
  });
  const xml = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>${esc(t[lang].siteName)}</title><link>${new URL(url(`/${lang}/`), site).href}</link><description>${esc(t[lang].tagline)}</description><language>${lang}</language>${items.join('')}</channel></rss>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
}

import { getCollection } from 'astro:content';
import type { Lang } from './i18n';

export const slugOf = (id: string) => id.split('/').slice(1).join('/').replace(/\.md$/, '');
export const langOf = (id: string): Lang => (id.startsWith('ar/') ? 'ar' : 'en');

export async function getArticles(lang: Lang) {
  const all = await getCollection('articles', (e) => !e.data.draft && langOf(e.id) === lang);
  return all.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}
export async function hasTranslation(slug: string, lang: Lang) {
  const all = await getCollection('articles', (e) => !e.data.draft);
  return all.some((e) => langOf(e.id) === lang && slugOf(e.id) === slug);
}
export async function getFragments(lang: Lang) {
  const all = await getCollection('fragments', (e) => !e.data.draft && langOf(e.id) === lang);
  return all.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}
export const fmtDate = (d: Date, locale: string) =>
  d.toLocaleDateString(locale, { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });

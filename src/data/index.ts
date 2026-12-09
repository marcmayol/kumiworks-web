import type { Lang } from '../i18n';
import * as esSite from './site';
import * as enSite from './site.en';
import * as esContent from './content';
import * as enContent from './content.en';

export { SITE, type Pack, type Faq } from './site';
export type { Post, Section } from './content';

const es = {
  DESCRIPTION: esSite.DESCRIPTION,
  PACKS: esSite.PACKS,
  STEPS: esSite.STEPS,
  MAINTENANCE: esSite.MAINTENANCE,
  SCOPE_LINE: esSite.SCOPE_LINE,
  HOME_FAQ: esSite.HOME_FAQ,
  BUILT: esSite.BUILT,
  APPS: esSite.APPS,
  SERVICES: esSite.SERVICES,
  METHOD: esContent.METHOD,
  POSTS: esContent.POSTS,
};

const en: typeof es = {
  DESCRIPTION: enSite.DESCRIPTION,
  PACKS: enSite.PACKS,
  STEPS: enSite.STEPS,
  MAINTENANCE: enSite.MAINTENANCE,
  SCOPE_LINE: enSite.SCOPE_LINE,
  HOME_FAQ: enSite.HOME_FAQ,
  BUILT: enSite.BUILT,
  APPS: enSite.APPS,
  SERVICES: enSite.SERVICES,
  METHOD: enContent.METHOD,
  POSTS: enContent.POSTS,
};

export const data = (lang: Lang) => (lang === 'en' ? en : es);

/** Same post in the other language: the lists keep the same order. */
export const twinPost = (lang: Lang, slug: string) => {
  const i = data(lang).POSTS.findIndex((p) => p.slug === slug);
  return data(lang === 'es' ? 'en' : 'es').POSTS[i];
};

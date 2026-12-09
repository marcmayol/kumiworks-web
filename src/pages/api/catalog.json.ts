import { SITE, data } from '../../data';
import { type Lang, r, packPath, postPath } from '../../i18n';

const abs = (p: string) => `${SITE.url}${p}`;

const lang = (l: Lang) => {
  const d = data(l);
  return {
    description: d.DESCRIPTION,
    scope: d.SCOPE_LINE,
    maintenance: d.MAINTENANCE,
    packs: d.PACKS.map((p) => ({
      slug: p.slug,
      name: p.name,
      title: p.title,
      description: p.description,
      forWho: p.forWho,
      includes: p.includes,
      faq: p.faq,
      url: abs(packPath(l, p.slug)),
      markdown: abs(`${packPath(l, p.slug)}.md`),
    })),
    services: d.SERVICES.areas.map((a) => ({ name: a.name, text: a.text, list: a.list })),
    tech: d.SERVICES.tech,
    promises: d.SERVICES.promises,
    built: d.BUILT.items.map((w) => ({ tag: w.tag, title: w.title, text: w.text, url: w.href ? (w.href.startsWith('/') ? abs(w.href) : w.href) : undefined })),
    method: {
      title: d.METHOD.title,
      steps: d.METHOD.steps,
      url: abs(r(l, 'method')),
      markdown: abs(`${r(l, 'method')}.md`),
    },
    faq: d.HOME_FAQ,
    articles: d.POSTS.map((p) => ({
      slug: p.slug,
      title: p.title,
      description: p.description,
      published: p.published,
      updated: p.updated,
      summary: p.summary,
      url: abs(postPath(l, p.slug)),
      markdown: abs(`${postPath(l, p.slug)}.md`),
    })),
  };
};

export const GET = () => {
  const body = {
    name: SITE.name,
    url: SITE.url,
    contact: { email: SITE.email, form: { es: abs(r('es', 'contact')), en: abs(r('en', 'contact')) }, linkedin: SITE.linkedinCompany },
    languages: { es: lang('es'), en: lang('en') },
  };
  return new Response(JSON.stringify(body, null, 2), { headers: { 'Content-Type': 'application/json' } });
};

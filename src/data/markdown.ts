import { r, packPath, postPath, type Lang } from '../i18n';
import { data, SITE, type Pack, type Post } from './index';

const T = {
  es: {
    forWho: 'Para quién',
    control: 'Con control',
    questions: 'Preguntas',
    order: 'Pedir este pack',
    or: 'o',
    services: '# Servicios de Kumi Works',
    home: '# Kumi Works: software e IA para empresas',
    packs: '## Packs',
    how: '## Cómo trabajamos',
    faq: '## Preguntas frecuentes',
    contact: '## Contacto',
    reply: 'Respondemos en menos de 48 horas',
    method: '# Cómo trabajamos',
    ai: '## Cómo usamos la IA',
    after: '## Después de la entrega',
    contactLine: 'Contacto',
    by: (d: string) => `Por Marc Mayol. Publicado el ${d}.`,
  },
  en: {
    forWho: 'Who it is for',
    control: 'Under control',
    questions: 'Questions',
    order: 'Ask for this pack',
    or: 'or',
    services: '# Kumi Works services',
    home: '# Kumi Works: software and AI for businesses',
    packs: '## Packs',
    how: '## How we work',
    faq: '## Frequently asked questions',
    contact: '## Contact',
    reply: 'We reply within 48 hours',
    method: '# How we work',
    ai: '## How we use AI',
    after: '## After delivery',
    contactLine: 'Contact',
    by: (d: string) => `By Marc Mayol. Published on ${d}.`,
  },
};

const md = (path: string) => `${SITE.url}${path === '/' ? '/index' : path}.md`;
const contact = (lang: Lang) => `${SITE.url}${r(lang, 'contact')}`;

export const packMd = (lang: Lang, p: Pack) => {
  const t = T[lang];
  return [
    `# ${p.name}`,
    '',
    `> ${p.hook}`,
    '',
    p.description,
    '',
    ...(p.intro ? [p.intro, ''] : []),
    `## ${t.forWho}`,
    '',
    p.forWho,
    '',
    `## ${p.includesLabel}`,
    '',
    ...p.includes.map((i) => `- ${i}`),
    '',
    ...(p.control ? [`## ${t.control}`, '', p.control, ''] : []),
    `## ${t.questions}`,
    '',
    ...p.faq.flatMap((f) => [`### ${f.q}`, '', f.a, '']),
    `${t.order}: ${contact(lang)}?pack=${p.slug} ${t.or} ${SITE.email}`,
    '',
  ].join('\n');
};

const packList = (lang: Lang) => data(lang).PACKS.map((p) => `- [${p.name}](${md(packPath(lang, p.slug))}): ${p.row}`);

export const servicesMd = (lang: Lang) => {
  const d = data(lang);
  const sv = d.SERVICES;
  return [
    T[lang].services,
    '',
    d.SCOPE_LINE,
    '',
    ...packList(lang),
    '',
    d.MAINTENANCE,
    '',
    `## ${sv.areasTitle.replace(/\.$/, '')}`,
    '',
    ...sv.areas.flatMap((a) => [`### ${a.name}`, '', a.text, '', ...a.list.map((li) => `- ${li}`), '']),
    `## ${d.BUILT.title.replace(/\.$/, '')}`,
    '',
    d.BUILT.intro,
    '',
    ...d.BUILT.items.map((w) => `- **${w.title}** (${w.tag}). ${w.text}`),
    '',
    `## ${sv.techTitle.replace(/\.$/, '')}`,
    '',
    ...sv.tech.map((g) => `- **${g.name}:** ${g.items.join(', ')}`),
    '',
    `## ${sv.promisesTitle.replace(/\.$/, '')}`,
    '',
    ...sv.promises.map((p) => `- **${p.name}.** ${p.text}`),
    '',
  ].join('\n');
};

export const homeMd = (lang: Lang) => {
  const d = data(lang);
  const t = T[lang];
  return [
    t.home,
    '',
    `> ${d.DESCRIPTION}`,
    '',
    t.packs,
    '',
    ...packList(lang),
    '',
    d.MAINTENANCE,
    '',
    t.how,
    '',
    ...d.STEPS.map((s, i) => `${i + 1}. **${s.name}.** ${s.text}`),
    '',
    t.faq,
    '',
    ...d.HOME_FAQ.flatMap((f) => [`### ${f.q}`, '', f.a, '']),
    t.contact,
    '',
    `${d.SCOPE_LINE} ${t.reply}: ${SITE.email} ${t.or} ${contact(lang)}`,
    '',
  ].join('\n');
};

export const methodMd = (lang: Lang) => {
  const { METHOD } = data(lang);
  const t = T[lang];
  return [
    t.method,
    '',
    `> ${METHOD.hook}`,
    '',
    ...METHOD.steps.map((s, i) => `${i + 1}. **${s.name}.** ${s.text}`),
    '',
    t.ai,
    '',
    ...METHOD.ai.flatMap((p) => [p, '']),
    t.after,
    '',
    ...METHOD.after.flatMap((p) => [p, '']),
    `${t.contactLine}: ${contact(lang)} ${t.or} ${SITE.email}`,
    '',
  ].join('\n');
};

export const postMd = (lang: Lang, p: Post) =>
  [
    `# ${p.title}`,
    '',
    T[lang].by(p.published),
    '',
    p.lead,
    '',
    ...p.sections.flatMap((s) => [
      `## ${s.h}`,
      '',
      ...(s.p ?? []).flatMap((x) => [x, '']),
      ...(s.list ? [...s.list.map((x) => `- ${x}`), ''] : []),
    ]),
    `${p.cta.text} ${SITE.url}${p.cta.href}`,
    '',
  ].join('\n');

export const fullText = (lang: Lang) => {
  const d = data(lang);
  return [
    homeMd(lang),
    servicesMd(lang),
    ...d.PACKS.map((p) => packMd(lang, p)),
    methodMd(lang),
    ...d.POSTS.map((p) => postMd(lang, p)),
  ].join('\n---\n\n');
};

export const mdResponse = (body: string, type = 'text/markdown') =>
  new Response(body, { headers: { 'Content-Type': `${type}; charset=utf-8` } });

export { postPath };

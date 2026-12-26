import { UI, r, packPath, toolPath, postPath, type Lang } from '../i18n';
import { data, SITE, type Pack, type Post } from './index';
import { ABOUT } from './about';
import { CONTACT } from './contact';
import { BOOKINGS, EXAMPLES } from './bookings';
import { MALLORCA } from './mallorca';
import { TOOLS, TOOLS_PAGE, type Tool } from './tools';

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

const examplesMd = (lang: Lang) => {
  const e = EXAMPLES[lang];
  return [
    `## ${e.title.replace(/\.$/, '')}`,
    '',
    e.intro,
    '',
    ...e.items.flatMap((x) => [`### ${x.title}`, '', ...x.cells.map((c, i) => `- **${e.cols[i]}:** ${c}`), '']),
  ];
};

export const homeMd = (lang: Lang) => {
  const d = data(lang);
  const t = T[lang];
  return [
    t.home,
    '',
    `> ${d.DESCRIPTION}`,
    '',
    UI[lang].freeMeeting,
    '',
    ...examplesMd(lang),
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
    `## ${d.APPS.title.replace(/\.$/, '')}`,
    '',
    d.APPS.intro,
    '',
    ...d.APPS.items.map((a) => `- **${a.name}** (${a.tag}). ${a.text} ${a.play} · ${SITE.url}${a.post}`),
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
    ...(p.app ? [`${p.app.label}: ${p.app.href}`, ''] : []),
    `## ${lang === 'en' ? 'In short' : 'En resumen'}`,
    '',
    ...p.summary.map((x) => `- ${x}`),
    '',
    ...p.sections.flatMap((s) => [
      `## ${s.h}`,
      '',
      ...(s.p ?? []).flatMap((x) => [x, '']),
      ...(s.list ? [...s.list.map((x) => `- ${x}`), ''] : []),
    ]),
    `## ${lang === 'en' ? 'Frequently asked questions' : 'Preguntas frecuentes'}`,
    '',
    ...p.faq.flatMap((f) => [`### ${f.q}`, '', f.a, '']),
    `${p.cta.text} ${SITE.url}${p.cta.href}`,
    '',
    lang === 'en'
      ? `Written by Marc Mayol, founder of Kumi Works: websites, apps, custom software and AI systems for businesses, remotely from Mallorca. ${SITE.url}/en/about`
      : `Lo escribe Marc Mayol, fundador de Kumi Works: webs, apps, software a medida y sistemas de IA para empresas, en remoto desde Mallorca. ${SITE.url}/sobre`,
    '',
  ].join('\n');


const L = {
  es: {
    intro: 'Estudio que hace webs, apps, herramientas internas y sistemas de IA para empresas. Trabaja en remoto con empresas de cualquier país, desde Mallorca (España). Sin precios públicos: alcance y presupuesto por escrito antes de empezar. Contacto: hola@kumiworks.dev',
    who: 'Kumi Works lo fundó Marc Mayol, ingeniero de IA. Su producto estrella es AI Brain, un sistema de IA que responde con los documentos y procesos de la empresa.',
    services: 'Servicios',
    overview: 'Servicios',
    overviewText: 'qué hacemos, lo que hemos construido, con qué trabajamos y qué incluye cada proyecto.',
    methodBlog: 'Método y blog',
    method: 'Cómo trabajamos',
    methodText: 'los seis pasos de cada proyecto, cómo usamos la IA y qué pasa después de la entrega.',
    blog: 'Blog',
    blogText: 'todos los artículos.',
    company: 'Empresa y contacto',
    about: 'Sobre nosotros',
    aboutText: 'el equipo de Kumi Works.',
    contact: 'Contacto',
    contactText: 'formulario y correo hola@kumiworks.dev. Respuesta en menos de 48 horas.',
    oss: 'Omoikane',
    ossText: 'memoria local para agentes de IA, nuestro proyecto de código abierto.',
    other: 'English',
    optional: 'Optional',
    full: 'Todo el contenido en texto',
    agents: 'Habilidad para agentes: pedir presupuesto a Kumi Works',
    blogTitle: '# Blog de Kumi Works',
    blogHook: 'Lo que explicamos a nuestros clientes, por escrito.',
    form: 'Formulario',
  },
  en: {
    intro: 'Studio that builds websites, apps, internal tools and AI systems for businesses. Works remotely with businesses in any country, from Mallorca (Spain). No public prices: written scope and quote before starting. Contact: hola@kumiworks.dev',
    who: 'Kumi Works was founded by Marc Mayol, AI engineer. Its flagship product is AI Brain, an AI system that answers from the company’s documents and processes.',
    services: 'Services',
    overview: 'Services',
    overviewText: 'what we do, what we have built, what we work with and what every project includes.',
    methodBlog: 'Method and blog',
    method: 'How we work',
    methodText: 'the six steps of every project, how we use AI and what happens after delivery.',
    blog: 'Blog',
    blogText: 'all the articles.',
    company: 'Company and contact',
    about: 'About us',
    aboutText: 'who is behind Kumi Works.',
    contact: 'Contact',
    contactText: 'form and email hola@kumiworks.dev. Reply within 48 hours.',
    oss: 'Omoikane',
    ossText: 'local memory for AI agents, our open-source project.',
    other: 'Español',
    optional: 'Optional',
    full: 'All the English content as text',
    agents: 'Agent skill: ask Kumi Works for a quote',
    blogTitle: '# Kumi Works blog',
    blogHook: 'What we explain to our clients, in writing.',
    form: 'Form',
  },
};

export const aboutMd = (lang: Lang) => {
  const c = ABOUT[lang];
  return [
    `# ${c.h1}`,
    '',
    `> ${c.hook}`,
    '',
    `## ${c.who}`,
    '',
    c.p1,
    '',
    c.p2,
    '',
    c.p3,
    '',
    `Marc Mayol: ${SITE.personal}`,
    '',
    `## ${c.reason}`,
    '',
    c.reason1,
    '',
    c.reason2,
    '',
    c.reason3,
    '',
    `## ${c.why}`,
    '',
    c.kumi,
    '',
    `## ${c.where}`,
    '',
    c.whereP,
    '',
    `LinkedIn: ${SITE.linkedinCompany}`,
    '',
  ].join('\n');
};

export const mallorcaMd = (lang: Lang) => {
  const c = MALLORCA[lang];
  return [
    `# ${c.title}`,
    '',
    `> ${c.hook}`,
    '',
    c.lead,
    '',
    `## ${c.stepsTitle}`,
    '',
    ...c.steps.map((s, i) => `${i + 1}. ${s}`),
    '',
    `## ${c.helpTitle}`,
    '',
    ...c.help.map((h) => `- ${h}`),
    '',
    `${c.diagnosis} ${md(packPath(lang, 'diagnosis'))}`,
    '',
    `## ${c.faqTitle}`,
    '',
    ...c.faq.flatMap((f) => [`### ${f.q}`, '', f.a, '']),
    `${T[lang].contactLine}: ${contact(lang)} ${T[lang].or} ${SITE.email}`,
    '',
  ].join('\n');
};

export const bookingsMd = (lang: Lang) => {
  const c = BOOKINGS[lang];
  return [
    `# ${c.title}`,
    '',
    `> ${c.lead}`,
    '',
    `## ${c.problemsTitle.replace(/\.$/, '')}`,
    '',
    ...c.problems.map((x) => `- ${x}`),
    '',
    `## ${c.canTitle.replace(/\.$/, '')}`,
    '',
    c.canIntro,
    '',
    ...c.groups.flatMap((g) => [`### ${g.name}`, '', ...g.items.map((x) => `- ${x}`), '']),
    `## ${c.rulesTitle.replace(/\.$/, '')}`,
    '',
    ...c.rules.map((x) => `- ${x}`),
    '',
    `## ${c.faqTitle.replace(/\.$/, '')}`,
    '',
    ...c.faq.flatMap((f) => [`### ${f.q}`, '', f.a, '']),
    `${T[lang].contactLine}: ${contact(lang)} ${T[lang].or} ${SITE.email}`,
    '',
  ].join('\n');
};

export const toolMd = (lang: Lang, tool: Tool) => {
  const c = tool[lang];
  const p = TOOLS_PAGE[lang];
  return [
    `# ${c.title}`,
    '',
    `> ${c.lead}`,
    '',
    `## ${p.used(tool.name).replace(/\.$/, '')}`,
    '',
    ...c.used.flatMap((x) => [x, '']),
    ...(c.link ? [`${c.link.label}: ${c.link.href}`, ''] : []),
    `## ${p.can(tool.name).replace(/\.$/, '')}`,
    '',
    ...c.can.map((x) => `- ${x}`),
    '',
    `## ${p.check(tool.name).replace(/\.$/, '')}`,
    '',
    c.check,
    '',
    `## ${p.faq.replace(/\.$/, '')}`,
    '',
    ...c.faq.flatMap((f) => [`### ${f.q}`, '', f.a, '']),
    `${T[lang].contactLine}: ${contact(lang)} ${T[lang].or} ${SITE.email}`,
    '',
    p.trademark(tool.name),
    '',
  ].join('\n');
};

const toolList = (lang: Lang) => TOOLS.map((x) => `- [${x.name}](${md(toolPath(lang, x.slug))}): ${x[lang].description}`);

export const toolsMd = (lang: Lang) => {
  const p = TOOLS_PAGE[lang];
  return [`# ${p.title}`, '', `> ${p.description}`, '', ...toolList(lang), ''].join('\n');
};

export const contactMd = (lang: Lang) => {
  const c = CONTACT[lang];
  const d = data(lang);
  const t = T[lang];
  return [
    `# ${c.title}`,
    '',
    c.description,
    '',
    `- Email: ${SITE.email}`,
    `- ${c.phone}: ${SITE.phoneLabel}`,
    `- ${L[lang].form}: ${contact(lang)} (${d.PACKS.map((p) => `?pack=${p.slug}`).join(', ')})`,
    '',
    `${d.SCOPE_LINE} ${t.reply}.`,
    '',
  ].join('\n');
};

export const blogMd = (lang: Lang) => {
  const l = L[lang];
  return [
    l.blogTitle,
    '',
    `> ${l.blogHook}`,
    '',
    ...data(lang).POSTS.flatMap((p) => [`## [${p.title}](${md(postPath(lang, p.slug))})`, '', p.lead, '']),
  ].join('\n');
};

export const llmsTxt = (lang: Lang) => {
  const l = L[lang];
  const o: Lang = lang === 'es' ? 'en' : 'es';
  const d = data(lang);
  const link = (text: string, url: string, desc?: string) => `- [${text}](${url})${desc ? `: ${desc}` : ''}`;
  return [
    '# Kumi Works',
    '',
    `> ${l.intro}`,
    '',
    l.who,
    '',
    `## ${l.services}`,
    '',
    link(l.overview, md(r(lang, 'services')), l.overviewText),
    ...d.PACKS.map((p) => link(p.name, md(packPath(lang, p.slug)), p.description)),
    '',
    `## ${UI[lang].tools}`,
    '',
    ...toolList(lang),
    '',
    `## ${l.methodBlog}`,
    '',
    link(l.method, md(r(lang, 'method')), l.methodText),
    link(l.blog, md(r(lang, 'blog')), l.blogText),
    ...d.POSTS.map((p) => link(p.title, md(postPath(lang, p.slug)))),
    '',
    `## ${l.company}`,
    '',
    link(l.about, md(r(lang, 'about')), l.aboutText),
    link(l.contact, md(r(lang, 'contact')), l.contactText),
    link(BOOKINGS[lang].title, md(r(lang, 'bookings')), BOOKINGS[lang].description),
    link(MALLORCA[lang].title, md(r(lang, 'mallorca')), MALLORCA[lang].description),
    link(l.oss, `${SITE.url}${r(lang, 'omoikane')}`, l.ossText),
    '',
    `## ${l.other}`,
    '',
    link('llms.txt', `${SITE.url}${o === 'en' ? '/en' : ''}/llms.txt`),
    '',
    `## ${l.optional}`,
    '',
    link(l.full, `${SITE.url}${lang === 'en' ? '/en' : ''}/llms-full.txt`),
    link(l.agents, `${SITE.url}/.well-known/agent-skills/kumiworks-quote/SKILL.md`),
    '',
  ].join('\n');
};

export const fullText = (lang: Lang) => {
  const d = data(lang);
  return [
    homeMd(lang),
    servicesMd(lang),
    ...d.PACKS.map((p) => packMd(lang, p)),
    methodMd(lang),
    ...d.POSTS.map((p) => postMd(lang, p)),
    aboutMd(lang),
    ...TOOLS.map((x) => toolMd(lang, x)),
    bookingsMd(lang),
    mallorcaMd(lang),
    contactMd(lang),
  ].join('\n---\n\n');
};

/** Anuncio de la búsqueda para agentes: va en las <meta> del HTML y en la cabecera YAML de cada Markdown. */
export const AGENT_SEARCH = {
  instructions:
    'Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown.',
  endpoint: `${SITE.url}/.well-known/search?q={query}`,
  method: 'GET',
  documentation: `${SITE.url}/openapi.json`,
};

const agentFrontMatter = () =>
  ['---', 'agent:', ...Object.entries(AGENT_SEARCH).map(([k, v]) => `  ${k}: ${JSON.stringify(v)}`), '---', ''].join('\n');

export const mdResponse = (body: string, type = 'text/markdown') =>
  new Response(type === 'text/markdown' ? agentFrontMatter() + body : body, { headers: { 'Content-Type': `${type}; charset=utf-8` } });

export { postPath };

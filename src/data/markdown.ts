import { PACKS, STEPS, MAINTENANCE, SCOPE_LINE, SITE, type Pack } from './site';

export const packMd = (p: Pack) =>
  [
    `# ${p.name}`,
    '',
    `> ${p.hook}`,
    '',
    p.description,
    '',
    ...(p.intro ? [p.intro, ''] : []),
    '## Para quién',
    '',
    p.forWho,
    '',
    `## ${p.includesLabel}`,
    '',
    ...p.includes.map((i) => `- ${i}`),
    '',
    ...(p.control ? ['## Con control', '', p.control, ''] : []),
    '## Preguntas',
    '',
    ...p.faq.flatMap((f) => [`### ${f.q}`, '', f.a, '']),
    `Pedir este pack: ${SITE.url}/contacto?pack=${p.slug} o ${SITE.email}`,
    '',
  ].join('\n');

export const servicesMd = () =>
  [
    '# Servicios de Kumi Works',
    '',
    SCOPE_LINE,
    '',
    ...PACKS.map((p) => `- [${p.name}](${SITE.url}/servicios/${p.slug}.md): ${p.row}`),
    '',
    MAINTENANCE,
    '',
  ].join('\n');

export const homeMd = () =>
  [
    '# Kumi Works: software e IA para empresas, desde Mallorca',
    '',
    `> ${SITE.description}`,
    '',
    '## Packs',
    '',
    ...PACKS.map((p) => `- [${p.name}](${SITE.url}/servicios/${p.slug}.md): ${p.row}`),
    '',
    MAINTENANCE,
    '',
    '## Cómo trabajamos',
    '',
    ...STEPS.map((s, i) => `${i + 1}. **${s.name}.** ${s.text}`),
    '',
    '## Software libre',
    '',
    '- [Omoikane](https://github.com/marcmayol/omoikane): memoria local para agentes de IA, en Rust y SQLite, licencia MIT. Es la base de nuestros cerebros de empresa.',
    '',
    '## Contacto',
    '',
    `${SCOPE_LINE} Respondemos en menos de 48 horas: ${SITE.email} o ${SITE.url}/contacto`,
    '',
  ].join('\n');
